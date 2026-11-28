"use client";

import { Quote, Star } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { img, testimonials, TESTIMONIALS_ARE_PLACEHOLDER } from "@/lib/data";

export default function Testimonials() {
  return (
    <section
      id="experiencias"
      aria-labelledby="exp-title"
      className="grain relative overflow-hidden bg-cocoa py-24 text-ivory sm:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgb(169 74 88 / .35), transparent)" }} />
      <div className="container-x relative">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow justify-center !text-gold">Experiencias</p>
          </Reveal>
          <TextReveal
            text="Momentos dulces que nuestros clientes recuerdan."
            accentWords={["dulces"]}
            className="mx-auto mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.1] sm:text-5xl [&_.text-berry]:!text-blush"
          />
          <span id="exp-title" className="sr-only">Testimonios de clientes</span>
          {TESTIMONIALS_ARE_PLACEHOLDER && (
            <p className="mx-auto mt-5 inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs text-sand">
              Testimonios de ejemplo · pendientes de reemplazar por reseñas reales
            </p>
          )}
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 0.1}>
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-ivory/[0.06] p-7 ring-1 ring-ivory/10 backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:bg-ivory/[0.09] hover:ring-gold/40">
                <Quote className="h-9 w-9 text-gold" aria-hidden />
                <div className="mt-4 flex gap-1 text-gold" role="img" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[1.05rem] leading-relaxed text-ivory/90">“{t.text}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-ivory/10 pt-5">
                  <img
                    src={img(t.photo)}
                    alt=""
                    loading="lazy"
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/60"
                  />
                  <span>
                    <span className="block font-display text-lg text-ivory">{t.name}</span>
                    <span className="block text-sm text-sand">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
