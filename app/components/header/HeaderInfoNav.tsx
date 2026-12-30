
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants";



const HeaderInfoNav = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="لینک‌های راهنمای فروشگاه"
      className="hidden lg:block w-full border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl overflow-x-auto px-3 scrollbar-hide">
        <ul className="flex min-w-max items-center justify-center gap-2 py-2 md:gap-6">
          {navLinks.map(({ title, href, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors md:text-sm",
                    isActive
                      ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                      : "text-muted-foreground hover:bg-rose-50 hover:text-rose-800 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 transition-transform group-hover:scale-110",
                      isActive && "text-rose-600 dark:text-rose-400"
                    )}
                  />
                  <span>{title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default HeaderInfoNav;
