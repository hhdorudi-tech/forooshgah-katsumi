"use server";

import { prisma } from "@/prisma";
import { revalidatePath, updateTag } from "next/cache";
import { isAdmin, requireAdmin } from "../admin-auth";
import { updateUserRoleSchema, userIdSchema, userQuerySchema } from "@/lib/validation/user";

export async function getAdminUsers(input: {
  page?: number;
  limit?: number;
  search?: string;
  role?: "ADMIN" | "CUSTOMER";
}) {
  try {
    const session = await isAdmin();

    if (!session) {
      return {
        success: false as const,
        message: "شما اجازه دسترسی به این بخش را ندارید.",
      };
    }

    const parsed = userQuerySchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false as const,
        message: "فیلترهای واردشده معتبر نیستند.",
      };
    }

    const { page, limit, search, role } = parsed.data;

    const where = {
      ...(role && { role }),
      ...(search && {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }),
    };

    // const [users, total] = await prisma.$transaction([
    //   prisma.user.findMany({
    //     where,
    //     select: {
    //       id: true,
    //       name: true,
    //       email: true,
    //       image: true,
    //       role: true,
    //       emailVerified: true,
    //       createdAt: true,
    //       _count: {
    //         select: {
    //           orders: true,
    //           addresses: true,
    //           accounts: true,
    //           sessions: true,
    //         },
    //       },
    //     },
    //     orderBy: {
    //       createdAt: "desc",
    //     },
    //     skip: (page - 1) * limit,
    //     take: limit,
    //   }),

    //   prisma.user.count({ where }),
    // ]);

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
          emailVerified: true,
          createdAt: true,
          _count: {
            select: {
              orders: true,
              addresses: true,
              accounts: true,
              sessions: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),

      prisma.user.count({ where }),
    ]);

    return {
      success: true as const,
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    console.error("getAdminUsers error:", error);

    return {
      success: false as const,
      message: "دریافت کاربران با خطا مواجه شد.",
    };
  }
}

export async function getAdminUserById(userId: string) {
  try {
    const session = await isAdmin();

    if (!session) {
      return {
        success: false as const,
        message: "شما اجازه دسترسی به این بخش را ندارید.",
      };
    }

    const parsedId = userIdSchema.safeParse(userId);

    if (!parsedId.success) {
      return {
        success: false as const,
        message: "شناسه کاربر معتبر نیست.",
      };
    }

    const user = await prisma.user.findUnique({
      where: {
        id: parsedId.data,
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,

        accounts: {
          select: {
            provider: true,
            providerAccountId: true,
            createdAt: true,
          },
        },

        addresses: {
          select: {
            id: true,
            title: true,
            recipientName: true,
            phone: true,
            province: true,
            city: true,
            isDefault: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },

        orders: {
          select: {
            id: true,
            orderNumber: true,
            status: true,
            paymentStatus: true,
            total: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 10,
        },

        sessions: {
          select: {
            expires: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 10,
        },

        _count: {
          select: {
            orders: true,
            addresses: true,
            accounts: true,
            sessions: true,
          },
        },
      },
    });

    if (!user) {
      return {
        success: false as const,
        message: "کاربر موردنظر پیدا نشد.",
      };
    }

    return {
      success: true as const,
      data: {
        ...user,
        orders: user.orders.map((order) => ({
          ...order,
          total: order.total.toString(),
        })),
      },
    };
  } catch (error) {
    console.error("getAdminUserById error:", error);

    return {
      success: false as const,
      message: "دریافت جزئیات کاربر با خطا مواجه شد.",
    };
  }
}

export async function updateAdminUserRole(input: {
  userId: string;
  role: "ADMIN" | "CUSTOMER";
}) {
  try {
    const session = await requireAdmin();

    if (!session) {
      return {
        success: false as const,
        message: "شما اجازه انجام این عملیات را ندارید.",
      };
    }

    const parsed = updateUserRoleSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false as const,
        message: "اطلاعات نقش کاربر معتبر نیست.",
      };
    }

    const { userId, role } = parsed.data;
    const currentUserId = (session.id as { id?: string }).id;

    if (!currentUserId) {
      return {
        success: false as const,
        message: "شناسه حساب مدیر قابل تشخیص نیست.",
      };
    }

    if (userId === currentUserId) {
      return {
        success: false as const,
        message: "امکان تغییر نقش حساب خودتان وجود ندارد.",
      };
    }

    const result = await prisma.$transaction(
      async (tx) => {
        // قفل‌کردن ردیف‌های مدیران برای جلوگیری از تنزل هم‌زمان آخرین مدیر
        await tx.$queryRaw`
          SELECT "id"
          FROM "User"
          WHERE "role" = 'ADMIN'
          FOR UPDATE
        `;

        const targetUser = await tx.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            role: true,
          },
        });

        if (!targetUser) {
          return {
            success: false as const,
            message: "کاربر موردنظر پیدا نشد.",
          };
        }

        if (targetUser.role === role) {
          return {
            success: true as const,
            message: "نقش کاربر تغییری نکرده است.",
          };
        }

        if (targetUser.role === "ADMIN" && role === "CUSTOMER") {
          const adminCount = await tx.user.count({
            where: {
              role: "ADMIN",
            },
          });

          if (adminCount <= 1) {
            return {
              success: false as const,
              message: "نقش آخرین مدیر سیستم قابل تغییر نیست.",
            };
          }
        }

        await tx.user.update({
          where: { id: userId },
          data: { role },
        });

        return {
          success: true as const,
          message:
            role === "ADMIN"
              ? "کاربر با موفقیت به مدیر تبدیل شد."
              : "نقش کاربر به مشتری تغییر کرد.",
        };
      },
      {
        isolationLevel: "Serializable",
      },
    );

    if (result.success) {
      revalidatePath("/admin/users");
      updateTag(`user-access-${parsed.data.userId}`);
    }

    return result;
  } catch (error) {
    console.error("updateAdminUserRole error:", error);

    return {
      success: false as const,
      message: "تغییر نقش کاربر با خطا مواجه شد.",
    };
  }
}
