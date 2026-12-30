
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

function Skeleton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-muted ${className}`}
    />
  );
}

function HeaderSkeleton() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <Skeleton className="h-9 w-32" />
        <Skeleton className="h-4 w-64 max-w-full" />
      </div>

      <Skeleton className="h-10 w-32" />
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="flex items-center gap-4 p-5">
            <Skeleton className="size-12 shrink-0 rounded-xl" />

            <div className="flex-1 space-y-2">
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-4 w-28 max-w-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SearchSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-44" />
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-10 w-full flex-1" />

          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-9 w-20"
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BrandsTableSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <Skeleton className="h-5 w-28" />
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-lg border sm:block">
          <div className="flex items-center gap-4 border-b bg-muted/40 p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-4 flex-1"
              />
            ))}
          </div>

          {Array.from({ length: 6 }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="flex items-center gap-4 border-b p-4 last:border-0"
            >
              <div className="flex flex-1 items-center gap-3">
                <Skeleton className="size-10 shrink-0 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-28 max-w-full" />
                  <Skeleton className="h-3 w-20 max-w-full" />
                </div>
              </div>

              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-4 flex-1"
                />
              ))}
            </div>
          ))}
        </div>

        {/* Mobile Table */}
        <div className="space-y-3 sm:hidden">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-lg border p-3"
            >
              <Skeleton className="size-11 shrink-0 rounded-lg" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-28 max-w-full" />
                <Skeleton className="h-3 w-20 max-w-full" />
              </div>

              <Skeleton className="h-7 w-14" />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
          <Skeleton className="h-4 w-36" />

          <div className="flex gap-2">
            <Skeleton className="size-9" />
            <Skeleton className="size-9" />
            <Skeleton className="size-9" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Loading() {
  return (
    <div className="space-y-6">
      <HeaderSkeleton />

      <StatsSkeleton />

      <SearchSkeleton />

      <BrandsTableSkeleton />
    </div>
  );
}
