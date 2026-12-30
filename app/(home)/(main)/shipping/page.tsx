
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  Truck,
  Package,
  MapPin,
  Clock,
  ShoppingBag,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Headset,
  ClipboardList,
  Route,
  RefreshCcw,
} from "lucide-react";
import ScrollToTop from "@/app/components/ScrollToTop";

const shippingSteps = [
  {
    number: "۰۱",
    icon: ShoppingBag,
    title: "ثبت سفارش",
    description: "محصولات موردنظر خود را انتخاب و سفارش خود را ثبت کنید.",
  },
  {
    number: "۰۲",
    icon: ClipboardList,
    title: "بررسی و آماده‌سازی",
    description: "سفارش شما بررسی و برای بسته‌بندی آماده می‌شود.",
  },
  {
    number: "۰۳",
    icon: Package,
    title: "تحویل به شرکت حمل‌ونقل",
    description:
      "بسته پس از آماده‌سازی به روش ارسال انتخاب‌شده تحویل داده می‌شود.",
  },
  {
    number: "۰۴",
    icon: MapPin,
    title: "تحویل به شما",
    description: "سفارش در نشانی ثبت‌شده به شما تحویل داده خواهد شد.",
  },
];

const shippingSections = [
  {
    id: "processing",
    number: "۰۱",
    title: "زمان آماده‌سازی سفارش",
    icon: Clock,
    content: [
      "پس از ثبت سفارش و تأیید پرداخت، فرایند بررسی و آماده‌سازی آغاز می‌شود.",
      "زمان آماده‌سازی ممکن است با توجه به تعداد محصولات و شرایط موجودی متفاوت باشد.",
      "در صورت وجود مشکل در آماده‌سازی سفارش، موضوع از طریق اطلاعات تماس ثبت‌شده به مشتری اطلاع داده خواهد شد.",
    ],
  },
  {
    id: "methods",
    number: "۰۲",
    title: "روش‌های ارسال",
    icon: Truck,
    content: [
      "روش‌های ارسال فعال در زمان خرید در صفحه ثبت سفارش نمایش داده می‌شوند.",
      "روش ارسال ممکن است با توجه به شهر مقصد و محدوده خدمات شرکت‌های حمل‌ونقل متفاوت باشد.",
      "مشتری می‌تواند از میان روش‌های فعال و قابل انتخاب، گزینه موردنظر خود را انتخاب کند.",
    ],
  },
  {
    id: "cost",
    number: "۰۳",
    title: "هزینه ارسال",
    icon: CreditCard,
    content: [
      "هزینه ارسال بر اساس روش انتخابی، مقصد و تعرفه سرویس حمل‌ونقل محاسبه می‌شود.",
      "مبلغ قابل پرداخت پیش از نهایی کردن سفارش به مشتری نمایش داده خواهد شد.",
      "در صورت وجود طرح ارسال رایگان یا تخفیف هزینه ارسال، شرایط آن در وب‌سایت اعلام می‌شود.",
    ],
  },
  {
    id: "tracking",
    number: "۰۴",
    title: "پیگیری سفارش",
    icon: Route,
    content: [
      "پس از ارسال سفارش، در صورت پشتیبانی شرکت حمل‌ونقل، اطلاعات رهگیری در اختیار مشتری قرار می‌گیرد.",
      "مشتری می‌تواند با استفاده از کد رهگیری، وضعیت مرسوله را از طریق سرویس مربوطه بررسی کند.",
      "در صورت مشاهده تأخیر یا مشکل در رهگیری، می‌توانید با پشتیبانی کاتسومی تماس بگیرید.",
    ],
  },
  {
    id: "address",
    number: "۰۵",
    title: "اطلاعات نشانی و تحویل",
    icon: MapPin,
    content: [
      "مشتری مسئول وارد کردن نام، شماره تماس، نشانی کامل و کد پستی صحیح است.",
      "در صورت ثبت اطلاعات اشتباه، ممکن است تحویل سفارش با تأخیر مواجه شود.",
      "اگر پیش از ارسال متوجه اشتباه در نشانی شدید، در اولین فرصت با پشتیبانی تماس بگیرید.",
      "شرایط تحویل مرسوله تابع مقررات شرکت حمل‌ونقل انتخاب‌شده نیز خواهد بود.",
    ],
  },
  {
    id: "delay",
    number: "۰۶",
    title: "تأخیر در ارسال",
    icon: AlertCircle,
    content: [
      "شرایط آب‌وهوایی، تعطیلات رسمی، محدودیت‌های مسیر و مشکلات شرکت حمل‌ونقل ممکن است باعث تأخیر شوند.",
      "در صورت اطلاع از تأخیر غیرمعمول، تلاش می‌کنیم اطلاعات لازم را در اختیار مشتری قرار دهیم.",
      "در صورت نیاز به پیگیری بیشتر، مشتری می‌تواند از طریق صفحه تماس با ما درخواست خود را ثبت کند.",
    ],
  },
  {
    id: "delivery",
    number: "۰۷",
    title: "دریافت سفارش",
    icon: CheckCircle2,
    content: [
      "هنگام دریافت سفارش، بسته‌بندی و وضعیت ظاهری مرسوله را بررسی کنید.",
      "در صورت مشاهده آسیب ظاهری یا مغایرت مشخص، موضوع را در اولین فرصت به پشتیبانی اطلاع دهید.",
      "درخواست‌های مربوط به تعویض یا مرجوعی مطابق شرایط صفحه بازگشت و تعویض کالا بررسی می‌شوند.",
    ],
  },
];

const sectionIconClass =
  "flex size-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400";

const sectionCardClass =
  "scroll-mt-28 rounded-3xl border border-rose-100 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 md:p-8";

const relatedLinkClass =
  "flex items-center justify-between rounded-xl border border-rose-100 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500 dark:hover:text-rose-400";

export default function ShippingPage() {
  return (
    <main id="top" dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 px-6 py-14 dark:bg-slate-950 md:px-12 md:py-20">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-rose-200/50 blur-3xl dark:bg-rose-600/10" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-sm dark:bg-slate-900 dark:text-rose-400">
              <Truck className="size-8" />
            </div>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-slate-900/70 dark:text-rose-400">
              <Package className="size-4" />
              راهنمای ارسال سفارش
            </span>

            <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              سفارش شما، با دقت تا مقصد
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300 md:text-base">
              از لحظه ثبت سفارش تا تحویل بسته، تلاش می‌کنیم فرایند ارسال محصولات
              کاتسومی شفاف و آسان باشد. در این صفحه با شرایط ارسال و تحویل سفارش
              آشنا شوید.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/products"
                className="flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                مشاهده محصولات
                <ArrowLeft className="size-4" />
              </Link>

              <Link
                href="/contact-us"
                className="flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-3.5 text-sm font-bold text-rose-600 transition hover:bg-rose-100 dark:border-slate-700 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-slate-800"
              >
                پشتیبانی
                <Headset className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Process */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 lg:py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            مراحل ارسال
          </span>

          <h2 className="mt-3 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            سفارش شما چگونه به دستتان می‌رسد؟
          </h2>

          <p className="mt-4 text-sm leading-8 text-muted-foreground">
            چهار مرحله ساده از ثبت سفارش تا دریافت محصول
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shippingSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-3xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg dark:hover:border-rose-500/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                    <Icon className="size-7" />
                  </div>

                  <span className="text-3xl font-black text-rose-100 dark:text-rose-500/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-muted-foreground">
                  {step.description}
                </p>

                {index !== shippingSteps.length - 1 && (
                  <div className="absolute -left-3 top-1/2 hidden size-6 items-center justify-center rounded-full border border-rose-100 bg-white text-rose-500 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 lg:flex">
                    <ArrowLeft className="size-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Shipping Information */}
      <section className="bg-rose-50/60 px-4 py-16 dark:bg-slate-950/60 md:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
              اطلاعات تکمیلی
            </span>

            <h2 className="mt-3 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
              راهنمای کامل ارسال سفارش
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              تمام نکاتی که پیش از ثبت سفارش باید بدانید.
            </p>
          </div>

          <div className="space-y-4">
            {shippingSections.map((section) => {
              const Icon = section.icon;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={sectionCardClass}
                >
                  <div className="flex items-center gap-4">
                    <div className={sectionIconClass}>
                      <Icon className="size-5" />
                    </div>

                    <div>
                      <span className="text-xs font-bold text-rose-500 dark:text-rose-400">
                        بخش {section.number}
                      </span>

                      <h3 className="mt-1 text-base font-black text-slate-900 dark:text-white md:text-lg">
                        {section.title}
                      </h3>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {section.content.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-8 text-muted-foreground"
                      >
                        <span className="mt-3 size-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-rose-100 bg-rose-50/60 p-6 dark:border-rose-500/15 dark:bg-rose-950/20 md:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-white text-rose-600 dark:bg-slate-900 dark:text-rose-400">
              <MapPin className="size-6" />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900 dark:text-white">
              نشانی خود را با دقت وارد کنید
            </h3>

            <p className="mt-3 text-sm leading-8 text-muted-foreground">
              پیش از نهایی کردن سفارش، نشانی، کد پستی و شماره تماس خود را بررسی
              کنید تا از بروز مشکل در تحویل جلوگیری شود.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
              <RefreshCcw className="size-6" />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900 dark:text-white">
              مشکل در دریافت سفارش؟
            </h3>

            <p className="mt-3 text-sm leading-8 text-muted-foreground">
              اگر سفارش شما با تأخیر مواجه شده یا بسته دریافتی مشکلی دارد، از
              طریق پشتیبانی موضوع را پیگیری کنید.
            </p>

            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-rose-600 transition hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300"
            >
              ارتباط با پشتیبانی
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8 lg:pb-24">
        <div className="rounded-3xl border border-rose-100 bg-rose-50/60 p-6 dark:border-rose-500/15 dark:bg-rose-950/20 md:p-9">
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            راهنمای بیشتر برای خرید
          </h2>

          <p className="mt-3 text-sm leading-8 text-muted-foreground">
            برای آشنایی با سایر شرایط خرید از کاتسومی، صفحات زیر را مطالعه کنید.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/terms" className={relatedLinkClass}>
              قوانین و مقررات
              <ArrowLeft className="size-4" />
            </Link>

            <Link href="/privacy" className={relatedLinkClass}>
              حریم خصوصی
              <ArrowLeft className="size-4" />
            </Link>

            <Link href="/returns" className={relatedLinkClass}>
              بازگشت و تعویض کالا
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl bg-slate-950 p-6 text-center dark:bg-black sm:flex-row sm:text-right md:p-8">
          <div>
            <h2 className="font-black text-white">
              آماده انتخاب استایل جدید خود هستید؟
            </h2>

            <p className="mt-2 text-sm leading-7 text-white/60">
              محصولات کاتسومی را مشاهده کنید و خرید خود را آغاز کنید.
            </p>
          </div>

          <Link
            href="/products"
            className="flex shrink-0 items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-500"
          >
            مشاهده محصولات
            <ArrowLeft className="size-4" />
          </Link>
        </div>

        {/* Footer navigation */}
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
          <span>فروشگاه KATSUMI</span>

          <ScrollToTop />
        </div>
      </section>
    </main>
  );
}
