"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/*  Design-space constants (all physics runs in 340 x 710 px space)    */
/* ------------------------------------------------------------------ */
const STAGE_W = 340;
const STAGE_H = 710;
const CARD_W = 300;
const SLOT_Y = 18;
const ANCHOR_X = 170;
const ANCHOR_Y = 28;
const ROPE_REST = 150; // anchor → punch slot at rest
const CARD_OFFSET = 36; // punch slot centre → keyring centre
const ROPE_L0 = ROPE_REST - CARD_OFFSET; // natural anchor → keyring length
const SEGMENTS = 11; // 12-node flexible lanyard
const NODE_COUNT = SEGMENTS + 1;

const GRAVITY = 2200; // px/s² in design space
const ROPE_STIFFNESS = 460; // elastic tension beyond natural length
const ROPE_DAMPING = 16;
const DRAG_STIFFNESS = 620; // critically damped pointer spring
const DRAG_DAMPING = 50;

type RopeNode = { x: number; y: number; px: number; py: number };

type DragState = {
  active: boolean;
  /** Grab point in card-local coordinates relative to the centre of mass. */
  localX: number;
  localY: number;
  targetX: number;
  targetY: number;
  lastX: number;
  lastY: number;
  lastT: number;
  vx: number;
  vy: number;
};

type Sim = {
  /* Rigid body — centre of mass in design space. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  /* Smoothed values for visual tilt only. */
  vxSmooth: number;
  vySmooth: number;
  omegaSmooth: number;
  /* 3D presentation tilt. */
  rx: number;
  ry: number;
  /* Geometry derived from the measured card height. */
  cardH: number;
  /** Slot → centre of mass distance. */
  comY: number;
  /** Centre of mass → keyring distance. */
  pivot: number;
  nodes: RopeNode[];
  started: boolean;
  inView: boolean;
  running: boolean;
  raf: number;
  last: number;
  drag: DragState;
};

function createRopeNodes(): RopeNode[] {
  return Array.from({ length: NODE_COUNT }, (_, i) => {
    const k = i / SEGMENTS;
    const x = ANCHOR_X;
    const y = ANCHOR_Y + ROPE_L0 * k;
    return { x, y, px: x, py: y };
  });
}

function resetRest(sim: Sim) {
  sim.x = ANCHOR_X;
  sim.y = ANCHOR_Y + ROPE_L0 + sim.pivot;
  sim.vx = 0;
  sim.vy = 0;
  sim.angle = 0;
  sim.omega = 0;
  sim.vxSmooth = 0;
  sim.vySmooth = 0;
  sim.omegaSmooth = 0;
  sim.rx = 0;
  sim.ry = 0;
  const nodes = sim.nodes;
  for (let i = 0; i < NODE_COUNT; i += 1) {
    const k = i / SEGMENTS;
    const x = ANCHOR_X;
    const y = ANCHOR_Y + ROPE_L0 * k;
    const n = nodes[i];
    n.x = x;
    n.y = y;
    n.px = x;
    n.py = y;
  }
}

function createSim(): Sim {
  const cardH = 480;
  const comY = cardH / 2 - SLOT_Y;
  const pivot = CARD_OFFSET + comY;
  const sim: Sim = {
    x: ANCHOR_X,
    y: ANCHOR_Y + ROPE_L0 + pivot,
    vx: 0,
    vy: 0,
    angle: 0,
    omega: 0,
    vxSmooth: 0,
    vySmooth: 0,
    omegaSmooth: 0,
    rx: 0,
    ry: 0,
    cardH,
    comY,
    pivot,
    nodes: createRopeNodes(),
    started: false,
    inView: false,
    running: false,
    raf: 0,
    last: 0,
    drag: {
      active: false,
      localX: 0,
      localY: 0,
      targetX: ANCHOR_X,
      targetY: ANCHOR_Y + ROPE_L0 + pivot,
      lastX: 0,
      lastY: 0,
      lastT: 0,
      vx: 0,
      vy: 0,
    },
  };
  return sim;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Smooth Catmull-Rom path through the rope nodes. */
function smoothPath(points: RopeNode[]): string {
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export default function HangingIdCard() {
  const { idCard, portrait } = profile.about;
  const { theme } = useTheme();
  const reduce = usePrefersReducedMotion();

  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const twillRef = useRef<SVGPathElement>(null);
  const stitchRef = useRef<SVGPathElement>(null);
  const monoARef = useRef<SVGTextElement>(null);
  const monoBRef = useRef<SVGTextElement>(null);
  const simRef = useRef<Sim>(createSim());

  const [scale, setScale] = useState(1);

  // Fit the fixed design-space stage into the available column width.
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const observer = new ResizeObserver(() => {
      const w = outer.clientWidth;
      if (w > 0) setScale(Math.min(1, w / STAGE_W));
    });
    observer.observe(outer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!outer || !stage || !card) return;

    const sim = simRef.current;
    const drag = sim.drag;

    /* ---------------- render (DOM writes only) ---------------- */
    const render = () => {
      const cos = Math.cos(sim.angle);
      const sin = Math.sin(sim.angle);
      const slotX = sim.x + sim.comY * sin;
      const slotY = sim.y - sim.comY * cos;

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${(slotX - CARD_W / 2).toFixed(2)}px, ${(slotY - SLOT_Y).toFixed(2)}px, 0) rotate(${sim.angle.toFixed(4)}rad)`;
      }
      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(900px) rotateY(${sim.ry.toFixed(2)}deg) rotateX(${sim.rx.toFixed(2)}deg)`;
      }
      if (sheenRef.current) {
        const sheenX = clamp(
          sim.ry * 6 + Math.sin(sim.angle) * 30,
          -125,
          125,
        );
        sheenRef.current.style.transform = `translateX(${sheenX.toFixed(1)}%) skewX(-14deg)`;
      }

      // Flexible lanyard strap
      const nodes = sim.nodes;
      const d = smoothPath(nodes);
      strapRef.current?.setAttribute("d", d);
      twillRef.current?.setAttribute("d", d);
      stitchRef.current?.setAttribute("d", d);

      const placeMono = (
        el: SVGTextElement | null,
        a: RopeNode,
        b: RopeNode,
      ) => {
        if (!el) return;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        let angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        if (angle > 90) angle -= 180;
        if (angle < -90) angle += 180;
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        el.style.opacity = clamp((len - 5) / 6, 0, 1).toFixed(2);
        el.setAttribute(
          "transform",
          `translate(${mx.toFixed(2)} ${my.toFixed(2)}) rotate(${angle.toFixed(2)})`,
        );
      };
      placeMono(monoARef.current, nodes[2], nodes[3]);
      placeMono(monoBRef.current, nodes[8], nodes[9]);

      // Dynamic elliptical ground shadow — follows X, shrinks/fades with height.
      const shadow = shadowRef.current;
      if (shadow) {
        const cardH = sim.cardH || 480;
        const floorY = ANCHOR_Y + ROPE_REST + cardH + 6;
        const bottomX = sim.x - Math.sin(sim.angle) * (cardH / 2);
        const bottomY = sim.y + Math.cos(sim.angle) * (cardH / 2);
        const gap = floorY - bottomY;
        const lift = clamp(gap / 170, -0.4, 1);
        const dx = (bottomX - ANCHOR_X) / 170;
        const sx = clamp(1.06 - lift * 0.38 - Math.abs(dx) * 0.12, 0.42, 1.22);
        const sy = clamp(1.02 - lift * 0.3, 0.55, 1.12);
        const opacity = clamp(0.42 - lift * 0.22 - Math.abs(dx) * 0.06, 0.08, 0.46);
        const blur = clamp(11 + lift * 14 + Math.abs(dx) * 2, 7, 26);
        shadow.style.transform = `translate3d(${(bottomX - 104).toFixed(1)}px, ${(floorY - 14).toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        shadow.style.opacity = opacity.toFixed(3);
        shadow.style.filter = `blur(${blur.toFixed(1)}px)`;
      }
    };

    const measure = () => {
      const h = card.offsetHeight || 480;
      if (Math.abs(h - sim.cardH) > 0.5) {
        sim.cardH = h;
        sim.comY = h / 2 - SLOT_Y;
        sim.pivot = CARD_OFFSET + sim.comY;
        if (!sim.started && !drag.active) resetRest(sim);
      }
    };
    measure();
    render();

    const resizeObserver = new ResizeObserver(() => {
      measure();
      if (!sim.running) render();
    });
    resizeObserver.observe(card);

    if (reduce) {
      return () => resizeObserver.disconnect();
    }

    /* ---------------- simulation ---------------- */
    const simulate = (dt: number, t: number) => {
      const I = (CARD_W * CARD_W + sim.cardH * sim.cardH) / 12;
      const steps = Math.min(6, Math.max(1, Math.ceil(dt / (1 / 180))));
      const h = dt / steps;

      for (let step = 0; step < steps; step += 1) {
        let fx = 0;
        let fy = GRAVITY; // gravity acts at the centre of mass
        let torque = 0;

        const cos = Math.cos(sim.angle);
        const sin = Math.sin(sim.angle);

        // Keyring point (rope attachment) relative to the centre of mass.
        const rx = sim.pivot * sin;
        const ry = -sim.pivot * cos;
        const ringX = sim.x + rx;
        const ringY = sim.y + ry;
        const vrx = sim.vx - sim.omega * ry;
        const vry = sim.vy + sim.omega * rx;

        // Elastic tether: zero force while slack, tension + damping when taut.
        const adx = ringX - ANCHOR_X;
        const ady = ringY - ANCHOR_Y;
        const dist = Math.hypot(adx, ady) || 1e-4;
        if (dist > ROPE_L0) {
          const nx = adx / dist;
          const ny = ady / dist;
          const vOut = vrx * nx + vry * ny;
          const tension =
            ROPE_STIFFNESS * (dist - ROPE_L0) +
            ROPE_DAMPING * Math.max(vOut, 0);
          const tx = -nx * tension;
          const ty = -ny * tension;
          fx += tx;
          fy += ty;
          torque += rx * ty - ry * tx;
        }

        // Free 2D drag: a critically damped spring pulls the exact grabbed
        // point to the pointer, so corner grabs naturally create torque.
        if (drag.active) {
          const lx = drag.localX;
          const ly = drag.localY;
          const rdx = lx * cos - ly * sin;
          const rdy = lx * sin + ly * cos;
          const gx = sim.x + rdx;
          const gy = sim.y + rdy;
          const vgx = sim.vx - sim.omega * rdy;
          const vgy = sim.vy + sim.omega * rdx;
          let fdx = (drag.targetX - gx) * DRAG_STIFFNESS - vgx * DRAG_DAMPING;
          let fdy = (drag.targetY - gy) * DRAG_STIFFNESS - vgy * DRAG_DAMPING;
          const fm = Math.hypot(fdx, fdy);
          const fmax = 26000;
          if (fm > fmax) {
            const k = fmax / fm;
            fdx *= k;
            fdy *= k;
          }
          fx += fdx;
          fy += fdy;
          torque += rdx * fdy - rdy * fdx;
        }

        sim.vx += fx * h;
        sim.vy += fy * h;
        sim.omega += (torque / I) * h;

        // Air damping.
        const lin = Math.exp(-0.16 * h);
        const ang = Math.exp(-0.7 * h);
        sim.vx *= lin;
        sim.vy *= lin;
        sim.omega *= ang;

        if (!drag.active) {
          // A whisper of ambient air keeps the resting badge alive.
          sim.vx += Math.sin(t * 0.65) * 3 * h;
          sim.omega += Math.sin(t * 0.8 + 0.6) * 0.02 * h;
        }

        sim.x += sim.vx * h;
        sim.y += sim.vy * h;
        sim.angle += sim.omega * h;

        // Recompute the keyring after integration for positional limits.
        const c2 = Math.cos(sim.angle);
        const s2 = Math.sin(sim.angle);
        const rx2 = sim.pivot * s2;
        const ry2 = -sim.pivot * c2;
        const ringX2 = sim.x + rx2;
        const ringY2 = sim.y + ry2;

        // The keyring cannot pass above the ceiling mount.
        const minRingY = ANCHOR_Y + 2;
        if (ringY2 < minRingY) {
          sim.y += minRingY - ringY2;
          if (sim.vy < 0) sim.vy = 0;
        }

        // Hard maximum rope length with an impulse at the ring.
        const dx2 = ringX2 - ANCHOR_X;
        const dy2 = ringY2 - ANCHOR_Y;
        const d2 = Math.hypot(dx2, dy2) || 1e-4;
        const maxLen = ROPE_L0 * 1.3;
        if (d2 > maxLen) {
          const nx = dx2 / d2;
          const ny = dy2 / d2;
          const over = d2 - maxLen;
          sim.x -= nx * over;
          sim.y -= ny * over;
          const rxn = rx2 * ny - ry2 * nx;
          const denom = 1 + (rxn * rxn) / I;
          const vrx2 = sim.vx - sim.omega * ry2;
          const vry2 = sim.vy + sim.omega * rx2;
          const vOut = vrx2 * nx + vry2 * ny;
          if (vOut > 0) {
            const j = -vOut / denom;
            sim.vx += j * nx;
            sim.vy += j * ny;
            sim.omega += (rxn * j) / I;
          }
        }

        // Soft stage bounds so the card stays reachable in every direction.
        const minX = 34;
        const maxX = STAGE_W - 34;
        if (sim.x < minX) {
          sim.x = minX;
          if (sim.vx < 0) sim.vx *= -0.25;
        } else if (sim.x > maxX) {
          sim.x = maxX;
          if (sim.vx > 0) sim.vx *= -0.25;
        }
        const maxY = STAGE_H - 54;
        if (sim.y > maxY) {
          sim.y = maxY;
          if (sim.vy > 0) sim.vy *= -0.25;
        }
      }

      /* ---- smoothed velocities & 3D presentation tilt ---- */
      const sEase = 1 - Math.exp(-9 * dt);
      sim.vxSmooth += (sim.vx - sim.vxSmooth) * sEase;
      sim.vySmooth += (sim.vy - sim.vySmooth) * sEase;
      sim.omegaSmooth += (sim.omega - sim.omegaSmooth) * sEase;

      const twistTarget = clamp(
        sim.omegaSmooth * 9 +
          (drag.active
            ? drag.vx * 0.012 - (drag.localX / (CARD_W / 2)) * 5
            : 0),
        -20,
        20,
      );
      const pitchTarget = clamp(
        -sim.vySmooth * 0.012 + (drag.active ? drag.vy * 0.006 : 0),
        -10,
        10,
      );
      const tiltEase = 1 - Math.exp(-8 * dt);
      sim.ry += (twistTarget - sim.ry) * tiltEase;
      sim.rx += (pitchTarget - sim.rx) * tiltEase;

      /* ---- Verlet lanyard: 12 nodes, 11 segments, max-length rope ---- */
      const cosF = Math.cos(sim.angle);
      const sinF = Math.sin(sim.angle);
      const ringX = sim.x + sim.pivot * sinF;
      const ringY = sim.y - sim.pivot * cosF;
      const dxA = ringX - ANCHOR_X;
      const dyA = ringY - ANCHOR_Y;
      const span = Math.hypot(dxA, dyA);
      // Slack: segments keep their natural max length and sag under gravity.
      // Taut / stretched: max length follows the span so the rope stays straight.
      const segLen = Math.max(ROPE_L0 / SEGMENTS, span / SEGMENTS);
      const nodes = sim.nodes;
      const dtc = Math.min(dt, 1 / 30);
      const damp = Math.pow(0.93, dtc * 60);
      const grav = 1500 * dtc * dtc;

      for (let i = 1; i < NODE_COUNT - 1; i += 1) {
        const n = nodes[i];
        const nvx = (n.x - n.px) * damp;
        const nvy = (n.y - n.py) * damp;
        n.px = n.x;
        n.py = n.y;
        n.x += nvx + Math.sin(t * 1.1 + i * 0.6) * 0.02;
        n.y += nvy + grav;
      }
      nodes[0].x = ANCHOR_X;
      nodes[0].y = ANCHOR_Y;
      nodes[0].px = ANCHOR_X;
      nodes[0].py = ANCHOR_Y;
      nodes[NODE_COUNT - 1].x = ringX;
      nodes[NODE_COUNT - 1].y = ringY;

      for (let iter = 0; iter < 10; iter += 1) {
        for (let i = 0; i < SEGMENTS; i += 1) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1e-4;
          // Inequality constraint: only pull back when a segment exceeds its
          // max length, which lets slack sections droop freely.
          if (d > segLen) {
            const diff = (d - segLen) / d;
            if (i === 0) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            } else if (i === SEGMENTS - 1) {
              a.x += dx * diff;
              a.y += dy * diff;
            } else {
              const ox = dx * diff * 0.5;
              const oy = dy * diff * 0.5;
              a.x += ox;
              a.y += oy;
              b.x -= ox;
              b.y -= oy;
            }
          }
        }
      }
      nodes[NODE_COUNT - 1].x = ringX;
      nodes[NODE_COUNT - 1].y = ringY;
    };

    const step = (now: number) => {
      if (!sim.running) return;
      const dt = Math.min(Math.max((now - sim.last) / 1000, 0.001), 0.033);
      sim.last = now;
      simulate(dt, now / 1000);
      render();
      sim.raf = requestAnimationFrame(step);
    };

    const syncRunning = () => {
      const shouldRun = sim.inView && !document.hidden;
      if (shouldRun && !sim.running) {
        sim.running = true;
        sim.last = performance.now();
        sim.raf = requestAnimationFrame(step);
      } else if (!shouldRun && sim.running) {
        sim.running = false;
        cancelAnimationFrame(sim.raf);
      }
    };

    /* ---------------- pointer interaction ---------------- */
    const toStage = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      const kx = STAGE_W / (rect.width || STAGE_W);
      const ky = STAGE_H / (rect.height || STAGE_H);
      return {
        x: (clientX - rect.left) * kx,
        y: (clientY - rect.top) * ky,
      };
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const p = toStage(event.clientX, event.clientY);
      const cos = Math.cos(sim.angle);
      const sin = Math.sin(sim.angle);
      const dx = p.x - sim.x;
      const dy = p.y - sim.y;
      const lx = dx * cos + dy * sin;
      const ly = -dx * sin + dy * cos;

      drag.active = true;
      drag.localX = clamp(lx, -CARD_W / 2 + 4, CARD_W / 2 - 4);
      drag.localY = clamp(ly, -(sim.comY + SLOT_Y) + 2, sim.cardH / 2 - 2);
      drag.targetX = p.x;
      drag.targetY = p.y;
      drag.lastX = p.x;
      drag.lastY = p.y;
      drag.lastT = performance.now();
      drag.vx = 0;
      drag.vy = 0;
      try {
        card.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is best-effort.
      }
      card.style.cursor = "grabbing";
      if (!sim.running) syncRunning();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active) return;
      const p = toStage(event.clientX, event.clientY);
      const now = performance.now();
      const dtm = Math.max(8, now - drag.lastT) / 1000;
      const vx = (p.x - drag.lastX) / dtm;
      const vy = (p.y - drag.lastY) / dtm;
      drag.vx += (vx - drag.vx) * 0.45;
      drag.vy += (vy - drag.vy) * 0.45;
      drag.lastX = p.x;
      drag.lastY = p.y;
      drag.lastT = now;
      drag.targetX = clamp(p.x, 8, STAGE_W - 8);
      drag.targetY = clamp(p.y, ANCHOR_Y + 2, STAGE_H - 8);
    };

    const endDrag = (event: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      try {
        card.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if capture was never granted.
      }
      card.style.cursor = "";
      // Fling inertia is already carried by the body; clamp for safety.
      sim.vx = clamp(sim.vx, -5000, 5000);
      sim.vy = clamp(sim.vy, -5000, 5000);
      sim.omega = clamp(sim.omega, -28, 28);
    };

    card.addEventListener("pointerdown", onPointerDown);
    card.addEventListener("pointermove", onPointerMove);
    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
    card.addEventListener("lostpointercapture", endDrag);

    /* ---------------- visibility & auto initial swing ---------------- */
    const onVisibility = () => syncRunning();
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        sim.inView = entry.isIntersecting;
        if (entry.isIntersecting && !sim.started) {
          sim.started = true;
          // Gentle auto swing on scroll-in.
          sim.angle = 0.07;
          sim.omega = 1.35;
        }
        syncRunning();
      },
      { threshold: 0.28 },
    );
    observer.observe(outer);

    return () => {
      sim.running = false;
      cancelAnimationFrame(sim.raf);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      card.removeEventListener("pointerdown", onPointerDown);
      card.removeEventListener("pointermove", onPointerMove);
      card.removeEventListener("pointerup", endDrag);
      card.removeEventListener("pointercancel", endDrag);
      card.removeEventListener("lostpointercapture", endDrag);
      drag.active = false;
    };
  }, [reduce]);

  const cardShadow =
    theme === "dark"
      ? "shadow-[0_30px_60px_-28px_rgba(0,0,0,0.92),0_12px_26px_-16px_rgba(0,0,0,0.75)]"
      : "shadow-[0_38px_70px_-28px_rgba(15,23,42,0.5),0_14px_28px_-14px_rgba(15,23,42,0.3)]";

  return (
    <div ref={outerRef} className="relative mx-auto w-full max-w-[340px]">
      <div className="relative w-full" style={{ height: STAGE_H * scale }}>
        <div
          ref={stageRef}
          className="absolute left-1/2 top-0 origin-top"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `translateX(-50%) scale(${scale})`,
          }}
        >
          {/* Ceiling mount + woven lanyard */}
          <svg
            viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="idcard-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="35%" stopColor="#94a3b8" />
                <stop offset="65%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient id="idcard-mount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#23262d" />
                <stop offset="100%" stopColor="#101216" />
              </linearGradient>
            </defs>

            {/* Ceiling anchor bar / mount slot */}
            <g>
              <rect
                x={118}
                y={7}
                width={104}
                height={19}
                rx={9.5}
                fill="url(#idcard-mount)"
                stroke="url(#idcard-metal)"
                strokeWidth={1.2}
              />
              <rect
                x={136}
                y={13.5}
                width={68}
                height={6}
                rx={3}
                fill="#09090b"
                stroke="#2c3038"
                strokeWidth={0.8}
              />
              <circle cx={128} cy={16.5} r={2.2} fill="#6b7280" />
              <circle cx={212} cy={16.5} r={2.2} fill="#6b7280" />
              <circle
                cx={ANCHOR_X}
                cy={ANCHOR_Y}
                r={4.6}
                fill="none"
                stroke="url(#idcard-metal)"
                strokeWidth={2.4}
              />
            </g>

            {/* Woven strap: dark webbing, emerald twill ticks, centre stitch */}
            <path
              ref={strapRef}
              fill="none"
              stroke="#0d0f13"
              strokeWidth={14}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={twillRef}
              fill="none"
              stroke="#10b981"
              strokeWidth={13}
              strokeOpacity={0.42}
              strokeDasharray="1.6 5.4"
              strokeLinecap="butt"
            />
            <path
              ref={stitchRef}
              fill="none"
              stroke="#34d399"
              strokeWidth={0.9}
              strokeOpacity={0.85}
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Subtle RAHI. monogram print along the strap */}
            <text
              ref={monoARef}
              textAnchor="middle"
              dy="3"
              fill="#f4f4f5"
              fillOpacity={0.82}
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontWeight: 800,
                fontSize: 8.5,
                letterSpacing: "0.12em",
              }}
            >
              RAHI.
            </text>
            <text
              ref={monoBRef}
              textAnchor="middle"
              dy="3"
              fill="#f4f4f5"
              fillOpacity={0.82}
              style={{
                fontFamily: "var(--font-syne), sans-serif",
                fontWeight: 800,
                fontSize: 8.5,
                letterSpacing: "0.12em",
              }}
            >
              RAHI.
            </text>
          </svg>

          {/* Dynamic elliptical ground shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[28px] w-[208px] rounded-[50%] will-change-transform"
            style={{
              background:
                "radial-gradient(closest-side, rgba(0,0,0,0.95), rgba(0,0,0,0.42) 55%, rgba(0,0,0,0) 100%)",
              opacity: 0.4,
              filter: "blur(12px)",
              transform: `translate3d(${ANCHOR_X - 104}px, ${ANCHOR_Y + ROPE_REST + 480 - 8}px, 0)`,
            }}
          />

          {/* Card + metal clasp assembly (rotates around the punch slot) */}
          <div
            ref={cardRef}
            role="group"
            aria-label={`${idCard.alt}. Drag freely to swing, spin, or fling the card.`}
            className={cn(
              "absolute left-0 top-0 w-[300px] select-none will-change-transform",
              reduce ? "cursor-default" : "cursor-grab touch-none",
            )}
            style={{
              transform: `translate3d(${ANCHOR_X - CARD_W / 2}px, ${ANCHOR_Y + ROPE_REST - SLOT_Y}px, 0)`,
              transformOrigin: `${CARD_W / 2}px ${SLOT_Y}px`,
            }}
          >
            {/* Metallic swivel clasp + keyring passing through the slot */}
            <div className="pointer-events-none absolute left-1/2 top-[-30px] z-30 -translate-x-1/2">
              <svg width="56" height="60" viewBox="0 0 56 60" aria-hidden="true">
                <circle
                  cx="28"
                  cy="12"
                  r="11"
                  fill="none"
                  stroke="url(#idcard-metal)"
                  strokeWidth="4"
                />
                <rect
                  x="21.5"
                  y="21"
                  width="13"
                  height="11"
                  rx="3.2"
                  fill="url(#idcard-metal)"
                />
                <rect
                  x="21.5"
                  y="30"
                  width="13"
                  height="23"
                  rx="6.5"
                  fill="none"
                  stroke="url(#idcard-metal)"
                  strokeWidth="3.4"
                />
              </svg>
            </div>

            {/* Tilting 3D body */}
            <div
              ref={tiltRef}
              className="relative will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-[20px] border text-[#f4f4f5]",
                  theme === "dark"
                    ? "border-white/10 bg-[#111317]"
                    : "border-[#2a2f38] bg-[#14181e]",
                  cardShadow,
                )}
              >
                {/* Emerald top accent trim */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#10b981] via-[#34d399] to-[#10b981]/0"
                />
                {/* Hairline rim */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-[20px] ring-1 ring-inset ring-white/[0.07]"
                />
                {/* Punch slot */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-[13px] z-10 h-[10px] w-[52px] -translate-x-1/2 rounded-full border border-white/10 bg-[var(--bg)] shadow-[inset_0_2px_5px_rgba(0,0,0,0.55)]"
                />

                <div className="relative z-10 px-5 pb-5 pt-9">
                  {/* Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <span className="font-display text-[15px] font-extrabold leading-none tracking-[-0.02em] text-[#f4f4f5]">
                      R.
                    </span>
                    <span className="font-mono text-[8.5px] uppercase leading-none tracking-[0.18em] text-white/50">
                      {idCard.edition}
                    </span>
                  </div>

                  {/* Framed portrait */}
                  <div className="relative mx-auto mt-5 aspect-[4/5] w-[176px] overflow-hidden rounded-xl border border-white/15 bg-[#0b0c0f] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.85)]">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="180px"
                      draggable={false}
                      className="pointer-events-none object-cover object-top"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />
                  </div>

                  {/* Identity */}
                  <p className="mt-4 text-center font-display text-[1.45rem] font-extrabold leading-none tracking-[-0.02em] text-[#f4f4f5]">
                    {idCard.name}
                  </p>
                  <p className="mt-2 text-center text-[12px] font-medium leading-snug text-white/80">
                    {idCard.role}
                  </p>
                  <p className="mt-1 text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-white/45">
                    {idCard.secondary}
                  </p>

                  {/* Bottom pill bar */}
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-3.5 pr-1.5">
                    <span className="flex items-center gap-2">
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-70" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                      </span>
                      <span className="font-mono text-[8.5px] font-medium uppercase leading-none tracking-[0.18em] text-white/80">
                        {idCard.pill}
                      </span>
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10b981] text-[#04140e]">
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>

                {/* Moving specular sheen */}
                <span
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-[-25%] left-0 z-20 w-[62%] will-change-transform"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 18%, rgba(255,255,255,0.11) 44%, rgba(255,255,255,0.03) 56%, transparent 78%)",
                    transform: "translateX(0%) skewX(-14deg)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hint + caption */}
      <div className="mt-1 flex flex-col items-center gap-2 text-center">
        {reduce ? null : (
          <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-accent"
            />
            {idCard.hint}
          </p>
        )}
        <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted/70">
          {portrait.caption}
        </p>
      </div>
    </div>
  );
}
