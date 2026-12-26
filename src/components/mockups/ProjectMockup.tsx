import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { TeamOpsAttendance, TeamOpsChat, TeamOpsCover } from "./artboards/teamops";
import { WearixAdmin, WearixCheckout, WearixCover } from "./artboards/wearix";
import { NearWavesChat, NearWavesCover, NearWavesNearby } from "./artboards/nearwaves";
import { ShareLyCover, ShareLyReceiver, ShareLyTransfer } from "./artboards/sharely";

/**
 * Every artboard is a 760x480 (19:12) bespoke SVG scene. They are rendered
 * whenever a project has no real screenshot set in src/data/projects.ts.
 */
const ARTBOARDS: Record<string, { art: ReactNode; label: string }> = {
  "teamops:cover": { art: <TeamOpsCover />, label: "TeamOPS dashboard mockup" },
  "teamops:attendance": { art: <TeamOpsAttendance />, label: "TeamOPS attendance screen mockup" },
  "teamops:chat": { art: <TeamOpsChat />, label: "TeamOPS team chat screen mockup" },
  "wearix:cover": { art: <WearixCover />, label: "Wearix storefront mockup" },
  "wearix:checkout": { art: <WearixCheckout />, label: "Wearix checkout screen mockup" },
  "wearix:admin": { art: <WearixAdmin />, label: "Wearix admin orders screen mockup" },
  "nearwaves:cover": { art: <NearWavesCover />, label: "NearWaves proximity radar mockup" },
  "nearwaves:nearby": { art: <NearWavesNearby />, label: "NearWaves nearby list screen mockup" },
  "nearwaves:chat": { art: <NearWavesChat />, label: "NearWaves chat screen mockup" },
  "sharely:cover": { art: <ShareLyCover />, label: "ShareLy transfer queue and web receiver mockup" },
  "sharely:transfer": { art: <ShareLyTransfer />, label: "ShareLy active local transfer queue mockup" },
  "sharely:receiver": { art: <ShareLyReceiver />, label: "ShareLy browser web receiver mockup" },
};

type ProjectMockupProps = {
  slug: string;
  /** Artboard id: "cover" or a gallery screen id. Falls back to the cover. */
  art?: string;
  className?: string;
  title?: string;
};

export default function ProjectMockup({
  slug,
  art = "cover",
  className,
  title,
}: ProjectMockupProps) {
  const entry =
    ARTBOARDS[`${slug}:${art}`] ?? ARTBOARDS[`${slug}:cover`] ?? null;
  if (!entry) return null;

  return (
    <svg
      viewBox="0 0 760 480"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={title ?? entry.label}
      className={cn("block h-full w-full select-none", className)}
    >
      {entry.art}
    </svg>
  );
}
