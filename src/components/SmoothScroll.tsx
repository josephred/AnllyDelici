"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";

/**
 * Lenis (smooth scroll) sincronizado con GSAP ScrollTrigger.
 * Se carga después de la primera pintura y se desactiva con movimiento reducido.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    const start = async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), loadGsap()]);
      if (cancelled) return;
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -80 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: unknown }).__lenis = lenis;
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2000 });
    else setTimeout(start, 600);
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return null;
}
