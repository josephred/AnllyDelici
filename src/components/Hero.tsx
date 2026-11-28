"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { loadGsap } from "@/lib/gsap";
import { CalendarHeart, Clock, Truck } from "lucide-react";
import { LogoMark } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { img, imgDims, srcSet } from "@/lib/data";
import { site, waLink, WA_DEFAULT } from "@/lib/site";

// Las entradas del hero usan animaciones CSS (clases .enter*) para que el
// contenido sea visible sin esperar JavaScript: mejor LCP en Lighthouse.
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
const H1 = "Hacemos de cada celebración una experiencia inolvidable.";
const ACCENT = ["celebración", "inolvidable."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Parallax con GSAP: cada foto se desplaza a distinta velocidad.
  useEffect(() => {
    if (reduce || !root.current) return;
    let ctx: { revert(): void } | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        gsap.to(el, {
          yPercent: -Number(el.dataset.speed) * 30,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      }, root);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduce]);

  const main = imgDims("torta-lucuma-manjar-choco");

  return (
    <section
      id="inicio"
      ref={root}
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:min-h-[100svh] lg:pb-24"
    >
      {/* Fondos suaves */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(243 214 214 / .85), transparent)" }} />
        <div className="absolute top-1/3 -left-48 h-[30rem] w-[30rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(220 239 236 / .95), transparent)" }} />
        <div className="absolute bottom-0 left-1/2 h-64 w-[60rem] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, #f1e6d6, transparent)" }} />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow enter" style={d(0.05)}>
            Pastelería &amp; Banquetería · Graneros
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-display text-[2.6rem] leading-[1.04] tracking-tight text-cocoa sm:text-6xl lg:text-[4.4rem]"
          >
            {H1.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className={`enter-word ${ACCENT.includes(w) ? "italic text-berry" : ""}`} style={d(0.12 + i * 0.06)}>
                  {w}
                </span>
                {" "}
              </span>
            ))}
          </h1>

          <p className="enter-slide mt-6 max-w-xl text-lg leading-relaxed text-mocha" style={d(0.45)}>
            Tortas personalizadas, pastelería artesanal y banquetería para tus eventos.
            Hecho a mano, con cariño y el sabor de siempre.
          </p>

          <div className="enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={d(0.6)}>
            <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer" className="btn btn-wa shine">
              <WhatsAppIcon /> Pedir por WhatsApp
            </a>
            <a href="#contacto" className="btn btn-primary shine">
              <CalendarHeart className="h-5 w-5" aria-hidden /> Solicitar cotización
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <InstagramIcon /> Ver Instagram
            </a>
          </div>

          <ul className="enter mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mocha" style={d(0.75)}>
            <li className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-teal" aria-hidden /> Contamos con delivery
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-teal" aria-hidden /> Martes a domingo desde las 12:00
            </li>
          </ul>
        </div>

        {/* Collage de fotos */}
        <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[34rem] lg:max-w-none">
          <div data-speed="0.4" className="absolute top-[4%] left-[6%] w-[62%]">
            <figure
              className="enter-pop overflow-hidden rounded-[2rem] border-[6px] border-ivory shadow-lift"
              style={{ ...d(0.15), rotate: "-2deg" }}
            >
              <img
                src={img("torta-lucuma-manjar-choco")}
                srcSet={srcSet("torta-lucuma-manjar-choco")}
                sizes="(min-width:1024px) 30vw, 60vw"
                alt="Torta de lúcuma, manjar y chocolate decorada con merengue y trozos de chocolate"
                width={main.w}
                height={main.h}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </figure>
          </div>

          <div data-speed="1" className="absolute top-[30%] right-0 w-[44%]">
            <figure className="enter-pop overflow-hidden rounded-[1.75rem] border-[6px] border-ivory shadow-lift" style={d(0.35)}>
              <img
                src={img("canape-coctel-3")}
                alt="Bandeja de canapés surtidos para cóctel"
                fetchPriority="low"
                loading="lazy"
                decoding="async"
                width={640}
                height={676}
                className="aspect-square w-full object-cover"
              />
            </figure>
          </div>

          <div data-speed="0.7" className="absolute bottom-[1%] left-[22%] w-[40%]">
            <figure className="enter-pop overflow-hidden rounded-[1.5rem] border-[6px] border-ivory shadow-lift" style={d(0.5)}>
              <img
                src={img("berlin-frito")}
                alt="Berlines fritos rellenos de crema pastelera"
                fetchPriority="low"
                loading="lazy"
                decoding="async"
                width={640}
                height={581}
                className="aspect-[5/4] w-full object-cover"
              />
            </figure>
          </div>

          {/* Elementos flotantes */}
          <div aria-hidden className="absolute -top-2 right-[8%] animate-float [--r:6deg]">
            <LogoMark className="h-24 w-24 drop-shadow-xl sm:h-28 sm:w-28" />
          </div>
          <div
            aria-hidden
            className="absolute bottom-[22%] -left-1 animate-float-slow rounded-2xl bg-ivory/95 px-4 py-3 shadow-soft backdrop-blur sm:left-0"
          >
            <p className="font-display text-lg leading-tight text-cocoa">Tortas</p>
            <p className="text-xs font-semibold tracking-wide text-berry uppercase">personalizadas</p>
          </div>
          <div
            aria-hidden
            className="absolute right-[4%] bottom-[6%] animate-float rounded-full bg-cocoa px-4 py-2 text-xs font-semibold tracking-wide text-ivory shadow-soft [--r:-4deg]"
          >
            ✦ 100% artesanal
          </div>
        </div>
      </div>

      <a
        href="#servicios"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold tracking-[0.2em] text-mocha uppercase lg:flex"
      >
        Descubre
        <span className="relative h-10 w-6 rounded-full border border-latte/50">
          <span className="absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-latte" />
        </span>
      </a>
    </section>
  );
}
