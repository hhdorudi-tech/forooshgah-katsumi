
"use server";

import { Prisma, ReviewStatus } from "@/generated/prisma/client";
import { prisma } from "@/prisma";
import { GetAdminReviewsParams } from "@/types/review";
import { allowedStatuses } from "@/constants";
import { isAdmin } from "../admin-auth";

export async function getAdminReviews({
  page = 1,
  limit = 10,
  search = "",
  status = "all",
}: GetAdminReviewsParams) {
  try {
    const admin = await isAdmin();

    if (!admin) {
      return {
        success: false as const,
        message: "شما دسترسی لازم برای مشاهده دیدگاه‌ها را ندارید.",
      };
    }

    const currentPage =
      Number.isSafeInteger(page) && page > 0 ? page : 1;

    const pageSize =
      Number.isSafeInteger(limit) && limit > 0
        ? Math.min(limit, 100)
        : 10;

    const normalizedSearch = search.trim();

    const where: Prisma.ReviewWhereInput = {
      ...(allowedStatuses.includes(
        status as (typeof allowedStatuses)[number]
      )
        ? { status: status as ReviewStatus }
        : {}),
      ...(normalizedSearch
        ? {
            OR: [
              {
                comment: {
                  contains: normalizedSearch,
                  mode: "insensitive",
                },
              },
              {
                user: {
                  name: {
                    contains: normalizedSearch,
                    mode: "insensitive",
                  },
                },
              },
              {
                user: {
                  email: {
                    contains: normalizedSearch,
                    mode: "insensitive",
                  },
                },
              },
              {
                product: {
                  name: {
                    contains: normalizedSearch,
                    mode: "insensitive",
                  },
                },
              },
            ],
          }
        : {}),
    };

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        select: {
          id: true,
          rating: true,
          comment: true,
          status: true,
          isVerifiedPurchase: true,
          createdAt: true,
          updatedAt: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
          product: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
      }),
      prisma.review.count({ where }),
    ]);

    return {
      success: true as const,
      data: reviews,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  } catch (error) {
    console.error("[GET_ADMIN_REVIEWS_ERROR]", error);

    return {
      success: false as const,
      message: "دریافت دیدگاه‌ها با مشکل مواجه شد.",
    };
  }
}
