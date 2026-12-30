import { redirect } from "next/navigation";
import { BrandsView } from "./components/brands-view";
import { getBrands } from "@/actions/admin/brand";
import { getCurrentUserAccess } from "@/actions/admin-auth";

export const instant = false;

type Props = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    status?: string;
  }>;
};

export default async function BrandsPage({ searchParams }: Props) {
  const user = await getCurrentUserAccess();

  if (!user) {
    redirect("/signin");
  }
  const params = await searchParams;

  // Pagination
  const pageNumber = Number(params.page ?? 1);

  const requestedPage =
    Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  const limit = 10;

  // Search
  const search = params.search?.trim() ?? "";

  // Status filter
  const status =
    params.status === "active" || params.status === "inactive"
      ? params.status
      : "all";

  const isActive =
    status === "active" ? true : status === "inactive" ? false : undefined;

  // Fetch brands and dashboard statistics simultaneously
  const [initialResult, totalResult, activeResult] = await Promise.all([
    getBrands({
      page: requestedPage,
      limit,
      search,
      isActive,
    }),

    getBrands({
      page: 1,
      limit: 1,
    }),

    getBrands({
      page: 1,
      limit: 1,
      isActive: true,
    }),
  ]);

  // Handle errors
  if (!initialResult.success || !totalResult.success || !activeResult.success) {
    throw new Error("Failed to fetch brands.");
  }

  // Make sure requested page is valid
  const currentPage = Math.min(
    requestedPage,
    Math.max(initialResult.pagination.totalPages, 1),
  );

  // Refetch if requested page is outside valid range
  const brandsResult =
    currentPage !== requestedPage
      ? await getBrands({
          page: currentPage,
          limit,
          search,
          isActive,
        })
      : initialResult;

  if (!brandsResult.success) {
    throw new Error(brandsResult.message);
  }

  const totalBrands = totalResult.pagination.total;
  const activeBrands = activeResult.pagination.total;

  return (
    <BrandsView
      brands={brandsResult.data}
      pagination={{
        page: currentPage,
        limit,
        total: brandsResult.pagination.total,
        totalPages: brandsResult.pagination.totalPages,
      }}
      filters={{
        search,
        status,
      }}
      stats={{
        total: totalBrands,
        active: activeBrands,
        inactive: totalBrands - activeBrands,
      }}
    />
  );
}
