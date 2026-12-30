
"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type PageEntranceProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function PageEntrance({
  children,
  delay = 0,
  className,
  style,
  ...props
}: PageEntranceProps) {
  return (
    <div
      {...props}
      className={cn("animate-page-enter", className)}
      style={{
        ...style,
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
