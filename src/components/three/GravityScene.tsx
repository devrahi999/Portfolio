"use client";

import { Component, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Color,
  EdgesGeometry,
  IcosahedronGeometry,
  OctahedronGeometry,
  type AmbientLight,
  type DirectionalLight,
  type Group,
  type LineBasicMaterial,
  type Mesh,
  type MeshBasicMaterial,
  type MeshStandardMaterial,
} from "three";
import { clamp, gravityStore, type ThemeName } from "./gravity";

/* ------------------------------------------------------------------ */
/*  Palette — dark obsidian / light architectural ceramic              */
/*  Lit by three directional lights + ambient only (no environment     */
/*  map, no heavy drei abstractions).                                  */
/* ------------------------------------------------------------------ */
type Palette = {
  core: string;
  metalness: number;
  roughness: number;
  edges: string;
  edgeOpacity: number;
  ring: string;
  ringOpacity: number;
  satellite: string;
  satelliteAlt: string;
  ambient: number;
  key: number;
  keyColor: string;
  rim: number;
  rimColor: string;
  fill: number;
  pulse: string;
};

export const PALETTES: Record<ThemeName, Palette> = {
  dark: {
    core: "#181b21",
    metalness: 0.5,
    roughness: 0.3,
    edges: "#10B981",
    edgeOpacity: 0.92,
    ring: "#10B981",
    ringOpacity: 0.78,
    satellite: "#34D399",
    satelliteAlt: "#8E9299",
    ambient: 0.55,
    key: 3.2,
    keyColor: "#E6EEFF",
    rim: 2.2,
    rimColor: "#10B981",
    fill: 0.85,
    pulse: "#34D399",
  },
  light: {
    core: "#E2E5EA",
    metalness: 0.2,
    roughness: 0.28,
    edges: "#18181B",
    edgeOpacity: 0.88,
    ring: "#059669",
    ringOpacity: 0.86,
    satellite: "#059669",
    satelliteAlt: "#3F3F46",
    ambient: 0.95,
    key: 3.2,
    keyColor: "#FFFFFF",
    rim: 1.1,
    rimColor: "#34D399",
    fill: 1.45,
    pulse: "#059669",
  },
};

/* ------------------------------------------------------------------ */
/*  Graceful SVG fallback (no WebGL / reduced motion)                  */
/* ------------------------------------------------------------------ */
function polygonPoints(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  offsetDeg = 0,
): string {
  return Array.from({ length: sides }, (_, i) => {
    const a = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
}

export function GravityFallback({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className={className}
      role="img"
      aria-label="Faceted icosahedral core inside two emerald orbital rings"
    >
      <defs>
        <radialGradient id="gravity-fallback-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="240" r="232" fill="url(#gravity-fallback-glow)" />

      <g fill="none" stroke="var(--accent)" strokeLinecap="round">
        <ellipse
          cx="240"
          cy="240"
          rx="206"
          ry="62"
          transform="rotate(-24 240 240)"
          strokeWidth="1.4"
          opacity="0.8"
        />
        <ellipse
          cx="240"
          cy="240"
          rx="184"
          ry="52"
          transform="rotate(38 240 240)"
          strokeWidth="1"
          opacity="0.45"
        />
      </g>

      <g>
        <polygon
          points={polygonPoints(240, 240, 114, 6, -90)}
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <polygon
          points={polygonPoints(240, 240, 114, 6, -90)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <polygon
          points={polygonPoints(240, 240, 62, 3, 90)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.8"
        />
        <polygon
          points={polygonPoints(240, 240, 62, 3, -90)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.5"
        />
      </g>

      <g fill="var(--accent)">
        <circle cx="86" cy="318" r="5" />
        <circle cx="402" cy="168" r="4" />
        <circle cx="122" cy="140" r="3" />
        <circle cx="368" cy="336" r="3.5" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Capability detection                                               */
/* ------------------------------------------------------------------ */
let cachedWebGL: boolean | undefined;

export function detectWebGL(): boolean {
  if (cachedWebGL !== undefined) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    if (!context) {
      cachedWebGL = false;
      return cachedWebGL;
    }
    const gl = context as WebGLRenderingContext;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cachedWebGL = true;
    return cachedWebGL;
  } catch {
    cachedWebGL = false;
    return cachedWebGL;
  }
}

export const subscribeCapability = () => () => {};
export const getServerCapability = (): boolean | null => null;

export class GravityErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn(
      "ScrollStage3D: WebGL unavailable, showing SVG fallback.",
      error,
    );
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/*  Satellite layout — a few sleek geometric satellites only           */
/* ------------------------------------------------------------------ */
const SATELLITES: Array<{
  radius: number;
  angle: number;
  y: number;
  size: number;
  accent: boolean;
}> = [
  { radius: 2.02, angle: 0.3, y: 0.36, size: 0.13, accent: true },
  { radius: 2.24, angle: 1.45, y: -0.3, size: 0.095, accent: false },
  { radius: 2.34, angle: 2.75, y: -0.14, size: 0.12, accent: true },
  { radius: 1.9, angle: 4.05, y: 0.42, size: 0.1, accent: false },
  { radius: 2.16, angle: 5.35, y: -0.38, size: 0.105, accent: true },
];

/* ------------------------------------------------------------------ */
/*  Scene                                                              */
/* ------------------------------------------------------------------ */
export function GravityScene({ theme }: { theme: ThemeName }) {
  // Local ref to the shared store so frame updates mutate a ref (allowed)
  // rather than a prop. Zero React state updates happen inside useFrame.
  const store = useRef(gravityStore);
  const tiltRef = useRef<Group>(null);
  const clusterRef = useRef<Group>(null);
  const spinRef = useRef<Group>(null);
  const satRef = useRef<Group>(null);
  const pulseRef = useRef<Mesh>(null);
  const pulseMatRef = useRef<MeshBasicMaterial>(null);
  const ringARef = useRef<Mesh>(null);
  const ringBRef = useRef<Mesh>(null);

  const ambientRef = useRef<AmbientLight>(null);
  const keyRef = useRef<DirectionalLight>(null);
  const rimRef = useRef<DirectionalLight>(null);
  const fillRef = useRef<DirectionalLight>(null);

  const coreMatRef = useRef<MeshStandardMaterial>(null);
  const edgeMatRef = useRef<LineBasicMaterial>(null);
  const ringMatRef = useRef<MeshBasicMaterial>(null);
  const ringMat2Ref = useRef<MeshBasicMaterial>(null);
  const satMatsRef = useRef<MeshStandardMaterial[]>([]);

  const geos = useMemo(() => {
    const core = new IcosahedronGeometry(1.02, 1);
    const edges = new EdgesGeometry(core, 1);
    const inner = new EdgesGeometry(new IcosahedronGeometry(0.7, 0), 1);
    const octa = new OctahedronGeometry(1, 0);
    return { core, edges, inner, octa };
  }, []);

  const targets = useMemo(() => {
    const p = PALETTES[theme];
    return {
      core: new Color(p.core),
      edges: new Color(p.edges),
      ring: new Color(p.ring),
      satellite: new Color(p.satellite),
      satelliteAlt: new Color(p.satelliteAlt),
      keyColor: new Color(p.keyColor),
      rimColor: new Color(p.rimColor),
      pulse: new Color(p.pulse),
      palette: p,
    };
  }, [theme]);

  useFrame((state, delta) => {
    const shared = store.current;
    const ph = shared.physics;
    const mesh = spinRef.current;
    const cluster = clusterRef.current;
    const tilt = tiltRef.current;
    const sat = satRef.current;
    if (!mesh || !cluster || !tilt || !sat) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const ease = 1 - Math.exp(-3.2 * dt);
    const { stage, pointer, progress, scrollVel } = shared;

    /* ---- Rotation, inertia & gravity spring-back ---- */
    if (!ph.dragging) {
      ph.rot.x += ph.vel.x * dt;
      ph.rot.y += ph.vel.y * dt;

      const inertia = Math.exp(-2.15 * dt);
      ph.vel.x *= inertia;
      ph.vel.y *= inertia;

      // Slow ambient drift plus scroll-velocity rotation along Y and Z.
      const spinFromScroll = clamp(scrollVel, -5000, 5000) * 0.0011;
      ph.rot.y += (0.14 + progress * 1.1 + spinFromScroll) * dt;
      ph.rot.z += (spinFromScroll * 0.85 - ph.rot.z * 0.45) * dt;
      ph.rot.z = clamp(ph.rot.z, -1.15, 1.15);

      // Gently level the pitch back toward neutral.
      ph.rot.x += -ph.rot.x * 0.5 * dt;
      ph.rot.x = clamp(ph.rot.x, -0.95, 0.95);

      // Elastic spring pulling the displaced core back to center.
      const stiffness = 34;
      const damping = 6.4;
      ph.pullVel.x += (-ph.pull.x * stiffness - ph.pullVel.x * damping) * dt;
      ph.pullVel.y += (-ph.pull.y * stiffness - ph.pullVel.y * damping) * dt;
      ph.pull.x += ph.pullVel.x * dt;
      ph.pull.y += ph.pullVel.y * dt;
    } else {
      ph.rot.z *= Math.exp(-1.5 * dt);
    }

    ph.pulse *= Math.exp(-3.1 * dt);
    if (ph.pulse < 0.002) ph.pulse = 0;

    mesh.rotation.set(ph.rot.x, ph.rot.y, ph.rot.z);
    cluster.position.set(ph.pull.x, ph.pull.y, 0);

    /* ---- Magnetic cursor tilt & float ---- */
    tilt.rotation.y += (pointer.x * 0.3 - tilt.rotation.y) * ease;
    tilt.rotation.x += (pointer.y * 0.18 - tilt.rotation.x) * ease;
    tilt.position.y += (Math.sin(t * 0.75) * 0.06 - tilt.position.y) * ease;

    /* ---- Orbital rings tilt with scroll stage ---- */
    const ringTilt = clamp(stage.tilt, 0, 1);
    if (ringARef.current) {
      ringARef.current.rotation.set(
        Math.PI / 2.35 + ringTilt * 0.95 + Math.sin(t * 0.23) * 0.06,
        0.24 + ringTilt * 0.9,
        0.42 - ringTilt * 0.7,
      );
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.set(
        Math.PI / 1.75 - ringTilt * 1.1 + Math.sin(t * 0.19) * 0.05,
        -0.5 - ringTilt * 0.75,
        -0.6 + ringTilt * 1.15,
      );
    }

    /* ---- Orbit motion & gravity pulse ---- */
    sat.rotation.y = t * 0.12;
    sat.rotation.z = Math.sin(t * 0.21) * 0.08;
    sat.scale.setScalar(1 + ph.pulse * 0.24);

    if (pulseMatRef.current && pulseRef.current) {
      pulseMatRef.current.opacity = ph.pulse * 0.55;
      const s = 1 + (1 - ph.pulse) * 0.55;
      pulseRef.current.scale.setScalar(s);
      pulseRef.current.quaternion
        .copy(tilt.quaternion)
        .invert()
        .multiply(state.camera.quaternion);
      pulseRef.current.visible = ph.pulse > 0.01;
    }

    /* ---- Smooth theme & brightness interpolation ---- */
    const k = 1 - Math.exp(-6.5 * dt);
    const { palette } = targets;
    const br = clamp(stage.bright, 0.45, 1.15);

    if (coreMatRef.current) {
      const mat = coreMatRef.current;
      mat.color.lerp(targets.core, k);
      mat.metalness += (palette.metalness - mat.metalness) * k;
      mat.roughness += (palette.roughness - mat.roughness) * k;
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.color.lerp(targets.edges, k);
      edgeMatRef.current.opacity +=
        (palette.edgeOpacity * (0.7 + 0.3 * br) - edgeMatRef.current.opacity) * k;
    }
    if (ringMatRef.current) {
      ringMatRef.current.color.lerp(targets.ring, k);
      ringMatRef.current.opacity +=
        (palette.ringOpacity * (0.7 + 0.3 * br) - ringMatRef.current.opacity) * k;
    }
    if (ringMat2Ref.current) {
      ringMat2Ref.current.color.lerp(targets.ring, k);
      ringMat2Ref.current.opacity +=
        (palette.ringOpacity * 0.55 * (0.7 + 0.3 * br) -
          ringMat2Ref.current.opacity) *
        k;
    }
    if (pulseMatRef.current) {
      pulseMatRef.current.color.lerp(targets.pulse, k);
    }
    satMatsRef.current.forEach((mat) => {
      if (!mat) return;
      mat.color.lerp(
        mat.userData.accent ? targets.satellite : targets.satelliteAlt,
        k,
      );
      mat.emissive.lerp(
        mat.userData.accent ? targets.satellite : targets.satelliteAlt,
        k,
      );
      mat.emissiveIntensity +=
        ((mat.userData.accent ? 0.5 : 0.05) * br - mat.emissiveIntensity) * k;
    });
    if (ambientRef.current) {
      ambientRef.current.intensity +=
        (palette.ambient * br - ambientRef.current.intensity) * k;
    }
    if (keyRef.current) {
      keyRef.current.intensity +=
        (palette.key * br - keyRef.current.intensity) * k;
      keyRef.current.color.lerp(targets.keyColor, k);
    }
    if (rimRef.current) {
      rimRef.current.intensity +=
        (palette.rim * br - rimRef.current.intensity) * k;
      rimRef.current.color.lerp(targets.rimColor, k);
    }
    if (fillRef.current) {
      fillRef.current.intensity +=
        (palette.fill * br - fillRef.current.intensity) * k;
    }
  });

  const palette = PALETTES[theme];

  return (
    <>
      <ambientLight ref={ambientRef} intensity={palette.ambient} />
      <directionalLight
        ref={keyRef}
        position={[4.5, 5.5, 6]}
        intensity={palette.key}
        color={palette.keyColor}
      />
      <directionalLight
        ref={rimRef}
        position={[-5.5, -2.5, -4.5]}
        intensity={palette.rim}
        color={palette.rimColor}
      />
      <directionalLight
        ref={fillRef}
        position={[2, -4, 5]}
        intensity={palette.fill}
        color="#ffffff"
      />

      <group ref={tiltRef}>
        <group ref={clusterRef}>
          <group ref={spinRef}>
            {/* Faceted matte core */}
            <mesh geometry={geos.core}>
              <meshStandardMaterial
                ref={coreMatRef}
                color={palette.core}
                metalness={palette.metalness}
                roughness={palette.roughness}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geos.edges} scale={1.003}>
              <lineBasicMaterial
                ref={edgeMatRef}
                color={palette.edges}
                transparent
                opacity={palette.edgeOpacity}
                toneMapped={false}
              />
            </lineSegments>
            <lineSegments geometry={geos.inner} scale={1}>
              <lineBasicMaterial
                color={palette.edges}
                transparent
                opacity={0.28}
                toneMapped={false}
              />
            </lineSegments>

            {/* Two precision orbital rings */}
            <mesh ref={ringARef} rotation={[Math.PI / 2.35, 0.24, 0.42]}>
              <torusGeometry args={[1.82, 0.007, 6, 128]} />
              <meshBasicMaterial
                ref={ringMatRef}
                color={palette.ring}
                transparent
                opacity={palette.ringOpacity}
                toneMapped={false}
              />
            </mesh>
            <mesh ref={ringBRef} rotation={[Math.PI / 1.75, -0.5, -0.6]}>
              <torusGeometry args={[2.14, 0.005, 6, 128]} />
              <meshBasicMaterial
                ref={ringMat2Ref}
                color={palette.ring}
                transparent
                opacity={palette.ringOpacity * 0.55}
                toneMapped={false}
              />
            </mesh>

            {/* A few sleek geometric satellites — no particle cloud */}
            <group ref={satRef}>
              {SATELLITES.map((sat, index) => (
                <mesh
                  key={index}
                  geometry={geos.octa}
                  scale={sat.size}
                  position={[
                    Math.cos(sat.angle) * sat.radius,
                    sat.y,
                    Math.sin(sat.angle) * sat.radius,
                  ]}
                  rotation={[index * 0.7, index * 1.1, 0]}
                >
                  <meshStandardMaterial
                    ref={(mat) => {
                      if (!mat) return;
                      mat.userData.accent = sat.accent;
                      satMatsRef.current[index] = mat;
                    }}
                    color={sat.accent ? palette.satellite : palette.satelliteAlt}
                    emissive={
                      sat.accent ? palette.satellite : palette.satelliteAlt
                    }
                    emissiveIntensity={sat.accent ? 0.5 : 0.05}
                    metalness={0.45}
                    roughness={0.35}
                    flatShading
                  />
                </mesh>
              ))}
            </group>
          </group>

          {/* Gravity pulse shockwave — outside the spin group so it always
              faces the camera */}
          <mesh ref={pulseRef} visible={false}>
            <ringGeometry args={[1.2, 1.23, 64]} />
            <meshBasicMaterial
              ref={pulseMatRef}
              color={palette.pulse}
              transparent
              opacity={0}
              side={2}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}
