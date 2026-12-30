import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  className?: string;
}

const BannerCarouselSkeleton = ({ className }: Props) => {
  return (
    <div
      className={`relative w-full overflow-hidden md:rounded-lg ${className ?? ""}`}
    >
      <Skeleton className="h-40 w-full rounded-none bg-muted md:h-100 md:rounded-lg" />

      <div className="absolute bottom-2 flex h-6 w-full items-center justify-center gap-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className={`h-2 rounded-full bg-muted ${
              index === 0 ? "w-6" : "w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarouselSkeleton;