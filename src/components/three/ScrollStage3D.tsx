"use client";

import ScrollStageCanvas from "./ScrollStageCanvas";

/**
 * Persistent fixed viewport layer that hosts the scroll-traveling 3D
 * companion on the homepage. Sits behind content (z-10) and never
 * intercepts pointer events.
 *
 * The canvas module is imported statically (not through next/dynamic) so
 * WebGL initializes on the very first client hydration pass instead of
 * waiting for an async chunk fetch. The Canvas itself still renders only on
 * the client, keeping the SSR HTML and LCP untouched.
 */
export default function ScrollStage3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      <ScrollStageCanvas />
    </div>
  );
}
