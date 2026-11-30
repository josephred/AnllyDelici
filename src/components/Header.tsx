"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { site, waLink, WA_DEFAULT } from "@/lib/site";

const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#almuerzos", label: "Almuerzos" },
  { href: "#como-pedir", label: "Cómo pedir" },
  { href: "#galeria", label: "Galería" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Menú móvil accesible: Esc para cerrar, foco atrapado, scroll bloqueado.
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const els = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const a = els[0], z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      btnRef.current?.focus();
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/85 shadow-[0_1px_0_rgb(59_42_34/0.08)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[4.25rem]" : "h-20 sm:h-24"}`}>
        <a href="#inicio" className="rounded-xl" title="Ir al inicio">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="group relative rounded-full px-4 py-2 text-[0.93rem] font-medium text-mocha transition hover:text-cocoa"
                >
                  {n.label}
                  <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram @${site.instagramUser} (se abre en una pestaña nueva)`}
            className="hidden h-11 w-11 items-center justify-center rounded-full text-mocha transition hover:bg-rose/60 hover:text-berry sm:inline-flex"
          >
            <InstagramIcon />
          </a>
          <a href="#contacto" className="btn btn-primary shine hidden !min-h-11 !px-5 !py-2 text-sm md:inline-flex">
            Cotizar
          </a>
          <button
            ref={btnRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/15 bg-ivory/80 text-cocoa xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-movil"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            className="fixed inset-x-0 top-0 -z-10 flex h-[100dvh] flex-col bg-cream px-6 pt-28 pb-10 xl:hidden"
            initial={{ clipPath: "circle(0% at 92% 5%)" }}
            animate={{ clipPath: "circle(150% at 92% 5%)" }}
            exit={{ clipPath: "circle(0% at 92% 5%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Móvil">
              <ul className="space-y-1">
                {nav.map((n, i) => (
                  <m.li
                    key={n.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                  >
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-sand py-4 font-display text-3xl text-cocoa"
                    >
                      {n.label}
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto grid gap-3">
              <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon /> Pedir por WhatsApp
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ig">
                <InstagramIcon /> @{site.instagramUser}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
