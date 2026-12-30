
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Heart,
  Headset,
  ShieldCheck,
  Truck,
  Sparkles,
  Gem,
} from "lucide-react";

const benefits = [
  {
    icon: Gem,
    title: "کیفیت بالا",
    description: "انتخاب پارچه و متریال باکیفیت",
  },
  {
    icon: Truck,
    title: "ارسال سریع",
    description: "تحویل سفارش در کوتاه‌ترین زمان",
  },
  {
    icon: Headset,
    title: "پشتیبانی حرفه‌ای",
    description: "همیشه در کنار شما هستیم",
  },
  {
    icon: ShieldCheck,
    title: "خرید امن",
    description: "تجربه خرید آسان و مطمئن",
  },
];

const values = [
  "توجه به کیفیت و جزئیات",
  "طراحی مدرن و به‌روز",
  "احترام به سلیقه و انتخاب مشتری",
  "ایجاد تجربه خرید لذت‌بخش",
];

const sectionLabelClass =
  "text-sm font-bold text-rose-600 dark:text-rose-400";

const headingClass =
  "font-black leading-relaxed text-slate-900 dark:text-white";

const descriptionClass =
  "text-sm leading-9 text-muted-foreground md:text-base";

const imageCardClass =
  "overflow-hidden rounded-3xl border border-border";

export default function AboutUsPage() {
  return (
    <main dir="rtl" className="overflow-hidden bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 lg:pt-10">
        <div className="relative grid min-h-100 overflow-hidden rounded-[2rem] bg-rose-50 dark:bg-slate-900 md:grid-cols-2">
          <div className="relative order-2 min-h-70 md:order-1 md:min-h-112">
            <Image
              src="/img/about-us/katsumi-hero-woman.jpg"
              alt="استایل مدرن کاتسومی"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="relative z-10 order-1 flex flex-col justify-center px-6 py-12 md:order-2 md:px-10 lg:px-16">
            <span className="mb-5 w-fit rounded-full bg-rose-100 px-5 py-2 text-sm font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
              داستان کاتسومی
            </span>

            <h1 className="max-w-xl text-3xl font-black leading-[1.6] text-slate-900 dark:text-white md:text-4xl lg:text-5xl">
              کاتسومی، انتخابی خاص برای استایل خاص شما
            </h1>

            <div className="my-5 h-1 w-24 rounded-full bg-rose-500" />

            <p className="max-w-lg text-sm leading-8 text-slate-600 dark:text-slate-300 md:text-base">
              ما در کاتسومی به عشق به مد و پوشاک، تلاش می‌کنیم
              تا بهترین و خاص‌ترین لباس‌ها را با کیفیت بالا و
              طراحی مدرن به شما ارائه دهیم.
            </p>

            <Link
              href="/products"
              className="mt-8 flex w-fit items-center gap-3 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              مشاهده محصولات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 lg:py-24">
        <div className={imageCardClass}>
          <Image
            src="/img/about-us/katsumi-store-interior.jpg"
            alt="فروشگاه کاتسومی"
            width={1000}
            height={700}
            className="h-75 w-full object-cover md:h-107.5"
          />
        </div>

        <div className="space-y-6">
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-7 bg-rose-500" />
            <span className={sectionLabelClass}>داستان ما</span>
          </span>

          <h2 className={`text-2xl ${headingClass} md:text-3xl`}>
            از یک ایده ساده تا یک برند محبوب
          </h2>

          <p className={descriptionClass}>
            کاتسومی با یک ایده ساده آغاز شد؛ ایجاد فضایی
            برای افرادی که به استایل، کیفیت و زیبایی اهمیت
            می‌دهند. هدف ما ارائه لباس‌هایی است که در کنار
            طراحی جذاب، راحتی و کیفیت را نیز به همراه داشته باشند.
          </p>

          <p className={descriptionClass}>
            ما باور داریم استایل هر فرد بخشی از شخصیت اوست.
            به همین دلیل تلاش می‌کنیم انتخاب‌هایی متنوع و
            متناسب با سلیقه‌های مختلف ارائه دهیم.
          </p>

          <div className="flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400">
            <Heart className="size-5" />
            استایل شما، الهام‌بخش ماست.
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-rose-50/60 px-4 py-16 dark:bg-slate-900/60 md:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className={sectionLabelClass}>
              چرا کاتسومی؟
            </span>

            <h2 className={`mt-3 text-2xl md:text-3xl ${headingClass}`}>
              تجربه‌ای متفاوت از خرید
            </h2>

            <p className="mt-3 text-sm text-muted-foreground">
              رضایت شما مهم‌ترین اولویت ماست.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-border bg-card p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg dark:hover:border-rose-500/30 md:p-8"
                >
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white dark:bg-rose-500/10 dark:text-rose-400 dark:group-hover:bg-rose-600 dark:group-hover:text-white">
                    <Icon className="size-7" />
                  </div>

                  <h3 className="mt-5 font-bold text-slate-900 dark:text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs leading-7 text-muted-foreground md:text-sm">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 lg:py-24">
        <div className="order-2 space-y-6 md:order-1">
          <span className={sectionLabelClass}>
            ماموریت ما
          </span>

          <h2 className={`text-2xl md:text-3xl ${headingClass}`}>
            ارائه بهترین‌ها برای شما
          </h2>

          <p className={descriptionClass}>
            ما در کاتسومی متعهد هستیم تا با ارائه پوشاک
            باکیفیت، طراحی به‌روز و قیمت مناسب، تجربه‌ای
            متفاوت از خرید را برای شما فراهم کنیم.
          </p>

          <div className="space-y-4">
            {values.map((value) => (
              <div key={value} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                  <Sparkles className="size-3.5" />
                </span>

                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={imageCardClass + " order-1 md:order-2"}>
          <Image
            src="/img/about-us/katsumi-mens-fashion.jpg"
            alt="استایل مردانه کاتسومی"
            width={1000}
            height={600}
            className="h-75 w-full object-cover md:h-100"
          />
        </div>
      </section>

      {/* Team */}
      <section className="bg-rose-50/60 px-4 py-16 dark:bg-slate-900/60 md:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div className={imageCardClass}>
            <Image
              src="/img/about-us/katsumi-team.jpg"
              alt="تیم کاتسومی"
              width={1000}
              height={500}
              className="h-70 w-full object-cover md:h-87.5"
            />
          </div>

          <div className="space-y-5">
            <span className={sectionLabelClass}>
              تیم کاتسومی
            </span>

            <h2 className={`text-2xl md:text-3xl ${headingClass}`}>
              با عشق، برای استایل بهتر شما
            </h2>

            <p className={descriptionClass}>
              پشت هر انتخاب خوب، یک تیم پرانرژی و خلاق
              قرار دارد. ما با علاقه به دنیای مد و توجه
              به جزئیات تلاش می‌کنیم بهترین تجربه را برای
              مشتریان کاتسومی بسازیم.
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="rounded-xl border border-border bg-card px-5 py-3">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  خلاقیت
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  در طراحی و انتخاب
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card px-5 py-3">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  تعهد
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  به کیفیت و رضایت
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 dark:bg-slate-900">
          <Image
            src="/img/about-us/katsumi-clothing-cta.jpg"
            alt="مجموعه لباس‌های کاتسومی"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />

          <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center md:py-24">
            <Award className="size-12 text-rose-400" />

            <h2 className="mt-6 text-2xl font-black leading-relaxed text-white md:text-4xl">
              همین حالا استایل رویایی خود را بسازید!
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-8 text-white/70">
              با کاتسومی، انتخاب لباس دیگر فقط خرید نیست؛
              شروع یک تجربه متفاوت از استایل و زیبایی است.
            </p>

            <Link
              href="/products"
              className="mt-8 flex items-center gap-3 rounded-full bg-rose-600 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-rose-500"
            >
              مشاهده محصولات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
