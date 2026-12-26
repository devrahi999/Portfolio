"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import {
  CAMERA_FOV,
  CAMERA_Z,
  VIEW_HALF_H,
  clamp,
  gravityStore,
  type ThemeName,
} from "./gravity";
import {
  GravityErrorBoundary,
  GravityFallback,
  GravityScene,
  detectWebGL,
  getServerCapability,
  subscribeCapability,
} from "./GravityScene";

/* ------------------------------------------------------------------ */
/*  Scroll choreography keyframes                                      */
/* ------------------------------------------------------------------ */
type StageKey = {
  /** Scroll progress 0..1 over the full document height. */
  p: number;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  bright: number;
  tilt: number;
};

// 0–15% Hero · 15–38% Manifesto & Work · 38–58% Capabilities & Process
// 58–82% About, Card & Stack · 82–100% FAQ & Contact
const DESKTOP_KEYS: StageKey[] = [
  { p: 0.0, x: 2.1, y: 0.0, scale: 1.0, opacity: 1.0, bright: 1.0, tilt: 0.0 },
  { p: 0.15, x: 2.1, y: 0.0, scale: 1.0, opacity: 1.0, bright: 1.0, tilt: 0.0 },
  { p: 0.38, x: -2.6, y: 0.25, scale: 0.68, opacity: 0.9, bright: 0.8, tilt: 1.0 },
  { p: 0.58, x: 2.6, y: -0.15, scale: 0.78, opacity: 0.94, bright: 0.88, tilt: 0.5 },
  { p: 0.82, x: -2.3, y: 0.95, scale: 0.62, opacity: 0.86, bright: 0.74, tilt: 0.85 },
  { p: 1.0, x: 1.8, y: -0.1, scale: 0.75, opacity: 0.94, bright: 0.9, tilt: 0.2 },
];

type MobileKey = {
  /** Scroll progress 0..1 over the full document height. */
  p: number;
  /** Horizontal offset as a fraction of half the visible camera width. */
  xFrac: number;
  /** Vertical offset as a fraction of half the visible camera height. */
  yFrac: number;
  scale: number;
  opacity: number;
  bright: number;
  tilt: number;
};

// Dedicated mobile trajectory. Fractions are relative to the camera frustum
// at z = 0, so ±0.34 × visibleWidth equals ±0.68 × halfWidth. Hero keys are
// replaced at runtime by the live Hero grab zone below the CTA row.
// 0–14% Hero · 14–38% Manifesto & Work · 38–60% Capabilities & Process
// 60–82% About, Card & Hobbies · 82–100% Stack, FAQ & Contact
const MOBILE_KEYS: MobileKey[] = [
  { p: 0.0, xFrac: 0.1, yFrac: 0.0, scale: 0.64, opacity: 1.0, bright: 1.0, tilt: 0.0 },
  { p: 0.14, xFrac: 0.1, yFrac: 0.0, scale: 0.64, opacity: 1.0, bright: 1.0, tilt: 0.0 },
  { p: 0.38, xFrac: -0.68, yFrac: 0.12, scale: 0.72, opacity: 0.92, bright: 0.84, tilt: 0.9 },
  { p: 0.6, xFrac: 0.68, yFrac: -0.08, scale: 0.78, opacity: 0.94, bright: 0.9, tilt: 0.95 },
  { p: 0.82, xFrac: -0.64, yFrac: 0.28, scale: 0.62, opacity: 0.82, bright: 0.72, tilt: 0.85 },
  { p: 1.0, xFrac: 0.6, yFrac: -0.04, scale: 0.64, opacity: 0.92, bright: 0.9, tilt: 0.2 },
];

// Outer extent of the orbital rings + satellites in world units.
const STAGE_RADIUS = 2.4;

type Sample = {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  bright: number;
  tilt: number;
};

function sampleKeys(
  keys: StageKey[],
  p: number,
  heroX: number,
  heroY: number,
): Sample {
  // The hero keys follow the live Hero grab zone so the companion lines up
  // with the hero column at every viewport size.
  const first = keys[0];
  const second = keys[1];
  const head = { ...first, x: heroX, y: heroY };
  const next = { ...second, x: heroX, y: heroY };
  const all = [head, next, ...keys.slice(2)];

  if (p <= head.p) return head;
  for (let i = 0; i < all.length - 1; i += 1) {
    const a = all[i];
    const b = all[i + 1];
    if (p <= b.p) {
      const raw = (p - a.p) / Math.max(b.p - a.p, 0.0001);
      const u = raw * raw * (3 - 2 * raw);
      return {
        x: a.x + (b.x - a.x) * u,
        y: a.y + (b.y - a.y) * u,
        scale: a.scale + (b.scale - a.scale) * u,
        opacity: a.opacity + (b.opacity - a.opacity) * u,
        bright: a.bright + (b.bright - a.bright) * u,
        tilt: a.tilt + (b.tilt - a.tilt) * u,
      };
    }
  }
  const last = all[all.length - 1];
  return {
    x: last.x,
    y: last.y,
    scale: last.scale,
    opacity: last.opacity,
    bright: last.bright,
    tilt: last.tilt,
  };
}

function sampleMobileKeys(
  p: number,
  heroX: number,
  heroY: number,
  halfW: number,
  halfH: number,
  fit: number,
): Sample {
  const first = MOBILE_KEYS[0];
  const head = {
    p: first.p,
    x: heroX,
    y: heroY,
    scale: first.scale * fit,
    opacity: first.opacity,
    bright: first.bright,
    tilt: first.tilt,
  };

  if (p <= MOBILE_KEYS[1].p) return head;

  for (let i = 1; i < MOBILE_KEYS.length - 1; i += 1) {
    const a = MOBILE_KEYS[i];
    const b = MOBILE_KEYS[i + 1];
    const fromHero = i === 1;
    const ax = fromHero ? heroX : a.xFrac * halfW;
    const ay = fromHero ? heroY : a.yFrac * halfH;
    const bx = b.xFrac * halfW;
    const by = b.yFrac * halfH;
    const as = fromHero ? head.scale : a.scale * fit;
    const bs = b.scale * fit;
    if (p <= b.p) {
      const raw = (p - a.p) / Math.max(b.p - a.p, 0.0001);
      const u = raw * raw * (3 - 2 * raw);
      return {
        x: ax + (bx - ax) * u,
        y: ay + (by - ay) * u,
        scale: as + (bs - as) * u,
        opacity: a.opacity + (b.opacity - a.opacity) * u,
        bright: a.bright + (b.bright - a.bright) * u,
        tilt: a.tilt + (b.tilt - a.tilt) * u,
      };
    }
  }

  const last = MOBILE_KEYS[MOBILE_KEYS.length - 1];
  return {
    x: last.xFrac * halfW,
    y: last.yFrac * halfH,
    scale: last.scale * fit,
    opacity: last.opacity,
    bright: last.bright,
    tilt: last.tilt,
  };
}

/* ------------------------------------------------------------------ */
/*  Stage rig — moves the shared scene across the viewport             */
/* ------------------------------------------------------------------ */
function StageRig({
  theme,
  wrapRef,
}: {
  theme: ThemeName;
  wrapRef: RefObject<HTMLDivElement | null>;
}) {
  const groupRef = useRef<Group>(null);
  const store = useRef(gravityStore);
  const frame = useRef(0);

  useFrame((state, delta) => {
    const s = store.current;
    const g = groupRef.current;
    if (!g) return;

    const dt = Math.min(delta, 0.05);
    const { width, height } = state.size;
    const safeH = Math.max(height, 1);
    const safeW = Math.max(width, 1);

    // Frame-smoothed scrubbed progress.
    s.progress += (s.rawProgress - s.progress) * (1 - Math.exp(-9 * dt));
    const p = clamp(s.progress, 0, 1);

    // Smoothed scroll velocity in px/s.
    const scrollY = window.scrollY;
    const instant = dt > 0 ? (scrollY - s.lastScrollY) / dt : 0;
    s.lastScrollY = scrollY;
    s.scrollVel += (instant - s.scrollVel) * (1 - Math.exp(-7 * dt));
    if (Math.abs(s.scrollVel) < 0.5) s.scrollVel = 0;

    const mobile = safeW < 768;
    const halfH = VIEW_HALF_H;
    const halfW = halfH * (safeW / safeH);

    // Align hero keyframes to the live grab zone while the hero is near.
    frame.current += 1;
    if (s.heroZone && p < 0.44 && frame.current % 3 === 1) {
      const rect = s.heroZone.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        // Measure the zone where it sits in the hero at the top of the page,
        // so the companion holds its flank position while the hero scrolls
        // away instead of chasing the zone up the viewport.
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2 + window.scrollY;
        const nx = (cx - safeW / 2) / (safeW / 2);
        const ny = (cy - safeH / 2) / (safeH / 2);
        s.heroTarget = {
          x: clamp(nx * halfW, -halfW * 0.82, halfW * 0.82),
          y: clamp(-ny * halfH, -halfH * 0.78, halfH * 0.78),
        };
      }
    }

    const fallbackX = mobile ? halfW * 0.1 : 2.1;
    const fallbackY = mobile ? -halfH * 0.2 : 0;
    let heroX = s.heroTarget ? s.heroTarget.x : fallbackX;
    const heroY = s.heroTarget ? s.heroTarget.y : fallbackY;
    // Mobile hero sits centered-slightly-right below the CTA row.
    if (mobile) {
      heroX = clamp(heroX + halfW * 0.06, -halfW * 0.82, halfW * 0.82);
    }

    // Fit the object to the portrait camera frustum while keeping the
    // calibrated mobile proportions, then clamp travel so rings and
    // satellites never clip off the viewport edge.
    const mobileFit = clamp(safeW / 520, 0.72, 1);
    const target = mobile
      ? sampleMobileKeys(p, heroX, heroY, halfW, halfH, mobileFit)
      : sampleKeys(DESKTOP_KEYS, p, heroX, heroY);
    const safeX = Math.max(0, halfW - STAGE_RADIUS * target.scale - 0.08);
    const safeY = Math.max(0, halfH - STAGE_RADIUS * target.scale - 0.08);
    const boundX = Math.min(halfW * 0.66, safeX);
    const boundY = Math.min(halfH * 0.62, safeY);
    const x = clamp(target.x, -boundX, boundX);
    const y = clamp(target.y, -boundY, boundY);

    s.stage.x = x;
    s.stage.y = y;
    s.stage.scale = target.scale;
    s.stage.opacity = target.opacity;
    s.stage.bright = target.bright;
    s.stage.tilt = target.tilt;

    g.position.set(x, y, 0);
    g.scale.setScalar(target.scale);
    g.rotation.x = Math.sin(p * Math.PI * 2) * 0.04;
    g.rotation.y = Math.sin(p * Math.PI * 3) * 0.06;
    g.rotation.z =
      Math.sin(p * Math.PI * 2) * 0.06 +
      clamp(s.scrollVel * 0.00002, -0.06, 0.06);

    if (wrapRef.current) {
      wrapRef.current.style.opacity = target.opacity.toFixed(3);
    }
  });

  return (
    <group ref={groupRef} position={[2.1, 0, 0]}>
      <GravityScene theme={theme} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Public canvas                                                      */
/* ------------------------------------------------------------------ */
const FallbackLayer = () => (
  <div className="relative h-full w-full">
    <GravityFallback className="absolute right-[6%] top-1/2 hidden h-[42vmin] w-[42vmin] -translate-y-1/2 opacity-80 md:block" />
    <GravityFallback className="absolute bottom-[16%] right-[8%] h-[40vw] w-[40vw] opacity-55 md:hidden" />
  </div>
);

export default function ScrollStageCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const store = useRef(gravityStore);
  const { theme } = useTheme();
  const reduced = usePrefersReducedMotion();
  const [hidden, setHidden] = useState(false);

  const supported = useSyncExternalStore<boolean | null>(
    subscribeCapability,
    detectWebGL,
    getServerCapability,
  );

  // Full-document scrubbed scroll progress (scrub: 1.1).
  useEffect(() => {
    if (reduced) return;
    const s = store.current;
    gsap.registerPlugin(ScrollTrigger);
    const proxy = { p: 0 };
    const tween = gsap.to(proxy, {
      p: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
        invalidateOnRefresh: true,
      },
      onUpdate: () => {
        s.rawProgress = proxy.p;
      },
    });
    ScrollTrigger.refresh();
    const initialTrigger = tween.scrollTrigger;
    if (initialTrigger) {
      s.rawProgress = initialTrigger.progress;
      s.progress = initialTrigger.progress;
    }

    // Re-measure when dynamic sections (FAQ accordion, stack filters) change
    // the document height so the 0–100% scroll mapping stays accurate, and
    // whenever the viewport rotates or resizes.
    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", scheduleRefresh);
    window.addEventListener("orientationchange", scheduleRefresh);
    window.visualViewport?.addEventListener("resize", scheduleRefresh);

    return () => {
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("orientationchange", scheduleRefresh);
      window.visualViewport?.removeEventListener("resize", scheduleRefresh);
      tween.scrollTrigger?.kill();
      tween.kill();
      s.rawProgress = 0;
      s.progress = 0;
      s.scrollVel = 0;
      s.lastScrollY = window.scrollY;
      s.heroTarget = null;
    };
  }, [reduced]);

  // Viewport-normalized cursor tracking for magnetic tilt (fine pointers).
  useEffect(() => {
    if (supported !== true || reduced) return;
    const s = store.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    const onMove = (event: PointerEvent) => {
      s.pointer.x = clamp(
        (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
        -1,
        1,
      );
      s.pointer.y = clamp(
        (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2),
        -1,
        1,
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [supported, reduced]);

  // Pause the render loop while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (reduced || supported === false) {
    return (
      <div ref={wrapRef} className="h-full w-full">
        <FallbackLayer />
      </div>
    );
  }

  if (supported === null) return null;

  return (
    <div ref={wrapRef} className="h-full w-full">
      <GravityErrorBoundary fallback={<FallbackLayer />}>
        <Canvas
          frameloop={hidden ? "never" : "always"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, CAMERA_Z], fov: CAMERA_FOV }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <StageRig theme={theme} wrapRef={wrapRef} />
        </Canvas>
      </GravityErrorBoundary>
    </div>
  );
}
