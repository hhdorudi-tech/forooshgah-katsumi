"use client";

import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import CarouselButton from "@/app/components/animations/carouselButton/CarouselButton";
import CardItem from "@/app/components/card/CardItem";

import type { ActiveMostSellProduct } from "@/types/product";

interface Props {
  title: string;
  description: string;
  products: ActiveMostSellProduct[];
  badge?: string;
}

export default function HomeProductSection({
  title,
  description,
  products,
  badge,
}: Props) {
  if (!products.length) return null;

  return (
    <section className="flex w-full flex-col gap-y-4">
      <Carousel
        opts={{
          align: "start",
          direction: "rtl",
          loop: products.length > 4,
        }}
        className="w-full"
      >
        {/* Header */}
        <div className="flex w-full items-center gap-2 md:gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <Link
              href="/products"
              className="whitespace-nowrap text-lg font-semibold text-rose-500 transition-colors hover:text-rose-600 md:text-2xl"
            >
              {title}
            </Link>

            <p className="text-xs text-muted-foreground sm:text-sm">
              {description}
            </p>
          </div>

          <div className="h-0.5 min-w-4 flex-1 bg-linear-60 from-rose-950 to-rose-50" />

          {badge && (
            <span className="hidden shrink-0 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
              {badge}
            </span>
          )}

          <CarouselButton />
        </div>

        {/* Products */}
        <CarouselContent className="-ml-2 mt-4">
          {products.map((product) => (
            <CarouselItem
              key={product.slug}
              className="
                pl-2
                basis-[85%]
                sm:basis-1/2
                md:basis-1/3
                lg:basis-1/4
                xl:basis-1/5
              "
            >
              <CardItem product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}