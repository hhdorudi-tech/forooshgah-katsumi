
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Database,
  Cookie,
  CreditCard,
  Eye,
  Share2,
  UserCheck,
  Mail,
  FileText,
  AlertCircle,
  Trash2,
  ArrowUp,
} from "lucide-react";
import ScrollToTop from "@/app/components/ScrollToTop";

const sections = [
  {
    id: "introduction",
    title: "۱. مقدمه",
    icon: ShieldCheck,
    content: [
      "حفظ حریم خصوصی و اطلاعات شخصی مشتریان برای فروشگاه KATSUMI اهمیت زیادی دارد.",
      "این صفحه توضیح می‌دهد هنگام استفاده از وب‌سایت، چه اطلاعاتی ممکن است جمع‌آوری شوند، چگونه مورد استفاده قرار می‌گیرند و چه اقداماتی برای محافظت از آن‌ها انجام می‌شود.",
      "استفاده از وب‌سایت به معنای آگاهی از سیاست‌های حریم خصوصی اعلام‌شده در این صفحه است.",
    ],
  },
  {
    id: "information",
    title: "۲. اطلاعاتی که جمع‌آوری می‌کنیم",
    icon: Database,
    content: [
      "اطلاعات هویتی مانند نام و نام خانوادگی، در صورت ثبت‌نام یا ثبت سفارش.",
      "اطلاعات تماس مانند شماره تلفن، نشانی ایمیل و اطلاعات موردنیاز برای ارسال سفارش.",
      "اطلاعات سفارش شامل محصولات خریداری‌شده، سایز، رنگ، تعداد و سوابق سفارش.",
      "اطلاعاتی که هنگام ارسال پیام یا درخواست پشتیبانی در اختیار ما قرار می‌دهید.",
      "اطلاعات فنی مانند نوع مرورگر، دستگاه و داده‌های مربوط به نحوه استفاده از وب‌سایت، در صورت فعال بودن ابزارهای تحلیل.",
    ],
  },
  {
    id: "usage",
    title: "۳. نحوه استفاده از اطلاعات",
    icon: UserRound,
    content: [
      "ایجاد و مدیریت حساب کاربری مشتریان.",
      "ثبت، پردازش و پیگیری سفارش‌ها.",
      "ارسال اطلاعات مربوط به وضعیت سفارش و خدمات پس از فروش.",
      "پاسخ‌گویی به سؤالات، درخواست‌ها و پیام‌های مشتریان.",
      "بهبود عملکرد وب‌سایت، کیفیت خدمات و تجربه خرید.",
      "جلوگیری از فعالیت‌های غیرمجاز و حفظ امنیت فروشگاه.",
    ],
  },
  {
    id: "payments",
    title: "۴. اطلاعات پرداخت",
    icon: CreditCard,
    content: [
      "پرداخت‌های آنلاین از طریق درگاه یا سرویس پرداخت فعال فروشگاه انجام می‌شوند.",
      "اطلاعات حساس کارت بانکی باید در محیط امن درگاه پرداخت وارد شود.",
      "فروشگاه فقط اطلاعات موردنیاز برای بررسی وضعیت پرداخت و مدیریت سفارش را نگهداری می‌کند.",
      "نحوه پردازش اطلاعات پرداخت تابع سیاست‌های ارائه‌دهنده درگاه پرداخت نیز خواهد بود.",
    ],
  },
  {
    id: "cookies",
    title: "۵. کوکی‌ها و فناوری‌های مشابه",
    icon: Cookie,
    content: [
      "ممکن است وب‌سایت برای حفظ وضعیت ورود، مدیریت سبد خرید و بهبود تجربه کاربری از کوکی‌ها استفاده کند.",
      "در صورت فعال بودن ابزارهای تحلیل یا تبلیغات، ممکن است کوکی‌های مربوط به آن سرویس‌ها نیز استفاده شوند.",
      "کاربران می‌توانند از طریق تنظیمات مرورگر خود، کوکی‌ها را مدیریت یا محدود کنند.",
      "غیرفعال کردن برخی کوکی‌ها ممکن است باعث اختلال در عملکرد بخش‌هایی از وب‌سایت شود.",
    ],
  },
  {
    id: "sharing",
    title: "۶. اشتراک‌گذاری اطلاعات",
    icon: Share2,
    content: [
      "اطلاعات لازم برای ارسال سفارش ممکن است در اختیار شرکت حمل‌ونقل قرار گیرد.",
      "اطلاعات ضروری پرداخت ممکن است توسط ارائه‌دهنده درگاه پرداخت پردازش شود.",
      "در صورت استفاده از سرویس‌های فنی، میزبانی یا پشتیبانی، داده‌های لازم ممکن است مطابق قرارداد و سطح دسترسی آن سرویس‌ها پردازش شوند.",
      "اطلاعات شخصی کاربران برای فروش یا بازاریابی مستقل در اختیار اشخاص ثالث قرار نخواهد گرفت، مگر با رضایت کاربر یا در مواردی که قانون الزام کند.",
    ],
  },
  {
    id: "security",
    title: "۷. امنیت اطلاعات",
    icon: LockKeyhole,
    content: [
      "برای حفاظت از اطلاعات کاربران، اقدامات فنی و مدیریتی متناسب با امکانات و زیرساخت فروشگاه در نظر گرفته می‌شود.",
      "دسترسی به اطلاعات مشتریان باید به افراد یا سرویس‌هایی محدود شود که برای ارائه خدمات به آن اطلاعات نیاز دارند.",
      "با وجود تلاش برای حفاظت از اطلاعات، هیچ روش انتقال یا نگهداری داده در اینترنت امنیت مطلق را تضمین نمی‌کند.",
      "کاربران نیز باید در حفظ رمز عبور و اطلاعات ورود حساب خود دقت کنند.",
    ],
  },
  {
    id: "retention",
    title: "۸. مدت نگهداری اطلاعات",
    icon: Database,
    content: [
      "اطلاعات کاربران تا زمانی که برای ارائه خدمات، مدیریت سفارش‌ها، پشتیبانی و انجام تعهدات قانونی لازم باشد نگهداری می‌شوند.",
      "پس از پایان نیاز عملیاتی یا قانونی، اطلاعات مطابق سیاست‌های نگهداری و حذف داده‌های فروشگاه تعیین تکلیف خواهند شد.",
      "ممکن است برخی سوابق مالی و سفارش‌ها به دلیل الزامات قانونی برای مدت مشخصی نگهداری شوند.",
    ],
  },
  {
    id: "rights",
    title: "۹. حقوق کاربران",
    icon: UserCheck,
    content: [
      "کاربران می‌توانند درباره اطلاعات شخصی ثبت‌شده خود درخواست راهنمایی یا بررسی ارائه کنند.",
      "در صورت امکان و با رعایت الزامات قانونی، کاربران می‌توانند درخواست اصلاح اطلاعات نادرست خود را ثبت کنند.",
      "درخواست حذف اطلاعات در مواردی که نگهداری آن‌ها الزام قانونی یا عملیاتی ندارد، قابل بررسی خواهد بود.",
      "برای ثبت درخواست‌های مربوط به اطلاعات شخصی می‌توانید از صفحه تماس با ما استفاده کنید.",
    ],
  },
  {
    id: "changes",
    title: "۱۰. تغییرات سیاست حریم خصوصی",
    icon: FileText,
    content: [
      "ممکن است این سیاست در اثر تغییر خدمات، زیرساخت‌ها یا الزامات قانونی به‌روزرسانی شود.",
      "نسخه جدید از طریق همین صفحه منتشر خواهد شد.",
      "توصیه می‌کنیم کاربران برای اطلاع از تغییرات احتمالی، این صفحه را به‌صورت دوره‌ای بررسی کنند.",
    ],
  },
];

const rosePanelClass =
  "rounded-3xl border border-rose-200/70 bg-rose-50/60 dark:border-rose-500/15 dark:bg-rose-500/5";

const iconBoxClass =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400";

const relatedLinkClass =
  "flex items-center justify-between rounded-xl border border-rose-100 bg-white p-4 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-rose-500/40 dark:hover:text-rose-400";

export default function PrivacyPage() {
  return (
    <main id="top" dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-rose-50 px-6 py-14 dark:bg-slate-900 md:px-12 md:py-20">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-rose-200/50 blur-3xl dark:bg-rose-600/10" />
          <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-sm dark:bg-slate-800 dark:text-rose-400">
              <ShieldCheck className="size-8" />
            </div>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-slate-800/80 dark:text-rose-400">
              <LockKeyhole className="size-4" />
              حریم خصوصی کاربران
            </span>

            <h1 className="mt-6 text-3xl font-black leading-[1.7] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              حریم خصوصی شما برای ما مهم است
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-slate-600 dark:text-slate-300 md:text-base">
              در کاتسومی تلاش می‌کنیم اطلاعات شخصی شما را با
              مسئولیت‌پذیری مدیریت کنیم. در این صفحه با نحوه
              جمع‌آوری، استفاده و محافظت از اطلاعاتتان آشنا می‌شوید.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                <LockKeyhole className="size-4 text-rose-500" />
                محافظت از اطلاعات
              </span>

              <span className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                <Eye className="size-4 text-rose-500" />
                شفافیت در استفاده
              </span>

              <span className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                <UserCheck className="size-4 text-rose-500" />
                احترام به کاربران
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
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

        {/* Policy content */}
        <div className="min-w-0 space-y-5">
          {/* Notice */}
          <div className={`${rosePanelClass} p-5 md:p-7`}>
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 size-5 shrink-0 text-rose-600 dark:text-rose-400" />

              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">
                  تعهد ما به حریم خصوصی شما
                </h2>

                <p className="mt-2 text-sm leading-8 text-slate-600 dark:text-slate-300">
                  ما اطلاعات مشتریان را فقط در چارچوب اهداف مشخص
                  خدمات فروشگاه و مطابق الزامات قابل اعمال پردازش
                  می‌کنیم. اطلاعات پرداخت، سفارش و تماس شما باید
                  با دقت و سطح دسترسی مناسب مدیریت شوند.
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-3xl border border-border bg-card p-5 md:p-8"
              >
                <div className="flex items-center gap-4">
                  <div className={iconBoxClass}>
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

          {/* User data request */}
          <div className={`${rosePanelClass} p-5 md:p-8`}>
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-rose-600 dark:bg-slate-800 dark:text-rose-400">
                <Trash2 className="size-6" />
              </div>

              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  درخواست بررسی یا حذف اطلاعات
                </h2>

                <p className="mt-3 text-sm leading-8 text-muted-foreground">
                  اگر قصد اصلاح یا درخواست حذف اطلاعات شخصی خود
                  را دارید، می‌توانید با تیم پشتیبانی کاتسومی
                  ارتباط برقرار کنید. درخواست شما با در نظر گرفتن
                  الزامات قانونی و سوابق موردنیاز بررسی خواهد شد.
                </p>

                <Link
                  href="/contact-us"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
                >
                  ثبت درخواست
                  <ArrowLeft className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related pages */}
          <div className={`${rosePanelClass} p-5 md:p-8`}>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              صفحات مرتبط
            </h2>

            <p className="mt-2 text-sm leading-8 text-muted-foreground">
              برای آشنایی بیشتر با شرایط استفاده از خدمات کاتسومی،
              صفحات زیر را نیز مطالعه کنید.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link href="/terms" className={relatedLinkClass}>
                قوانین و مقررات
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
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-slate-950 p-6 text-center dark:bg-slate-900 sm:flex-row sm:text-right md:p-8">
            <div>
              <h2 className="font-black text-white">
                سؤالی درباره اطلاعات شخصی خود دارید؟
              </h2>

              <p className="mt-2 text-sm leading-7 text-white/60">
                برای دریافت راهنمایی با ما در ارتباط باشید.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="flex shrink-0 items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-500"
            >
              تماس با ما
              <Mail className="size-4" />
            </Link>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
            <span>فروشگاه KATSUMI</span>
            <ScrollToTop />
          </div>
        </div>
      </section>
    </main>
  );
}
