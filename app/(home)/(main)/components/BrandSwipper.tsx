import { getActiveBrands } from "@/actions/admin/brand";
import Swipper from "@/app/components/custom-swiper/Swipper";
import { Suspense } from "react";
import SwipperSkeleton from "./SwipperSkeleton";

const BrandSwipper = async () => {
  return (
    <Suspense fallback={<SwipperSkeleton />}>
      <BrandSwipperWrapper />
    </Suspense>
  );
};

export default BrandSwipper;

async function BrandSwipperWrapper() {
  const brands = await getActiveBrands();
  const data = brands.map((brand) => ({
    title: brand.name,
    slug: brand.slug,
    logo: brand.logo,
  }));
  return (
    <Swipper title="برندها" href="/products" basePath="/products" data={data} />
  );
}
