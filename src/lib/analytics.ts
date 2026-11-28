import { analytics } from "./site";

export const CONSENT_KEY = "anlli-consent";
export const CONSENT_OPEN_EVENT = "consent:open";
export type Consent = "granted" | "denied";

/** true si hay al menos una herramienta de estadísticas configurada en site.ts */
export const analyticsEnabled = Boolean(analytics.gaId || analytics.clarityId);

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

/** Envía un evento a GA4 y Clarity (solo si el visitante aceptó y los scripts están cargados). */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
}

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
