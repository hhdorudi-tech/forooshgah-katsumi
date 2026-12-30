"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import BannerCarouselDots from "./BannerCarouselDots";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "cn";
import { ActiveHeroBanner } from "@/types/hero-banner";

interface Props {
  className?: string;
  banners: ActiveHeroBanner[];
}

const BannerCarousel = ({ className, banners }: Props) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev < banners.length - 1 ? prev + 1 : 0));
    }, 3000);

    return () => clearTimeout(timer);
  }, [current, banners.length]);

  useEffect(() => {
    if (api) {
      api.scrollTo(current);
    }
  }, [current, api]);

  useEffect(() => {
    if (!api) return;

    const updateCurrent = () => setCurrent(api.selectedScrollSnap());

    api.on("select", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
    };
  }, [api]);

  if (!banners.length) return null;

  return (
    <div className={cn("w-full p-0 m-0 relative md:rounded-lg", className)}>
      <Carousel
        setApi={setApi}
        className="w-full h-full p-0 m-0 md:rounded-lg"
        dir="ltr"
      >
        <CarouselContent className="h-full w-full p-0 m-0 md:rounded-lg">
          {banners.map((item, index) => (
            <CarouselItem
              key={`banner_carousel_${index}`}
              className="w-full h-full flex items-center p-0 m-0 justify-center md:rounded-lg"
            >
              <div
                className={cn(
                  "relative w-full h-100 overflow-hidden",
                  "md:h-125 md:rounded-lg",
                  className,
                )}
              >
                {/* Banner Image */}
                <Image
                  src={`/media/${item.desktopImage}`}
                  className="md:rounded-lg object-cover object-center"
                  alt={item.title || "بنر"}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-linear-to-l from-black/80 via-black/40 to-transparent" />

                {/* Banner Content */}
                <div
                  className="absolute inset-0 z-10 flex flex-col justify-center items-start px-8 md:px-16 lg:px-24 text-right"
                  dir="rtl"
                >
                  <div className="max-w-xl space-y-5">
                    {/* Title */}
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                      {item.title}
                    </h2>

                    {/* Subtitle */}
                    {item.subtitle && (
                      <p className="text-sm md:text-lg leading-8 text-white/85">
                        {item.subtitle}
                      </p>
                    )}

                    {/* Button */}
                    {item.buttonText && item.buttonLink && (
                      <Link
                        href={item.buttonLink}
                        className={cn(
                          "inline-flex items-center justify-center",
                          "rounded-lg bg-white px-7 py-3",
                          "text-sm md:text-base font-bold text-black",
                          "transition-all duration-300",
                          "hover:bg-primary hover:text-white",
                          "hover:-translate-y-1",
                        )}
                      >
                        {item.buttonText}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Carousel Dots */}
      <div className="absolute bottom-2 flex w-full h-6 items-center justify-center z-20">
        <BannerCarouselDots count={banners.length} current={current} />
      </div>
    </div>
  );
};

export default BannerCarousel;
