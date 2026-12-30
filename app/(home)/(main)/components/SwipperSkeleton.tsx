import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const SwipperSkeleton = () => {
  return (
    <div className="w-full animate-pulse space-y-4">
      <div className="h-8 w-32 rounded bg-muted" />

      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32 min-w-32 rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  );
};

export default SwipperSkeleton;
