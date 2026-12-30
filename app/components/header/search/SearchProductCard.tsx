
import { SearchProduct } from "@/actions/user/search";
import Image from "next/image";
import Link from "next/link";


interface SearchProductCardProps {
  product: SearchProduct;
}

const SearchProductCard = ({
  product,
}: SearchProductCardProps) => {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group w-36.25 shrink-0 sm:w-41.25"
    >
      <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-muted">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 145px, 165px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-sm text-muted-foreground">
              بدون تصویر
            </span>
          </div>
        )}

        {/* Brand */}
        {product.brand && (
          <div className="absolute bottom-2 right-2 max-w-[85%]">
            <span className="block truncate rounded-md bg-black/65 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
              {product.brand}
            </span>
          </div>
        )}

        {/* Category */}
        <div className="absolute top-2 right-2 max-w-[85%]">
          <span className="block truncate rounded-md bg-white/90 px-2 py-1 text-[10px] font-medium text-black shadow-sm backdrop-blur-sm">
            {product.category}
          </span>
        </div>
      </div>

      <p className="mt-2 line-clamp-2 text-sm font-medium leading-6 transition-colors group-hover:text-rose-800">
        {product.name}
      </p>
    </Link>
  );
};

export default SearchProductCard;
