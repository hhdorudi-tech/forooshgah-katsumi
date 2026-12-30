"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft } from "lucide-react";

import { cn } from "@/lib/utils";

const breadcrumbLabels: Record<string, string> = {
  products: "محصولات",
  categories: "دسته بندی ها",
  brands: "برندها",
  orders: "سفارشات",
  colors: "رنگ",
  sizes: "سایز",
  payments: "تراکنش ها",
  edit: "ویرایش",
  new: "ایجاد",
  users: "کاربران",
  addresses: "آدرس ها",
  "hero-banners": "بنرها",
};

function formatSegment(segment: string): string {
  return (
    breadcrumbLabels[segment] ??
    segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
  );
}

function AdminBreadcrumbsContent() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const breadcrumbs = segments.map((segment, index) => ({
    label: formatSegment(segment),
    href: `/${segments.slice(0, index + 1).join("/")}`,
  }));

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm">
        <li>
          <Link
            href="/admin"
            aria-label="داشبورد"
            className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
          >
            داشبورد
          </Link>
        </li>

        {breadcrumbs
          .filter((item) => item.href !== "/admin")
          .map((item, index, items) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={item.href}
                className="flex items-center gap-1.5"
              >
                <ChevronLeft className="size-3.5 text-muted-foreground" />

                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-medium text-foreground"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "text-muted-foreground transition-colors",
                      "hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
      </ol>
    </nav>
  );
}

function BreadcrumbsFallback() {
  return (
    <div
      className="h-5 w-32 animate-pulse rounded-md bg-muted"
      aria-hidden="true"
    />
  );
}

export function AdminBreadcrumbs() {
  return (
    <Suspense fallback={<BreadcrumbsFallback />}>
      <AdminBreadcrumbsContent />
    </Suspense>
  );
}