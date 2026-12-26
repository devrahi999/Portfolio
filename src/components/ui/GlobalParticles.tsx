"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
  depth: number;
  phase: number;
  twinkle: number;
  sx: number;
  sy: number;
};

const DESKTOP_COUNT = 58;
const MOBILE_COUNT = 35;
const LINK_DISTANCE = 112;
const REPEL_RADIUS = 132;

function wrap(value: number, size: number, margin: number): number {
  const span = size + margin * 2;
  return ((((value + margin) % span) + span) % span) - margin;
}

/**
 * Single full-viewport background particle field. A fixed HTML5 Canvas 2D
 * layer (z-0, pointer-events-none) that stays independent of the 3D stage and
 * remains subtly visible across every section from Hero to Footer.
 *
 * - ~58 crisp micro-particles on desktop, ~35 on narrow screens
 * - Gentle organic drift + scroll depth parallax + faint constellation links
 * - Subtle pointer repulsion on fine-pointer desktops
 * - Theme adaptive emerald/slate palette, DPR capped at 1.5
 * - Pauses automatically when the tab is hidden; static for reduced motion
 */
export default function GlobalParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = theme !== "light";
    const accentRgb = isDark ? "16,185,129" : "5,150,105";
    const neutralRgb = isDark ? "82,82,91" : "161,161,170";
    const accentDot = `rgba(${accentRgb},`;
    const neutralDot = `rgba(${neutralRgb},`;
    const linkSoft = `rgba(${accentRgb},`;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const targetCount = () => (width < 640 ? MOBILE_COUNT : DESKTOP_COUNT);

    const makeParticle = (): Particle => {
      const accent = Math.random() < 0.34;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.2,
        r: accent ? 1.3 + Math.random() * 1.2 : 0.85 + Math.random() * 1.0,
        accent,
        depth: 0.35 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.55 + Math.random() * 0.45,
        sx: 0,
        sy: 0,
      };
    };

    const seed = () => {
      const n = targetCount();
      particles = Array.from({ length: n }, makeParticle);
    };

    const resize = () => {
      const nextW = Math.max(1, Math.round(window.innerWidth));
      const nextH = Math.max(1, Math.round(window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const prevW = width || nextW;
      const prevH = height || nextH;
      width = nextW;
      height = nextH;
      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0 || particles.length !== targetCount()) {
        seed();
      } else {
        const rx = nextW / prevW;
        const ry = nextH / prevH;
        for (const p of particles) {
          p.x *= rx;
          p.y *= ry;
        }
      }

      if (reduce) drawStatic();
    };

    const project = (now: number, scrollY: number) => {
      for (const p of particles) {
        // Organic drift + depth-based scroll parallax.
        const driftX = Math.sin(now * 0.00018 + p.phase) * p.depth * 7;
        const driftY = Math.cos(now * 0.00015 + p.phase * 1.4) * p.depth * 5;
        p.sx = wrap(p.x + driftX, width, 24);
        p.sy = wrap(p.y + driftY - scrollY * p.depth * 0.07, height, 24);
      }
    };

    const drawDots = (now: number, staticMode: boolean) => {
      for (const p of particles) {
        const twinkle = staticMode
          ? 0.85
          : 0.72 + Math.sin(now * 0.0011 + p.phase * 3) * 0.28 * p.twinkle;
        const alpha = (p.accent ? 0.62 : 0.48) * twinkle * (0.65 + p.depth * 0.35);
        ctx.beginPath();
        ctx.fillStyle = `${p.accent ? accentDot : neutralDot}${alpha.toFixed(3)})`;
        ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawLinks = () => {
      ctx.lineWidth = 1;
      const maxSq = LINK_DISTANCE * LINK_DISTANCE;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxSq && distSq > 0.01) {
            const alpha = (1 - Math.sqrt(distSq) / LINK_DISTANCE) * 0.15;
            ctx.strokeStyle = `${linkSoft}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      project(0, window.scrollY);
      drawLinks();
      drawDots(0, true);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const scrollY = window.scrollY;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < REPEL_RADIUS * REPEL_RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / REPEL_RADIUS) * 150 * dt;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        if (p.x < -24) p.x = width + 24;
        if (p.x > width + 24) p.x = -24;
        if (p.y < -24) p.y = height + 24;
        if (p.y > height + 24) p.y = -24;
      }

      project(now, scrollY);
      ctx.clearRect(0, 0, width, height);
      drawLinks();
      drawDots(now, false);

      rafId = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduce || document.hidden) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !finePointer.matches) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onPointerOut = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    let resizeFrame = 0;
    const scheduleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleResize)
        : null;
    resizeObserver?.observe(canvas);
    resize();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("resize", scheduleResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reduce) {
      drawStatic();
    } else {
      start();
    }

    return () => {
      stop();
      window.cancelAnimationFrame(resizeFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("resize", scheduleResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [theme, reduce]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
