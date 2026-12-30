"use server";

import { hash } from "bcryptjs";
import {
  createEmailVerificationToken,
  normalizeEmail,
} from "./email-verification";
import { prisma } from "@/prisma";
import { RegisterResult } from "@/types/auth";
import { registerSchema } from "@/lib/validation/auth";

export async function registerUser(input: unknown): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "اطلاعات واردشده معتبر نیست.",
    };
  }

  const name = parsed.data.name;
  const email = normalizeEmail(parsed.data.email);
  const password = parsed.data.password;

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        emailVerified: true,
      },
    });

    if (existingUser) {
      if (!existingUser.emailVerified) {
        return {
          success: false,
          message:
            "این ایمیل قبلاً ثبت شده است. لطفاً ایمیل تأیید را مجدداً درخواست کنید.",
        };
      }

      return {
        success: false,
        message: "این ایمیل قبلاً ثبت شده است.",
      };
    }

    const hashedPassword = await hash(password, 12);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        // emailVerified عمداً null باقی می‌ماند.
      },
    });

    try {
      await createEmailVerificationToken(email);

      return {
        success: true,
        emailSent: true,
        message: "ثبت‌نام و ارسال ایمیل با موفقیت انجام شد.",
      };
    } catch (error) {
      console.error("Verification email sending failed:", error);

      return {
        success: true,
        emailSent: false,
        message: "ثبت‌نام انجام شد، اما ارسال ایمیل موفق نبود.",
      };
    }
  } catch (error) {
    console.error("Registration failed:", error);

    return {
      success: false,
      message: "در ثبت‌نام مشکلی رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
}
