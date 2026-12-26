"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";

type CopyState = "idle" | "copied" | "error";

type CopyEmailButtonProps = {
  className?: string;
  tone?: "ghost" | "surface";
};

const SWAP =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * One-click copy for the profile email with an emerald "Copied!" swap inside
 * a single-line clip box: one label is visible at rest, the others wait
 * fully below the clip.
 */
export default function CopyEmailButton({
  className,
  tone = "ghost",
}: CopyEmailButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(profile.email);
    if (!mountedRef.current) return;
    setState(ok ? "copied" : "error");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setState("idle");
    }, 2200);
  };

  const showFeedback = state !== "idle";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "group inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-fg hover:text-accent",
        tone === "surface" && "bg-surface",
        className,
      )}
    >
      <span className="relative inline-flex h-[1.35em] items-center overflow-hidden leading-[1.35em]">
        <span
          className={cn(
            "flex h-[1.35em] items-center gap-2 leading-[1.35em]",
            SWAP,
            showFeedback && "-translate-y-[115%]",
          )}
        >
          <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
          Copy Email
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-0 top-[115%] flex h-[1.35em] w-full items-center gap-2 leading-[1.35em] text-accent",
            SWAP,
            state === "copied" ? "translate-y-[-115%]" : "translate-y-0",
          )}
        >
          <Check size={15} strokeWidth={1.5} aria-hidden="true" />
          Copied!
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-0 top-[115%] flex h-[1.35em] w-full items-center gap-2 leading-[1.35em] text-danger",
            SWAP,
            state === "error" ? "translate-y-[-115%]" : "translate-y-0",
          )}
        >
          <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
          Copy failed
        </span>
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied"
          ? "Email address copied to clipboard"
          : state === "error"
            ? "Copy failed"
            : ""}
      </span>
    </button>
  );
}
