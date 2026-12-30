
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCcw,
  ShieldCheck,
  AlertCircle,
  Scale,
} from "lucide-react";
import ScrollToTop from "@/app/components/ScrollToTop";

const sections = [
  {
    id: "general",
    title: "۱. شرایط عمومی استفاده",
    icon: FileText,
    content: [
      "استفاده از وب‌سایت کاتسومی به معنای مطالعه و پذیرش شرایط و قوانین مندرج در این صفحه است.",
      "کاربران موظف هستند هنگام استفاده از خدمات فروشگاه، اطلاعات صحیح و کامل خود را وارد کنند.",
      "کاتسومی می‌تواند در صورت نیاز، قوانین و مقررات خود را به‌روزرسانی کند. نسخه جدید از طریق همین صفحه در دسترس خواهد بود.",
    ],
  },
  {
    id: "orders",
    title: "۲. ثبت و تأیید سفارش",
    icon: ShoppingBag,
    content: [
      "ثبت سفارش در وب‌سایت به معنای ارسال درخواست خرید از سوی مشتری است.",
      "تأیید نهایی سفارش پس از تکمیل فرایند پرداخت و بررسی اطلاعات سفارش انجام می‌شود.",
      "مشتری موظف است پیش از نهایی کردن سفارش، مشخصات محصول، رنگ، سایز، تعداد و اطلاعات ارسال را بررسی کند.",
      "در صورت بروز مشکل در موجودی کالا یا اطلاعات سفارش، موضوع از طریق اطلاعات تماس ثبت‌شده به مشتری اطلاع داده خواهد شد.",
    ],
  },
  {
    id: "payment",
    title: "۳. قیمت‌گذاری و پرداخت",
    icon: CreditCard,
    content: [
      "قیمت محصولات در صفحه مربوط به هر محصول نمایش داده می‌شود.",
      "هزینه‌های جانبی مانند ارسال، در صورت وجود، پیش از نهایی شدن سفارش به مشتری اعلام می‌شوند.",
      "پرداخت سفارش باید از طریق روش‌های پرداخت فعال و اعلام‌شده در وب‌سایت انجام شود.",
      "در صورت ناموفق بودن پرداخت، سفارش تا زمان تأیید پرداخت نهایی نخواهد شد.",
    ],
  },
  {
    id: "shipping",
    title: "۴. ارسال و تحویل سفارش",
    icon: Truck,
    content: [
      "سفارش‌ها به نشانی ثبت‌شده توسط مشتری ارسال می‌شوند.",
      "مشتری مسئول وارد کردن نشانی، کد پستی و شماره تماس صحیح است.",
      "زمان و هزینه ارسال با توجه به روش انتخابی و شرایط شرکت حمل‌ونقل مشخص می‌شود.",
      "پس از تحویل سفارش به شرکت حمل‌ونقل، اطلاعات پیگیری در صورت پشتیبانی روش ارسال در اختیار مشتری قرار می‌گیرد.",
    ],
  },
  {
    id: "returns",
    title: "۵. تعویض و مرجوعی کالا",
    icon: RefreshCcw,
    content: [
      "درخواست تعویض یا مرجوعی باید مطابق شرایط اعلام‌شده در صفحه بازگشت و تعویض کالا ثبت شود.",
      "مشتری باید پیش از ارسال کالا، درخواست خود را از طریق راه‌های ارتباطی فروشگاه اعلام کند.",
      "وضعیت ظاهری کالا، بسته‌بندی و سایر شرایط اعلام‌شده برای پذیرش درخواست بررسی خواهند شد.",
      "جزئیات مربوط به مهلت درخواست، هزینه ارسال و شرایط بازپرداخت در صفحه بازگشت و تعویض کالا توضیح داده می‌شود.",
    ],
  },
  {
    id: "privacy",
    title: "۶. حفظ حریم خصوصی",
    icon: ShieldCheck,
    content: [
      "اطلاعاتی که مشتری هنگام ثبت سفارش یا ایجاد حساب کاربری وارد می‌کند، برای ارائه خدمات فروشگاه استفاده می‌شوند.",
      "کاتسومی برای حفاظت از اطلاعات کاربران اقدامات امنیتی متناسب با امکانات و زیرساخت خود را به کار می‌گیرد.",
      "جزئیات جمع‌آوری، استفاده و نگهداری اطلاعات در صفحه سیاست حریم خصوصی توضیح داده شده است.",
    ],
  },
  {
    id: "responsibility",
    title: "۷. مسئولیت کاربران",
    icon: AlertCircle,
    content: [
      "کاربران مسئول حفظ اطلاعات ورود و امنیت حساب کاربری خود هستند.",
      "استفاده از وب‌سایت برای فعالیت‌های غیرقانونی، ارسال اطلاعات نادرست یا ایجاد اختلال در عملکرد سایت مجاز نیست.",
      "محتوا، تصاویر و مطالب منتشرشده در وب‌سایت بدون اجازه کتبی صاحب اثر قابل استفاده تجاری یا بازنشر نیستند.",
    ],
  },
  {
    id: "changes",
    title: "۸. تغییرات قوانین",
    icon: Scale,
    content: [
      "ممکن است قوانین و شرایط استفاده از فروشگاه با توجه به تغییر خدمات یا الزامات قانونی اصلاح شوند.",
      "نسخه به‌روزشده قوانین از طریق همین صفحه منتشر می‌شود.",
      "ادامه استفاده از خدمات وب‌سایت پس از انتشار تغییرات، تابع شرایط و قوانین به‌روزشده خواهد بود.",
    ],
  },
];

const sectionIconClass =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400";

const sectionCardClass =
  "scroll-mt-28 rounded-3xl border border-border bg-card p-5 md:p-8";

const relatedLinkClass =
  "flex items-center justify-between rounded-xl border border-rose-100 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500 dark:hover:text-rose-400";

export default function TermsPage() {
  return (
    <main id="top" dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 px-6 py-14 dark:bg-slate-950 md:px-12 md:py-20">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-rose-200/50 blur-3xl dark:bg-rose-600/10" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-sm dark:bg-slate-900 dark:text-rose-400">
              <Scale className="size-8" />
            </div>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-slate-900/70 dark:text-rose-400">
              <FileText className="size-4" />
              قوانین و مقررات
            </span>

            <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              قوانین استفاده از فروشگاه کاتسومی
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300 md:text-base">
              هدف ما ایجاد تجربه‌ای شفاف، امن و لذت‌بخش از خرید آنلاین است.
              لطفاً پیش از استفاده از خدمات فروشگاه، قوانین و شرایط زیر را
              مطالعه کنید.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-rose-500" />
                شفافیت در خرید
              </span>
              <span className="size-1 rounded-full bg-rose-300" />
              <span>احترام به حقوق مشتری</span>
              <span className="size-1 rounded-full bg-rose-300" />
              <span>خدمات مسئولانه</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-14 md:px-8 lg:grid-cols-[260px_1fr] lg:py-20">
        {/* Table of contents */}
        <aside className="lg:sticky lg:top-24">
          <div className="rounded-3xl border border-border bg-card p-5">
            <h2 className="font-black text-slate-900 dark:text-white">
              فهرست مطالب
            </h2>

            <nav className="mt-5 space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{section.title}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Terms sections */}
        <div className="min-w-0 space-y-5">
          <div className="rounded-3xl border border-rose-100 bg-rose-50/60 p-5 dark:border-rose-500/15 dark:bg-rose-950/20 md:p-7">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 size-5 shrink-0 text-rose-600 dark:text-rose-400" />

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  قبل از خرید مطالعه کنید
                </h2>
                <p className="mt-2 text-sm leading-8 text-slate-600 dark:text-slate-300">
                  با ثبت سفارش در کاتسومی، لازم است شرایط مربوط به سفارش،
                  پرداخت، ارسال و تعویض کالا را مطالعه کرده باشید. برای اطلاعات
                  جزئی‌تر می‌توانید از لینک‌های مرتبط در انتهای این صفحه استفاده
                  کنید.
                </p>
              </div>
            </div>
          </div>

          {sections.map((section) => {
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

                  <h2 className="text-lg font-black text-slate-900 dark:text-white md:text-xl">
                    {section.title}
                  </h2>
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

          {/* Related links */}
          <div className="rounded-3xl border border-rose-100 bg-rose-50/60 p-5 dark:border-rose-500/15 dark:bg-rose-950/20 md:p-8">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              صفحات مرتبط
            </h2>

            <p className="mt-2 text-sm leading-8 text-muted-foreground">
              برای آشنایی بیشتر با شرایط خدمات فروشگاه، صفحات زیر را نیز مطالعه
              کنید.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href="/privacy" className={relatedLinkClass}>
                سیاست حریم خصوصی
                <ArrowLeft className="size-4" />
              </Link>

              <Link href="/shipping" className={relatedLinkClass}>
                شرایط ارسال سفارش
                <ArrowLeft className="size-4" />
              </Link>

              <Link href="/returns" className={relatedLinkClass}>
                بازگشت و تعویض کالا
                <ArrowLeft className="size-4" />
              </Link>

              <Link href="/contact-us" className={relatedLinkClass}>
                تماس با ما
                <ArrowLeft className="size-4" />
              </Link>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-slate-950 p-6 text-center dark:bg-black sm:flex-row sm:text-right md:p-8">
            <div>
              <h2 className="font-black text-white">
                درباره قوانین سؤالی دارید؟
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/60">
                تیم پشتیبانی کاتسومی آماده پاسخ‌گویی به شماست.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="flex shrink-0 items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-500"
            >
              تماس با ما
              <ArrowLeft className="size-4" />
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
            <span>فروشگاه KATSUMI</span>

            <ScrollToTop />
          </div>
        </div>
      </section>
    </main>
  );
}
