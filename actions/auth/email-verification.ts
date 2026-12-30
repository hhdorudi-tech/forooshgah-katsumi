import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { sendVerificationEmail } from "@/lib/email/send-verification-email";
import { prisma } from "@/prisma";

const TOKEN_EXPIRATION_MINUTES = 30;
const RESEND_COOLDOWN_SECONDS = 60;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createEmailVerificationToken(
  email: string,
): Promise<void> {
  const normalizedEmail = normalizeEmail(email);

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: {
      email: true,
      name: true,
      emailVerified: true,
    },
  });

  if (!user || user.emailVerified) {
    return;
  }

  const token = randomBytes(32).toString("hex");
  const hashedToken = hashToken(token);

  const expires = new Date(
    Date.now() + TOKEN_EXPIRATION_MINUTES * 60 * 1000,
  );

  await prisma.$transaction(async (tx) => {
    await tx.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });

    await tx.verificationToken.create({
      data: {
        identifier: normalizedEmail,
        token: hashedToken,
        expires,
      },
    });
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_SITE_URL is not configured.");
  }

  const verificationUrl = new URL("/verify-email", baseUrl);

  verificationUrl.searchParams.set("token", token);
  verificationUrl.searchParams.set("email", normalizedEmail);

  await sendVerificationEmail({
    email: normalizedEmail,
    name: user.name ?? "کاربر عزیز",
    verificationUrl: verificationUrl.toString(),
  });
}

export async function verifyEmailToken(
  email: string,
  token: string,
): Promise<"success" | "invalid" | "expired" | "already-verified"> {
  const normalizedEmail = normalizeEmail(email);
  const hashedToken = hashToken(token);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        id: true,
        emailVerified: true,
      },
    });

    if (!user) {
      return "invalid";
    }

    if (user.emailVerified) {
      return "already-verified";
    }

    const verificationToken = await tx.verificationToken.findUnique({
      where: {
        identifier_token: {
          identifier: normalizedEmail,
          token: hashedToken,
        },
      },
    });

    if (!verificationToken) {
      return "invalid";
    }

    if (verificationToken.expires.getTime() <= Date.now()) {
      await tx.verificationToken.deleteMany({
        where: {
          identifier: normalizedEmail,
          token: hashedToken,
        },
      });

      return "expired";
    }

    // حذف توکن باید موفق باشد تا از استفاده هم‌زمان و دوباره جلوگیری شود.
    const deleted = await tx.verificationToken.deleteMany({
      where: {
        identifier: normalizedEmail,
        token: hashedToken,
        expires: { gt: new Date() },
      },
    });

    if (deleted.count !== 1) {
      return "invalid";
    }

    await tx.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(),
      },
    });

    // توکن‌های قدیمی یا باقی‌مانده این ایمیل نیز پاک می‌شوند.
    await tx.verificationToken.deleteMany({
      where: { identifier: normalizedEmail },
    });

    return "success";
  });
}

export async function canResendVerificationEmail(
  email: string,
): Promise<boolean> {
  const normalizedEmail = normalizeEmail(email);

  const latestToken = await prisma.verificationToken.findFirst({
    where: { identifier: normalizedEmail },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });

  if (!latestToken) {
    return true;
  }

  const elapsedSeconds =
    (Date.now() - latestToken.createdAt.getTime()) / 1000;

  return elapsedSeconds >= RESEND_COOLDOWN_SECONDS;
}