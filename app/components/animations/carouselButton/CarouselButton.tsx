import { CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import React from "react";

const CarouselButton = () => {
  return (
    <div className="hidden md:flex items-center gap-2">
      <CarouselNext
        className="
      static translate-x-0 translate-y-0 size-9
      border-rose-500 bg-rose-50 text-rose-600
      hover:bg-rose-600 hover:text-white hover:border-rose-600
      dark:border-rose-400 dark:bg-rose-950/40 dark:text-rose-300
      dark:hover:bg-rose-600 dark:hover:text-white dark:hover:border-rose-600
      transition-colors
    "
      />

      <CarouselPrevious
        className="
      static translate-x-0 translate-y-0 size-9
      border-rose-500 bg-rose-50 text-rose-600
      hover:bg-rose-600 hover:text-white hover:border-rose-600
      dark:border-rose-400 dark:bg-rose-950/40 dark:text-rose-300
      dark:hover:bg-rose-600 dark:hover:text-white dark:hover:border-rose-600
      transition-colors
    "
      />
    </div>
  );
};

export default CarouselButton;
