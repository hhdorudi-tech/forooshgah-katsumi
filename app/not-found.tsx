"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-rose-50 via-white to-rose-50 px-4 py-12"
    >
      {/* Decorative backgrounds */}
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-rose-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-pink-100/60 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* 404 Image */}
        <div className="relative mb-4 w-full max-w-xl">
          <Image
            src="/img/404-katsumi.png"
            alt="تصویر صفحه پیدا نشد فروشگاه کاتسومی"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 768px) 100vw, 576px"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Error text */}
        <div className="w-full space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-sm font-medium text-rose-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            خطای 404
          </div>

          <h1 className="text-2xl font-black leading-relaxed text-gray-900 sm:text-3xl md:text-4xl">
            اوه! صفحه مورد نظر پیدا نشد
          </h1>

          <p className="mx-auto max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
            متأسفیم، صفحه‌ای که به دنبال آن هستید وجود ندارد یا ممکن است آدرس آن
            تغییر کرده باشد. بیایید دوباره به دنیای جذاب کاتسومی برگردیم!
          </p>
        </div>

        {/* Actions */}
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-200 transition-all duration-300 hover:-translate-y-1 hover:bg-rose-700 hover:shadow-xl sm:w-auto"
          >
            <Home className="h-4 w-4" />
            بازگشت به صفحه اصلی
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-7 py-3.5 text-sm font-bold text-rose-600 transition-all duration-300 hover:-translate-y-1 hover:border-rose-400 hover:bg-rose-50 sm:w-auto"
          >
            <ArrowRight className="h-4 w-4" />
            بازگشت به صفحه قبل
          </button>
        </div>

        {/* Brand */}
        <div className="mt-12 flex items-center gap-4">
          <span className="h-px w-12 bg-rose-200" />
          <div>
            <p className="text-lg font-black tracking-[0.2em] text-rose-600">
              KATSUMI
            </p>
            <p className="mt-1 text-xs tracking-widest text-gray-400">
              FASHION STORE
            </p>
          </div>
          <span className="h-px w-12 bg-rose-200" />
        </div>
      </div>
    </main>
  );
}
