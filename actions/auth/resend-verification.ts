"use server";

import { prisma } from "@/prisma";
import { canResendVerificationEmail, createEmailVerificationToken, normalizeEmail } from "./email-verification";
import { redirect } from "next/navigation";
import { ResendVerificationResult } from "@/types/auth";
import { emailSchema } from "@/lib/validation/auth";

export async function resendVerificationEmail(
  input: unknown,
): Promise<ResendVerificationResult> {
  const parsed = emailSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "آدرس ایمیل معتبر نیست.",
    };
  }

  const email = normalizeEmail(parsed.data);

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        emailVerified: true,
      },
    });

    // پاسخ یکسان برای ایمیل‌های ناموجود و تأییدشده،
    // برای جلوگیری از افشای وجود حساب کاربری.
    if (!user || user.emailVerified) {
      return {
        success: true,
        message: "اگر حساب تأییدنشده‌ای با این ایمیل وجود داشته باشد، ایمیل ارسال خواهد شد.",
      };
    }

    const canResend = await canResendVerificationEmail(email);

    if (!canResend) {
      return {
        success: false,
        message: "لطفاً قبل از درخواست مجدد، کمی صبر کنید.",
      };
    }

    await createEmailVerificationToken(email);

    return {
      success: true,
      message: "ایمیل تأیید مجدداً ارسال شد.",
    };
  } catch (error) {
    console.error("Resend verification failed:", error);

    return {
      success: false,
      message: "ارسال ایمیل با مشکل مواجه شد. لطفاً بعداً تلاش کنید.",
    };
  }
}

// این تابع را در همان فایل resend-verification.ts اضافه کن.
export async function resendVerificationFromForm(
  formData: FormData,
): Promise<void> {
  const email = formData.get("email");

  if (typeof email !== "string" || !email.trim()) {
    redirect("/verify-email?resend=invalid");
  }

  const result = await resendVerificationEmail(email);

  const status = result.success
    ? "sent"
    : "cooldown";

  redirect(
    `/verify-email?email=${encodeURIComponent(
      email.trim().toLowerCase(),
    )}&resend=${status}`,
  );
}