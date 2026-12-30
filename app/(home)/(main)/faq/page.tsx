import type { Metadata } from "next";
import Link from "next/link";

import {
  Sparkles,
  ChevronDown,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCcw,
  UserRound,
  Headphones,
  ArrowLeft,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "سؤالات متداول | کاتسومی",
  description:
    "پاسخ سؤالات متداول درباره ثبت سفارش، پرداخت، ارسال، پیگیری سفارش و شرایط تعویض و مرجوعی در فروشگاه کاتسومی.",
  alternates: {
    canonical: "/faq",
  },
};

const faqCategories = [
  {
    id: "orders",
    title: "ثبت و پیگیری سفارش",
    description: "راهنمای خرید و مشاهده وضعیت سفارش",
    icon: ShoppingBag,
    faqs: [
      {
        question: "چطور می‌توانم سفارش خود را ثبت کنم؟",
        answer:
          "برای ثبت سفارش کافی است محصول موردنظر خود را انتخاب کنید، رنگ و سایز مناسب را مشخص کنید و آن را به سبد خرید اضافه کنید. سپس وارد سبد خرید شوید، اطلاعات ارسال را تکمیل کنید و مراحل پرداخت را انجام دهید.",
      },
      {
        question: "چطور از وضعیت سفارش خود مطلع شوم؟",
        answer:
          "پس از ورود به حساب کاربری، از بخش «سفارش‌های من» می‌توانید تمام سفارش‌های خود را مشاهده کنید. با انتخاب هر سفارش، جزئیات و آخرین وضعیت آن نمایش داده می‌شود.",
      },
      {
        question: "آیا بعد از ثبت سفارش می‌توانم آن را لغو کنم؟",
        answer:
          "امکان لغو سفارش به وضعیت پردازش و ارسال آن بستگی دارد. برای بررسی شرایط سفارش خود، در اسرع وقت با پشتیبانی کاتسومی تماس بگیرید.",
      },
      {
        question: "اگر سفارش من در حساب کاربری نمایش داده نشود چه کار کنم؟",
        answer:
          "ابتدا مطمئن شوید با همان حساب کاربری که سفارش را ثبت کرده‌اید وارد شده‌اید. در صورت نمایش ندادن سفارش، اطلاعات پرداخت و شماره سفارش خود را برای پشتیبانی ارسال کنید.",
      },
    ],
  },
  {
    id: "payment",
    title: "پرداخت و هزینه‌ها",
    description: "اطلاعات مربوط به پرداخت و تراکنش‌ها",
    icon: CreditCard,
    faqs: [
      {
        question: "چه روش‌هایی برای پرداخت وجود دارد؟",
        answer:
          "روش‌های پرداخت فعال هنگام نهایی کردن سفارش در صفحه پرداخت نمایش داده می‌شوند. می‌توانید از میان روش‌های در دسترس، گزینه مناسب را انتخاب کنید.",
      },
      {
        question: "اگر مبلغ از حسابم کسر شود اما سفارش ثبت نشود چه کنم؟",
        answer:
          "در برخی موارد ممکن است نتیجه تراکنش با تأخیر به فروشگاه اعلام شود. ابتدا وضعیت سفارش و پرداخت را در حساب کاربری بررسی کنید. اگر مبلغ کسر شده اما پرداخت تأیید نشده است، با ارائه شماره پیگیری تراکنش با پشتیبانی تماس بگیرید.",
      },
      {
        question: "آیا امکان پرداخت مجدد سفارش ناموفق وجود دارد؟",
        answer:
          "اگر سفارش هنوز در مهلت رزرو قرار داشته باشد، می‌توانید از صفحه جزئیات سفارش گزینه پرداخت مجدد را انتخاب کنید. در غیر این صورت برای بررسی وضعیت سفارش با پشتیبانی تماس بگیرید.",
      },
    ],
  },
  {
    id: "shipping",
    title: "ارسال و تحویل",
    description: "زمان و نحوه ارسال سفارش‌ها",
    icon: Truck,
    faqs: [
      {
        question: "سفارش‌ها چطور ارسال می‌شوند؟",
        answer:
          "سفارش‌ها از طریق روش‌های ارسال فعال فروشگاه به آدرس ثبت‌شده شما ارسال می‌شوند. روش ارسال و هزینه مربوط به آن هنگام ثبت سفارش قابل مشاهده است.",
      },
      {
        question: "چطور مرسوله خود را پیگیری کنم؟",
        answer:
          "پس از ارسال سفارش و ثبت کد رهگیری، می‌توانید از بخش سفارش‌های من و صفحه جزئیات سفارش، کد رهگیری مرسوله خود را مشاهده کنید.",
      },
      {
        question: "اگر هنگام تحویل در آدرس حضور نداشته باشم چه می‌شود؟",
        answer:
          "در این شرایط، نحوه تحویل مجدد به قوانین شرکت حمل‌ونقل بستگی دارد. برای اطلاع از وضعیت مرسوله می‌توانید از کد رهگیری استفاده کنید یا با پشتیبانی تماس بگیرید.",
      },
    ],
  },
  {
    id: "returns",
    title: "تعویض و مرجوعی",
    description: "راهنمای درخواست تعویض یا بازگشت کالا",
    icon: RefreshCcw,
    faqs: [
      {
        question: "آیا امکان تعویض یا مرجوع کردن کالا وجود دارد؟",
        answer:
          "درخواست تعویض یا مرجوعی مطابق شرایط و ضوابط فروشگاه بررسی می‌شود. پیش از ارسال کالا، لطفاً با پشتیبانی تماس بگیرید تا راهنمایی لازم درباره شرایط و مراحل انجام درخواست را دریافت کنید.",
      },
      {
        question: "برای درخواست تعویض یا مرجوعی چه اطلاعاتی لازم است؟",
        answer:
          "معمولاً شماره سفارش، مشخصات محصول و توضیح دلیل درخواست موردنیاز است. برای بررسی دقیق‌تر، تصاویر محصول نیز ممکن است درخواست شود.",
      },
      {
        question: "مبلغ سفارش مرجوع‌شده چه زمانی بازگردانده می‌شود؟",
        answer:
          "زمان بازگشت وجه به بررسی درخواست و فرایند پرداخت بستگی دارد. پس از تأیید مرجوعی، وضعیت بازگشت وجه از طریق پشتیبانی به شما اطلاع داده می‌شود.",
      },
    ],
  },
  {
    id: "account",
    title: "حساب کاربری",
    description: "مدیریت حساب و اطلاعات شخصی",
    icon: UserRound,
    faqs: [
      {
        question: "چطور اطلاعات حساب کاربری خود را تغییر دهم؟",
        answer:
          "پس از ورود به حساب کاربری، به بخش پروفایل مراجعه کنید. در این قسمت می‌توانید اطلاعات قابل ویرایش خود را مدیریت کنید.",
      },
      {
        question: "چطور آدرس جدیدی به حساب خود اضافه کنم؟",
        answer:
          "از بخش آدرس‌های من در حساب کاربری می‌توانید آدرس جدید ثبت کنید، آدرس‌های قبلی را ویرایش یا حذف کنید و آدرس پیش‌فرض خود را مشخص کنید.",
      },
      {
        question: "اگر رمز عبور خود را فراموش کنم چه کار کنم؟",
        answer:
          "از گزینه بازیابی رمز عبور در صفحه ورود استفاده کنید و مراحل نمایش داده‌شده را برای دسترسی مجدد به حساب خود دنبال کنید.",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((category) => category.faqs);

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-xl border border-border bg-background transition-colors open:border-rose-500/30 open:bg-rose-500/3">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold text-foreground marker:hidden sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="text-sm leading-7 sm:text-base">{question}</span>

        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition duration-200 group-open:rotate-180 group-open:bg-rose-500/10 group-open:text-rose-500">
          <ChevronDown className="size-4" />
        </span>
      </summary>

      <div className="px-4 pb-5 sm:px-5">
        <div className="border-t border-border pt-4">
          <p className="text-sm leading-8 text-muted-foreground">{answer}</p>
        </div>
      </div>
    </details>
  );
}

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main dir="rtl" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 px-6 py-14 dark:bg-slate-900 md:px-12 md:py-20 lg:px-20">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-slate-800/80 dark:text-rose-400">
              <Sparkles className="size-4" />
              مرکز راهنمای کاتسومی
            </span>

            <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              چطور می‌توانیم کمکتان کنیم؟
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300 md:text-base">
              پاسخ سؤالات خود درباره خرید، پرداخت، ارسال و خدمات پس از فروش
              کاتسومی را در این صفحه پیدا کنید.
            </p>

            <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-2xl border border-rose-200 bg-white/70 px-6 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
              <MessageCircle className="size-5 shrink-0 text-rose-600 dark:text-rose-400" />

              <p className="text-sm font-medium leading-7 text-slate-600 dark:text-slate-300">
                {allFaqs.length.toLocaleString("fa-IR")} پاسخ برای سؤالات متداول
                شما آماده کرده‌ایم.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-20">
        <div className="mb-10 text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            راهنمای خرید
          </span>

          <h2 className="mt-3 text-2xl font-black text-foreground md:text-3xl">
            سؤالات متداول
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            موضوع موردنظر خود را انتخاب کنید و پاسخ سؤالاتتان را بخوانید.
          </p>
        </div>

        {/* Category navigation */}
        <nav
          aria-label="دسته‌بندی سؤالات متداول"
          className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {faqCategories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                href={`#${category.id}`}
                className="group flex flex-col items-center rounded-2xl border border-border bg-card p-4 text-center transition hover:border-rose-500/40 hover:bg-rose-500/3"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground transition group-hover:bg-rose-500/10 group-hover:text-rose-500">
                  <Icon className="size-5" />
                </span>

                <span className="mt-3 text-xs font-bold text-foreground">
                  {category.title}
                </span>

                <span className="mt-1 text-[10px] text-muted-foreground">
                  {category.faqs.length.toLocaleString("fa-IR")} سؤال
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Questions */}
        <div className="space-y-12">
          {faqCategories.map((category) => {
            const Icon = category.icon;

            return (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-24 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
                    <Icon className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-black text-foreground md:text-lg">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {category.faqs.map((faq) => (
                    <FaqItem
                      key={faq.question}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-16 md:px-8 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-rose-500/20 bg-rose-500/4 p-6 sm:p-10">
          <div className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-rose-500/5 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-right">
            <div className="flex flex-col items-center gap-4 md:flex-row">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
                <Headphones className="size-7" />
              </div>

              <div>
                <h2 className="text-lg font-black text-foreground">
                  هنوز پاسخ سؤالتان را پیدا نکرده‌اید؟
                </h2>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  تیم پشتیبانی کاتسومی آماده راهنمایی و پاسخگویی به شماست.
                </p>
              </div>
            </div>

            <Link
              href="/contact-us"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700"
            >
              ارتباط با پشتیبانی
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
