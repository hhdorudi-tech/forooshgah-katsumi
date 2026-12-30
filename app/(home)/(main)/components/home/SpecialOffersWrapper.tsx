import { Suspense } from "react";

import { getHomeSpecialOffers } from "@/actions/user/home";

import HomeProductSection from "./HomeProductSection";
import HomeProductSectionSkeleton from "./HomeProductSectionSkeleton";

async function SpecialOffersContent() {
  const products = await getHomeSpecialOffers();

  return (
    <HomeProductSection
      title="پیشنهادهای ویژه"
      description="فرصت‌های جذاب خرید با قیمت‌های استثنایی"
      products={products}
    />
  );
}

export default function SpecialOffersWrapper() {
  return (
    <Suspense fallback={<HomeProductSectionSkeleton title="پیشنهادهای ویژه" />}>
      <SpecialOffersContent />
    </Suspense>
  );
}