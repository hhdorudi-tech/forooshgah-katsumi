import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  CreditCard,
  Package,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

import { getAdminDashboardData } from "@/actions/admin/admin-dashboard";
import { connection } from "next/server";
import { formatPrice } from "@/lib/utils";

const LOW_STOCK_THRESHOLD = 5;

const orderStatusLabels: Record<string, string> = {
  PENDING: "در انتظار تأیید",
  CONFIRMED: "تأیید شده",
  PROCESSING: "در حال آماده‌سازی",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل داده شده",
  CANCELLED: "لغو شده",
};

const paymentStatusLabels: Record<string, string> = {
  PENDING: "در انتظار پرداخت",
  PAID: "پرداخت موفق",
  FAILED: "پرداخت ناموفق",
  REFUNDED: "مسترد شده",
};

const statusStyles: Record<string, string> = {
  PENDING:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  CONFIRMED: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  PROCESSING:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
  SHIPPED:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400",
  DELIVERED:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  CANCELLED: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
};

const paymentStyles: Record<string, string> = {
  PENDING:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  PAID: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  FAILED: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
  REFUNDED:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
};


function formatNumber(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

function SectionTitle({
  title,
  description,
  href,
  linkText = "مشاهده همه",
}: {
  title: string;
  description?: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="font-bold">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
        >
          {linkText}
          <ArrowLeft className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-3 truncate text-xl font-bold tabular-nums sm:text-2xl">
            {value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon className="size-5" />
        </div>
      </div>
    </div>
  );
}

function SalesChart({
  data,
}: {
  data: {
    label: string;
    revenue: number;
    orders: number;
    paidOrders: number;
  }[];
}) {
  const width = 700;
  const height = 230;
  const paddingX = 30;
  const paddingY = 20;

  const maxValue = Math.max(...data.map((item) => item.revenue), 1);

  const points = data.map((item, index) => {
    const x = paddingX + (index * (width - paddingX * 2)) / (data.length - 1);

    const y =
      height - paddingY - (item.revenue / maxValue) * (height - paddingY * 2);

    return { x, y };
  });

  const line = points.map((point) => `${point.x},${point.y}`).join(" ");

  const area = [
    `${points[0].x},${height - paddingY}`,
    ...points.map((point) => `${point.x},${point.y}`),
    `${points[points.length - 1].x},${height - paddingY}`,
  ].join(" ");

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-2xl font-bold">
            {formatPrice(data.reduce((sum, item) => sum + item.revenue, 0))}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            مجموع فروش پرداخت‌شده در شش ماه اخیر
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-rose-600">
          <span className="size-2 rounded-full bg-rose-500" />
          درآمد ماهانه
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="نمودار فروش شش ماه اخیر"
        >
          {[0, 1, 2, 3].map((lineIndex) => {
            const y = paddingY + (lineIndex * (height - paddingY * 2)) / 3;

            return (
              <line
                key={lineIndex}
                x1={paddingX}
                x2={width - paddingX}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.1"
                strokeDasharray="4 5"
              />
            );
          })}

          <polygon points={area} fill="#f43f5e" fillOpacity="0.1" />

          <polyline
            points={line}
            fill="none"
            stroke="#f43f5e"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="5"
              fill="#f43f5e"
              stroke="currentColor"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-1 text-center" dir="ltr">
        {data.map((item, index) => (
          <div key={`${item.label}-${index}`} className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">
              {item.label}
            </p>

            <p className="mt-1 text-[10px] text-muted-foreground">
              {formatNumber(item.paidOrders)} پرداخت موفق
            </p>

            <p className="text-[10px] text-muted-foreground">
              از {formatNumber(item.orders)} سفارش
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrderStatusChart({
  data,
}: {
  data: {
    status: string;
    count: number;
  }[];
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const colors: Record<string, string> = {
    PENDING: "bg-amber-500",
    CONFIRMED: "bg-blue-500",
    PROCESSING: "bg-violet-500",
    SHIPPED: "bg-indigo-500",
    DELIVERED: "bg-emerald-500",
    CANCELLED: "bg-rose-500",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-bold tabular-nums">
            {formatNumber(total)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            کل سفارش‌های ثبت‌شده
          </p>
        </div>
        <ShoppingCart className="size-8 text-rose-500" />
      </div>

      <div className="flex h-3 overflow-hidden rounded-full bg-muted">
        {data.map((item) => (
          <div
            key={item.status}
            className={`${colors[item.status] ?? "bg-gray-400"}`}
            style={{
              width: `${total ? (item.count / total) * 100 : 0}%`,
            }}
          />
        ))}
      </div>

      <div className="space-y-3">
        {data.map((item) => (
          <div
            key={item.status}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <span
                className={`size-2.5 rounded-full ${colors[item.status] ?? "bg-gray-400"}`}
              />
              <span className="text-xs text-muted-foreground">
                {orderStatusLabels[item.status] ?? item.status}
              </span>
            </div>

            <span className="text-sm font-semibold tabular-nums">
              {formatNumber(item.count)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function AdminDashboardPage() {
  await connection();

  const result = await getAdminDashboardData();

  if (!result.success) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700">
        {result.message}
      </div>
    );
  }

  const {
    stats,
    monthlySales,
    orderStatusCounts,
    paymentStatusCounts,
    recentOrders,
    topProducts,
    lowStockProducts,
  } = result.data;

  const paidPayments =
    paymentStatusCounts.find((item) => item.status === "PAID")?.count ?? 0;

  const failedPayments =
    paymentStatusCounts.find((item) => item.status === "FAILED")?.count ?? 0;

  const pendingPayments =
    paymentStatusCounts.find((item) => item.status === "PENDING")?.count ?? 0;

  const refundedPayments =
    paymentStatusCounts.find((item) => item.status === "REFUNDED")?.count ?? 0;

  return (
    <div dir="rtl" className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">داشبورد مدیریت</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            نمای کلی عملکرد فروشگاه کاتسومی
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs text-muted-foreground">
          <Clock3 className="size-4" />
          {new Intl.DateTimeFormat("fa-IR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          }).format(new Date())}
        </div>
      </div>

      {/* Main statistics */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="مجموع فروش پرداخت‌شده"
          value={formatPrice(stats.totalRevenue)}
          description="مجموع سفارش‌های پرداخت‌شده"
          icon={Wallet}
          iconClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10"
        />

        <StatCard
          title="کل سفارش‌ها"
          value={formatNumber(stats.totalOrders)}
          description="تمام سفارش‌های ثبت‌شده"
          icon={ShoppingBag}
          iconClass="bg-blue-100 text-blue-600 dark:bg-blue-500/10"
        />

        <StatCard
          title="سفارش‌های در انتظار"
          value={formatNumber(stats.pendingOrders)}
          description="نیازمند بررسی و تأیید"
          icon={Clock3}
          iconClass="bg-amber-100 text-amber-600 dark:bg-amber-500/10"
        />

        <StatCard
          title="مشتریان"
          value={formatNumber(stats.totalCustomers)}
          description="تعداد حساب‌های مشتری"
          icon={Users}
          iconClass="bg-violet-100 text-violet-600 dark:bg-violet-500/10"
        />

        <StatCard
          title="محصولات فعال"
          value={formatNumber(stats.activeProducts)}
          description="محصولات قابل فروش"
          icon={Package}
          iconClass="bg-rose-100 text-rose-600 dark:bg-rose-500/10"
        />

        <StatCard
          title="تنوع با موجودی کم"
          value={formatNumber(stats.lowStockCount)}
          description={`موجودی ${LOW_STOCK_THRESHOLD} عدد یا کمتر`}
          icon={AlertTriangle}
          iconClass="bg-orange-100 text-orange-600 dark:bg-orange-500/10"
        />
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="rounded-xl border bg-card p-4 sm:p-5 xl:col-span-2">
          <SectionTitle
            title="نمودار فروش"
            description="روند درآمد و تعداد سفارش‌ها در شش ماه اخیر"
          />

          <SalesChart data={monthlySales} />
        </div>

        <div className="rounded-xl border bg-card p-4 sm:p-5">
          <SectionTitle
            title="وضعیت سفارش‌ها"
            description="توزیع سفارش‌ها بر اساس وضعیت فعلی"
          />

          <OrderStatusChart data={orderStatusCounts} />
        </div>
      </section>

      {/* Recent orders */}
      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <SectionTitle
          title="آخرین سفارش‌ها"
          description="آخرین سفارش‌های ثبت‌شده در فروشگاه"
          href="/admin/orders"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-right text-sm">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="px-3 py-3 font-medium">شماره سفارش</th>
                <th className="px-3 py-3 font-medium">مشتری</th>
                <th className="px-3 py-3 font-medium">مبلغ</th>
                <th className="px-3 py-3 font-medium">وضعیت سفارش</th>
                <th className="px-3 py-3 font-medium">پرداخت</th>
                <th className="px-3 py-3 font-medium">تاریخ</th>
                <th className="px-3 py-3 font-medium">جزئیات</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b last:border-0 hover:bg-muted/40"
                >
                  <td className="px-3 py-4 font-medium">{order.orderNumber}</td>

                  <td className="px-3 py-4">
                    <div className="font-medium">
                      {order.user?.name || order.recipientName}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {order.user?.email || "—"}
                    </div>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap">
                    {formatPrice(order.total)}
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs ${statusStyles[order.status] ?? "bg-muted text-muted-foreground"}`}
                    >
                      {orderStatusLabels[order.status] ?? order.status}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs ${paymentStyles[order.paymentStatus] ?? "bg-muted text-muted-foreground"}`}
                    >
                      {paymentStatusLabels[order.paymentStatus] ??
                        order.paymentStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4 whitespace-nowrap text-xs text-muted-foreground">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="px-3 py-4">
                    <Link
                      href="/admin/orders"
                      className="text-rose-600 hover:text-rose-700"
                      title="مشاهده سفارش‌ها"
                    >
                      <ArrowLeft className="size-4" />
                    </Link>
                  </td>
                </tr>
              ))}

              {recentOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-muted-foreground"
                  >
                    هنوز سفارشی ثبت نشده است.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Products and inventory */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border bg-card p-4 sm:p-5">
          <SectionTitle
            title="پرفروش‌ترین محصولات"
            description="بر اساس تعداد اقلام فروخته‌شده"
            href="/admin/products"
          />

          <div className="space-y-4">
            {topProducts.map((product, index) => {
              const maxQuantity = Math.max(
                ...topProducts.map((item) => item.quantity),
                1,
              );

              return (
                <div key={`${product.name}-${index}`}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-xs font-bold text-rose-600 dark:bg-rose-500/10">
                        {formatNumber(index + 1)}
                      </span>

                      <span className="truncate text-sm font-medium">
                        {product.name}
                      </span>
                    </div>

                    <span className="shrink-0 text-xs text-muted-foreground">
                      {formatNumber(product.quantity)} عدد
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-rose-500"
                      style={{
                        width: `${(product.quantity / maxQuantity) * 100}%`,
                      }}
                    />
                  </div>

                  <p className="mt-1 text-left text-xs text-muted-foreground">
                    فروش: {formatPrice(product.revenue)}
                  </p>
                </div>
              );
            })}

            {topProducts.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                هنوز اطلاعاتی برای فروش محصولات وجود ندارد.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 sm:p-5">
          <SectionTitle
            title="هشدار موجودی انبار"
            description="تنوع محصولاتی که موجودی آن‌ها ۵ عدد یا کمتر است"
            href="/admin/products"
            linkText="مدیریت محصولات"
          />

          <div className="space-y-3">
            {lowStockProducts.map((variant) => (
              <div
                key={variant.id}
                className="flex items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {variant.product.name}
                  </p>

                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {variant.color.name} / {variant.size.name}
                    {" · "}
                    {variant.sku}
                  </p>
                </div>

                <div
                  className={`shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${
                    variant.stock === 0
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                      : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                  }`}
                >
                  {variant.stock === 0
                    ? "ناموجود"
                    : `${formatNumber(variant.stock)} عدد`}
                </div>
              </div>
            ))}

            {lowStockProducts.length === 0 && (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto size-8 text-emerald-500" />
                <p className="mt-2 text-sm text-muted-foreground">
                  همه تنوع محصولات موجودی مناسبی دارند.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Payment summary */}
      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <SectionTitle
          title="وضعیت پرداخت‌ها"
          description="آمار وضعیت پرداخت سفارش‌ها"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
            <CheckCircle2 className="size-6 shrink-0 text-emerald-600" />
            <div>
              <p className="text-xs text-muted-foreground">پرداخت موفق</p>
              <p className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                {formatNumber(paidPayments)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 dark:bg-amber-500/10">
            <Clock3 className="size-6 shrink-0 text-amber-600" />
            <div>
              <p className="text-xs text-muted-foreground">در انتظار پرداخت</p>
              <p className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {formatNumber(pendingPayments)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-rose-50 p-4 dark:bg-rose-500/10">
            <XCircle className="size-6 shrink-0 text-rose-600" />
            <div>
              <p className="text-xs text-muted-foreground">پرداخت ناموفق</p>
              <p className="mt-1 text-xl font-bold text-rose-700 dark:text-rose-400">
                {formatNumber(failedPayments)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-violet-50 p-4 dark:bg-violet-500/10">
            <Wallet className="size-6 shrink-0 text-violet-600" />
            <div>
              <p className="text-xs text-muted-foreground">مسترد شده</p>
              <p className="mt-1 text-xl font-bold text-violet-700 dark:text-violet-400">
                {formatNumber(refundedPayments)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
