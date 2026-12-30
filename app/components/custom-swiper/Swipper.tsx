
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import SwipperItem from "./SwiperItem";
import CarouselButton from "../animations/carouselButton/CarouselButton";

export interface SwipperData {
  title: string;
  slug: string;
  image?: string | null;
  logo?: string | null;
}

interface Props<T extends SwipperData> {
  title: string;
  href: string;
  basePath: string;
  data: T[];
}

export default function Swipper<T extends SwipperData>({
  title,
  href,
  basePath,
  data,
}: Props<T>) {
  const [api, setApi] = useState<CarouselApi>();

  // Autoplay
  useEffect(() => {
    if (!api || data.length <= 1) return;

    const timer = window.setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 3000);

    return () => window.clearInterval(timer);
  }, [api, data.length]);

  if (!data.length) return null;

  return (
    <div className="w-full rounded-xl overflow-hidden">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          direction: "rtl",
          loop: true,
          dragFree: false,
          slidesToScroll: 1,
        }}
        dir="rtl"
        className="w-full"
      >
        {/* Header */}
        <div className="w-full flex items-center gap-2 md:gap-3 mb-3">
          <Link
            href={href}
            className="text-rose-500 text-lg md:text-2xl font-semibold whitespace-nowrap"
          >
            {title}
          </Link>

          <div className="flex-1 min-w-4 h-0.5 bg-linear-60 from-rose-950 to-rose-50" />

          <CarouselButton />
        </div>

        {/* Carousel items */}
        <CarouselContent className="flex w-full h-full items-center">
          {data.map((item) => (
            <CarouselItem
              key={item.slug}
              className="
                basis-[45%]
                sm:basis-1/4
                md:basis-1/5
                lg:basis-1/6
                xl:basis-1/6
                h-30
                flex items-center justify-center
              "
            >
              <SwipperItem
                title={item.title}
                slug={item.slug}
                image={item.image ?? item.logo ?? null}
                basePath={basePath}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
