"use client";

import { CalendarHeart, ClipboardCheck, MessageCircleHeart, Truck } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { WhatsAppIcon } from "./icons";
import { img } from "@/lib/data";
import { waLink, WA_DEFAULT } from "@/lib/site";

const steps = [
  {
    icon: MessageCircleHeart,
    title: "Cuéntanos tu idea",
    text: "Escríbenos por WhatsApp o completa el formulario con la fecha, la cantidad de personas y lo que imaginas. Si tienes una foto de referencia, ¡mándala!",
    photo: "torta-amor",
  },
  {
    icon: ClipboardCheck,
    title: "Recibe tu cotización",
    text: "Te proponemos sabores, porciones y precio el mismo día, y lo ajustamos contigo hasta que quede como lo soñaste.",
    photo: "torta-mil-hoja-manjar-nuez",
  },
  {
    icon: Truck,
    title: "Retira o recibe",
    text: "Lo retiras en nuestro local de Graneros o te lo llevamos con delivery, listo para servir y disfrutar.",
    photo: "canape-coctel",
  },
];

export default function HowToOrder() {
  return (
    <section
      id="como-pedir"
      aria-labelledby="como-pedir-title"
      className="relative overflow-hidden bg-beige/50 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgb(220 239 236 / .9), transparent)" }}
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Cómo pedir</p>
          </Reveal>
          <TextReveal
            text="Pedir tu torta es así de simple."
            accentWords={["simple"]}
            className="h-section mt-4"
          />
          <span id="como-pedir-title" className="sr-only">Cómo pedir</span>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mocha">
              Tres pasos y tu celebración queda en buenas manos.
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {/* Línea punteada que une los pasos (escritorio) */}
          <li
            aria-hidden
            className="pointer-events-none absolute top-[4.25rem] right-[16%] left-[16%] hidden border-t-2 border-dashed border-gold/50 md:block"
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="relative">
              <article className="group h-full overflow-hidden rounded-[1.75rem] bg-ivory p-6 shadow-soft ring-1 ring-sand/60 transition duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cocoa text-ivory shadow-soft transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                    <s.icon className="h-7 w-7" aria-hidden />
                    <span className="absolute -top-2 -right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-berry font-display text-sm text-ivory ring-4 ring-ivory">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="font-display text-2xl leading-tight text-cocoa">{s.title}</h3>
                </div>
                <p className="mt-5 leading-relaxed text-mocha">{s.text}</p>
                <div className="mt-6 overflow-hidden rounded-2xl">
                  <img
                    src={img(s.photo)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={480}
                    className="aspect-[16/10] w-full scale-[1.06] object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.14]"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.2} className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer" className="btn btn-wa shine">
            <WhatsAppIcon /> Pedir por WhatsApp
          </a>
          <a href="#contacto" className="btn btn-primary shine">
            <CalendarHeart className="h-5 w-5" aria-hidden /> Solicitar cotización
          </a>
        </Reveal>
      </div>
    </section>
  );
}
