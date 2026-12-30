"use server";

import { isValidCuid } from "@/lib/validation/general";
import { addressSchema } from "@/lib/validation/address";
import { prisma } from "@/prisma";
import { AddressActionResult } from "@/types/address";
import { getAuthenticatedUserId } from "../admin-auth";

/* -------------------------------------------------------------------------- */
/* Get My Addresses                                                           */
/* -------------------------------------------------------------------------- */
export async function getMyAddresses() {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      success: false as const,
      message: "برای مشاهده آدرس‌ها ابتدا وارد حساب کاربری شوید.",
    };
  }

  try {
    const addresses = await prisma.address.findMany({
      where: {
        userId,
      },
      orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
    });

    return {
      success: true as const,
      data: addresses,
    };
  } catch (error) {
    return {
      success: false as const,
      message: "دریافت آدرس‌ها با مشکل مواجه شد.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Create Address                                                             */
/* -------------------------------------------------------------------------- */
export async function createAddress(
  input: unknown,
): Promise<AddressActionResult<{ id: string }>> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      success: false,
      message: "برای ثبت آدرس ابتدا وارد حساب کاربری شوید.",
    };
  }

  const parsed = addressSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "اطلاعات آدرس معتبر نیست.",
    };
  }

  try {
    const address = await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`
        SELECT "id"
        FROM "User"
        WHERE "id" = ${userId}
        FOR UPDATE
        `;

        const count = await tx.address.count({
          where: { userId },
        });

        // if (count >= MAX_ADDRESSES) {
        //   throw new Error(`حداکثر می‌توانید ${MAX_ADDRESSES} آدرس ذخیره کنید.`);
        // }

        const isDefault = count === 0 || parsed.data.isDefault;

        if (isDefault) {
          await tx.address.updateMany({
            where: { userId },
            data: { isDefault: false },
          });
        }

        return tx.address.create({
          data: {
            ...parsed.data,
            userId,
            isDefault,
          },
          select: {
            id: true,
          },
        });
      },
      {
        isolationLevel: "Serializable",
      },
    );

    return {
      success: true,
      data: { id: address.id },
    };
  } catch (error) {
    console.error("createAddress error:", error);

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "ثبت آدرس با مشکل مواجه شد.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Update Address                                                             */
/* -------------------------------------------------------------------------- */
export async function updateAddress(
  addressId: string,
  input: unknown,
): Promise<AddressActionResult> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      success: false,
      message: "برای ویرایش آدرس ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!isValidCuid(addressId)) {
    return {
      success: false,
      message: "شناسه آدرس معتبر نیست.",
    };
  }

  const parsed = addressSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "اطلاعات آدرس معتبر نیست.",
    };
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`
        SELECT "id"
        FROM "User"
        WHERE "id" = ${userId}
        FOR UPDATE
        `;

        const currentAddress = await tx.address.findFirst({
          where: {
            id: addressId,
            userId,
          },
        });

        if (!currentAddress) {
          throw new Error("آدرس موردنظر پیدا نشد.");
        }

        if (parsed.data.isDefault) {
          await tx.address.updateMany({
            where: {
              userId,
              id: { not: addressId },
            },
            data: {
              isDefault: false,
            },
          });
        } else if (currentAddress.isDefault) {
          // اگر آدرس پیش‌فرض فعلی از حالت پیش‌فرض خارج شود،
          // یک آدرس دیگر را پیش‌فرض می‌کنیم.
          const nextDefault = await tx.address.findFirst({
            where: {
              userId,
              id: { not: addressId },
            },
            orderBy: {
              createdAt: "desc",
            },
            select: {
              id: true,
            },
          });

          if (nextDefault) {
            await tx.address.update({
              where: { id: nextDefault.id },
              data: { isDefault: true },
            });
          } else {
            // اگر تنها آدرس کاربر است، باید پیش‌فرض باقی بماند.
            parsed.data.isDefault = true;
          }
        }

        await tx.address.update({
          where: {
            id: addressId,
          },
          data: {
            ...parsed.data,
          },
        });
      },
      {
        isolationLevel: "Serializable",
      },
    );

    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "ویرایش آدرس با مشکل مواجه شد.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Set Default Address                                                        */
/* -------------------------------------------------------------------------- */
export async function setDefaultAddress(
  addressId: string,
): Promise<AddressActionResult> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      success: false,
      message: "برای تغییر آدرس پیش‌فرض ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!isValidCuid(addressId)) {
    return {
      success: false,
      message: "شناسه آدرس معتبر نیست.",
    };
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`
        SELECT "id"
        FROM "User"
        WHERE "id" = ${userId}
        FOR UPDATE
        `;

        const address = await tx.address.findFirst({
          where: {
            id: addressId,
            userId,
          },
          select: {
            id: true,
          },
        });

        if (!address) {
          throw new Error("آدرس موردنظر پیدا نشد.");
        }

        await tx.address.updateMany({
          where: { userId },
          data: { isDefault: false },
        });

        await tx.address.update({
          where: { id: addressId },
          data: { isDefault: true },
        });
      },
      {
        isolationLevel: "Serializable",
      },
    );

    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "تغییر آدرس پیش‌فرض با مشکل مواجه شد.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Delete Address                                                             */
/* -------------------------------------------------------------------------- */
export async function deleteAddress(
  addressId: string,
): Promise<AddressActionResult> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      success: false,
      message: "برای حذف آدرس ابتدا وارد حساب کاربری شوید.",
    };
  }

  if (!isValidCuid(addressId)) {
    return {
      success: false,
      message: "شناسه آدرس معتبر نیست.",
    };
  }

  try {
    await prisma.$transaction(
      async (tx) => {
        await tx.$queryRaw`
        SELECT "id"
        FROM "User"
        WHERE "id" = ${userId}
        FOR UPDATE
        `;

        const address = await tx.address.findFirst({
          where: {
            id: addressId,
            userId,
          },
          select: {
            id: true,
            isDefault: true,
          },
        });

        if (!address) {
          throw new Error("آدرس موردنظر پیدا نشد.");
        }

        await tx.address.delete({
          where: {
            id: addressId,
          },
        });

        if (address.isDefault) {
          const nextDefault = await tx.address.findFirst({
            where: {
              userId,
            },
            orderBy: {
              createdAt: "desc",
            },
            select: {
              id: true,
            },
          });

          if (nextDefault) {
            await tx.address.update({
              where: {
                id: nextDefault.id,
              },
              data: {
                isDefault: true,
              },
            });
          }
        }
      },
      {
        isolationLevel: "Serializable",
      },
    );

    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "حذف آدرس با مشکل مواجه شد.",
    };
  }
}
