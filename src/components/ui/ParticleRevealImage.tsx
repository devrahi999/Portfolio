"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type ParticleRevealImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

type SampleParticle = {
  gx: number;
  gy: number;
  color: string;
  /** Scatter offset in viewport-fraction units (biased right / entry path). */
  ox: number;
  oy: number;
  /** Per-particle start delay in seconds. */
  delay: number;
  accent: boolean;
};

const COLS = 48;
const ROWS = 36;
const DELAY_MAX = 0.12;
const FLIGHT = 0.86;
const FADE = 0.25;

/**
 * Image with a canvas particle-assembly reveal.
 *
 * Samples the source image once into a 48x36 colour grid, then when the card
 * scrolls into view scatters those micro-particles along the card's entry
 * trajectory and flies them into their exact pixel positions (~0.98s). The
 * finished mosaic crossfades (0.25s) into the crisp next/image underneath and
 * the canvas unmounts so zero animation overhead lingers.
 *
 * Reduced motion, image errors, or missing 2D canvas fall back to the crisp
 * image immediately.
 */
export default function ParticleRevealImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
}: ParticleRevealImageProps) {
  const reduce = usePrefersReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<SampleParticle[] | null>(null);
  const [ready, setReady] = useState(false);
  const [finished, setFinished] = useState(false);

  /* ---- 1. Sample the image into a tiny offscreen grid ---- */
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const img = new window.Image();
    img.decoding = "async";

    const onLoad = () => {
      if (cancelled || particlesRef.current) return;
      try {
        const off = document.createElement("canvas");
        off.width = COLS;
        off.height = ROWS;
        const octx = off.getContext("2d", { willReadFrequently: true });
        if (!octx) return;
        octx.drawImage(img, 0, 0, COLS, ROWS);
        const data = octx.getImageData(0, 0, COLS, ROWS).data;
        const particles: SampleParticle[] = [];
        for (let gy = 0; gy < ROWS; gy += 1) {
          for (let gx = 0; gx < COLS; gx += 1) {
            const idx = (gy * COLS + gx) * 4;
            const r = data[idx] ?? 0;
            const g = data[idx + 1] ?? 0;
            const b = data[idx + 2] ?? 0;
            particles.push({
              gx,
              gy,
              color: `rgb(${r},${g},${b})`,
              ox: 0.12 + Math.random() * 0.88,
              oy: (Math.random() - 0.5) * 0.9,
              delay: Math.random() * DELAY_MAX,
              accent: (gx * 7 + gy * 13) % 11 === 0,
            });
          }
        }
        particlesRef.current = particles;
        if (!cancelled) setReady(true);
      } catch {
        // Canvas sampling unavailable (e.g. tainted context) — keep crisp image.
      }
    };

    img.onload = onLoad;
    img.onerror = () => {
      // Keep crisp image fallback.
    };
    img.src = src;
    if (img.complete && img.naturalWidth > 0) onLoad();

    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, [src, reduce]);

  /* ---- 2. Animate particles into place when the card enters view ---- */
  useEffect(() => {
    if (!ready || finished || reduce) return;
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const imageWrap = imageWrapRef.current;
    const particles = particlesRef.current;
    if (!box || !canvas || !imageWrap || !particles) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFinished(true);
      return;
    }

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = false;
    let started = false;
    let startTime = 0;

    const resize = () => {
      const rect = box.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const frame = (now: number) => {
      if (!running) return;
      const elapsed = (now - startTime) / 1000;
      const formEnd = DELAY_MAX + FLIGHT;
      const fade = Math.min(1, Math.max(0, (elapsed - formEnd) / FADE));

      ctx.clearRect(0, 0, width, height);

      if (fade > 0) {
        // Crossfade the finished mosaic into the razor-sharp image.
        canvas.style.opacity = (1 - fade).toFixed(3);
        imageWrap.style.opacity = fade.toFixed(3);
      } else {
        imageWrap.style.opacity = "0";
        canvas.style.opacity = "1";
      }

      const cellW = width / COLS;
      const cellH = height / ROWS;
      const cell = Math.max(cellW, cellH);

      for (const p of particles) {
        const u = Math.min(1, Math.max(0, (elapsed - p.delay) / FLIGHT));
        const e = 1 - Math.pow(1 - u, 4); // snap into place
        const tx = (p.gx + 0.5) * cellW;
        const ty = (p.gy + 0.5) * cellH;
        const startX = tx + (p.ox + (p.gx / COLS - 0.5) * 0.22) * width;
        const startY = ty + p.oy * height;
        const x = startX + (tx - startX) * e;
        const y = startY + (ty - startY) * e;
        const size = cell * (0.42 + 0.68 * e) + 0.5;

        ctx.globalAlpha = 0.2 + 0.8 * e;
        ctx.fillStyle = p.color;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);

        // Subtle emerald highlight while the particles are still in flight.
        if (p.accent && e < 0.92) {
          ctx.globalAlpha = (1 - e) * 0.55;
          ctx.fillStyle = "#34d399";
          ctx.fillRect(x - size * 0.34, y - size * 0.34, size * 0.68, size * 0.68);
        }
      }
      ctx.globalAlpha = 1;

      if (elapsed >= formEnd + FADE) {
        running = false;
        canvas.style.opacity = "0";
        imageWrap.style.opacity = "1";
        setFinished(true);
        return;
      }
      raf = window.requestAnimationFrame(frame);
    };

    const begin = () => {
      if (started || running) return;
      started = true;
      running = true;
      startTime = performance.now();
      frame(startTime);
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry?.isIntersecting) {
                begin();
                intersectionObserver?.disconnect();
              }
            },
            { threshold: 0.2 },
          )
        : null;

    if (intersectionObserver) intersectionObserver.observe(box);
    else begin();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize();
          })
        : null;
    resizeObserver?.observe(box);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [ready, finished, reduce]);

  const hideImage = ready && !finished && !reduce;

  return (
    <div ref={boxRef} className={`absolute inset-0 ${className ?? ""}`}>
      <div
        ref={imageWrapRef}
        className="absolute inset-0"
        style={{ opacity: hideImage ? 0 : 1 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          draggable={false}
          className="object-cover"
        />
      </div>
      {hideImage ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity: 0 }}
        />
      ) : null}
    </div>
  );
}
