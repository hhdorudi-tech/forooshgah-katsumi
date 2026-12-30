import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Clock,
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShoppingBag,
  University,
} from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    title: "تماس تلفنی",
    description: "برای دریافت راهنمایی با ما تماس بگیرید.",
    value: "شماره تماس خود را وارد کنید",
  },
  {
    icon: Mail,
    title: "ایمیل",
    description: "برای درخواست‌های خود به ما ایمیل بزنید.",
    value: "آدرس ایمیل خود را وارد کنید",
  },
  {
    icon: University,
    title: "اینستاگرام",
    description: "ما را در شبکه‌های اجتماعی دنبال کنید.",
    value: "صفحه اینستاگرام کاتسومی",
  },
];

const inputClassName =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10";

const labelClassName = "text-sm font-semibold text-foreground";

const infoIconClassName =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm dark:bg-slate-800 dark:text-rose-400";

export default function ContactUsPage() {
  return (
    <main id="top" dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 px-6 py-14 dark:bg-slate-900 md:px-12 md:py-20 lg:px-20">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-slate-800/80 dark:text-rose-400">
              <MessageCircle className="size-4" />
              ارتباط با کاتسومی
            </span>

            <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              ما همیشه آماده شنیدن صدای شما هستیم
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300 md:text-base">
              سؤال، پیشنهاد یا انتقادی دارید؟ خوشحال می‌شویم با ما در ارتباط
              باشید. تیم کاتسومی برای پاسخ‌گویی و راهنمایی شما در کنار شماست.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#contact-form"
                className="flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                ارسال پیام
                <ArrowLeft className="size-4" />
              </a>

              <Link
                href="/products"
                className="flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-3.5 text-sm font-bold text-rose-600 transition hover:bg-rose-100 dark:border-slate-700 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-slate-700"
              >
                مشاهده محصولات
                <ShoppingBag className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 lg:py-20">
        <div className="mb-10 text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            راه‌های ارتباطی
          </span>

          <h2 className="mt-3 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            از هر راهی که راحت‌ترید با ما در ارتباط باشید
          </h2>

          <p className="mt-4 text-sm leading-8 text-muted-foreground">
            ما برای شنیدن نظرات و پاسخ‌گویی به سؤالات شما آماده‌ایم.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {contactMethods.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.title}
                className="group rounded-3xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg dark:hover:border-rose-500/30 md:p-8"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white dark:bg-rose-500/10 dark:text-rose-400 dark:group-hover:bg-rose-600 dark:group-hover:text-white">
                  <Icon className="size-6" />
                </div>

                <h3 className="mt-6 font-bold text-slate-900 dark:text-white">
                  {method.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {method.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-5">
                  <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                    {method.value}
                  </span>

                  <ArrowUpLeft className="size-4 text-rose-500 transition group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="bg-rose-50/60 px-4 py-16 dark:bg-slate-900/60 md:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Form Description */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-rose-600 dark:text-rose-400">
              <span className="h-0.5 w-7 bg-rose-500" />
              ارسال پیام
            </span>

            <h2 className="text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl">
              دوست داریم از شما بشنویم!
            </h2>

            <p className="text-sm leading-9 text-muted-foreground md:text-base">
              اگر درباره محصولات، سفارش‌ها یا خدمات کاتسومی سؤالی دارید، فرم
              مقابل را تکمیل کنید. پیام شما برای بررسی به تیم ما ارسال خواهد شد.
            </p>

            <div className="space-y-5 pt-3">
              <div className="flex items-start gap-4">
                <div className={infoIconClassName}>
                  <Headset className="size-5" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    پشتیبانی مشتریان
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    برای دریافت راهنمایی خرید و پیگیری سفارش‌ها با تیم پشتیبانی
                    در ارتباط باشید.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={infoIconClassName}>
                  <Clock className="size-5" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    زمان پاسخ‌گویی
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    پیام‌های شما در اولین فرصت توسط تیم کاتسومی بررسی خواهند شد.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className={infoIconClassName}>
                  <MapPin className="size-5" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    همراه شما هستیم
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    هدف ما ایجاد تجربه‌ای راحت و لذت‌بخش از خرید برای شماست.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-border bg-card p-5 shadow-sm md:p-8 lg:p-10">
            <div className="mb-8">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                فرم تماس با ما
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                لطفاً اطلاعات خود را وارد کنید.
              </p>
            </div>

            <form action="/api/contact" method="POST" className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className={labelClassName}>
                    نام و نام خانوادگی
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="نام خود را وارد کنید"
                    required
                    minLength={3}
                    autoComplete="name"
                    className={inputClassName}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className={labelClassName}>
                    شماره تماس
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="09123456789"
                    required
                    autoComplete="tel"
                    dir="ltr"
                    className={`${inputClassName} text-left`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className={labelClassName}>
                  ایمیل
                  <span className="mr-1 text-xs font-normal text-muted-foreground">
                    (اختیاری)
                  </span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  autoComplete="email"
                  dir="ltr"
                  className={`${inputClassName} text-left`}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className={labelClassName}>
                  موضوع پیام
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className={`${inputClassName} appearance-none`}
                >
                  <option value="" disabled>
                    موضوع پیام خود را انتخاب کنید
                  </option>
                  <option value="order">پیگیری سفارش</option>
                  <option value="product">سؤال درباره محصولات</option>
                  <option value="shipping">ارسال و تحویل سفارش</option>
                  <option value="return">تعویض و مرجوعی</option>
                  <option value="suggestion">پیشنهاد و انتقاد</option>
                  <option value="other">سایر موارد</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className={labelClassName}>
                  متن پیام
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  minLength={10}
                  placeholder="پیام خود را اینجا بنویسید..."
                  className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-8 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10"
                />
              </div>

              <button
                type="submit"
                className="flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-rose-600 px-6 text-sm font-bold text-white transition hover:bg-rose-700 active:scale-[0.99]"
              >
                ارسال پیام
                <Send className="size-4" />
              </button>

              <p className="text-center text-xs leading-6 text-muted-foreground">
                اطلاعات شما صرفاً برای پاسخ‌گویی به درخواستتان استفاده خواهد شد.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
