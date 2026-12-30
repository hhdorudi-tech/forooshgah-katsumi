
"use client";

import { LayoutDashboard, LogOut } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import { AdminSidebarNav } from "./admin-sidebar-nav";
import { AdminSidebarToggle } from "./admin-sidebar-toggle";

interface AdminSidebarContentProps {
  collapsed: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
  mobile?: boolean;
}

export function AdminSidebarContent({
  collapsed,
  onToggle,
  onNavigate,
  mobile = false,
}: AdminSidebarContentProps) {
  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b px-3",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard className="size-4" />
            </div>

            <span className="font-semibold tracking-tight">
              پنل ادمین
            </span>
          </div>
        )}

        {!mobile && onToggle && (
          <AdminSidebarToggle
            collapsed={collapsed}
            onToggle={onToggle}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-3">
        <AdminSidebarNav
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      </div>

      {/* Footer */}
      <div className="mt-auto shrink-0 p-3">
        <Separator className="mb-3" />

        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 text-muted-foreground hover:text-destructive",
            collapsed && "justify-center px-0",
          )}
          onClick={onNavigate}
        >
          <LogOut className="size-4.5 shrink-0" />

          {!collapsed && <span>خروج</span>}
        </Button>
      </div>
    </div>
  );
}
