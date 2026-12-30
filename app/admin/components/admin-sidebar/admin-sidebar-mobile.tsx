
"use client";

import { useState } from "react";
import { PanelLeftOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { AdminSidebarContent } from "./admin-sidebar-content";

export function AdminSidebarMobile() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <PanelLeftOpen className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-70 max-w-[85vw] p-0"
      >
        <SheetTitle className="sr-only">
          منوی مدیریت
        </SheetTitle>

        <SheetDescription className="sr-only">
          دسترسی به بخش‌های مختلف پنل مدیریت
        </SheetDescription>

        <AdminSidebarContent
          collapsed={false}
          mobile
          onNavigate={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
