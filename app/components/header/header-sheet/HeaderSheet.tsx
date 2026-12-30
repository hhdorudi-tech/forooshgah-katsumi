"use client";

import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LayoutDashboard, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import React from "react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants";
import { useSession } from "next-auth/react";

const HeaderSheet = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  const { data: session } = useSession();

  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger className="flex items-center justify-center p-2 md:hidden">
        <Menu className="size-5 text-gray-600" />
      </SheetTrigger>

      <SheetContent
        showCloseButton={false}
        side="right"
        className="flex h-full max-w-[85vw] flex-col gap-0 overflow-x-hidden bg-background p-0"
      >
        {/* Header */}
        <div className="shrink-0 border-b border-border px-4 py-5">
          <p className="text-xs font-semibold tracking-widest text-rose-700">
            KATSUMI
          </p>

          <h2 className="mt-1 text-sm font-medium text-foreground">
            راهنمای فروشگاه
          </h2>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
            >
              <LayoutDashboard className="size-4" />
              ورود به پنل مدیریت
            </Link>
          )}
        </div>

        {/* Navigation */}
        <nav className="w-full flex-1 overflow-x-hidden overflow-y-auto px-4">
          <ul className="flex w-full flex-col">
            {navLinks.map(({ title, href, icon: Icon }) => {
              const isActive = pathname === href;

              return (
                <li
                  key={href}
                  className="w-full border-b border-border last:border-b-0"
                >
                  <div className="flex w-full items-center gap-3 py-3">
                    <Icon
                      className={cn(
                        "size-4 shrink-0",
                        isActive ? "text-rose-700" : "text-muted-foreground",
                      )}
                      strokeWidth={1.8}
                    />

                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block min-w-0 flex-1 truncate text-sm font-normal",
                        isActive
                          ? "font-medium text-rose-700"
                          : "text-foreground hover:text-rose-700",
                      )}
                    >
                      {title}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-border px-4 py-4">
          <p className="text-center text-[11px] text-muted-foreground">
            با عشق، برای استایل خاص شما
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default HeaderSheet;
