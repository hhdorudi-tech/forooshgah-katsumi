import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import type { RelatedProduct } from "@/types/storefront-product";
import { formatPrice } from "@/lib/utils";

interface Props {
  product: RelatedProduct;
}

const HomeProductCard = ({ product }: Props) => {
  return (
    <Card className="group w-full overflow-hidden rounded-xl border border-border/70 bg-card p-0 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-500/5 dark:hover:border-rose-400/60">
      <CardContent className="flex h-full flex-col p-0">
        {/* Product Image */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-4/4.5 w-full overflow-hidden bg-muted"
        >
          {product.image ? (
            <Image
              alt={product.name}
              src={product.image}
              fill
              sizes="(max-width: 640px) 85vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
              <ShoppingBag className="size-8 opacity-40" />
            </div>
          )}

          {product.hasDiscount && (
            <span className="absolute right-2 top-2 z-10 rounded-md bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              {product.discountPercentage}٪ تخفیف
            </span>
          )}
        </Link>

        {/* Product Information */}
        <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-4">
          <Link
            href={`/products/${product.slug}`}
            className="line-clamp-2 min-h-10 text-sm font-bold text-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400 sm:text-base"
          >
            {product.name}
          </Link>

          {/* Price */}
          <div className="mt-auto space-y-2 border-t border-border/70 pt-3">
            {product.hasDiscount && (
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
                  {product.discountPercentage}٪ تخفیف
                </span>

                {product.originalPrice !== null && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-end justify-between gap-2">
              <span className="text-xs text-muted-foreground">
                قیمت محصول
              </span>

              <p className="whitespace-nowrap text-sm font-bold text-rose-600 dark:text-rose-400 sm:text-base">
                {product.minPrice !== null
                  ? formatPrice(product.minPrice)
                  : "تماس بگیرید"}

                {product.minPrice !== null && (
                  <span className="mr-1 text-[10px] font-normal text-muted-foreground sm:text-xs">
                    تومان
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HomeProductCard;