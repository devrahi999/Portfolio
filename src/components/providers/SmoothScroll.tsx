"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ScrollTarget = string | number | HTMLElement;

type ScrollToOptions = {
  offset?: number;
  immediate?: boolean;
  duration?: number;
};

type SmoothScrollContextValue = {
  scrollTo: (target: ScrollTarget, options?: ScrollToOptions) => void;
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used inside SmoothScroll");
  }
  return ctx;
}

/** Anchor offset that clears the fixed 72px navbar. */
export const NAV_OFFSET = -72;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const hasMountedRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On route change: jump to top, or to the hash target when navigating to
  // "/#section" from a case study page.
  useEffect(() => {
    const isFirst = !hasMountedRef.current;
    hasMountedRef.current = true;

    const timer = window.setTimeout(() => {
      const lenis = lenisRef.current;
      const hash = window.location.hash.slice(1);

      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, {
              offset: NAV_OFFSET,
              duration: isFirst ? 0 : 0.9,
              force: true,
            });
          } else {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      } else if (!isFirst) {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true });
        } else {
          window.scrollTo(0, 0);
        }
      }

      ScrollTrigger.refresh();
    }, 100);

    // The route template finishes its entrance lift around 500ms; refresh
    // once more so triggers use settled positions.
    const settleTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 650);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(settleTimer);
    };
  }, [pathname]);

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: ScrollToOptions) => {
      const lenis = lenisRef.current;
      const offset =
        options?.offset ?? (typeof target === "number" ? 0 : NAV_OFFSET);

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          immediate: options?.immediate,
          duration: options?.duration ?? 1.1,
          force: true,
          easing: (t: number) => 1 - Math.pow(1 - t, 4),
        });
        return;
      }

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const behavior: ScrollBehavior = reduced ? "auto" : "smooth";

      if (typeof target === "number") {
        window.scrollTo({ top: Math.max(0, target + offset), behavior });
        return;
      }

      const el =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (!el) return;

      const top =
        el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior });
    },
    [],
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollTo, stop, start }),
    [scrollTo, stop, start],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
