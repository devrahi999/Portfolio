import type { ReactNode } from "react";

/**
 * Mockup palette. Kept fixed (not theme-tokenised) so every device/browser
 * mockup reads as a dark obsidian product UI inside both site themes.
 */
export const mc = {
  bg: "#0B0C0F",
  well: "#0E1013",
  panel: "#121418",
  panel2: "#171A1F",
  panel3: "#1D2127",
  line: "#242830",
  lineSoft: "#1C1F25",
  fg: "#F4F4F5",
  soft: "#C4C8CE",
  muted: "#8E9299",
  dim: "#5C626C",
  em: "#10B981",
  emBright: "#34D399",
  emDeep: "#0D2B22",
  emInk: "#04140E",
} as const;

export const AVATAR_FILLS = [
  "#1F2E28",
  "#262433",
  "#2B2A22",
  "#212A33",
  "#2E2424",
] as const;

type RectProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  rx?: number;
  opacity?: number;
  stroke?: string;
  strokeWidth?: number;
};

export function R({
  x,
  y,
  w,
  h,
  fill = mc.panel,
  rx = 0,
  opacity,
  stroke,
  strokeWidth = 1,
}: RectProps) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={fill}
      opacity={opacity}
      stroke={stroke}
      strokeWidth={stroke ? strokeWidth : undefined}
    />
  );
}

export function HR({
  x,
  y,
  w,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  opacity?: number;
}) {
  return <rect x={x} y={y} width={w} height={1} fill={mc.line} opacity={opacity} />;
}

export function VR({
  x,
  y,
  h,
  opacity = 1,
}: {
  x: number;
  y: number;
  h: number;
  opacity?: number;
}) {
  return <rect x={x} y={y} width={1} height={h} fill={mc.line} opacity={opacity} />;
}

type CircleProps = {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  dash?: string;
};

export function C({
  cx,
  cy,
  r,
  fill = mc.panel2,
  stroke,
  strokeWidth = 1,
  opacity,
  dash,
}: CircleProps) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? strokeWidth : undefined}
      strokeDasharray={dash}
      opacity={opacity}
    />
  );
}

type TextProps = {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  mono?: boolean;
  display?: boolean;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  spacing?: number;
};

export function T({
  x,
  y,
  children,
  size = 11,
  fill = mc.fg,
  weight = 500,
  mono = false,
  display = false,
  anchor = "start",
  opacity,
  spacing,
}: TextProps) {
  const family = display
    ? "var(--font-syne), ui-sans-serif, sans-serif"
    : mono
      ? "var(--font-jetbrains), ui-monospace, monospace"
      : "var(--font-jakarta), ui-sans-serif, sans-serif";
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      textAnchor={anchor}
      opacity={opacity}
      fontFamily={family}
      letterSpacing={spacing}
    >
      {children}
    </text>
  );
}

type PillProps = {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  label?: string;
  labelFill?: string;
  size?: number;
  mono?: boolean;
  rx?: number;
  weight?: number;
};

export function Pill({
  x,
  y,
  w,
  h = 18,
  fill = mc.panel3,
  label,
  labelFill = mc.muted,
  size = 8.5,
  mono = false,
  rx,
  weight = 500,
}: PillProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx ?? h / 2}
        fill={fill}
      />
      {label ? (
        <T
          x={x + w / 2}
          y={y + h / 2 + size * 0.36}
          size={size}
          fill={labelFill}
          mono={mono}
          anchor="middle"
          weight={weight}
        >
          {label}
        </T>
      ) : null}
    </g>
  );
}

export function Avatar({
  cx,
  cy,
  r,
  fill = AVATAR_FILLS[0],
  initials,
}: {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  initials?: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} />
      {initials ? (
        <T
          x={cx}
          y={cy + r * 0.3}
          size={r * 0.72}
          fill={mc.soft}
          weight={600}
          anchor="middle"
        >
          {initials}
        </T>
      ) : null}
    </g>
  );
}

export function Brand({
  x,
  y,
  label,
  size = 15,
}: {
  x: number;
  y: number;
  label: string;
  size?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={size * 0.28}
        fill={mc.em}
      />
      <T x={x + size + 8} y={y + size - 3} size={size} weight={800} display>
        {label}
      </T>
    </g>
  );
}

export function ArrowRight({
  x,
  y,
  size = 12,
  stroke = mc.em,
}: {
  x: number;
  y: number;
  size?: number;
  stroke?: string;
}) {
  const head = size * 0.36;
  return (
    <path
      d={`M${x} ${y}h${size}m${-head} ${-head}L${x + size} ${y}l${-head} ${head}`}
      fill="none"
      stroke={stroke}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Stylised QR glyph (21×21 modules with three finder patterns). */
export function Qr({
  x,
  y,
  size,
  fill = "#E9EBEE",
  bg = "#08090B",
  seed = 0,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  bg?: string;
  seed?: number;
}) {
  const n = 21;
  const cell = size / n;
  const modules: ReactNode[] = [];
  const inFinder = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);

  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (inFinder(r, c)) continue;
      const on = (r * 7 + c * 13 + r * c + seed * 5) % 7 < 3;
      if (!on) continue;
      modules.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * cell}
          y={y + r * cell}
          width={cell * 0.92}
          height={cell * 0.92}
          fill={fill}
        />,
      );
    }
  }

  const finder = (fx: number, fy: number, key: string) => (
    <g key={key}>
      <rect
        x={x + fx * cell}
        y={y + fy * cell}
        width={cell * 7}
        height={cell * 7}
        rx={cell * 1.4}
        fill={fill}
      />
      <rect
        x={x + (fx + 1) * cell}
        y={y + (fy + 1) * cell}
        width={cell * 5}
        height={cell * 5}
        rx={cell * 0.8}
        fill={bg}
      />
      <rect
        x={x + (fx + 2) * cell}
        y={y + (fy + 2) * cell}
        width={cell * 3}
        height={cell * 3}
        rx={cell * 0.5}
        fill={fill}
      />
    </g>
  );

  return (
    <g>
      {modules}
      {finder(0, 0, "tl")}
      {finder(n - 7, 0, "tr")}
      {finder(0, n -7, "bl")}
    </g>
  );
}

/** Simple garment silhouettes for storefront mockups (local 48x48 box). */
export function Shirt({
  x,
  y,
  scale = 1,
  fill = mc.panel3,
  opacity = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M14 6 20 2h8l6 4 10 6-6 8-4-3v29H14V17l-4 3-6-8Z"
        fill={fill}
      />
    </g>
  );
}

export function Cap({
  x,
  y,
  scale = 1,
  fill = mc.panel3,
  opacity = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M8 30C8 15 19 8 29 10c9 2 13 10 13 18l5 2c0 4-7 4-11 2H8Z"
        fill={fill}
      />
      <path d="M29 14v14" stroke={mc.bg} strokeWidth={1.5} opacity={0.4} />
    </g>
  );
}
