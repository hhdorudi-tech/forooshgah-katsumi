"use client";

import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  LogIn,
} from "lucide-react";
import Image from "next/image";
import HeaderSheet from "./header-sheet/HeaderSheet";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCart } from "@/lib/context/storefront/cart/CartProvider";
import SearchInput from "./search/SearchInput";
import UserAccountDropdown from "./UserAccountDropdown";

const SearchAndLogin = () => {
  const { data: session, status } = useSession();
  const { totalItems, isLoaded } = useCart();

  const user = session?.user
    ? {
        name: session.user.name ?? null,
        email: session.user.email ?? null,
        role: session.user.role,
      }
    : null;

  return (
    <div className="flex h-20 w-full flex-row-reverse items-center justify-between gap-x-1 border-b border-foreground bg-background ps-1 md:flex-row md:justify-around">
      <div className="flex flex-1 flex-row-reverse items-center md:flex-row">
        {/* Logo */}
        <div className="flex items-center gap-x-2 px-4">
          <Link href="/">
            <Image
              src="/LOGO.svg"
              alt="کاتسومی"
              width={40}
              height={40}
            />
          </Link>

          <div className="hidden flex-col md:flex">
            <div className="flex items-center">
              <h2 className="font-bold text-rose-800">ک</h2>
              <h2 className="font-bold text-foreground">اتسومی</h2>
            </div>

            <h3 className="text-xs font-semibold">
              فروشگاه کاتسومی
            </h3>
          </div>
        </div>

        {/* Search */}
        <SearchInput />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5 md:gap-2">
        {/* Cart */}
        <Link
          href="/cart"
          aria-label="سبد خرید"
          className="group"
        >
          <Button
            variant="ghost"
            className="relative hidden h-10 cursor-pointer items-center gap-2 rounded-full px-3 text-muted-foreground transition-all duration-200 hover:bg-rose-50 hover:text-rose-700 md:flex dark:hover:bg-rose-500/10"
          >
            <span className="relative flex items-center justify-center">
              <ShoppingCart className="size-5 transition-transform duration-200 group-hover:scale-110" />

              {isLoaded && totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4.25 min-w-4.25 items-center justify-center rounded-full border-2 border-background bg-rose-700 px-1 text-[9px] font-bold leading-none text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </span>

            <span className="text-sm font-medium">
              سبد خرید
            </span>
          </Button>
        </Link>

        {/* Authentication */}
        {status !== "loading" && (
          <>
            {user ? (
              <UserAccountDropdown user={user} />
            ) : (
              <Link href="/signin" className="group">
                <Button
                  variant="ghost"
                  className="hidden h-10 cursor-pointer items-center gap-2 rounded-full border border-rose-200 bg-rose-50/50 px-4 text-rose-800 transition-all duration-200 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-900 md:flex dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300 dark:hover:bg-rose-950/40"
                >
                  <LogIn className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />

                  <span className="text-sm font-semibold">
                    ورود | ثبت نام
                  </span>
                </Button>
              </Link>
            )}
          </>
        )}

        {/* Mobile Menu */}
        <HeaderSheet />
      </div>
    </div>
  );
};

export default SearchAndLogin;
