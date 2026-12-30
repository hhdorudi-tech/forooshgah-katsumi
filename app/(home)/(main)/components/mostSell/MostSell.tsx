"use client";

import CardItem from "@/app/components/card/CardItem";
import { ActiveMostSellProduct } from "@/types/product";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import CarouselButton from "@/app/components/animations/carouselButton/CarouselButton";

interface Props {
  products: ActiveMostSellProduct[];
}

const MostSell = ({ products }: Props) => {
  return (
    <section className="w-full flex flex-col gap-y-4">
      <Carousel
        opts={{
          align: "start",
          direction: "rtl",
          loop: products.length > 4,
        }}
        className="w-full"
      >
        {/* Header */}
        <div className="w-full flex items-center gap-2 md:gap-3">
          <Link
            href="/products"
            className="text-rose-500 text-lg md:text-2xl font-semibold whitespace-nowrap"
          >
            پرفروش ترین ها
          </Link>

          <div className="flex-1 h-0.5 bg-linear-60 from-rose-950 to-rose-50 min-w-4" />

          {/* Navigation buttons - desktop only */}
          <CarouselButton />
        </div>

        {/* Products */}
        <CarouselContent className="-ml-2 mt-4">
          {products.map((product, index) => (
            <CarouselItem
              key={`mostSell-${index}`}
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
};

export default MostSell;
