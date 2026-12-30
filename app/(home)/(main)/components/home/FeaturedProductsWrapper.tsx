import { Suspense } from "react";

import { getHomeFeaturedProducts } from "@/actions/user/home";

import HomeProductSection from "./HomeProductSection";
import HomeProductSectionSkeleton from "./HomeProductSectionSkeleton";

async function FeaturedProductsContent() {
  const products = await getHomeFeaturedProducts();

  return (
    <HomeProductSection
      title="منتخب کاتسومی"
      description="محصولاتی که برای شما انتخاب کرده‌ایم"
      products={products}
    />
  );
}

export default function FeaturedProductsWrapper() {
  return (
    <Suspense fallback={<HomeProductSectionSkeleton title="منتخب کاتسومی" />}>
      <FeaturedProductsContent />
    </Suspense>
  );
}