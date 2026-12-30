"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

import {
  Home,
  ShoppingBag,
  UserRound,
  ShoppingCart,
  LogIn,
  FolderTree,
} from "lucide-react";
import Link from "next/link";
import { cn } from "cn";

export default function BottomNavigation() {
  return (
    <Suspense fallback={<div className="h-16 md:hidden" />}>
      <BottomNavigationContent />
    </Suspense>
  );
}

function BottomNavigationContent() {
 const pathname = usePathname();
  const { data: session } = useSession();
  const navigationItems = [
    {
      title: "خانه",
      href: "/",
      icon: Home,
    },
    {
      title: "دسته بندی",
      href: "/categories",
      icon: FolderTree,
    },
    {
      title: "محصولات",
      href: "/products",
      icon: ShoppingBag,
    },
    {
      title: "سبد",
      href: "/cart",
      icon: ShoppingCart,
    },
    session?.user
      ? {
          title: "پروفایل",
          href: "/profile",
          icon: UserRound,
        }
      : {
          title: "ورود",
          href: "/signin",
          icon: LogIn,
        },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="sticky inset-x-0 bottom-0 z-50 border-t bg-background/95 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-5 transition-transform",
                  isActive && "scale-110",
                )}
                strokeWidth={isActive ? 2.5 : 2}
              />

              <span
                className={cn(
                  "text-[11px]",
                  isActive ? "font-semibold" : "font-medium",
                )}
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}