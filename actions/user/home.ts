"use server";

import { cacheLife, cacheTag } from "next/cache";

import { prisma } from "@/prisma";
import type { Prisma } from "@/generated/prisma/client";
import type { ActiveMostSellProduct } from "@/types/product";

const HOME_PRODUCT_LIMIT = 8;

const homeProductInclude = {
  images: {
    orderBy: [
      { isPrimary: "desc" },
      { sortOrder: "asc" },
    ],
    take: 1,
    select: {
      url: true,
      altText: true,
    },
  },

  variants: {
    where: {
      isActive: true,
      stock: {
        gt: 0,
      },
    },
    orderBy: {
      price: "asc",
    },
    select: {
      price: true,
      color: {
        select: {
          hexCode: true,
        },
      },
    },
  },
} satisfies Prisma.ProductInclude;

type HomeProductQueryResult = Prisma.ProductGetPayload<{
  include: typeof homeProductInclude;
}>;

// --------------------------------------------------
// Product Mapper
// --------------------------------------------------

function mapHomeProducts(
  products: HomeProductQueryResult[],
  now: Date,
): ActiveMostSellProduct[] {
  return products.flatMap((product) => {
    const variant = product.variants[0];

    if (!variant) return [];

    const originalPrice = Number(variant.price);

    const hasValidDiscount =
      product.isDiscountActive &&
      product.discountType !== null &&
      product.discountValue !== null &&
      (!product.discountStart || product.discountStart <= now) &&
      (!product.discountEnd || product.discountEnd >= now);

    let discountAmount = 0;

    if (hasValidDiscount) {
      const discountValue = Number(product.discountValue);

      if (
        product.discountType === "PERCENTAGE" &&
        discountValue > 0 &&
        discountValue <= 100
      ) {
        discountAmount = Math.round(
          (originalPrice * discountValue) / 100,
        );
      } else if (
        product.discountType === "FIXED" &&
        discountValue > 0
      ) {
        discountAmount = Math.min(
          discountValue,
          originalPrice,
        );
      }
    }

    const finalPrice = Math.max(
      0,
      originalPrice - discountAmount,
    );

    // Product colors
    const colors = [
      ...new Set(
        product.variants
          .map((item) => item.color.hexCode)
          .filter((color): color is string => Boolean(color)),
      ),
    ];

    // Product image
    const image = product.images[0]
      ? {
          url: product.images[0].url,
          altText: product.images[0].altText,
        }
      : null;

    return [
      {
        name: product.name,
        slug: product.slug,
        description: product.description,

        image,
        colors,

        price: String(finalPrice),
        originalPrice:
          discountAmount > 0
            ? String(originalPrice)
            : null,

        hasDiscount: discountAmount > 0,
        discountAmount: String(discountAmount),

        discountPercentage:
          discountAmount > 0 && originalPrice > 0
            ? Math.round(
                (discountAmount / originalPrice) * 100,
              )
            : 0,
      },
    ];
  });
}

// --------------------------------------------------
// New Arrivals
// --------------------------------------------------

export async function getHomeNewArrivals(): Promise<
  ActiveMostSellProduct[]
> {
  "use cache";

  cacheLife("hours");
  cacheTag("home-new-arrivals");

  const now = new Date();

  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
      variants: {
        some: {
          isActive: true,
          stock: {
            gt: 0,
          },
        },
      },
    },

    include: homeProductInclude,

    orderBy: {
      createdAt: "desc",
    },

    take: HOME_PRODUCT_LIMIT,
  });

  return mapHomeProducts(products, now);
}

// --------------------------------------------------
// Featured Products
// --------------------------------------------------

export async function getHomeFeaturedProducts(): Promise<
  ActiveMostSellProduct[]
> {
  "use cache";

  cacheLife("hours");
  cacheTag("home-featured-products");

  const now = new Date();

  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
      isFeatured: true,

      variants: {
        some: {
          isActive: true,
          stock: {
            gt: 0,
          },
        },
      },
    },

    include: homeProductInclude,

    orderBy: [
      {
        totalSold: "desc",
      },
      {
        createdAt: "desc",
      },
    ],

    take: HOME_PRODUCT_LIMIT,
  });

  return mapHomeProducts(products, now);
}

// --------------------------------------------------
// Special Offers
// --------------------------------------------------

export async function getHomeSpecialOffers(): Promise<
  ActiveMostSellProduct[]
> {
  "use cache";

  cacheLife("hours");
  cacheTag("home-special-offers");

  const now = new Date();

  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",

      isDiscountActive: true,

      discountType: {
        not: null,
      },

      discountValue: {
        gt: 0,
      },

      OR: [
        {
          discountStart: null,
        },
        {
          discountStart: {
            lte: now,
          },
        },
      ],

      AND: [
        {
          OR: [
            {
              discountEnd: null,
            },
            {
              discountEnd: {
                gte: now,
              },
            },
          ],
        },
      ],

      variants: {
        some: {
          isActive: true,
          stock: {
            gt: 0,
          },
        },
      },
    },

    include: homeProductInclude,

    orderBy: {
      createdAt: "desc",
    },

    take: HOME_PRODUCT_LIMIT,
  });

  return mapHomeProducts(products, now).filter(
    (product) => product.hasDiscount,
  );
}