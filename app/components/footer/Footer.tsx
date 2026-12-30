
import Link from "next/link";
import Image from "next/image";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  Heart,
  TestTube,
} from "lucide-react";

import CurrentYear from "./CurrentYear";

const footerLinks = {
  quick: [
    { title: "صفحه اصلی", href: "/" },
    { title: "فروشگاه", href: "/products" },
    { title: "تخفیف‌ها", href: "/products?discountOnly=true" },
  ],
  customer: [
    { title: "حساب کاربری", href: "/profile" },
    { title: "پیگیری سفارش", href: "/profile/orders" },
    { title: "سبد خرید", href: "/cart" },
    { title: "سؤالات متداول", href: "/faq" },
  ],
  policies: [
    { title: "درباره ما", href: "/about" },
    { title: "تماس با ما", href: "/contact-us" },
    { title: "قوانین و مقررات", href: "/terms" },
    { title: "حریم خصوصی", href: "/privacy" },
    { title: "راهنمای ارسال", href: "/shipping" },
    { title: "شرایط بازگشت کالا", href: "/return" },
  ],
};

const socialLinks = [
  {
    title: "اینستاگرام",
    href: "https://instagram.com/",
    icon: TestTube,
  },
  {
    title: "تلگرام",
    href: "https://t.me/",
    icon: Send,
  },
];

const sectionTitleClass =
  "mb-5 text-sm font-extrabold text-foreground";

const linkClass =
  "group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400";

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="
        relative mt-20 overflow-hidden
        border-t border-rose-200/70
        bg-background text-foreground
        dark:border-rose-900/40
      "
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-0 size-80 rounded-full bg-rose-200/30 blur-3xl dark:bg-rose-900/20" />

      <div className="pointer-events-none absolute -left-32 bottom-0 size-80 rounded-full bg-pink-200/30 blur-3xl dark:bg-pink-900/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Brand introduction */}
        <div className="grid gap-10 border-b border-rose-200/70 py-12 dark:border-rose-900/40 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-14">
          <div className="space-y-5">
            <Link
              href="/"
              aria-label="صفحه اصلی کاتسومی"
              className="inline-flex items-center gap-3"
            >
              {/* Logo */}
              <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-rose-600 text-white shadow-lg shadow-rose-200/50 dark:shadow-rose-950/30">
                {/* در صورت داشتن لوگوی واقعی، Image را جایگزین K کن */}
                <span className="text-2xl font-black">K</span>
              </div>

              <div>
                <span className="block text-2xl font-black tracking-[0.16em] text-foreground">
                  KATSUMI
                </span>

                <span className="mt-1 block text-xs font-medium tracking-wider text-rose-500 dark:text-rose-400">
                  STYLE IS YOUR STORY
                </span>
              </div>
            </Link>

            <p className="max-w-xl text-sm leading-8 text-muted-foreground">
              در کاتسومی، استایل فقط انتخاب لباس نیست؛ راهی برای بیان شخصیت
              شماست. ما تلاش می‌کنیم با ارائه محصولاتی جذاب و باکیفیت،
              تجربه‌ای متفاوت از خرید آنلاین لباس را برای شما رقم بزنیم.
            </p>

            {/* Social links */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.title}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.title}
                    className="
                      flex size-10 items-center justify-center rounded-xl
                      border border-rose-200/70 bg-card
                      text-muted-foreground
                      transition-all duration-300
                      hover:-translate-y-1 hover:border-rose-400
                      hover:bg-rose-600 hover:text-white
                      hover:shadow-lg hover:shadow-rose-500/10
                      dark:border-rose-900/40
                    "
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact information */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Phone */}
            <div className="flex items-center gap-3 rounded-2xl border border-rose-200/70 bg-card/80 p-4 transition-colors dark:border-rose-900/40">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
                <Phone className="size-5" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                  پشتیبانی تلفنی
                </p>

                <a
                  href="tel:02100000000"
                  dir="ltr"
                  className="mt-1 block truncate text-sm font-bold text-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                >
                  021-00000000
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 rounded-2xl border border-rose-200/70 bg-card/80 p-4 transition-colors dark:border-rose-900/40">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
                <Mail className="size-5" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">ایمیل</p>

                <a
                  href="mailto:info@katsumi.ir"
                  dir="ltr"
                  className="mt-1 block truncate text-sm font-bold text-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400"
                >
                  info@katsumi.ir
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-3 rounded-2xl border border-rose-200/70 bg-card/80 p-4 transition-colors dark:border-rose-900/40 sm:col-span-2">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
                <MapPin className="size-5" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  نشانی فروشگاه
                </p>

                <p className="mt-1 text-sm font-medium text-foreground/90">
                  آدرس فروشگاه خود را اینجا وارد کنید.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-rose-200/70 py-10 dark:border-rose-900/40 md:grid-cols-4 md:gap-8">
          {/* Quick access */}
          <div>
            <h3 className={sectionTitleClass}>دسترسی سریع</h3>

            <ul className="space-y-4">
              {footerLinks.quick.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <ArrowLeft className="size-3 shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer services */}
          <div>
            <h3 className={sectionTitleClass}>خدمات مشتریان</h3>

            <ul className="space-y-4">
              {footerLinks.customer.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <ArrowLeft className="size-3 shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className={sectionTitleClass}>راهنمای خرید</h3>

            <ul className="space-y-4">
              {footerLinks.policies.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    <ArrowLeft className="size-3 shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust badges */}
          <div>
            <h3 className={sectionTitleClass}>نمادهای اعتماد</h3>

            <div className="flex flex-wrap items-start gap-3">
              {/* Enamad */}
              <div
                aria-label="جایگاه نماد اعتماد الکترونیکی"
                className="
                  flex size-28 items-center justify-center rounded-2xl
                  border border-rose-200/70 bg-card p-3
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-lg
                  hover:shadow-rose-500/10
                  dark:border-rose-900/40
                "
              >
                {/* کد رسمی اینماد را اینجا قرار بده */}
                <div className="flex flex-col items-center gap-2 text-center">
                  <ShieldCheck className="size-9 text-rose-500 dark:text-rose-400" />

                  <span className="text-[10px] font-bold text-muted-foreground">
                    جایگاه اینماد
                  </span>
                </div>
              </div>

              {/* Additional badge */}
              <div className="flex size-28 items-center justify-center rounded-2xl border border-dashed border-rose-300 bg-card/70 p-3 dark:border-rose-900/60">
                <div className="text-center">
                  <ShieldCheck className="mx-auto size-8 text-rose-400 dark:text-rose-500" />

                  <span className="mt-2 block text-[10px] text-muted-foreground">
                    نماد اعتماد
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-right">
          <p className="text-xs leading-7 text-muted-foreground">
            تمامی حقوق مادی و معنوی این وب‌سایت متعلق به فروشگاه کاتسومی است.
            © <CurrentYear /> KATSUMI
          </p>

          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            طراحی شده با
            <Heart className="size-3.5 fill-rose-500 text-rose-500" />
            برای استایل شما
          </p>
        </div>
      </div>
    </footer>
  );
}
