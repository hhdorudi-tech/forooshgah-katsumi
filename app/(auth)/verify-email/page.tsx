import Link from "next/link";

import { verifyEmailAction } from "@/actions/auth/verify-email";
import { resendVerificationFromForm } from "@/actions/auth/resend-verification";

import {
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

interface Props {
  searchParams: Promise<{
    token?: string;
    email?: string;
    status?: string;
    sent?: string;
    resend?: string;
  }>;
}

export default async function VerifyEmailPage({ searchParams }: Props) {
  const params = await searchParams;

  const { token, email, status, sent, resend } = params;

  const hasToken = Boolean(token && email);
  const isExpired = status === "expired";
  const isInvalid = status === "invalid";
  const wasSent = sent === "1";
  const sendFailed = sent === "0";
  const isPending = status === "pending";

  const resendMessage =
    resend === "sent"
      ? "در صورت وجود حساب تأییدنشده، ایمیل تأیید برای شما ارسال خواهد شد."
      : resend === "cooldown"
        ? "برای ارسال مجدد ایمیل باید کمی صبر کنید."
        : resend === "invalid"
          ? "لطفاً یک آدرس ایمیل معتبر وارد کنید."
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
            {hasToken ? (
              <ShieldCheck className="size-8" />
            ) : (
              <Mail className="size-8" />
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            تأیید آدرس ایمیل
          </h1>

          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            امنیت حساب کاربری شما در KATSUMI برای ما اهمیت دارد.
          </p>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          {hasToken ? (
            <>
              <div className="mb-5 flex justify-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail className="size-7" />
                </div>
              </div>

              <h2 className="text-center text-lg font-bold">تأیید ایمیل شما</h2>

              <p className="mt-3 text-center text-sm leading-7 text-muted-foreground">
                برای تکمیل ثبت‌نام، دکمه زیر را انتخاب کنید.
              </p>

              <p
                dir="ltr"
                className="my-5 break-all rounded-lg bg-muted px-3 py-3 text-center text-sm"
              >
                {email}
              </p>

              <form action={verifyEmailAction}>
                <input type="hidden" name="email" value={email!} />
                <input type="hidden" name="token" value={token!} />

                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <CheckCircle2 className="size-4" />
                  تأیید ایمیل من
                </button>
              </form>

              <p className="mt-4 text-center text-xs leading-6 text-muted-foreground">
                این لینک فقط به مدت ۳۰ دقیقه معتبر است.
              </p>
            </>
          ) : (
            <>
              {wasSent ? (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4 text-sm leading-7 text-green-700 dark:text-green-400">
                  <CheckCircle2 className="mt-1 size-5 shrink-0" />
                  <p>
                    ثبت‌نام شما انجام شد. برای فعال‌سازی حساب، لینک ارسال‌شده به
                    ایمیلتان را باز کنید.
                  </p>
                </div>
              ) : isExpired ? (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-7 text-amber-700 dark:text-amber-400">
                  <AlertCircle className="mt-1 size-5 shrink-0" />
                  <p>
                    اعتبار لینک تأیید به پایان رسیده است. می‌توانید لینک جدیدی
                    درخواست کنید.
                  </p>
                </div>
              ) : isInvalid ? (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm leading-7 text-destructive">
                  <AlertCircle className="mt-1 size-5 shrink-0" />
                  <p>لینک تأیید معتبر نیست یا قبلاً استفاده شده است.</p>
                </div>
              ) : (
                <div className="mb-5 text-center">
                  <p className="text-sm leading-7 text-muted-foreground">
                    برای ارسال مجدد لینک تأیید، آدرس ایمیلی را که با آن ثبت‌نام
                    کرده‌اید وارد کنید.
                  </p>
                </div>
              )}

              {sendFailed && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm leading-7 text-destructive"
                >
                  حساب کاربری ساخته شد، اما ارسال ایمیل تأیید موفق نبود. لطفاً
                  از دکمه ارسال مجدد استفاده کنید.
                </div>
              )}

              {isPending && (
                <div className="mb-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-7 text-amber-700 dark:text-amber-400">
                  این ایمیل قبلاً ثبت شده، اما هنوز تأیید نشده است. می‌توانید
                  لینک تأیید را مجدداً درخواست کنید.
                </div>
              )}

              {email && (
                <p
                  dir="ltr"
                  className="mb-4 break-all rounded-lg bg-muted px-3 py-3 text-center text-sm"
                >
                  {email}
                </p>
              )}

              {resendMessage && (
                <div
                  role="status"
                  className="mb-4 rounded-lg border border-border bg-muted/50 p-3 text-sm leading-6 text-muted-foreground"
                >
                  {resendMessage}
                </div>
              )}

              <form action={resendVerificationFromForm} className="space-y-3">
                <input
                  name="email"
                  type="email"
                  defaultValue={email ?? ""}
                  placeholder="example@email.com"
                  autoComplete="email"
                  dir="ltr"
                  required
                  className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />

                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <RefreshCw className="size-4" />
                  ارسال مجدد ایمیل تأیید
                </button>
              </form>
            </>
          )}

          <div className="mt-6 border-t border-border pt-5 text-center">
            <Link
              href="/signin"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:opacity-80"
            >
              بازگشت به صفحه ورود
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          فروشگاه لباس KATSUMI
        </p>
      </div>
    </main>
  );
}
