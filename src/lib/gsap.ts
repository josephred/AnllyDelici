// Carga diferida de GSAP + ScrollTrigger (no bloquea la primera pintura).
import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

let p: Promise<{ gsap: typeof GSAP; ScrollTrigger: typeof ST }> | null = null;
export function loadGsap() {
  p ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return p;
}
