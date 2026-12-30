
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "cn";

interface Props {
  children: React.ReactNode;
}

const TOP_THRESHOLD = 80;
const SCROLL_THRESHOLD = 20;

const HeaderCategoriesWrapper = ({ children }: Props) => {
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);
  const accumulatedDelta = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (ticking.current) return;

      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY.current;

        lastScrollY.current = currentScrollY;

        // Always show categories near the top of the page
        if (currentScrollY <= TOP_THRESHOLD) {
          accumulatedDelta.current = 0;
          setIsVisible(true);
          ticking.current = false;
          return;
        }

        // Ignore tiny scroll movements
        if (Math.abs(delta) < 1) {
          ticking.current = false;
          return;
        }

        // Accumulate movement in the current direction
        if (
          Math.sign(delta) !== Math.sign(accumulatedDelta.current)
        ) {
          accumulatedDelta.current = delta;
        } else {
          accumulatedDelta.current += delta;
        }

        // Hide while scrolling down
        if (
          accumulatedDelta.current >= SCROLL_THRESHOLD
        ) {
          setIsVisible(false);
          accumulatedDelta.current = 0;
        }

        // Show while scrolling up
        if (
          accumulatedDelta.current <= -SCROLL_THRESHOLD
        ) {
          setIsVisible(true);
          accumulatedDelta.current = 0;
        }

        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out",
        isVisible
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0 pointer-events-none"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default HeaderCategoriesWrapper;
