"use client";

import { MapPin, Sparkles } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { WhatsAppIcon } from "./icons";
import { img } from "@/lib/data";
import { site, waLink } from "@/lib/site";
import { almuerzosVisibles, cartaVisible, clp, fotoDisponible, menu, type ItemCarta } from "@/lib/menu";

function Price({ item }: { item: ItemCarta }) {
  if (item.variantes?.length) {
    return (
      <span className="shrink-0 font-display text-lg text-berry sm:text-right">
        {item.variantes.map((v, i) => (
          <span key={v.nombre} className="whitespace-nowrap">
            {i > 0 && <span className="mx-1.5 text-sand">·</span>}
            {v.nombre === "Normal" ? "" : <span className="mr-1 font-sans text-xs font-semibold tracking-wide text-latte uppercase">{v.nombre}</span>}
            {clp(v.precio)}
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="shrink-0 font-display text-lg whitespace-nowrap text-berry">
      {item.precio === null ? <span className="font-sans text-sm font-semibold text-latte">Consultar</span> : clp(item.precio)}
    </span>
  );
}

export default function LocalMenu() {
  const almuerzos = almuerzosVisibles();
  const carta = cartaVisible();

  return (
    <section id="almuerzos" aria-labelledby="almuerzos-title" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-48 h-[32rem] w-[32rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgb(243 214 214 / .8), transparent)" }}
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">En nuestro local</p>
          </Reveal>
          <TextReveal
            text="Almuerzos caseros y antojos del día."
            accentWords={["caseros"]}
            className="h-section mt-4"
          />
          <span id="almuerzos-title" className="sr-only">Almuerzos y la carta</span>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mocha">
              Almuerzos de {menu.horarioAlmuerzo} en {site.address.street}, {site.address.city}. Ven a
              servirte o pide por WhatsApp.
            </p>
          </Reveal>
          {menu.aviso && (
            <Reveal delay={0.15}>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 text-sm font-semibold text-ivory shadow-soft">
                <Sparkles className="h-4 w-4" aria-hidden /> {menu.aviso}
              </p>
            </Reveal>
          )}
        </div>

        {/* Almuerzos */}
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:gap-6">
          {almuerzos.map((a, i) => {
            const foto = fotoDisponible(a.foto);
            return (
            <Reveal as="li" key={a.titulo} delay={i * 0.1}>
              <article className="grain group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-cocoa p-6 text-ivory shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:p-8">
                {foto && (
                  <>
                    <img
                      src={img(foto, 1200)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full scale-105 object-cover opacity-25 transition-transform duration-[1.2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-cocoa via-cocoa/90 to-cocoa/60" />
                  </>
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-60 transition-transform duration-700 group-hover:scale-125"
                  style={{ background: "radial-gradient(closest-side, rgb(169 74 88 / .55), transparent)" }}
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-sand uppercase">Almuerzo</p>
                    <h3 className="mt-1 font-display text-3xl leading-tight sm:text-[2.1rem]">{a.titulo}</h3>
                  </div>
                  <span className="shrink-0 rotate-[-4deg] rounded-2xl bg-blush px-4 py-2 font-display text-2xl text-cocoa shadow-soft transition-transform duration-500 group-hover:rotate-0 sm:text-3xl">
                    {clp(a.precio)}
                  </span>
                </div>

                <ul className="relative mt-6 space-y-2.5">
                  {a.platos.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-lg">
                      <span aria-hidden className="text-gold">✦</span>
                      {p}
                    </li>
                  ))}
                </ul>

                {a.agregados?.length ? (
                  <div className="relative mt-6">
                    <p className="text-sm font-semibold text-sand">Agregado a elección</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {a.agregados.map((g) => (
                        <li key={g} className="rounded-full border border-ivory/20 px-3 py-1 text-sm text-ivory/90">
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="relative mt-auto flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-display text-lg text-blush italic">{a.incluye}</p>
                  <a
                    href={waLink(`¡Hola Anlly Delici! Quiero pedir un ${a.titulo.toLowerCase()} (${clp(a.precio)}). Plato: `)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa shine !min-h-11 !px-5 !py-2 text-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Pedir
                  </a>
                </div>
              </article>
            </Reveal>
            );
          })}
        </ul>

        {/* Carta */}
        <Reveal delay={0.1} className="mt-6 lg:mt-8">
          <div id="carta" className="scroll-mt-24 rounded-[1.75rem] bg-ivory p-6 shadow-soft ring-1 ring-sand/60 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-display text-3xl text-cocoa">La carta</h3>
              <p className="flex items-center gap-1.5 text-sm text-latte">
                <MapPin className="h-4 w-4 text-teal" aria-hidden /> Para servir o llevar
              </p>
            </div>

            <ul className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-2">
              {carta.map((item) => {
                const foto = fotoDisponible(item.foto);
                // "Referencial" se controla con fotoReferencial en src/lib/menu.ts.
                const referencial = item.fotoReferencial;
                return (
                <li key={item.nombre} className="group flex items-center gap-4 sm:items-center">
                  {foto ? (
                    <span className="relative h-16 w-16 shrink-0 self-start overflow-hidden rounded-2xl ring-1 ring-sand/70 sm:h-[4.5rem] sm:w-[4.5rem]">
                      <img
                        src={img(foto)}
                        alt={referencial ? `${item.nombre} (foto referencial)` : item.nombre}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-125"
                      />
                      {referencial && (
                        <span aria-hidden className="absolute inset-x-0 bottom-0 bg-cocoa/70 py-0.5 text-center text-[0.55rem] font-semibold tracking-wide text-ivory uppercase">
                          Referencial
                        </span>
                      )}
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="flex h-16 w-16 shrink-0 self-start items-center justify-center rounded-2xl bg-beige font-display text-2xl text-mocha italic ring-1 ring-sand/70 transition-colors duration-500 group-hover:bg-rose sm:h-[4.5rem] sm:w-[4.5rem]"
                    >
                      {item.nombre.charAt(0)}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                      <h4 className="font-display text-xl leading-snug text-cocoa">{item.nombre}</h4>
                      <span aria-hidden className="mb-1.5 hidden min-w-6 flex-1 border-b-2 border-dotted border-sand sm:block" />
                      <Price item={item} />
                    </div>
                    {item.detalle && <p className="mt-0.5 text-[0.95rem] text-mocha">{item.detalle}</p>}
                  </div>
                </li>
                );
              })}
            </ul>

            <p className="mt-8 border-t border-sand/60 pt-5 text-sm text-latte">
              Precios en pesos chilenos, pueden cambiar sin previo aviso. Las fotos marcadas como referenciales son
              de productos parecidos.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
