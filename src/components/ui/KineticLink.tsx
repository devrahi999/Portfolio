"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

type KineticTextProps = {
  children: ReactNode;
  className?: string;
  /** Colour class for the duplicate label that slides up on hover. */
  swapClassName?: string;
};

/**
 * Single-line clip box with a vertical text swap. The resting label sits in
 * normal flow and slides up out of the clip on hover/focus while a duplicate
 * label — parked fully below the clip at rest — slides into its place.
 * At rest exactly one label is ever visible.
 */
export function KineticText({
  children,
  className,
  swapClassName = "text-accent",
}: KineticTextProps) {
  return (
    <span
      className={cn(
        "relative inline-flex h-[1.35em] overflow-hidden leading-[1.35em] align-bottom",
        className,
      )}
    >
      <span
        className={cn(
          "block translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:-translate-y-[115%] group-focus-visible:-translate-y-[115%]",
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-0 top-[115%] block w-full translate-y-0",
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:translate-y-[-115%] group-focus-visible:translate-y-[-115%]",
          swapClassName,
        )}
      >
        {children}
      </span>
    </span>
  );
}

type KineticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  textClassName?: string;
  swapClassName?: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function KineticLink({
  href,
  children,
  className,
  textClassName,
  swapClassName,
  external = false,
  ariaLabel,
  onClick,
}: KineticLinkProps) {
  const classes = cn("group inline-flex items-center", className);
  const isHttp = /^https?:\/\//.test(href);

  if (external || isHttp || /^(mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        <KineticText className={textClassName} swapClassName={swapClassName}>
          {children}
        </KineticText>
      </a>
    );
  }

  return (
    <Link
      href={href}
      scroll={false}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <KineticText className={textClassName} swapClassName={swapClassName}>
        {children}
      </KineticText>
    </Link>
  );
}
