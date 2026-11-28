"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { img, services } from "@/lib/data";

export default function Services() {
  const pick = (id: string) => {
    window.dispatchEvent(new CustomEvent("quote:pick", { detail: id }));
  };

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Nuestros servicios</p>
            </Reveal>
            <TextReveal
              text="Todo lo que tu celebración necesita, en un solo lugar."
              accentWords={["celebración"]}
              className="h-section mt-4"
            />
            <span id="servicios-title" className="sr-only">Servicios</span>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-lg text-lg leading-relaxed text-mocha lg:ml-auto">
              Desde una torta para la once hasta la banquetería completa de tu matrimonio.
              Elige un servicio y cotiza en segundos.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.key}
              delay={(i % 3) * 0.08}
              className={
                i === 0
                  ? "sm:col-span-2 lg:col-span-1 lg:row-span-2"
                  : i === services.length - 1
                    ? "lg:col-span-2"
                    : ""
              }
            >
              <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-cocoa shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <img
                  src={img(s.image, i === 0 ? 1200 : 640)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={680}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/55 to-cocoa/0" />
                <div className="relative p-6 sm:p-7">
                  <span className="mb-3 inline-block rounded-full border border-ivory/25 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-sand uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl text-ivory sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ivory/85">{s.text}</p>
                  <a
                    href="#contacto"
                    onClick={() => pick(s.quote)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blush transition group-hover:gap-2.5 after:absolute after:inset-0 after:content-['']"
                  >
                    Cotizar {s.title.toLowerCase()}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
