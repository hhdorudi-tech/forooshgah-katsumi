import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import type { ActiveMostSellProduct } from "@/types/product";

interface Props {
  product: ActiveMostSellProduct;
}

const CardItem = ({ product }: Props) => {
  return (
    <Card className="group w-full h-full overflow-hidden rounded-xl border border-border/70 bg-card p-0 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 dark:hover:border-rose-400/60 hover:shadow-lg hover:shadow-rose-500/5">
      <CardContent className="flex h-full flex-col p-0">
        {/* Product Image */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-4/4.5 w-full overflow-hidden bg-muted"
          // target="_blank"
        >
          {product.image ? (
            <Image
              alt={product.image.altText ?? product.name}
              src={product.image.url}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
              بدون تصویر
            </div>
          )}

          {product.hasDiscount && (
            <span className="absolute right-2 top-2 z-10 rounded-md bg-rose-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              {product.discountPercentage}٪ تخفیف
            </span>
          )}

          {/* Product Colors */}
          {product.colors.length > 0 && (
            <div
              className="absolute bottom-2 left-2 flex items-center"
              dir="ltr"
            >
              {product.colors.slice(0, 5).map((color, index) => (
                <div
                  key={`${color}-${index}`}
                  className="size-4 rounded-full border border-white/80 shadow-sm -mr-1 dark:border-gray-900/80"
                  style={{ backgroundColor: color }}
                />
              ))}

              {product.colors.length > 5 && (
                <span className="mr-2 flex size-5 items-center justify-center rounded-full border border-border bg-background/95 text-[9px] font-semibold text-foreground shadow-sm backdrop-blur-sm">
                  +{product.colors.length - 5}
                </span>
              )}
            </div>
          )}
        </Link>

        {/* Product Information */}
        <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-4">
          <Link
            href={`/products/${product.slug}`}
            // target="_blank"
            className="line-clamp-1 text-sm font-bold text-foreground transition-colors hover:text-rose-600 dark:hover:text-rose-400 sm:text-base"
          >
            {product.name}
          </Link>

          {product.description && (
            <p className="line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground sm:text-sm">
              {product.description}
            </p>
          )}

          {/* Price */}
          <div className="mt-auto border-t border-border/70 pt-3 space-y-2">
            {product.hasDiscount && (
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
                  {product.discountPercentage}٪ تخفیف
                </span>

                <span className="text-xs text-muted-foreground line-through">
                  {Number(product.originalPrice).toLocaleString("fa-IR")}
                </span>
              </div>
            )}

            <div className="flex items-end justify-between gap-2">
              <span className="text-xs text-muted-foreground">قیمت محصول</span>

              <p className="whitespace-nowrap text-sm font-bold text-rose-600 dark:text-rose-400 sm:text-base">
                {product.price !== null
                  ? Number(product.price).toLocaleString("fa-IR")
                  : "تماس بگیرید"}

                {product.price !== null && (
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

export default CardItem;
