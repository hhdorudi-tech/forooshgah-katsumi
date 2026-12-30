
"use server";

import { createEmailVerificationToken, normalizeEmail } from "@/actions/auth/email-verification";
import { prisma } from "@/prisma";
import { hash } from "bcryptjs";
import { redirect } from "next/navigation";

export async function CreateAccount(formData: FormData): Promise<void> {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  // Validate input types
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    redirect("/signup?error=Invalid+form+data");
  }

  const normalizedName = name.trim();
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = password;

  // Validate required fields
  if (!normalizedName || !normalizedEmail || !normalizedPassword) {
    redirect("/signup?error=Missing+fields");
  }

  if (normalizedName.length < 2 || normalizedName.length > 100) {
    redirect("/signup?error=Invalid+name");
  }

  if (normalizedPassword.length < 8 || normalizedPassword.length > 128) {
    redirect("/signup?error=Invalid+password");
  }

  // Check email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    redirect("/signup?error=Invalid+email");
  }

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
      select: {
        id: true,
        emailVerified: true,
      },
    });

    if (existingUser) {
      if (existingUser.emailVerified) {
        redirect("/signup?error=User+already+exists");
      }

      // Existing account is not verified.
      // Do not create another user.
      redirect(
        `/verify-email?email=${encodeURIComponent(normalizedEmail)}&status=pending`,
      );
    }

    // Hash password
    const hashedPassword = await hash(normalizedPassword, 12);

    // Create user without signing in
    await prisma.user.create({
      data: {
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword,
        // emailVerified remains null until verification.
      },
    });

    // Generate token and send verification email
    try {
      await createEmailVerificationToken(normalizedEmail);
    } catch (error) {
      console.error("Email verification sending failed:", error);

      redirect(
        `/verify-email?email=${encodeURIComponent(normalizedEmail)}&sent=0`,
      );
    }

    // User must verify email before signing in.
    redirect(
      `/verify-email?email=${encodeURIComponent(normalizedEmail)}&sent=1`,
    );
  } catch (error) {
    // Next.js redirect() throws internally.
    // Never swallow redirect exceptions.
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("Account creation failed:", error);

    redirect("/signup?error=Registration+failed");
  }
}
