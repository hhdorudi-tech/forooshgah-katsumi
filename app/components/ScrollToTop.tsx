"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

interface Props {
  className?: ComponentProps<"button">["className"];
}

const ScrollToTop = ({ className }: Props) => {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => lenis?.scrollTo(0, { duration: 1.2 })}
      aria-label="بازگشت به بالای صفحه"
      className={cn(
        "flex size-11 items-center justify-center rounded-full bg-rose-700 text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-rose-800",
        className
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
};

export default ScrollToTop;