import { getActiveCategories } from "@/actions/admin/categories";
import { Suspense } from "react";
import HeaderCategoriesSkeleton from "./HeaderCategoriesSkeleton";
import HeaderCategoriesContent from "./HeaderCategoriesContent";

const HeaderCategories = async () => {
  const categories = await getActiveCategories();

  return (
    <Suspense fallback={<HeaderCategoriesSkeleton />}>
      <HeaderCategoriesContent data={categories} />
    </Suspense>
  );
};

export default HeaderCategories;
