"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { LucideIcon } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

interface AdminSidebarItemProps {
  title: string;
  url: string;
  icon: LucideIcon;
  collapsed: boolean;
  onNavigate?: () => void;
}

function AdminSidebarItemFallback({
  collapsed,
}: {
  collapsed: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-10 items-center gap-3 rounded-md px-3",
        "bg-muted/40 animate-pulse",
        collapsed && "justify-center px-0",
      )}
    >
      <div className="size-4.5 shrink-0 rounded bg-muted" />

      {!collapsed && (
        <div className="h-3 w-24 rounded bg-muted" />
      )}
    </div>
  );
}

function AdminSidebarItemContent({
  title,
  url,
  icon: Icon,
  collapsed,
  onNavigate,
}: AdminSidebarItemProps) {
  const pathname = usePathname();

  const isActive =
    url === "/admin"
      ? pathname === url
      : pathname === url || pathname.startsWith(`${url}/`);

  const link = (
    <Link
      href={url}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      title={collapsed ? title : undefined}
      className={cn(
        "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium",
        "transition-colors duration-150",
        "hover:bg-accent hover:text-accent-foreground",
        isActive
          ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
          : "text-muted-foreground",
        collapsed && "justify-center px-0",
      )}
    >
      <Icon className="size-4.5 shrink-0" />

      {!collapsed && <span className="truncate">{title}</span>}
    </Link>
  );

  if (!collapsed) {
    return link;
  }

  return (
    <Tooltip>
      <TooltipTrigger render={link} />

      <TooltipContent side="right">
        {title}
      </TooltipContent>
    </Tooltip>
  );
}

export function AdminSidebarItem(props: AdminSidebarItemProps) {
  return (
    <Suspense
      fallback={<AdminSidebarItemFallback collapsed={props.collapsed} />}
    >
      <AdminSidebarItemContent {...props} />
    </Suspense>
  );
}