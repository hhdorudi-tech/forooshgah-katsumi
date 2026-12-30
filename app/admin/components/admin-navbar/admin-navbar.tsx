"use client";

import { AdminBreadcrumbs } from "../admin-breadcrumbs";
import { ThemeToggle } from "@/components/theme-toggle";
import { AdminSidebarMobile } from "../admin-sidebar/admin-sidebar-mobile";

export function AdminNavbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80 md:px-6">
      {/* Breadcrumbs */}
      <AdminSidebarMobile />
      <div className="min-w-0 flex-1 overflow-hidden">
        <AdminBreadcrumbs />
      </div>

      {/* Actions */}
      <div className=" flex shrink-0 items-center gap-1">
        <ThemeToggle />

        {/* <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="size-4.5" />
        </Button>

        <Separator orientation="vertical" className="mx-2 h-6" />

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          aria-label="User profile"
        >
          <UserRound className="size-4.5" />
        </Button> */}
      </div>
    </header>
  );
}
