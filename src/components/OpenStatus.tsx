"use client";

import { useEffect, useState } from "react";
import { schedule } from "@/lib/site";

const fmt = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
const DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/** Estado del local calculado con la hora de Chile (America/Santiago). */
function getStatus(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Santiago",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const min = Number(get("hour")) * 60 + Number(get("minute"));
  const today = schedule[day];

  if (today && min >= today[0] && min < today[1]) return { open: true, text: `Abierto ahora · hasta las ${fmt(today[1])}` };
  if (today && min < today[0]) return { open: false, text: `Cerrado ahora · hoy abrimos a las ${fmt(today[0])}` };
  for (let k = 1; k <= 7; k++) {
    const d = (day + k) % 7;
    const s = schedule[d];
    if (s) return { open: false, text: `Cerrado ahora · abrimos ${k === 1 ? "mañana" : `el ${DAYS[d]}`} a las ${fmt(s[0])}` };
  }
  return { open: false, text: "Martes a domingo desde las 12:00" };
}

/** Aviso "Abierto ahora" con punto pulsante. Antes de hidratar muestra el horario general. */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getStatus(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const open = status?.open;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-live="polite">
      <span aria-hidden className="relative flex h-2.5 w-2.5">
        {open && <span className="absolute inset-0 animate-ping rounded-full bg-wa/60" />}
        <span className={`relative h-2.5 w-2.5 rounded-full ${status ? (open ? "bg-wa" : "bg-berry") : "bg-teal"}`} />
      </span>
      {status ? status.text : "Martes a domingo desde las 12:00"}
    </span>
  );
}
