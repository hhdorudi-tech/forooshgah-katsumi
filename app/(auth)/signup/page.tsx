import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import Link from "next/link";
import {
  UserRound,
  Mail,
  LockKeyhole,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

import { CreateAccount } from "./actions";

type Props = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function SignUpPage({ searchParams }: Props) {
  const params = await searchParams;
  const errorMessages: Record<string, string> = {
    "Missing fields": "لطفاً تمام فیلدها را تکمیل کنید.",
    "Invalid form data": "اطلاعات واردشده معتبر نیست.",
    "Invalid name": "نام باید بین ۲ تا ۱۰۰ کاراکتر باشد.",
    "Invalid password": "رمز عبور باید بین ۸ تا ۱۲۸ کاراکتر باشد.",
    "Invalid email": "آدرس ایمیل معتبر نیست.",
    "User already exists": "این ایمیل قبلاً ثبت‌نام شده است.",
    "Registration failed": "ثبت‌نام انجام نشد. لطفاً دوباره تلاش کنید.",
  };

  const error = params?.error
    ? (errorMessages[params.error] ?? "خطایی رخ داده است.")
    : undefined;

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
            برای ایجاد حساب کاربری، اطلاعات خود را وارد کنید
          </p>
        </div>

        <Card className="border-border/60 shadow-xl shadow-black/5">
          <CardHeader className="space-y-2 pb-6">
            <CardTitle className="text-xl">ایجاد حساب کاربری</CardTitle>

            <CardDescription>
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link
                href="/signin"
                className="font-semibold text-primary transition-colors hover:text-primary/80"
              >
                وارد شوید
              </Link>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form action={CreateAccount} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">نام و نام خانوادگی</Label>

                <div className="relative">
                  <UserRound className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    name="name"
                    id="name"
                    type="text"
                    placeholder="نام خود را وارد کنید"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    className="h-11 pr-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">آدرس ایمیل</Label>

                <div className="relative">
                  <Mail className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    name="email"
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                    className="h-11 pr-10"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">رمز عبور</Label>

                <div className="relative">
                  <LockKeyhole className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    name="password"
                    id="password"
                    type="password"
                    placeholder="رمز عبور خود را وارد کنید"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    maxLength={128}
                    className="h-11 pr-10"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  رمز عبور باید حداقل ۸ کاراکتر باشد.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <Button
                type="submit"
                className="h-11 w-full text-sm font-semibold"
              >
                ایجاد حساب کاربری
                <ArrowLeft className="mr-2 size-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">
          با ایجاد حساب کاربری، شما قوانین و مقررات فروشگاه را می‌پذیرید.
        </p>
      </div>
    </main>
  );
}
