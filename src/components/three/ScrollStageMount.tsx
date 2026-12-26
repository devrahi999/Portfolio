"use client";

import { usePathname } from "next/navigation";
import ScrollStage3D from "./ScrollStage3D";

/** Mounts the persistent 3D companion on the homepage only. */
export default function ScrollStageMount() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <ScrollStage3D />;
}
