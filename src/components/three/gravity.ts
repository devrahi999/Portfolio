/**
 * Shared state for the persistent scroll-traveling 3D companion.
 *
 * The scene (ScrollStageCanvas) and the Hero drag hit-area (HeroOrbGrab) are
 * separate client components, so they coordinate through this single module
 * store. It holds no user data — only transient animation state.
 */
export type ThemeName = "dark" | "light";

export type Physics = {
  rot: { x: number; y: number; z: number };
  vel: { x: number; y: number };
  pull: { x: number; y: number };
  pullVel: { x: number; y: number };
  pulse: number;
  dragging: boolean;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastT: number;
  moved: number;
};

export type StageState = {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  bright: number;
  tilt: number;
};

export type GravityStore = {
  physics: Physics;
  /** Normalized cursor offset from viewport center, -1..1 (desktop). */
  pointer: { x: number; y: number };
  /** Scroll progress 0..1, already scrubbed by ScrollTrigger. */
  rawProgress: number;
  /** Extra frame-smoothed scroll progress used for transforms. */
  progress: number;
  /** Smoothed scroll velocity in px/s. */
  scrollVel: number;
  lastScrollY: number;
  stage: StageState;
  /** Live Hero grab zone, used to align the companion with the hero column. */
  heroZone: HTMLElement | null;
  heroTarget: { x: number; y: number } | null;
};

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function createPhysics(): Physics {
  return {
    rot: { x: -0.18, y: 0.4, z: 0 },
    vel: { x: 0, y: 0 },
    pull: { x: 0, y: 0 },
    pullVel: { x: 0, y: 0 },
    pulse: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    moved: 0,
  };
}

export const CAMERA_Z = 11.5;
export const CAMERA_FOV = 42;
/** Visible world half-height at z = 0 for the stage camera. */
export const VIEW_HALF_H =
  CAMERA_Z * Math.tan((CAMERA_FOV * Math.PI) / 360);

function createStore(): GravityStore {
  return {
    physics: createPhysics(),
    pointer: { x: 0, y: 0 },
    rawProgress: 0,
    progress: 0,
    scrollVel: 0,
    lastScrollY: 0,
    stage: { x: 2.1, y: 0, scale: 1, opacity: 1, bright: 1, tilt: 0 },
    heroZone: null,
    heroTarget: null,
  };
}

// Pinned on globalThis so the async stage chunk and the Hero hit-area always
// share one store instance regardless of how the bundler splits modules.
const globalStore = globalThis as typeof globalThis & {
  __rahiGravityStore?: GravityStore;
};

export const gravityStore: GravityStore =
  globalStore.__rahiGravityStore ??
  (globalStore.__rahiGravityStore = createStore());
