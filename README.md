# Anlly Delici · Sitio web

Sitio de una sola página para **Anlly Delici – Banquetería & Pastelería** (Graneros).
Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 + Framer Motion + GSAP + Lenis + Lucide.
Se exporta como **sitio estático** (carpeta `out/`) y se publica en **Firebase Hosting**.

## Datos del negocio

Todo está centralizado en `src/lib/site.ts`:

| Dato | Valor |
|---|---|
| WhatsApp / móvil | +56 9 8591 8272 |
| Correo | anllybanqueteriaypasteleria@gmail.com |
| Instagram | @anllybanqueteriaypasteleria |
| Sitio | https://anllydelici.web.app |
| Horario | Mar–Sáb 12:00–20:30, Dom 12:00–16:00, Lun cerrado |
| Dirección | Antonio Varas 15, Graneros |

- El formulario de cotización envía por **Web3Forms** (gratis, sin servidor): pega tu clave en
  `web3formsKey` (`src/lib/site.ts`). Se crea en https://web3forms.com con el correo que recibirá las
  cotizaciones. Mientras la clave esté vacía, "Enviar por correo" abre el correo del visitante.
- `schedule` (`src/lib/site.ts`) alimenta el aviso "Abierto ahora" del hero y de Contacto, con la hora de Chile.
- La sección de testimonios está desactivada (no hay reseñas aún). Para activarla: agrega reseñas reales en
  `testimonials` (`src/lib/data.ts`), pon `TESTIMONIALS_ARE_PLACEHOLDER = false` y vuelve a incluir
  `<Testimonials />` en `src/app/page.tsx` y el enlace "Experiencias" en Header y Footer.
- Textos de "Sobre nosotros" (`src/components/About.tsx`) y los contadores (`stats` en `data.ts`) son editables.

## Almuerzos y carta del local (precios)

Todo está en `src/lib/menu.ts`. Cambia un número y el precio se actualiza en el sitio (y en los datos para Google):

- Precio: solo el número, sin puntos ni `$` (`precio: 7500` se ve como **$7.500**).
- `precio: null` muestra "Consultar" (por ejemplo, promos que cambian).
- `disponible: false` oculta un plato sin borrarlo.
- `aviso: "Hoy todos los pastelitos en oferta"` muestra un aviso destacado; `""` lo oculta.
- `foto`: nombre de una foto de `public/img/productos` (sin `-640.webp`), o una lista: se usa la primera que exista.
  Cada plato ya espera su foto `Carta…` en `Recursos/`: guárdala con ese nombre, corre `npm run images` y aparece sola.
  Nombres y textos para generarlas: [`Recursos/FOTOS-CARTA.md`](Recursos/FOTOS-CARTA.md). Sin foto, el plato se muestra con su inicial.
  `fotoReferencial: true` marca la foto como referencial cuando no es exactamente ese producto.

Después de editar, vuelve a publicar con `npm run deploy`.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera /out (sitio estático)
npm run images     # optimiza fotos de /Recursos y regenera icono y og.jpg
npm run preview    # sirve /out localmente
```

`npm run images` toma las fotos de `Recursos/`, aplica una mejora suave (niveles, luz, color, nitidez),
recorta los textos sobreimpresos de Instagram sin tocar el producto, y genera WebP en 640 y 1200 px
en `public/img/productos/`. También genera `icon.svg`, `apple-touch-icon.png` y `og.jpg`.
Para agregar una foto: ponla en `Recursos/`, agrégala en `gallery` (`src/lib/data.ts`) y vuelve a construir.

## Publicar en Firebase Hosting

Una sola vez: `npm install -g firebase-tools` y `firebase login`. El proyecto ya está enlazado en
`.firebaserc` (`anllydelici`).

```bash
npm run deploy     # = next build && firebase deploy --only hosting
```

El sitio queda en https://anllydelici.web.app. Para un dominio propio: Firebase Console → Hosting →
Agregar dominio personalizado, y luego cambia `url` en `src/lib/site.ts`.

Registra el negocio en **Google Business Profile** con la misma dirección y teléfono (clave para SEO local)
y envía `https://anllydelici.web.app/sitemap.xml` en Google Search Console.

## Estructura

```
src/app/            layout (SEO, Open Graph, Schema.org), página, robots, sitemap, 404
src/components/     Header, Hero, Marquee, Services, LocalMenu, HowToOrder, Gallery, About, Testimonials,
                    InstagramFeed, Contact, QuoteForm, OpenStatus, Footer, WhatsAppFloat, Logo, motion helpers
src/lib/site.ts     datos de contacto
src/lib/data.ts     servicios, galería, testimonios, contadores
src/lib/menu.ts     almuerzos y carta del local con precios
src/lib/quote.ts    sugerencias rápidas y preguntas adaptativas del formulario
scripts/            optimización de imágenes y recursos de marca
```

## Estadísticas y buscadores (gratis)

Se configuran en `analytics` dentro de `src/lib/site.ts` (si un valor queda vacío, no se carga nada):

| Campo | Dónde obtenerlo |
|---|---|
| `gaId` | Google Analytics 4 → Administrar → Flujos de datos → ID de medición (`G-…`) |
| `clarityId` | Microsoft Clarity → Settings → Overview → Project ID |
| `googleVerification` | Search Console → Prefijo de URL → Etiqueta HTML → valor de `content` |
| `bingVerification` | Bing Webmaster Tools → Meta tag `msvalidate.01` → valor de `content` |

- Los scripts solo se cargan si el visitante **acepta** el aviso de cookies (`src/components/Analytics.tsx`).
  Puede cambiar su decisión desde "Preferencias de cookies" (pie de página) o en `/privacidad/`.
- Eventos enviados a GA4 y Clarity: `section_view` (sección vista: inicio, servicios, galeria, nosotros,
  instagram, contacto), `whatsapp_click` / `instagram_click` / `phone_click` / `email_click` / `maps_click`
  (con `location`), `gallery_open` (foto), `quote_option` y `quote_submit` (método whatsapp/email).
- En GA4: Informes → Interacción → Eventos. Marca `quote_submit` y `whatsapp_click` como **eventos clave**.
  Para ver el parámetro `section` en los informes, créalo en Administrar → Definiciones personalizadas.

## Feed de Instagram en vivo

La sección Instagram muestra fotos propias enlazadas al perfil (rápido y sin depender de terceros).
Un feed automático requiere un token de la API de Instagram (cuenta Business/Creator) o un widget
como Behold / LightWidget / Elfsight: se pega su `<script>`/`<iframe>` en `src/components/InstagramFeed.tsx`.

## Notas

- Fotos excluidas: los dos afiches (capturas) y `TortaChocolatosaBiscocho` (tiene fotos de personas).
- Accesibilidad: skip-link, foco visible, menú y galería con teclado (Esc/flechas), etiquetas en formulario,
  contraste AA, respeta "reducir movimiento".
