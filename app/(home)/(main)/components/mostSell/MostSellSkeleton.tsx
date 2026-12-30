import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const MostSellSkeleton = () => {
  return (
    <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <Card
          className="h-96 w-full rounded-md border p-4"
          key={`most_sell_product_${index}`}
        >
          <CardContent className="flex w-full flex-1 flex-col gap-y-2 p-0">
            {/* Product image */}
            <div className="relative h-[65%] w-full">
              <Skeleton className="h-full w-full rounded-md bg-muted" />

              {/* Color swatches */}
              <div
                className="absolute bottom-0 left-0 flex items-center"
                dir="ltr"
              >
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="mr-1 h-4 w-4 rounded-full border border-background bg-muted"
                  />
                ))}
              </div>
            </div>

            {/* Product title and favorite icon */}
            <div className="flex w-full items-center justify-between">
              <Skeleton className="h-6 w-32 bg-muted" />
              <Skeleton className="size-6 rounded-full bg-muted" />
            </div>

            {/* Product description */}
            <Skeleton className="h-4 w-40 bg-muted" />

            {/* Product price */}
            <div className="flex justify-end">
              <Skeleton className="h-6 w-28 bg-muted" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MostSellSkeleton;