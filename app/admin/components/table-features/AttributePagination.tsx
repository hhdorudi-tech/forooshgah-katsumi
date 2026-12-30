
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "cn";

type Props = {
  basePath: string;
  label: string;
  pagination: {
    page: number;
    totalPages: number;
    total: number;
    limit: number;
  };
};

export default function AttributePagination({
  basePath,
  label,
  pagination,
}: Props) {
  const searchParams = useSearchParams();
  const { page, totalPages, total, limit } = pagination;

  function getPageUrl(nextPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(nextPage));

    return `${basePath}?${params.toString()}`;
  }

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        نمایش {from} تا {to} از مجموع {total} {label}
      </p>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1}>
          <Link
            href={getPageUrl(page - 1)}
            aria-disabled={page <= 1}
            tabIndex={page <= 1 ? -1 : undefined}
            className={cn(
              "flex items-center justify-center",
              page <= 1 && "pointer-events-none opacity-50",
            )}
          >
            <ChevronRight className="mr-1 size-4" />
            قبلی
          </Link>
        </Button>

        <span className="text-sm tabular-nums">
          {page} / {Math.max(totalPages, 1)}
        </span>

        <Button variant="outline" size="sm" disabled={page >= totalPages}>
          <Link
            href={getPageUrl(page + 1)}
            aria-disabled={page >= totalPages}
            tabIndex={page >= totalPages ? -1 : undefined}
            className={cn(
              "flex items-center justify-center",
              page >= totalPages && "pointer-events-none opacity-50",
            )}
          >
            بعدی
            <ChevronLeft className="ml-1 size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
