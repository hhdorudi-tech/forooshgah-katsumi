import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import Link from "next/link";
import {
  LockKeyhole,
  Mail,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { resendVerificationFromForm } from "@/actions/auth/resend-verification";

type Props = {
  searchParams: Promise<{
    error?: string;
    code?: string;
    verified?: string;
    resend?: string;
  }>;
};

export default async function SignInPage({ searchParams }: Props) {
  const params = await searchParams;

  const isEmailNotVerified =
    params.error === "CredentialsSignin" &&
    params.code === "email_not_verified";

  const isVerified = params.verified === "1";

  const errorMessage = isEmailNotVerified
    ? "ایمیل شما هنوز تأیید نشده است. ابتدا ایمیل خود را تأیید کنید."
    : params.error === "CredentialsSignin"
      ? "ایمیل یا رمز عبور اشتباه است."
      : params.error
        ? "ورود به حساب کاربری انجام نشد. لطفاً دوباره تلاش کنید."
        : null;

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-muted/40 px-4 py-10"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <ShieldCheck className="size-8" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            به فروشگاه ما خوش آمدید
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            برای ورود به حساب کاربری خود اطلاعاتتان را وارد کنید
          </p>
        </div>

        <Card className="border-border/60 shadow-xl shadow-black/5">
          <CardHeader className="space-y-2 pb-6">
            <CardTitle className="text-xl">ورود به حساب کاربری</CardTitle>

            <CardDescription>
              حساب کاربری ندارید؟{" "}
              <Link
                href="/signup"
                className="font-semibold text-primary transition-colors hover:text-primary/80"
              >
                ثبت‌نام کنید
              </Link>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {isVerified && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-lg border border-green-500/20 bg-green-500/5 p-3 text-sm text-green-700 dark:text-green-400"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <p>ایمیل شما با موفقیت تأیید شد. اکنون می‌توانید وارد شوید.</p>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <p>{errorMessage}</p>
              </div>
            )}

            {isEmailNotVerified && (
              <div className="space-y-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <p className="text-sm leading-7 text-muted-foreground">
                  آدرس ایمیلی را که با آن ثبت‌نام کرده‌اید وارد کنید تا لینک
                  تأیید برایتان ارسال شود.
                </p>

                <form action={resendVerificationFromForm} className="space-y-3">
                  <Input
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    autoComplete="email"
                    dir="ltr"
                    required
                    className="h-11 bg-background"
                  />

                  <Button type="submit" variant="outline" className="w-full">
                    <Mail className="ml-2 size-4" />
                    ارسال مجدد ایمیل تأیید
                  </Button>
                </form>
              </div>
            )}

            <form
              action={async (formData: FormData) => {
                "use server";

                try {
                  await signIn("credentials", {
                    email: formData.get("email"),
                    password: formData.get("password"),
                    redirectTo: process.env.LOGIN_REDIRECT || "/",
                  });
                } catch (error) {
                  if (error instanceof AuthError) {
                    const code =
                      "code" in error && typeof error.code === "string"
                        ? error.code
                        : "";

                    redirect(
                      `/signin?error=${encodeURIComponent(error.type)}&code=${encodeURIComponent(code)}`,
                    );
                  }

                  throw error;
                }
              }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label htmlFor="email">آدرس ایمیل</Label>

                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                    dir="ltr"
                    className="h-11 pr-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">رمز عبور</Label>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    فراموشی رمز عبور؟
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="رمز عبور خود را وارد کنید"
                    autoComplete="current-password"
                    required
                    className="h-11 pr-10"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="h-11 w-full text-sm font-semibold"
              >
                ورود به حساب کاربری
                <ArrowLeft className="mr-2 size-4" />
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>

              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 text-muted-foreground">
                  یا ورود با
                </span>
              </div>
            </div>

            <form
              action={async () => {
                "use server";
                await signIn("google", {
                  redirectTo: process.env.LOGIN_REDIRECT || "/",
                });
              }}
            >
              <Button
                type="submit"
                variant="outline"
                className="h-11 w-full gap-3 font-medium"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 37.85 46.98 31.7 46.98 24.55z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
                ورود با حساب گوگل
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ورود شما به معنای پذیرش قوانین و مقررات فروشگاه است.
        </p>
      </div>
    </main>
  );
}
