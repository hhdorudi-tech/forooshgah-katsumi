
"use client";

import { adminNavigation } from "./admin-sidebar-config";
import { AdminSidebarItem } from "./admin-sidebar-item";

interface AdminSidebarNavProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

export function AdminSidebarNav({
  collapsed,
  onNavigate,
}: AdminSidebarNavProps) {
  return (
    <nav className="flex flex-col gap-1">
      {adminNavigation.map((item) => (
        <AdminSidebarItem
          key={item.url}
          title={item.title}
          url={item.url}
          icon={item.icon}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
