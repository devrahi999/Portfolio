"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Share2,
} from "lucide-react";
import { profile } from "@/data/profile";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";

type CopyState = "idle" | "copied" | "error";

const CARD_BASE =
  "group block rounded-2xl border p-5 transition-colors duration-300 sm:p-6";
const ICON_WELL =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full";
const META_LABEL =
  "block font-mono text-[10.5px] uppercase tracking-[0.2em]";
const CARD_TITLE =
  "mt-1 block font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.02em]";
const SUBTEXT = "font-mono text-[12.5px] tracking-[0.02em]";
const CTA =
  "inline-flex items-center gap-1.5 text-[13.5px] font-semibold";
const ARROW =
  "shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

/**
 * Direct contact hub — WhatsApp (primary emerald action), Email with inline
 * one-click copy, and Facebook. Solid surfaces, 1px borders, full dark/light
 * parity, zero emojis.
 */
export default function ContactHub() {
  const { whatsapp, email, facebook } = profile.contact.channels;
  const [copyState, setCopyState] = useState<CopyState>("idle");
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
    const ok = await copyToClipboard(email.display);
    if (!mountedRef.current) return;
    setCopyState(ok ? "copied" : "error");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setCopyState("idle");
    }, 2200);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* 1 — WhatsApp: primary solid emerald action */}
      <a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          CARD_BASE,
          "border-accent bg-accent text-on-accent hover:border-accent-bright hover:bg-accent-bright",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex items-center gap-3.5">
            <span className={cn(ICON_WELL, "bg-on-accent/10 text-on-accent")}>
              <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className={cn(META_LABEL, "text-on-accent/70")}>
                Primary · Instant
              </span>
              <span className={cn(CARD_TITLE, "text-on-accent")}>
                {whatsapp.label}
              </span>
            </span>
          </span>
          <ArrowUpRight
            size={22}
            strokeWidth={1.6}
            aria-hidden="true"
            className={ARROW}
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className={cn(SUBTEXT, "font-medium text-on-accent/85")}>
            {whatsapp.display}
          </span>
          <span className={cn(CTA, "text-on-accent")}>
            {whatsapp.cta}
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
      </a>

      {/* 2 — Email: mailto + inline one-click copy */}
      <div
        className={cn(
          CARD_BASE,
          "border-line bg-surface hover:border-accent",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex items-center gap-3.5">
            <span
              className={cn(
                ICON_WELL,
                "border border-line bg-bg text-accent",
              )}
            >
              <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className={cn(META_LABEL, "text-muted")}>Direct</span>
              <span className={cn(CARD_TITLE, "text-fg")}>{email.label}</span>
            </span>
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border bg-bg px-3.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors duration-300",
              copyState === "copied"
                ? "border-accent text-accent"
                : copyState === "error"
                  ? "border-danger text-danger"
                  : "border-line text-muted hover:border-accent hover:text-accent",
            )}
          >
            {copyState === "copied" ? (
              <Check size={13} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
            )}
            {copyState === "copied"
              ? "Copied!"
              : copyState === "error"
                ? "Failed"
                : "Copy"}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href={email.href}
            className={cn(SUBTEXT, "text-fg transition-colors hover:text-accent")}
          >
            {email.display}
          </a>
          <a href={email.href} className={cn(CTA, "text-fg hover:text-accent")}>
            {email.cta}
            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
              className={ARROW}
            />
          </a>
        </div>

        <span role="status" aria-live="polite" className="sr-only">
          {copyState === "copied"
            ? "Email address copied to clipboard"
            : copyState === "error"
              ? "Copy failed"
              : ""}
        </span>
      </div>

      {/* 3 — Facebook: opens the configured profile in a new tab */}
      <a
        href={facebook.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(CARD_BASE, "border-line bg-surface hover:border-accent")}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex items-center gap-3.5">
            <span
              className={cn(
                ICON_WELL,
                "border border-line bg-bg text-accent",
              )}
            >
              <Share2 size={18} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className={cn(META_LABEL, "text-muted")}>Social</span>
              <span className={cn(CARD_TITLE, "text-fg")}>
                {facebook.label}
              </span>
            </span>
          </span>
          <ArrowUpRight
            size={22}
            strokeWidth={1.6}
            aria-hidden="true"
            className={ARROW}
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className={cn(SUBTEXT, "break-all text-muted")}>
            {facebook.display}
          </span>
          <span className={cn(CTA, "text-fg group-hover:text-accent")}>
            {facebook.cta}
            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
              className={ARROW}
            />
          </span>
        </div>
      </a>
    </div>
  );
}
