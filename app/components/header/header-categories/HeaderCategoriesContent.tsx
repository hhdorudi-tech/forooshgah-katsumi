
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import { ActiveCategory } from "@/types/categories";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  data: ActiveCategory[];
}

const HeaderCategoriesContent = ({ data }: Props) => {
  if (!data.length) return null;

  return (
    <div className="hidden w-full items-center justify-center md:flex">
      <div className="w-full max-w-7xl px-4">
        <NavigationMenu dir="rtl" className="w-full max-w-full justify-start">
          <NavigationMenuList className="flex w-full items-center justify-start gap-1">
            {data.map((category) => {
              const hasChildren = category.children.length > 0;
              const categoryHref = `/products?category=${category.slug}`

              return (
                <NavigationMenuItem key={category.slug} className="relative">
                  {hasChildren ? (
                    <>
                      <NavigationMenuTrigger
                        className={cn(
                          "h-12 rounded-none bg-transparent",
                          "px-4 text-sm font-medium",
                          "text-foreground/80",
                          "hover:bg-accent hover:text-primary",
                          "data-[state=open]:bg-accent",
                          "data-[state=open]:text-primary",
                        )}
                      >
                        {category.name}
                      </NavigationMenuTrigger>

                      <NavigationMenuContent
                        className={cn(
                          "right-0! left-auto!",
                          "top-full!",
                          "w-[min(900px,calc(100vw-32px))]!",
                          "rounded-b-xl border border-border",
                          "bg-popover text-popover-foreground shadow-xl",
                        )}
                      >
                        <div
                          className="grid grid-cols-12 gap-6 p-6"
                          dir="rtl"
                        >
                          {/* Category introduction */}
                          <div className="col-span-3 flex flex-col gap-4">
                            {category.image ? (
                              <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-muted">
                                <Image
                                  src={`/media/${category.image}`}
                                  alt={category.name}
                                  fill
                                  sizes="220px"
                                  className="object-cover transition-transform duration-500 hover:scale-105"
                                />
                              </div>
                            ) : (
                              <div className="flex aspect-4/5 items-center justify-center rounded-xl bg-muted">
                                <span className="text-sm text-muted-foreground">
                                  {category.name}
                                </span>
                              </div>
                            )}

                            <p className="text-sm font-bold text-foreground">
                              مشاهده تمام محصولات {category.name}
                            </p>

                            <Link
                              href={categoryHref}
                              className="flex items-center gap-2 text-sm font-medium text-primary transition-all hover:gap-3"
                            >
                              مشاهده همه
                              <ArrowLeft className="h-4 w-4" />
                            </Link>
                          </div>

                          {/* Category children */}
                          <div className="col-span-9">
                            <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                              <h3 className="font-bold text-foreground">
                                دسته‌بندی‌های {category.name}
                              </h3>

                              <Link
                                href={categoryHref}
                                className="text-xs text-muted-foreground transition-colors hover:text-primary"
                              >
                                مشاهده همه
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-3">
                              {category.children.map((child) => (
                                <NavigationMenuLink
                                  key={child.slug}
                                  href={`/products?category=${child.slug}`}
                                  className={cn(
                                    "group flex items-center gap-3",
                                    "rounded-lg p-2",
                                    "transition-colors hover:bg-accent",
                                  )}
                                >
                                  {child.image ? (
                                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                                      <Image
                                        src={`/media/${child.image}`}
                                        alt={child.name}
                                        fill
                                        sizes="48px"
                                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                                      />
                                    </div>
                                  ) : (
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                                      <span className="text-xs text-muted-foreground">
                                        {child.name.slice(0, 1)}
                                      </span>
                                    </div>
                                  )}

                                  <div className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-foreground/80 transition-colors group-hover:text-primary">
                                      {child.name}
                                    </span>
                                  </div>

                                  <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:-translate-x-1 group-hover:text-primary" />
                                </NavigationMenuLink>
                              ))}
                            </div>
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink
                      href={categoryHref}
                      className={cn(
                        "flex h-12 items-center rounded-none px-4",
                        "text-sm font-medium text-foreground/80",
                        "transition-colors hover:bg-accent hover:text-primary",
                      )}
                    >
                      {category.name}
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );
};

export default HeaderCategoriesContent;
