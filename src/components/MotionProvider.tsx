"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

// Framer Motion con carga diferida de sus funciones: el bundle inicial queda liviano.
const features = () => import("./motion-features").then((r) => r.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={features}>{children}</LazyMotion>;
}
