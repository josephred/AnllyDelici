"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { gallery, galleryCats, img, imgDims, srcSet, type GalleryCat } from "@/lib/data";
import { track } from "@/lib/analytics";

const INITIAL = 12;

export default function Gallery() {
  const [cat, setCat] = useState<GalleryCat | "todo">("todo");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const lastTrigger = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => (cat === "todo" ? gallery : gallery.filter((g) => g.cat === cat)), [cat]);
  const items = showAll ? filtered : filtered.slice(0, INITIAL);

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setActive((a) => (a === null ? a : (a + d + filtered.length) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (active === null) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [active, close, step]);

  const current = active !== null ? filtered[active] : null;

  return (
    <section id="galeria" aria-labelledby="galeria-title" className="relative bg-ivory py-24 sm:py-32">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow justify-center">Galería</p>
          </Reveal>
          <TextReveal
            text="Hecho a mano, servido con amor."
            accentWords={["amor"]}
            className="h-section mx-auto mt-4 max-w-3xl"
          />
          <span id="galeria-title" className="sr-only">Galería de productos</span>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mocha">
              Algunas de nuestras tortas, postres, cócteles y trabajos para eventos.
            </p>
          </Reveal>
        </div>

        {/* Filtros */}
        <Reveal delay={0.15}>
          <LayoutGroup>
            <div
              role="group"
              aria-label="Filtrar galería"
              className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
            >
              {galleryCats.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={cat === c.key}
                  onClick={() => {
                    setCat(c.key);
                    setShowAll(false);
                  }}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    cat === c.key ? "text-ivory" : "text-mocha hover:text-cocoa"
                  }`}
                >
                  {cat === c.key && (
                    <m.span
                      layoutId="gal-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-cocoa"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <ul className="masonry mt-10" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((g, i) => (
              <m.li
                key={g.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.05 }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setActive(filtered.indexOf(g));
                    track("gallery_open", { photo: g.title, category: g.cat });
                  }}
                  className="group relative block w-full overflow-hidden rounded-[1.4rem] bg-beige text-left shadow-soft"
                  aria-label={`Ampliar foto: ${g.title}`}
                >
                  <img
                    src={img(g.slug)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={imgDims(g.slug).w}
                    height={imgDims(g.slug).h}
                    className={`w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]`}
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="font-display text-lg leading-tight text-ivory">{g.title}</span>
                    <Expand className="h-5 w-5 shrink-0 text-ivory" aria-hidden />
                  </span>
                </button>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>

        {filtered.length > INITIAL && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-ghost">
              {showAll ? "Ver menos" : `Ver ${filtered.length - INITIAL} fotos más`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-cocoa/92 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <m.figure
              key={current.slug}
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[86vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={img(current.slug, 1200)}
                srcSet={srcSet(current.slug)}
                sizes="(min-width: 800px) 768px, 100vw"
                alt={current.title}
                className="mx-auto max-h-[78vh] w-auto rounded-2xl object-contain shadow-lift"
              />
              <figcaption className="mt-4 text-center font-display text-xl text-ivory">{current.title}</figcaption>
            </m.figure>
            <button
              type="button"
              autoFocus
              onClick={close}
              className="absolute top-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20"
              aria-label="Cerrar"
            >
              <X />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 sm:left-6"
              aria-label="Foto anterior"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20 sm:right-6"
              aria-label="Foto siguiente"
            >
              <ChevronRight />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
