"use client";

import { Heart } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { InstagramIcon } from "./icons";
import { img } from "@/lib/data";
import { site } from "@/lib/site";

// Vista tipo feed con fotos propias que enlaza al perfil real.
// Para un feed en vivo, ver README → "Feed de Instagram en vivo".
const posts = [
  "torta-oreo",
  "ceviche-coctel",
  "kuchen-mix",
  "torta-amor",
  "hamburgueza-mini-coctel",
  "torta-en-vaso",
];

export default function InstagramFeed() {
  return (
    <section id="instagram" aria-labelledby="ig-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Instagram</p>
            </Reveal>
            <TextReveal
              text="Síguenos en Instagram"
              accentWords={["Instagram"]}
              className="h-section mt-4"
            />
            <Reveal delay={0.05}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-display text-xl break-all text-berry underline-offset-4 hover:underline sm:text-2xl"
              >
                @{site.instagramUser}
              </a>
            </Reveal>
            <span id="ig-title" className="sr-only">Instagram de Anlli Delici</span>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-lg text-lg text-mocha">
                Novedades, tortas de la semana y los eventos que preparamos. ¡Te esperamos!
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ig shine">
              <InstagramIcon /> Seguir en Instagram
            </a>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {posts.map((p, i) => (
            <Reveal as="li" key={p} delay={i * 0.06}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver publicación en Instagram (${i + 1} de ${posts.length})`}
                className="group relative block aspect-square overflow-hidden rounded-2xl"
              >
                <img
                  src={img(p)}
                  alt=""
                  loading="lazy"
                  width={640}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center gap-3 bg-gradient-to-tr from-[#8a3ab9]/70 via-[#c13584]/60 to-[#e1306c]/50 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Heart className="h-6 w-6 fill-current" aria-hidden />
                  <InstagramIcon className="h-6 w-6" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
