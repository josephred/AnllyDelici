"use client";

import { useEffect, useState } from "react";
import { analytics } from "@/lib/site";
import {
  CONSENT_KEY,
  CONSENT_OPEN_EVENT,
  analyticsEnabled,
  readConsent,
  track,
  type Consent,
} from "@/lib/analytics";

let started = false;

/** Carga GA4 + Clarity e instala el seguimiento de secciones y clics. Solo tras aceptar. */
function start() {
  if (started) return;
  started = true;
  const { gaId, clarityId } = analytics;

  if (gaId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js requiere el objeto `arguments` original.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
  }

  if (clarityId) {
    if (!window.clarity) {
      const c = function clarity() {
        // eslint-disable-next-line prefer-rest-params
        (c.q = c.q || []).push(arguments);
      } as NonNullable<Window["clarity"]>;
      window.clarity = c;
    }
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
    document.head.appendChild(s);
    window.clarity("consent");
  }

  // Secciones vistas: se cuenta cuando la sección cruza el centro de la pantalla (1 vez por visita).
  const seen = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).id;
        if (e.isIntersecting && !seen.has(id)) {
          seen.add(id);
          track("section_view", { section: id });
        }
      }
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => io.observe(s));

  // Clics de contacto: WhatsApp, Instagram, teléfono, correo y mapa, con la zona donde ocurrió.
  document.addEventListener(
    "click",
    (ev) => {
      const a = (ev.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.href;
      let name = "";
      if (href.includes("wa.me/")) name = "whatsapp_click";
      else if (href.includes("instagram.com")) name = "instagram_click";
      else if (href.startsWith("tel:")) name = "phone_click";
      else if (href.startsWith("mailto:")) name = "email_click";
      else if (href.includes("google.com/maps") || href.includes("maps.app.goo.gl")) name = "maps_click";
      if (!name) return;
      const location =
        a.closest("section[id]")?.id ??
        (a.closest("header") ? "menu" : a.closest("footer") ? "pie_de_pagina" : "boton_flotante");
      track(name, { location });
    },
    { capture: true }
  );
}

function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => /^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(n))
    .forEach((n) =>
      domains.forEach((d) => {
        document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
      })
    );
}

const tools = [analytics.gaId && "Google Analytics", analytics.clarityId && "Microsoft Clarity"]
  .filter(Boolean)
  .join(" y ");

export default function Analytics() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const c = readConsent();
    if (c === "granted") start();
    else if (c === null) setOpen(true);
    const onOpen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  const decide = (v: Consent) => {
    const prev = readConsent();
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch {
      /* modo privado: se volverá a preguntar */
    }
    setOpen(false);
    if (v === "granted") {
      start();
    } else if (prev === "granted" || started) {
      // Retira el consentimiento: borra cookies y recarga sin scripts de medición.
      window.clarity?.("consent", false);
      clearAnalyticsCookies();
      location.reload();
    }
  };

  if (!analyticsEnabled || !open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-title"
      aria-describedby="cookies-desc"
      className="fixed inset-x-3 bottom-3 z-[65] rounded-3xl bg-ivory p-5 shadow-lift ring-1 ring-sand/70 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md"
    >
      <p id="cookies-title" className="font-display text-lg text-cocoa">
        ¿Nos ayudas a mejorar?
      </p>
      <p id="cookies-desc" className="mt-2 text-sm leading-relaxed text-mocha">
        Usamos {tools} para saber, de forma anónima, cuántas personas nos visitan y qué secciones les
        gustan más. No usamos tus datos para publicidad.{" "}
        <a href="/privacidad/" className="font-semibold text-teal underline underline-offset-2">
          Más información
        </a>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => decide("granted")} className="btn btn-primary min-h-11 flex-1 py-2">
          Aceptar
        </button>
        <button type="button" onClick={() => decide("denied")} className="btn btn-ghost min-h-11 flex-1 py-2">
          Rechazar
        </button>
      </div>
    </div>
  );
}
