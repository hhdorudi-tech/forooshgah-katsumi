"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type DialogSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

interface ResponsiveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  title?: React.ReactNode;
  description?: React.ReactNode;

  children: React.ReactNode;

  size?: DialogSize;
  className?: string;

  isBusy?: boolean;
  showCloseButton?: boolean;

  dir?: "rtl" | "ltr";
}

const sizeClasses: Record<DialogSize, string> = {
  sm: "sm:!max-w-sm",
  md: "sm:!max-w-md",
  lg: "sm:!max-w-lg",
  xl: "sm:!max-w-xl",
  "2xl": "sm:!max-w-2xl",
  full: "sm:!max-w-[calc(100%-3rem)]",
};

export default function ResponsiveDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  size = "lg",
  className,
  isBusy = false,
  showCloseButton = true,
  dir = "rtl",
}: ResponsiveDialogProps) {
  const handleOpenChange = (nextOpen: boolean) => {
    // Prevent closing during an ongoing operation.
    if (!nextOpen && isBusy) return;

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        dir={dir}
        showCloseButton={false}
        className={cn(
          // Mobile: Full-screen bottom drawer
          "fixed inset-x-0 bottom-0 left-0 top-auto ",
          "flex h-dvh max-h-dvh w-full max-w-none",
          "translate-x-0 translate-y-0",
          "flex-col gap-0 overflow-hidden",
          "rounded-t-none rounded-b-none p-0",

          // // Mobile animation
          // "data-open:animate-in data-open:slide-in-from-bottom",
          // "data-closed:animate-out data-closed:slide-out-to-bottom",

          // Desktop: Centered dialog
          "sm:inset-auto sm:left-1/2 sm:top-1/2 sm:bottom-auto",
          "sm:-translate-x-1/2 sm:-translate-y-1/2",
          "sm:h-auto sm:max-h-[90dvh]",
          "sm:w-[calc(100%-3rem)]",
          "sm:rounded-2xl sm:p-0",

          sizeClasses[size],
          className,
        )}
      >
        {/* Header */}
        {(title || description || showCloseButton) && (
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-5 dark:border-slate-800 dark:bg-slate-950 sm:px-7">
            <DialogHeader className="min-w-0 flex-1 text-right">
              {title && (
                <DialogTitle className="text-lg font-bold text-slate-800 dark:text-white">
                  {title}
                </DialogTitle>
              )}

              {description && (
                <DialogDescription className="mt-2 text-xs leading-6 text-slate-500">
                  {description}
                </DialogDescription>
              )}
            </DialogHeader>

            {showCloseButton && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={isBusy}
                onClick={() => handleOpenChange(false)}
                aria-label="بستن"
                className="shrink-0 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-800"
              >
                <X className="size-5" />
              </Button>
            )}
          </div>
        )}

        {/* Scrollable Content */}
        <div
          className={cn(
            "min-h-0 flex-1 overflow-y-auto overscroll-contain",
            "bg-white dark:bg-slate-950",
          )}
        >
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}
