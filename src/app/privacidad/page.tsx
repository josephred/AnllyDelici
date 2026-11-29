import type { Metadata } from "next";
import { LogoMark } from "@/components/Logo";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { analytics, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidad y cookies",
  description: `Cómo ${site.name} trata los datos de quienes visitan el sitio y solicitan cotizaciones.`,
  alternates: { canonical: "/privacidad/" },
};

export default function Privacidad() {
  const hasAnalytics = Boolean(analytics.gaId || analytics.clarityId);
  return (
    <main className="container-x max-w-3xl py-16 sm:py-24">
      <a href="/" className="inline-flex items-center gap-3 text-mocha hover:text-cocoa">
        <LogoMark className="h-14 w-14" />
        <span className="font-semibold">Volver al inicio</span>
      </a>

      <h1 className="mt-10 font-display text-4xl text-cocoa sm:text-5xl">Privacidad y cookies</h1>

      <div className="mt-8 space-y-8 leading-relaxed text-mocha">
        <section>
          <h2 className="font-display text-2xl text-cocoa">Quiénes somos</h2>
          <p className="mt-2">
            {site.legalName}, {site.address.street}, {site.address.city}, Chile. Contacto:{" "}
            <a className="text-teal underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-cocoa">Formulario de cotización</h2>
          <p className="mt-2">
            Si nos escribes, usamos tu nombre, teléfono, correo (opcional) y el detalle de tu pedido solo
            para responderte y preparar tu cotización. No vendemos ni compartimos esos datos. Si eliges
            &quot;Enviar por correo&quot;, el formulario se entrega a nuestro correo mediante Web3Forms, un
            servicio de envío de formularios. Si eliges &quot;Enviar por WhatsApp&quot;, el mensaje se envía
            mediante WhatsApp (Meta) según sus propias condiciones.
          </p>
        </section>

        {hasAnalytics && (
          <section>
            <h2 className="font-display text-2xl text-cocoa">Estadísticas y cookies</h2>
            <p className="mt-2">
              Solo si lo aceptas en el aviso de cookies, usamos
              {analytics.gaId && " Google Analytics"}
              {analytics.gaId && analytics.clarityId && " y"}
              {analytics.clarityId && " Microsoft Clarity"} para saber cuántas personas visitan el sitio,
              desde dónde llegan, qué secciones ven y qué botones usan (por ejemplo, WhatsApp). Esta
              información es estadística y no la usamos para publicidad. Estas herramientas guardan
              cookies en tu navegador y procesan datos técnicos (dispositivo, navegador, ciudad
              aproximada).
            </p>
            <p className="mt-3">
              Puedes cambiar tu decisión cuando quieras:{" "}
              <CookieSettingsButton className="font-semibold text-teal underline underline-offset-2" />
            </p>
          </section>
        )}

        <section>
          <h2 className="font-display text-2xl text-cocoa">Tus derechos</h2>
          <p className="mt-2">
            Puedes pedir acceder, corregir o eliminar tus datos, u oponerte a su uso, escribiéndonos a{" "}
            <a className="text-teal underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
