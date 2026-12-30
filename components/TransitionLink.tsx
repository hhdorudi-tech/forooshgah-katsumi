
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useRef } from "react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface Props {
  title?: string;
  link: string;
  children?: React.ReactNode;
  others?: Omit<ComponentProps<typeof Link>, "href">;
  handleClose?: () => void;
}

const TransitionLink = ({
  title,
  link,
  others,
  handleClose,
}: Props) => {
  const router = useRouter();
  const isTransitioning = useRef(false);

  const {
    className,
    ...rest
  } = others ?? {};

  const handleClick = async (
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    e.preventDefault();

    if (isTransitioning.current) return;

    isTransitioning.current = true;

    const overlay = document.querySelector("body");

    if (!overlay) {
      router.push(link);
      handleClose?.();
      isTransitioning.current = false;
      return;
    }

    overlay.classList.add("page-transition");

    await new Promise((resolve) => setTimeout(resolve, 250));

    handleClose?.();
    router.push(link);

    overlay.classList.remove("page-transition");

    await new Promise((resolve) => setTimeout(resolve, 250));

    isTransitioning.current = false;
  };

  return (
    <Link
      href={link}
      {...rest}
      onClick={handleClick}
      className={cn(
        "rounded-none whitespace-nowrap border-b border-transparent transition-all duration-100",
        "hover:border-rose-900 hover:text-rose-900",
        className
      )}
    >
      {title}
    </Link>
  );
};

export default TransitionLink;
