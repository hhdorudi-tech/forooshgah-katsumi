"use client";
import React, { memo } from "react";

interface Props {
  count: number;
  current: number;
}

const BannerCarouselDots = ({ count, current }: Props) => {
  return (
    <div className="flex w-full items-end justify-center space-x-2" dir="ltr">
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div
            key={`banner_dot_${index}`}
            className={`h-1.5 z-10 rounded-full transition-all duration-500 
                ${current === index ? "bg-white w-4.5" : "bg-white/50 w-1.5"}`}
          />
        ))}
    </div>
  );
};

export default memo(BannerCarouselDots);
