"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { WhatsAppIcon } from "./icons";
import { waLink, WA_DEFAULT } from "@/lib/site";

export default function WhatsAppFloat() {
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHint(true), 4000);
    const h = setTimeout(() => setHint(false), 12000);
    return () => {
      clearTimeout(t);
      clearTimeout(h);
    };
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex items-center gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {hint && (
          <m.p
            initial={{ opacity: 0, x: 12, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12 }}
            className="hidden rounded-2xl bg-ivory px-4 py-2.5 text-sm font-medium text-cocoa shadow-lift sm:block"
          >
            ¿Te ayudamos con tu pedido? 🎂
          </m.p>
        )}
      </AnimatePresence>
      <a
        href={waLink(WA_DEFAULT)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
        className="relative inline-flex h-15 w-15 items-center justify-center rounded-full bg-wa text-white shadow-lift transition-transform duration-300 hover:scale-110"
        style={{ width: 60, height: 60 }}
      >
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-wa" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
