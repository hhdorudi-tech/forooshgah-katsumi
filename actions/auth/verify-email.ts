"use server";

import { redirect } from "next/navigation";
import { verifyEmailToken } from "./email-verification";

export async function verifyEmailAction(formData: FormData): Promise<void> {
  const email = formData.get("email");
  const token = formData.get("token");

  if (
    typeof email !== "string" ||
    typeof token !== "string" ||
    !email ||
    !token ||
    token.length !== 64
  ) {
    redirect("/verify-email?status=invalid");
  }

  const result = await verifyEmailToken(email, token);

  switch (result) {
    case "success":
      redirect("/signin?verified=1");

    case "already-verified":
      redirect("/signin?verified=already");

    case "expired":
      redirect(
        `/verify-email?status=expired&email=${encodeURIComponent(email)}`,
      );

    default:
      redirect("/verify-email?status=invalid");
  }
}