import { Suspense } from "react";

import { getActiveHeroBanners } from "@/actions/admin/hero-banner";
import BannerCarousel from "@/app/components/bannerCarousel/BannerCarousel";

import BannerCarouselSkeleton from "./BannerCarouselSkeleton";

async function HomeHeroBannerContent() {
  const banners = await getActiveHeroBanners();

  return (
    <BannerCarousel
      banners={banners}
      className="h-92 w-full md:h-100 md:rounded-lg"
    />
  );
}

export default function HomeHeroBanner() {
  return (
    <Suspense
      fallback={
        <BannerCarouselSkeleton className="h-92 w-full md:h-100 md:rounded-lg" />
      }
    >
      <HomeHeroBannerContent />
    </Suspense>
  );
}