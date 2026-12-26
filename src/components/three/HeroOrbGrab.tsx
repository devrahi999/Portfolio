"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, gravityStore } from "./gravity";

/**
 * Invisible Hero hit-area that forwards drag and click gestures to the
 * persistent 3D companion's shared physics store. It sits inside the hero
 * grid where the companion is aligned, so the visible object can be grabbed
 * directly even though the WebGL layer itself is pointer-events-none.
 */
export default function HeroOrbGrab() {
  const zoneRef = useRef<HTMLDivElement>(null);
  const store = useRef(gravityStore);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    const s = store.current;
    const ph = s.physics;
    s.heroZone = zone;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      ph.dragging = true;
      ph.startX = event.clientX;
      ph.startY = event.clientY;
      ph.lastX = event.clientX;
      ph.lastY = event.clientY;
      ph.lastT = performance.now();
      ph.moved = 0;
      try {
        zone.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is best-effort.
      }
      zone.style.cursor = "grabbing";
      setInteracted(true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!ph.dragging) return;
      const now = performance.now();
      const dtm = Math.max(8, now - ph.lastT) / 1000;
      const dx = event.clientX - ph.lastX;
      const dy = event.clientY - ph.lastY;
      ph.lastT = now;
      ph.lastX = event.clientX;
      ph.lastY = event.clientY;
      ph.moved += Math.abs(dx) + Math.abs(dy);

      ph.rot.y += dx * 0.008;
      ph.rot.x += dy * 0.006;
      ph.vel.y = clamp((dx * 0.008) / dtm, -18, 18);
      ph.vel.x = clamp((dy * 0.006) / dtm, -12, 12);

      ph.pull.x = clamp((event.clientX - ph.startX) * 0.0022, -0.58, 0.58);
      ph.pull.y = clamp(-(event.clientY - ph.startY) * 0.0022, -0.58, 0.58);
    };

    const endDrag = () => {
      if (!ph.dragging) return;
      ph.dragging = false;
      ph.pullVel.x = 0;
      ph.pullVel.y = 0;
      if (ph.moved < 8) {
        // A click or tap: fire the radial gravity pulse.
        ph.vel.x = 0;
        ph.vel.y = 0;
        ph.pulse = 1;
      }
      zone.style.cursor = "";
    };

    zone.addEventListener("pointerdown", onPointerDown);
    zone.addEventListener("pointermove", onPointerMove);
    zone.addEventListener("pointerup", endDrag);
    zone.addEventListener("pointercancel", endDrag);
    zone.addEventListener("lostpointercapture", endDrag);

    return () => {
      zone.removeEventListener("pointerdown", onPointerDown);
      zone.removeEventListener("pointermove", onPointerMove);
      zone.removeEventListener("pointerup", endDrag);
      zone.removeEventListener("pointercancel", endDrag);
      zone.removeEventListener("lostpointercapture", endDrag);
      if (s.heroZone === zone) s.heroZone = null;
      ph.dragging = false;
    };
  }, []);

  return (
    <div
      ref={zoneRef}
      role="group"
      aria-label="Interactive 3D companion. Drag to rotate or click to pulse."
      className="group relative h-full w-full cursor-grab touch-pan-y select-none rounded-full"
    >
      <span className="sr-only">
        Interactive 3D icosahedral core with orbiting emerald rings and
        satellites. Drag or click to interact.
      </span>
      <p
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 text-center font-mono text-[9.5px] uppercase tracking-[0.24em] text-muted transition-opacity duration-700 ease-out sm:text-[10px] ${
          interacted ? "opacity-0" : "opacity-70"
        }`}
      >
        Drag or click to interact
      </p>
    </div>
  );
}
