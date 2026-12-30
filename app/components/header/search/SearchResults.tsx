import Link from "next/link";
import { Search, SearchX } from "lucide-react";

import { SearchProduct } from "@/actions/user/search";

import SearchProductCard from "./SearchProductCard";
import SearchLoading from "./SearchLoading";

interface SearchResultsProps {
  query: string;
  products: SearchProduct[];
  loading: boolean;
  onClose: () => void;
  activeIndex: number;
}

const SearchResults = ({
  query,
  products,
  loading,
  onClose,
  activeIndex,
}: SearchResultsProps) => {
  return (
    <div className="fixed inset-x-2 top-auto z-100 mt-3 overflow-hidden rounded-2xl border bg-background shadow-2xl sm:absolute sm:inset-x-0 sm:top-full sm:mt-3">
      <div className="flex items-center justify-between border-b px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <Search className="size-4 text-rose-800" />

          <span className="text-sm font-semibold sm:text-base">
            محصولات پیشنهادی
          </span>
        </div>

        {!loading && (
          <span className="text-xs text-muted-foreground sm:text-sm">
            {products.length} محصول
          </span>
        )}
      </div>

      <div className="p-3 sm:p-4">
        {loading ? (
          <SearchLoading />
        ) : products.length > 0 ? (
          <>
            <div
              dir="rtl"
              className="flex gap-3 overflow-x-auto overscroll-x-contain pb-3 sm:gap-4"
            >
              {products.map((product, index) => (
                <div
                  key={product.id}
                  onClick={onClose}
                  className={`w-47.5 shrink-0 sm:w-43.75 ${
                    activeIndex === index
                      ? "rounded-xl ring-2 ring-rose-800"
                      : ""
                  }`}
                >
                  <SearchProductCard product={product} />
                </div>
              ))}
            </div>

            <div className="border-t pt-3">
              <Link
                href={`/products?search=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-medium text-rose-800 transition-colors hover:bg-rose-50 dark:hover:bg-rose-950/30"
              >
                مشاهده همه نتایج جستجو
                <span>←</span>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
            <SearchX className="size-9 text-muted-foreground" />

            <p className="text-sm font-medium">
              محصولی با این مشخصات پیدا نشد.
            </p>

            <p className="text-xs text-muted-foreground">
              عبارت دیگری را امتحان کنید.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
