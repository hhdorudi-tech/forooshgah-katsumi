import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  title?: string;
}

export default function HomeProductSectionSkeleton({
  title,
}: Props) {
  return (
    <section className="flex w-full flex-col gap-y-4">
      {/* Header */}
      <div className="flex w-full items-center gap-2 md:gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Skeleton className="h-7 w-36 bg-muted md:w-48" />
          <Skeleton className="h-4 w-48 bg-muted md:w-60" />
        </div>

        <div className="h-0.5 min-w-4 flex-1 bg-muted" />

        <Skeleton className="hidden h-7 w-20 rounded-full bg-muted sm:block" />
        <Skeleton className="hidden size-8 rounded-md bg-muted md:block" />
      </div>

      {/* Products */}
      <div
        dir="rtl"
        className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Card
            key={`${title ?? "home"}-skeleton-${index}`}
            className="h-96 w-full overflow-hidden rounded-xl border border-border/70 p-0"
          >
            <CardContent className="flex h-full flex-col gap-y-3 p-0">
              {/* Image */}
              <Skeleton className="h-[65%] w-full rounded-none bg-muted" />

              {/* Title */}
              <div className="flex flex-col gap-2 px-3 sm:px-4">
                <Skeleton className="h-5 w-4/5 bg-muted" />

                {/* Price */}
                <div className="mt-2 flex items-center justify-between">
                  <Skeleton className="h-4 w-16 bg-muted" />
                  <Skeleton className="h-5 w-24 bg-muted" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}