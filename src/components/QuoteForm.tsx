"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Check, Loader2, Mail, Send } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { buildMessage, suggestions, type Field, type Suggestion } from "@/lib/quote";
import { site, waLink, web3formsKey } from "@/lib/site";
import { track } from "@/lib/analytics";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };

export default function QuoteForm() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [sel, setSel] = useState<Suggestion | undefined>();
  const [message, setMessage] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const choose = (s: Suggestion, focus = true) => {
    setSel(s);
    setMessage(s.message);
    track("quote_option", { option: s.label });
    setValues((v) => ({ ...v, ...(s.preset ?? {}) }));
    setErrors({});
    setStatus({ kind: "idle" });
    if (focus) requestAnimationFrame(() => msgRef.current?.focus({ preventScroll: true }));
  };

  // Las tarjetas de servicios pueden preseleccionar una sugerencia.
  useEffect(() => {
    const on = (e: Event) => {
      const s = suggestions.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (s) choose(s, false);
    };
    window.addEventListener("quote:pick", on);
    return () => window.removeEventListener("quote:pick", on);
  }, []);

  const setVal = (id: string, v: string) => setValues((p) => ({ ...p, [id]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!message.trim()) e.message = "Cuéntanos qué necesitas.";
    if (!nombre.trim()) e.nombre = "Ingresa tu nombre.";
    if (telefono.replace(/\D/g, "").length < 8) e.telefono = "Ingresa un teléfono válido.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "Revisa el correo.";
    sel?.fields.forEach((f) => {
      if (f.required && !(values[f.id] ?? "").trim()) e[f.id] = "Campo requerido.";
    });
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      setStatus({ kind: "error", text: "Revisa los campos marcados para continuar." });
      return false;
    }
    return true;
  };

  const text = () => buildMessage({ message, suggestion: sel, values, nombre, telefono, email });

  const sendWhatsApp = () => {
    if (!validate()) return;
    window.open(waLink(text()), "_blank", "noopener,noreferrer");
    track("quote_submit", { method: "whatsapp", option: sel?.label ?? "Consulta general" });
    setStatus({ kind: "ok", text: "¡Listo! Se abrió WhatsApp con tu mensaje. Solo presiona enviar." });
  };

  // Envío por correo con Web3Forms (servicio gratuito, funciona en Firebase Hosting sin servidor).
  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const fd = new FormData(e.currentTarget);
    const option = sel?.label ?? "Consulta general";
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Cotización web: ${option}`)}&body=${encodeURIComponent(text())}`;

    // Honeypot: si un bot llenó el campo oculto, fingimos éxito sin enviar nada.
    if (fd.get("website")) {
      setStatus({ kind: "ok", text: "¡Gracias! Recibimos tu solicitud y te responderemos muy pronto." });
      return;
    }
    // Sin clave configurada: abre el correo del visitante con el mensaje listo.
    if (!web3formsKey) {
      window.location.href = mailto;
      track("quote_submit", { method: "mailto", option });
      setStatus({ kind: "ok", text: "Se abrió tu correo con la solicitud lista. Solo presiona enviar." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `Cotización web: ${option}`,
          from_name: `${site.name} · sitio web`,
          name: nombre,
          email: email || undefined,
          telefono: telefono,
          servicio: option,
          message: text(),
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw new Error(j.message || "error");
      track("quote_submit", { method: "email", option });
      setStatus({ kind: "ok", text: "¡Gracias! Recibimos tu solicitud y te responderemos el mismo día." });
    } catch {
      setStatus({
        kind: "error",
        text: "No pudimos enviar el formulario. Puedes escribirnos por WhatsApp o abrir tu correo.",
      });
    }
  };

  const err = (id: string) =>
    errors[id] ? (
      <p id={`${uid}-${id}-err`} className="mt-1 text-sm font-medium text-berry">
        {errors[id]}
      </p>
    ) : null;

  const renderField = (f: Field) => {
    const id = `${uid}-${f.id}`;
    const common = {
      id,
      name: f.id,
      "aria-invalid": !!errors[f.id] || undefined,
      "aria-describedby": errors[f.id] ? `${id}-err` : undefined,
      required: f.required,
    };
    const label = (
      <label htmlFor={id} className="label">
        {f.label}
        {f.required && <span className="text-berry" aria-hidden> *</span>}
      </label>
    );
    if (f.type === "chips") {
      const selected = (values[f.id] ?? "").split(", ").filter(Boolean);
      return (
        <fieldset key={f.id} className="sm:col-span-2">
          <legend className="label">{f.label}</legend>
          <div className="flex flex-wrap gap-2">
            {f.options!.map((o) => {
              const on = selected.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setVal(f.id, (on ? selected.filter((x) => x !== o) : [...selected, o]).join(", "))
                  }
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    on ? "border-teal bg-teal text-ivory" : "border-sand bg-ivory text-mocha hover:border-teal/50"
                  }`}
                >
                  {on && <Check className="mr-1 inline h-3.5 w-3.5" aria-hidden />}
                  {o}
                </button>
              );
            })}
          </div>
          <input type="hidden" name={f.id} value={values[f.id] ?? ""} />
        </fieldset>
      );
    }
    return (
      <div key={f.id} className={f.half ? "" : "sm:col-span-2"}>
        {label}
        {f.type === "select" ? (
          <select {...common} className="field" value={values[f.id] ?? ""} onChange={(e) => setVal(f.id, e.target.value)}>
            <option value="">Selecciona…</option>
            {f.options!.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : f.type === "textarea" ? (
          <textarea
            {...common}
            rows={3}
            className="field resize-y"
            placeholder={f.placeholder}
            value={values[f.id] ?? ""}
            onChange={(e) => setVal(f.id, e.target.value)}
          />
        ) : (
          <input
            {...common}
            type={f.type}
            min={f.type === "date" ? today : f.min}
            inputMode={f.type === "number" ? "numeric" : undefined}
            className="field"
            placeholder={f.placeholder}
            value={values[f.id] ?? ""}
            onChange={(e) => setVal(f.id, e.target.value)}
          />
        )}
        {err(f.id)}
      </div>
    );
  };

  return (
    <form
      onSubmit={sendEmail}
      noValidate
      className="rounded-[2rem] bg-ivory p-5 shadow-lift ring-1 ring-sand/60 sm:p-8 lg:p-10"
      aria-describedby={`${uid}-intro`}
    >
      <h3 className="font-display text-2xl text-cocoa sm:text-3xl">Cotiza en 1 minuto</h3>
      <p id={`${uid}-intro`} className="mt-2 text-mocha">
        Elige una opción rápida o escribe tu mensaje. Te haremos solo las preguntas necesarias.
      </p>

      {/* Sugerencias rápidas */}
      <fieldset className="mt-6">
        <legend className="label">¿Qué necesitas?</legend>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => {
            const on = sel?.id === s.id;
            return (
              <m.button
                key={s.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                aria-pressed={on}
                onClick={() => choose(s)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[0.82rem] font-medium transition-colors sm:px-4 sm:py-2.5 sm:text-sm ${
                  on
                    ? "border-cocoa bg-cocoa text-ivory shadow-soft"
                    : "border-sand bg-cream text-mocha hover:border-gold hover:text-cocoa"
                }`}
              >
                <span
                  aria-hidden
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${on ? "bg-blush text-cocoa" : "bg-mint text-teal"}`}
                >
                  <Check className="h-3 w-3" />
                </span>
                {s.label}
              </m.button>
            );
          })}
        </div>
      </fieldset>

      {/* honeypot anti-spam */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          No completar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6">
        <label htmlFor={`${uid}-message`} className="label">
          Tu mensaje<span className="text-berry" aria-hidden> *</span>
        </label>
        <textarea
          ref={msgRef}
          id={`${uid}-message`}
          name="detalle"
          rows={3}
          required
          aria-invalid={!!errors.message || undefined}
          aria-describedby={errors.message ? `${uid}-message-err` : `${uid}-message-help`}
          className="field resize-y"
          placeholder="Hola, quiero cotizar…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {errors.message ? err("message") : (
          <p id={`${uid}-message-help`} className="mt-1 text-xs text-latte">Puedes editar este texto libremente.</p>
        )}
      </div>

      {/* Preguntas adaptativas */}
      <AnimatePresence mode="wait" initial={false}>
        {sel && (
          <m.div
            key={sel.id}
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-6 rounded-2xl border border-dashed border-gold/50 bg-cream/70 p-4 sm:p-5">
              <p className="mb-4 text-sm font-semibold tracking-wide text-gold-deep uppercase">
                Detalles para: {sel.label}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">{sel.fields.map(renderField)}</div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Datos de contacto */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-nombre`} className="label">
            Nombre<span className="text-berry" aria-hidden> *</span>
          </label>
          <input
            id={`${uid}-nombre`}
            name="nombre"
            autoComplete="name"
            required
            aria-invalid={!!errors.nombre || undefined}
            aria-describedby={errors.nombre ? `${uid}-nombre-err` : undefined}
            className="field"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          {err("nombre")}
        </div>
        <div>
          <label htmlFor={`${uid}-telefono`} className="label">
            Teléfono / WhatsApp<span className="text-berry" aria-hidden> *</span>
          </label>
          <input
            id={`${uid}-telefono`}
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+56 9 1234 5678"
            required
            aria-invalid={!!errors.telefono || undefined}
            aria-describedby={errors.telefono ? `${uid}-telefono-err` : undefined}
            className="field"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          {err("telefono")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-email`} className="label">
            Correo <span className="font-normal text-latte">(opcional)</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {err("email")}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={sendWhatsApp} className="btn btn-wa shine w-full">
          <WhatsAppIcon /> Enviar por WhatsApp
        </button>
        <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary w-full disabled:opacity-70">
          {status.kind === "sending" ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : (
            <Send className="h-5 w-5" aria-hidden />
          )}
          Enviar por correo
        </button>
      </div>

      <div role="status" aria-live="polite" className="min-h-6">
        <AnimatePresence>
          {status.text && (
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
                status.kind === "ok" ? "bg-mint text-teal-deep" : "bg-rose text-berry"
              }`}
            >
              {status.text}
              {status.kind === "error" && !Object.keys(errors).length && (
                <>
                  {" "}
                  <a
                    className="underline"
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Cotización web")}&body=${encodeURIComponent(text())}`}
                  >
                    <Mail className="mr-1 inline h-4 w-4" aria-hidden />
                    Abrir correo
                  </a>
                </>
              )}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
