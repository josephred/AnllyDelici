import { Logo } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { site, waLink, WA_DEFAULT } from "@/lib/site";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-cocoa text-sand">
      <div className="container-x grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed text-sand/90">
            Pastelería artesanal, tortas personalizadas, comida al paso, coffee break y banquetería para
            eventos en Graneros y alrededores.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={waLink(WA_DEFAULT)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory transition hover:bg-wa"
            >
              <WhatsAppIcon />
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory transition hover:bg-berry"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
        <nav aria-label="Pie de página">
          <p className="font-display text-lg text-ivory">Explora</p>
          <ul className="mt-4 space-y-2.5">
            {[
              ["#servicios", "Servicios"],
              ["#almuerzos", "Almuerzos"],
              ["#como-pedir", "Cómo pedir"],
              ["#galeria", "Galería"],
              ["#nosotros", "Nosotros"],
              ["#contacto", "Cotizar"],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="transition hover:text-ivory">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-lg text-ivory">Visítanos</p>
          <address className="mt-4 leading-relaxed not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region}
          </address>
          <ul className="mt-3 space-y-1 text-sm">
            {site.hours.map((h) => (
              <li key={h.days}>
                {h.days}: <span className="text-ivory">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-sand/80 sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. Todos los derechos reservados.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="/privacidad/" className="underline-offset-2 transition hover:text-ivory hover:underline">
              Privacidad
            </a>
            <CookieSettingsButton className="underline-offset-2 transition hover:text-ivory hover:underline" />
            <span>Hecho con cariño en Graneros, Chile.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
