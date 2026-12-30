import { getActiveMostSellProducts } from "@/actions/admin/product";
import { Suspense } from "react";
import MostSell from "./MostSell";
import MostSellSkeleton from "./MostSellSkeleton";

const MostSellWrapper = () => {
  return (
    <Suspense fallback={<MostSellSkeleton />}>
      <MostSellContent />
    </Suspense>
  );
};

const MostSellContent = async () => {
  const products = await getActiveMostSellProducts();

  return <MostSell products={products} />;
};

export default MostSellWrapper;