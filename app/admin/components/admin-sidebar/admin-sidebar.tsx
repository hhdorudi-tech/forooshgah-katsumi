
"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { AdminSidebarContent } from "./admin-sidebar-content";

interface AdminSidebarProps {
  defaultCollapsed?: boolean;
  className?: string;
}

export function AdminSidebar({
  defaultCollapsed = false,
  className,
}: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col border-r bg-background md:flex",
        "transition-[width] duration-200 ease-in-out",
        collapsed ? "w-17" : "w-64",
        className,
      )}
    >
      <AdminSidebarContent
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />
    </aside>
  );
}
