"use server";

import { prisma } from "@/prisma";
import { createBrandSchema, updateBrandSchema } from "@/lib/validation/brand";

import { getImagePath } from "@/lib/image-storage";
import fs from "node:fs/promises";
import z from "zod";
import { UUID_WEBP_REGEX } from "@/constants";
import { cacheLife, cacheTag, updateTag } from "next/cache";
import { isAdmin } from "../admin-auth";
import { GetBrandsParams } from "@/types/brand";
import { hasPrismaErrorCode } from "@/lib/utils";

const brandInclude = {
  _count: {
    select: {
      products: true,
    },
  },
} as const;

export async function getBrands({
  page = 1,
  limit = 10,
  search,
  isActive,
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetBrandsParams = {}) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return {
        success: false as const,
        message: "Unauthorized",
      };
    }

    const currentPage = Math.max(1, Math.floor(page));

    const pageSize = Math.min(100, Math.max(1, Math.floor(limit)));

    const skip = (currentPage - 1) * pageSize;
    const searchTerm = search?.trim();

    const where = {
      ...(searchTerm && {
        OR: [
          {
            name: {
              contains: searchTerm,
              mode: "insensitive" as const,
            },
          },
          {
            slug: {
              contains: searchTerm,
              mode: "insensitive" as const,
            },
          },
        ],
      }),

      ...(isActive !== undefined && { isActive }),
    };

    // const [brands, total] = await prisma.$transaction([
    //   prisma.brand.findMany({
    //     where,
    //     skip,
    //     take: pageSize,
    //     orderBy: {
    //       [sortBy]: sortOrder,
    //     },
    //     include: brandInclude,
    //   }),

    //   prisma.brand.count({ where }),
    // ]);

    const [brands, total] = await Promise.all([
      prisma.brand.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: {
          [sortBy]: sortOrder,
        },
        include: brandInclude,
      }),

      prisma.brand.count({ where }),
    ]);

    const totalPages = Math.ceil(total / pageSize);

    return {
      success: true as const,
      data: brands,
      pagination: {
        total,
        page: currentPage,
        limit: pageSize,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    };
  } catch (error) {
    console.error("GET_BRANDS_ERROR:", error);

    return {
      success: false as const,
      message: "Failed to fetch brands",
    };
  }
}

export async function createBrand(input: unknown) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return {
        success: false as const,
        message: "Unauthorized",
      };
    }

    const validation = createBrandSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false as const,
        message: "Validation failed",
        errors: z.treeifyError(validation.error),
      };
    }

    const brand = await prisma.brand.create({
      data: validation.data,
      include: brandInclude,
    });

    updateTag("active-brands");

    return {
      success: true as const,
      message: "Brand created successfully",
      data: brand,
    };
  } catch (error) {
    console.error("CREATE_BRAND_ERROR:", error);

    if (hasPrismaErrorCode(error, "P2002")) {
      return {
        success: false as const,
        message: "A brand with this slug already exists",
      };
    }

    return {
      success: false as const,
      message: "Failed to create brand",
    };
  }
}

export async function getBrandById(id: string) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return {
        success: false as const,
        message: "Unauthorized",
      };
    }

    const brand = await prisma.brand.findUnique({
      where: { id },

      include: {
        products: {
          select: {
            id: true,
            name: true,
            slug: true,
            status: true,
          },
        },

        ...brandInclude,
      },
    });

    if (!brand) {
      return {
        success: false as const,
        message: "Brand not found",
      };
    }

    updateTag("active-brands");

    return {
      success: true as const,
      data: brand,
    };
  } catch (error) {
    console.error("GET_BRAND_ERROR:", error);

    return {
      success: false as const,
      message: "Failed to fetch brand",
    };
  }
}

export async function updateBrand(id: string, input: unknown) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return {
        success: false as const,
        message: "Unauthorized",
      };
    }

    const validation = updateBrandSchema.safeParse(input);

    if (!validation.success) {
      return {
        success: false as const,
        message: "Validation failed",
        errors: z.treeifyError(validation.error),
      };
    }

    // Check if brand exists
    const existingBrand = await prisma.brand.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existingBrand) {
      return {
        success: false as const,
        message: "Brand not found",
      };
    }

    const brand = await prisma.brand.update({
      where: { id },
      data: validation.data,
      include: brandInclude,
    });

    updateTag("active-brands");

    return {
      success: true as const,
      message: "Brand updated successfully",
      data: brand,
    };
  } catch (error) {
    console.error("UPDATE_BRAND_ERROR:", error);

    if (hasPrismaErrorCode(error, "P2002")) {
      return {
        success: false as const,
        message: "A brand with this slug already exists",
      };
    }

    return {
      success: false as const,
      message: "Failed to update brand",
    };
  }
}

export async function deleteBrand(id: string) {
  try {
    const admin = await isAdmin();
    if (!admin) {
      return {
        success: false as const,
        message: "Unauthorized",
      };
    }

    // Find brand
    const existingBrand = await prisma.brand.findUnique({
      where: { id },
    });

    if (!existingBrand) {
      return {
        success: false as const,
        message: "Brand not found",
      };
    }

    // Delete brand from database
    await prisma.brand.delete({
      where: { id },
    });

    // Delete brand logo from storage
    if (existingBrand.logo) {
      const [folder, filename] = existingBrand.logo.split("/");

      if (folder === "brands" && filename && UUID_WEBP_REGEX.test(filename)) {
        try {
          const imagePath = getImagePath("brands", filename);

          await fs.unlink(imagePath);
        } catch (error) {
          // File might already be deleted or missing.
          console.error("BRAND_LOGO_DELETE_ERROR:", error);
        }
      }
    }

    updateTag("active-brands");

    return {
      success: true as const,
      message: "Brand deleted successfully",
    };
  } catch (error) {
    console.error("DELETE_BRAND_ERROR:", error);

    return {
      success: false as const,
      message: "Failed to delete brand",
    };
  }
}

export async function getActiveBrands() {
  "use cache";

  cacheTag("active-brands");
  cacheLife("max");

  return prisma.brand.findMany({
    where: {
      isActive: true,
    },
    select: {
      name: true,
      slug: true,
      description: true,
      logo: true,
    },
    orderBy: {
      name: "asc",
    },
  });
}
