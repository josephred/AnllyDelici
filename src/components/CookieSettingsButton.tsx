"use client";

import { analyticsEnabled, openConsentSettings } from "@/lib/analytics";

/** Botón para volver a abrir el aviso de cookies (solo aparece si hay estadísticas configuradas). */
export default function CookieSettingsButton({ className = "" }: { className?: string }) {
  if (!analyticsEnabled) return null;
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Preferencias de cookies
    </button>
  );
}
