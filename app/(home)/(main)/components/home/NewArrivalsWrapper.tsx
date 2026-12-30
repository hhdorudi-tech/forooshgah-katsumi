import { Suspense } from "react";

import { getHomeNewArrivals } from "@/actions/user/home";

import HomeProductSection from "./HomeProductSection";
import HomeProductSectionSkeleton from "./HomeProductSectionSkeleton";

async function NewArrivalsContent() {
  const products = await getHomeNewArrivals();

  return (
    <HomeProductSection
      title="تازه‌های کاتسومی"
      description="جدیدترین محصولات اضافه‌شده به فروشگاه"
      products={products}
    />
  );
}

export default function NewArrivalsWrapper() {
  return (
    <Suspense fallback={<HomeProductSectionSkeleton title="تازه‌های کاتسومی" />}>
      <NewArrivalsContent />
    </Suspense>
  );
}