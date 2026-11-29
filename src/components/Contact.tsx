"use client";

import { Clock, Mail, MapPin, Truck } from "lucide-react";
import { Reveal, TextReveal } from "./motion";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import QuoteForm from "./QuoteForm";
import OpenStatus from "./OpenStatus";
import { site, waLink, WA_DEFAULT } from "@/lib/site";

const channels = [
  {
    href: waLink(WA_DEFAULT),
    icon: WhatsAppIcon,
    title: "WhatsApp",
    text: site.whatsappDisplay,
    tone: "bg-wa text-white",
    ext: true,
  },
  {
    href: site.instagramUrl,
    icon: InstagramIcon,
    title: "Instagram",
    text: `@${site.instagramUser}`,
    tone: "btn-ig",
    ext: true,
  },
  {
    href: `mailto:${site.email}`,
    icon: Mail,
    title: "Correo",
    text: site.email,
    tone: "bg-teal text-ivory",
    ext: false,
  },
];

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden bg-beige/60 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[34rem] w-[34rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(243 214 214 / .85), transparent)" }} />
      <div className="container-x relative grid gap-12 [&>*]:min-w-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow">Contacto y cotizaciones</p>
          </Reveal>
          <TextReveal
            text="Cuéntanos qué estás celebrando."
            accentWords={["celebrando"]}
            className="h-section mt-4"
          />
          <span id="contacto-title" className="sr-only">Contacto</span>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg text-mocha">
              Respondemos rápido por WhatsApp. Si prefieres, déjanos tu solicitud en el formulario.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-3">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.title} delay={0.05 * i}>
                <a
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl bg-ivory/80 p-4 ring-1 ring-sand/70 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-gold/50"
                >
                  <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.tone}`}>
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-latte">{c.title}</span>
                    <span className="block truncate font-display text-lg text-cocoa">{c.text}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-5 rounded-2xl border border-sand/80 p-5 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 font-semibold text-cocoa">
                  <MapPin className="h-4 w-4 text-teal" aria-hidden /> Nuestro local
                </p>
                <address className="mt-1.5 text-mocha not-italic">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}
                </address>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-teal underline-offset-4 hover:underline"
                >
                  Cómo llegar →
                </a>
              </div>
              <div>
                <p className="flex items-center gap-2 font-semibold text-cocoa">
                  <Clock className="h-4 w-4 text-teal" aria-hidden /> Horario
                </p>
                <OpenStatus className="mt-1.5 text-sm font-semibold text-cocoa" />
                <dl className="mt-1.5 space-y-0.5 text-mocha">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-3 text-[0.95rem]">
                      <dt>{h.days}</dt>
                      <dd className="font-medium text-cocoa">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-teal">
                  <Truck className="h-4 w-4" aria-hidden /> Contamos con delivery
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={40}>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
