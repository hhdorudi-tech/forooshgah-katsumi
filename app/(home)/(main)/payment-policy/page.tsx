
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Headset,
  LockKeyhole,
  ReceiptText,
  RefreshCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import ScrollToTop from "@/app/components/ScrollToTop";

const paymentMethods = [
  {
    title: "پرداخت آنلاین",
    description:
      "پرداخت سفارش از طریق درگاه پرداخت آنلاین متصل به فروشگاه انجام می‌شود.",
    icon: CreditCard,
  },
  {
    title: "تأیید تراکنش",
    description:
      "پس از پرداخت موفق و دریافت نتیجه تراکنش، وضعیت پرداخت سفارش به‌روزرسانی می‌شود.",
    icon: BadgeCheck,
  },
  {
    title: "پیگیری پرداخت",
    description:
      "در صورت بروز مشکل در پرداخت، می‌توانید با ارائه شماره سفارش و اطلاعات تراکنش با پشتیبانی ارتباط بگیرید.",
    icon: ReceiptText,
  },
];

const securityItems = [
  {
    title: "استفاده از درگاه پرداخت",
    description:
      "اطلاعات کارت بانکی را فقط در صفحه رسمی درگاه پرداخت وارد کنید.",
    icon: LockKeyhole,
  },
  {
    title: "حفظ اطلاعات بانکی",
    description:
      "اطلاعات محرمانه کارت بانکی خود مانند رمز دوم و کدهای تأیید را در اختیار دیگران قرار ندهید.",
    icon: ShieldCheck,
  },
  {
    title: "بررسی نتیجه پرداخت",
    description:
      "پس از پرداخت، از بازگشت به سایت و مشاهده وضعیت سفارش اطمینان حاصل کنید.",
    icon: CheckCircle2,
  },
];

const paymentSteps = [
  {
    number: "01",
    title: "انتخاب محصولات",
    description: "محصولات موردنظر خود را به سبد خرید اضافه کنید.",
    icon: Wallet,
  },
  {
    number: "02",
    title: "بررسی سفارش",
    description: "اطلاعات سفارش، آدرس و مبلغ نهایی را بررسی کنید.",
    icon: ReceiptText,
  },
  {
    number: "03",
    title: "پرداخت",
    description: "از طریق روش پرداخت فعال، مبلغ سفارش را پرداخت کنید.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "تأیید سفارش",
    description: "پس از تأیید تراکنش، وضعیت سفارش را بررسی کنید.",
    icon: BadgeCheck,
  },
];

const securityTips = [
  "رمز عبور و اطلاعات بانکی خود را در اختیار دیگران قرار ندهید.",
  "از وارد کردن اطلاعات کارت در لینک‌های ناشناس خودداری کنید.",
  "پیامک یا اعلان نتیجه تراکنش را بررسی کنید.",
  "در صورت مشاهده تراکنش مشکوک، با بانک خود تماس بگیرید.",
];

const faqs = [
  {
    question: "چه روش‌هایی برای پرداخت سفارش وجود دارد؟",
    answer:
      "روش‌های پرداخت فعال در فروشگاه در زمان ثبت سفارش نمایش داده می‌شوند. روش‌های موجود باید مطابق امکانات واقعی فروشگاه در این بخش معرفی شوند.",
  },
  {
    question: "اگر مبلغ از حسابم کسر شود اما سفارش ثبت نشود چه کنم؟",
    answer:
      "ابتدا وضعیت سفارش را در حساب کاربری بررسی کنید. اگر سفارش ثبت نشده یا وضعیت پرداخت نامشخص است، شماره سفارش و اطلاعات تراکنش را برای پشتیبانی ارسال کنید تا موضوع بررسی شود.",
  },
  {
    question: "آیا می‌توانم پس از ثبت سفارش آن را لغو کنم؟",
    answer:
      "امکان لغو سفارش به وضعیت پردازش و ارسال آن بستگی دارد. برای بررسی درخواست لغو، هرچه سریع‌تر با پشتیبانی تماس بگیرید.",
  },
  {
    question: "بازپرداخت وجه چگونه انجام می‌شود؟",
    answer:
      "در صورت تأیید بازپرداخت، وجه مطابق رویه مالی فروشگاه و ضوابط ارائه‌دهنده خدمات پرداخت بازگردانده می‌شود. جزئیات فرایند از طریق پشتیبانی اطلاع‌رسانی خواهد شد.",
  },
  {
    question: "آیا امکان پرداخت در محل وجود دارد؟",
    answer:
      "پرداخت در محل تنها در صورتی امکان‌پذیر است که این روش برای محدوده و سفارش شما در زمان ثبت سفارش فعال نمایش داده شود.",
  },
];

const relatedPages = [
  { title: "قوانین و مقررات", href: "/terms" },
  { title: "حریم خصوصی", href: "/privacy" },
  { title: "ارسال سفارش", href: "/shipping" },
  { title: "مرجوعی و تعویض", href: "/returns" },
];

const cardClass =
  "rounded-3xl border border-border bg-card transition-colors";

const iconBoxClass =
  "flex size-14 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400";

const sectionTitleClass =
  "text-3xl font-black text-slate-950 dark:text-slate-50 sm:text-4xl";

const descriptionClass =
  "text-sm leading-8 text-slate-600 dark:text-slate-400";

export default function PaymentPolicyPage() {
  return (
    <main
      id="top"
      dir="rtl"
      className="overflow-hidden bg-background text-foreground transition-colors"
    >
      {/* Hero */}
      <section className="relative overflow-hidden bg-rose-50 dark:bg-slate-950">
        <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-900/20" />

        <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/30 blur-3xl dark:bg-rose-800/20" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-4 py-2 text-sm font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
              <Wallet className="size-4" />
              پرداخت امن در KATSUMI
            </div>

            <h1 className="max-w-xl text-4xl font-black leading-normal tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              پرداخت آسان،
              <span className="text-rose-600 dark:text-rose-400">
                {" "}
                خرید مطمئن
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-9 text-slate-600 dark:text-slate-400 sm:text-lg">
              در این صفحه با روش‌های پرداخت، نکات امنیتی، پیگیری تراکنش‌ها و
              شرایط بازپرداخت وجه در فروشگاه KATSUMI آشنا می‌شوید.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 font-semibold text-white transition hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
              >
                پشتیبانی پرداخت
                <ArrowLeft className="size-4" />
              </Link>

              <Link
                href="/terms"
                className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500 dark:hover:text-rose-400"
              >
                قوانین فروشگاه
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="absolute size-72 rounded-full bg-rose-200/50 blur-2xl dark:bg-rose-900/30" />

            <div className="relative flex aspect-square w-full items-center justify-center rounded-[3rem] border border-white bg-white/70 shadow-xl shadow-rose-200/30 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/20">
              <div className="absolute inset-5 rounded-[2.5rem] border border-dashed border-rose-200 dark:border-rose-900" />

              <div className="flex flex-col items-center text-center">
                <div className="flex size-32 items-center justify-center rounded-[2rem] bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <CreditCard className="size-16" strokeWidth={1.5} />
                </div>

                <p className="mt-7 text-2xl font-black text-slate-900 dark:text-white">
                  KATSUMI
                </p>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  تجربه پرداخت ساده و مطمئن
                </p>
              </div>

              <div className="absolute right-5 top-8 flex size-12 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-lg dark:bg-slate-800 dark:text-rose-400">
                <LockKeyhole className="size-6" />
              </div>

              <div className="absolute bottom-8 left-5 flex size-12 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-lg dark:bg-slate-800 dark:text-rose-400">
                <BadgeCheck className="size-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment methods */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            PAYMENT METHODS
          </span>

          <h2 className={`mt-4 ${sectionTitleClass}`}>
            روش پرداخت سفارش
          </h2>

          <p className="mt-5 leading-9 text-slate-500 dark:text-slate-400">
            روش‌های فعال پرداخت در مرحله نهایی ثبت سفارش به شما نمایش داده
            می‌شوند.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.title}
                className={`${cardClass} p-7 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-100/50 dark:hover:border-rose-900 dark:hover:shadow-black/20`}
              >
                <div className={iconBoxClass}>
                  <Icon className="size-7" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {method.title}
                </h3>

                <p className={`mt-3 ${descriptionClass}`}>
                  {method.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment flow */}
      <section className="bg-slate-950 py-20 text-white dark:bg-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold text-rose-400">
              PAYMENT PROCESS
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              مراحل پرداخت سفارش
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              برای تکمیل خرید، مراحل زیر را دنبال کنید.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paymentSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-white/10 bg-white/4 p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-rose-500">
                      {step.number}
                    </span>

                    <div className="flex size-12 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-400">
                      <Icon className="size-6" />
                    </div>
                  </div>

                  <h3 className="mt-7 text-lg font-bold">{step.title}</h3>

                  <p className="mt-3 text-sm leading-8 text-slate-400">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
              PAYMENT SECURITY
            </span>

            <h2 className={`mt-4 leading-relaxed ${sectionTitleClass}`}>
              امنیت اطلاعات پرداخت شما اهمیت دارد
            </h2>

            <p className="mt-5 leading-9 text-slate-500 dark:text-slate-400">
              برای محافظت از اطلاعات بانکی خود، هنگام پرداخت به نکات امنیتی
              توجه کنید و فقط از مسیرهای رسمی پرداخت استفاده کنید.
            </p>

            <div className="mt-8 space-y-6">
              {securityItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className={iconBoxClass}>
                      <Icon className="size-6" />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>

                      <p className={`mt-2 ${descriptionClass}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 p-8 dark:bg-slate-900 sm:p-10">
            <div className="absolute -left-12 -top-12 size-48 rounded-full bg-rose-200/60 blur-2xl dark:bg-rose-900/30" />

            <div className="relative">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-sm dark:bg-slate-800 dark:text-rose-400">
                <ShieldCheck className="size-9" />
              </div>

              <h3 className="mt-8 text-2xl font-black text-slate-950 dark:text-white">
                چند نکته مهم امنیتی
              </h3>

              <ul className="mt-6 space-y-5">
                {securityTips.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 size-5 shrink-0 text-rose-600 dark:text-rose-400" />

                    <span className="text-sm leading-8 text-slate-700 dark:text-slate-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Failed payment */}
      <section className="bg-rose-50/60 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-[2rem] border border-rose-100 bg-white p-8 dark:border-slate-800 dark:bg-slate-950 sm:p-12">
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                <CircleAlert className="size-7" />
              </div>

              <div>
                <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                  FAILED PAYMENT
                </span>

                <h2 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
                  پرداخت ناموفق یا نامشخص
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-5 text-sm leading-9 text-slate-600 dark:text-slate-400">
              <p>
                گاهی ممکن است پس از انجام عملیات پرداخت، نتیجه تراکنش به
                دلایل فنی نامشخص باشد یا وضعیت سفارش بلافاصله به‌روزرسانی
                نشود.
              </p>

              <p>
                در چنین شرایطی، پیش از پرداخت مجدد، وضعیت سفارش و نتیجه
                تراکنش را بررسی کنید تا از پرداخت تکراری جلوگیری شود.
              </p>

              <p>
                اگر مبلغ از حساب شما کسر شده اما سفارش ثبت نشده است، اطلاعات
                تراکنش و شماره سفارش را برای پشتیبانی ارسال کنید.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 font-semibold text-white transition hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
            >
              پیگیری مشکل پرداخت
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Refund */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className={`${cardClass} p-8 sm:p-12`}>
          <div className="flex items-center gap-4">
            <div className={iconBoxClass}>
              <RefreshCcw className="size-7" />
            </div>

            <div>
              <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
                REFUND POLICY
              </span>

              <h2 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
                شرایط بازپرداخت وجه
              </h2>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-rose-50 p-6 dark:bg-rose-950/20">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <Banknote className="size-5 text-rose-600 dark:text-rose-400" />
                بازپرداخت سفارش لغوشده
              </div>

              <p className={`mt-3 ${descriptionClass}`}>
                در صورت تأیید لغو سفارش و استحقاق بازپرداخت، وجه مطابق
                رویه مالی فروشگاه به مشتری بازگردانده می‌شود.
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50 p-6 dark:bg-rose-950/20">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                <ReceiptText className="size-5 text-rose-600 dark:text-rose-400" />
                بازپرداخت کالای مرجوعی
              </div>

              <p className={`mt-3 ${descriptionClass}`}>
                بازپرداخت پس از بررسی درخواست مرجوعی و تأیید شرایط آن انجام
                می‌شود. جزئیات به مشتری اطلاع داده خواهد شد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            PAYMENT FAQ
          </span>

          <h2 className={`mt-4 ${sectionTitleClass}`}>
            سؤالات متداول پرداخت
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-card p-6 transition-colors open:border-rose-200 open:bg-rose-50/30 dark:open:border-rose-900 dark:open:bg-rose-950/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-800 dark:text-slate-100">
                {faq.question}

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 transition group-open:rotate-90 dark:bg-rose-500/10 dark:text-rose-400">
                  <ArrowLeft className="size-4" />
                </span>
              </summary>

              <p className="mt-5 border-t border-rose-100 pt-4 text-sm leading-8 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related links */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className={`${cardClass} p-8 sm:p-10`}>
          <h2 className="text-xl font-black text-slate-950 dark:text-white">
            صفحات مرتبط
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {relatedPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
              >
                {item.title}
                <ArrowRight className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950 px-7 py-14 text-center dark:bg-black sm:px-12">
          <div className="pointer-events-none absolute -left-20 -top-28 size-64 rounded-full bg-rose-600/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -right-20 size-64 rounded-full bg-rose-600/20 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/10 text-rose-400">
              <Headset className="size-7" />
            </div>

            <h2 className="mt-6 text-2xl font-black text-white sm:text-3xl">
              سؤالی درباره پرداخت دارید؟
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-slate-400">
              اگر در پرداخت یا پیگیری تراکنش خود با مشکلی مواجه شده‌اید،
              با تیم پشتیبانی KATSUMI ارتباط بگیرید.
            </p>

            <Link
              href="/contact-us"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-4 font-bold text-white transition hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-600"
            >
              تماس با پشتیبانی
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer navigation */}
      <div className="pb-8 text-center">
        <ScrollToTop />
      </div>
    </main>
  );
}
