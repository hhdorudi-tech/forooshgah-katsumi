
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  PackageCheck,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";
import ScrollToTop from "@/app/components/ScrollToTop";

const returnSteps = [
  {
    number: "01",
    title: "ارتباط با پشتیبانی",
    description:
      "برای ثبت درخواست مرجوعی یا تعویض، از طریق صفحه تماس با ما با تیم KATSUMI ارتباط بگیرید.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "بررسی درخواست",
    description:
      "اطلاعات سفارش و دلیل درخواست بررسی می‌شود و شرایط انجام آن به شما اطلاع داده خواهد شد.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "ارسال کالا",
    description:
      "در صورت تأیید درخواست، روش و آدرس ارسال کالا برای شما اعلام خواهد شد.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "تکمیل فرایند",
    description:
      "پس از دریافت و بررسی کالا، مراحل تعویض یا بازپرداخت مطابق شرایط فروشگاه انجام می‌شود.",
    icon: RefreshCcw,
  },
];

const conditions = [
  {
    title: "وضعیت ظاهری کالا",
    description:
      "کالا باید در شرایط اولیه و بدون استفاده، شست‌وشو یا آسیب ناشی از استفاده مشتری باشد.",
    icon: ShieldCheck,
  },
  {
    title: "برچسب و بسته‌بندی",
    description:
      "در صورت امکان، برچسب‌ها، متعلقات و بسته‌بندی اصلی کالا را حفظ کنید.",
    icon: PackageCheck,
  },
  {
    title: "مغایرت یا آسیب",
    description:
      "اگر کالای دریافت‌شده با سفارش شما مغایرت دارد یا هنگام تحویل آسیب دیده است، موضوع را به پشتیبانی اطلاع دهید.",
    icon: XCircle,
  },
];

const faqs = [
  {
    question: "چطور می‌توانم درخواست مرجوعی ثبت کنم؟",
    answer:
      "از طریق صفحه تماس با ما، شماره سفارش و دلیل درخواست خود را برای پشتیبانی ارسال کنید. پس از بررسی، مراحل بعدی به شما اعلام خواهد شد.",
  },
  {
    question: "آیا امکان تعویض سایز لباس وجود دارد؟",
    answer:
      "درخواست تعویض سایز با توجه به موجودی کالا و شرایط تعویض فروشگاه قابل بررسی است. پیش از ارسال کالا با پشتیبانی هماهنگ کنید.",
  },
  {
    question: "اگر کالای اشتباه دریافت کنم چه کاری باید انجام دهم؟",
    answer:
      "در صورت دریافت کالای اشتباه یا مغایر با سفارش، موضوع را همراه با شماره سفارش به پشتیبانی اطلاع دهید تا درخواست شما بررسی شود.",
  },
  {
    question: "هزینه ارسال کالای مرجوعی بر عهده چه کسی است؟",
    answer:
      "مسئولیت هزینه ارسال مجدد باید بر اساس علت مرجوعی و شرایط نهایی فروشگاه تعیین شود. پیش از ارسال کالا، این موضوع را با پشتیبانی هماهنگ کنید.",
  },
  {
    question: "بازپرداخت وجه چه زمانی انجام می‌شود؟",
    answer:
      "پس از دریافت و بررسی کالای مرجوعی، وضعیت بازپرداخت و زمان تقریبی آن از طریق پشتیبانی به شما اطلاع داده خواهد شد.",
  },
];

const iconBoxClass =
  "flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400";

const rosePanelClass =
  "rounded-[2rem] bg-rose-50 p-8 dark:bg-rose-950/20 sm:p-10";

const relatedLinkClass =
  "inline-flex items-center gap-2 rounded-full bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20";

export default function ReturnsPage() {
  return (
    <main id="top" dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-rose-50 dark:bg-slate-950">
        <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-600/10" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 size-72 rounded-full bg-rose-200/30 blur-3xl dark:bg-rose-600/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-4 py-2 text-sm font-medium text-rose-700 dark:border-rose-500/20 dark:bg-slate-900/70 dark:text-rose-300">
              <RefreshCcw className="size-4" />
              خدمات پس از خرید KATSUMI
            </div>

            <h1 className="max-w-xl text-4xl font-black leading-normal tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              خرید مطمئن،
              <span className="text-rose-600 dark:text-rose-400">
                {" "}تجربه‌ای آسوده
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-9 text-slate-600 dark:text-slate-300 sm:text-lg">
              رضایت شما برای ما اهمیت دارد. در این صفحه با شرایط و مراحل
              درخواست مرجوعی، تعویض کالا و بازپرداخت وجه آشنا می‌شوید.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 font-semibold text-white transition hover:bg-rose-700"
              >
                ثبت درخواست
                <ArrowLeft className="size-4" />
              </Link>

              <Link
                href="/shipping"
                className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500 dark:hover:text-rose-400"
              >
                قوانین ارسال
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="absolute size-72 rounded-full bg-rose-200/50 blur-2xl dark:bg-rose-600/10" />

            <div className="relative flex aspect-square w-full items-center justify-center rounded-[3rem] border border-white bg-white/70 shadow-xl shadow-rose-200/30 dark:border-slate-700 dark:bg-slate-900/80 dark:shadow-black/20">
              <div className="absolute inset-5 rounded-[2.5rem] border border-dashed border-rose-200 dark:border-rose-500/20" />

              <div className="flex flex-col items-center text-center">
                <div className="flex size-32 items-center justify-center rounded-[2rem] bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <RefreshCcw className="size-16" strokeWidth={1.5} />
                </div>

                <p className="mt-7 text-2xl font-black text-slate-900 dark:text-white">
                  KATSUMI
                </p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  همراه شما حتی پس از خرید
                </p>
              </div>

              <div className="absolute right-5 top-8 flex size-12 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-lg dark:bg-slate-800 dark:text-rose-400">
                <PackageCheck className="size-6" />
              </div>

              <div className="absolute bottom-8 left-5 flex size-12 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-lg dark:bg-slate-800 dark:text-rose-400">
                <ShieldCheck className="size-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            RETURN & EXCHANGE POLICY
          </span>

          <h2 className="mt-4 text-3xl font-black text-slate-950 dark:text-white sm:text-4xl">
            قبل از ثبت درخواست، این موارد را بخوانید
          </h2>

          <p className="mt-5 leading-9 text-slate-500 dark:text-slate-400">
            برای اینکه درخواست شما سریع‌تر بررسی شود، بهتر است شرایط کالا و
            اطلاعات سفارش را پیش از تماس با پشتیبانی آماده کنید.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {conditions.map((condition) => {
            const Icon = condition.icon;

            return (
              <div
                key={condition.title}
                className="rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-100/50 dark:hover:border-rose-500/30 dark:hover:shadow-rose-950/20"
              >
                <div className={iconBoxClass}>
                  <Icon className="size-7" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-white">
                  {condition.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-slate-500 dark:text-slate-400">
                  {condition.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-950 py-20 text-white dark:bg-black">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold text-rose-400">
              HOW IT WORKS
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              مراحل مرجوعی و تعویض کالا
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              فرایند درخواست شما در چهار مرحله ساده قابل پیگیری است.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {returnSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-white/10 bg-white/4 p-7"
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

      {/* Important notes */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className={rosePanelClass}>
            <div className={iconBoxClass}>
              <Clock3 className="size-7" />
            </div>

            <h2 className="mt-6 text-2xl font-black text-slate-950 dark:text-white">
              مهلت ثبت درخواست
            </h2>

            <p className="mt-4 leading-9 text-slate-600 dark:text-slate-300">
              درخواست مرجوعی باید در بازه زمانی مشخص‌شده توسط فروشگاه ثبت
              شود. لطفاً پیش از انتشار این صفحه، مهلت دقیق ثبت درخواست را
              در این بخش درج کنید و آن را در اختیار مشتریان قرار دهید.
            </p>

            <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-5 dark:border-rose-500/20 dark:bg-slate-900">
              <p className="text-sm font-bold text-rose-700 dark:text-rose-400">
                مهلت مجاز مرجوعی
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                نیازمند تعیین توسط مدیریت فروشگاه
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-10">
            <div className={iconBoxClass}>
              <Truck className="size-7" />
            </div>

            <h2 className="mt-6 text-2xl font-black text-slate-950 dark:text-white">
              هزینه ارسال مرجوعی
            </h2>

            <p className="mt-4 leading-9 text-slate-500 dark:text-slate-400">
              نحوه پرداخت هزینه ارسال کالای مرجوعی با توجه به دلیل درخواست
              متفاوت است. شرایط مربوط به هزینه ارسال باید پیش از ثبت سفارش
              به‌صورت شفاف در اختیار مشتری قرار بگیرد.
            </p>

            <div className="mt-6 rounded-2xl bg-rose-50 p-5 dark:bg-rose-500/5">
              <p className="text-sm font-bold text-rose-700 dark:text-rose-400">
                نکته مهم
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                قبل از ارسال کالا، حتماً روش ارسال و مسئولیت هزینه آن را با
                پشتیبانی هماهنگ کنید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Refund */}
      <section className="bg-rose-50/60 py-16 dark:bg-slate-950/60">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm dark:border-rose-500/15 dark:bg-slate-900 dark:shadow-black/20 sm:p-12">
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

            <div className="mt-8 space-y-5 text-sm leading-9 text-slate-600 dark:text-slate-300">
              <p>
                در صورتی که درخواست مرجوعی شما تأیید شود، پس از دریافت و
                بررسی کالا، فرایند بازپرداخت مطابق روش پرداخت و رویه مالی
                فروشگاه انجام خواهد شد.
              </p>

              <p>
                مبلغ قابل بازپرداخت و روش و زمان انجام آن، پس از بررسی
                درخواست به شما اطلاع داده می‌شود.
              </p>

              <p>
                اگر پرداخت سفارش از طریق درگاه بانکی انجام شده باشد، نحوه
                بازگشت وجه باید مطابق فرایند پرداخت و ضوابط ارائه‌دهنده
                خدمات پرداخت فروشگاه تعیین شود.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <div className="text-center">
          <span className="text-sm font-bold text-rose-600 dark:text-rose-400">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">
            سؤالات متداول مرجوعی
          </h2>

          <p className="mt-4 text-sm leading-8 text-slate-500 dark:text-slate-400">
            پاسخ پرسش‌های رایج درباره تعویض، مرجوعی و بازپرداخت سفارش‌ها
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-card p-6 transition open:border-rose-200 open:bg-rose-50/30 dark:open:border-rose-500/30 dark:open:bg-rose-500/5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-800 dark:text-slate-100">
                {faq.question}

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 transition group-open:rotate-90 dark:bg-rose-500/10 dark:text-rose-400">
                  <ArrowLeft className="size-4" />
                </span>
              </summary>

              <p className="mt-5 border-t border-rose-100 pt-4 text-sm leading-8 text-slate-500 dark:border-rose-500/15 dark:text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related policies */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="rounded-[2rem] border border-border p-8 sm:p-10">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">
            سایر قوانین فروشگاه
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { title: "قوانین و مقررات", href: "/terms" },
              { title: "حریم خصوصی", href: "/privacy" },
              { title: "قوانین ارسال", href: "/shipping" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={relatedLinkClass}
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
              <ShoppingBag className="size-7" />
            </div>

            <h2 className="mt-6 text-2xl font-black text-white sm:text-3xl">
              برای ثبت درخواست به کمک نیاز دارید؟
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-slate-400">
              تیم پشتیبانی KATSUMI آماده پاسخ‌گویی به سؤالات شما درباره
              سفارش، تعویض و مرجوعی کالا است.
            </p>

            <Link
              href="/contact-us"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-4 font-bold text-white transition hover:bg-rose-700"
            >
              ارتباط با پشتیبانی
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
