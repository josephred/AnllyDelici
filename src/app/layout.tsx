import type { Metadata, Viewport } from "next";
import "./globals.css";
import { analytics, site } from "@/lib/site";
import MotionProvider from "@/components/MotionProvider";
import Analytics from "@/components/Analytics";
import { services } from "@/lib/data";
import { almuerzosVisibles, cartaVisible } from "@/lib/menu";

const title = "Anlly Delici | Pastelería, Tortas Personalizadas y Banquetería en Graneros";
const description =
  "Pastelería artesanal, tortas personalizadas, comida al paso, coffee break, cócteles y banquetería para matrimonios, cumpleaños y eventos corporativos en Graneros, Región de O'Higgins. Cotiza por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Anlly Delici" },
  description,
  keywords: [
    "pastelería Graneros",
    "tortas personalizadas Graneros",
    "banquetería Graneros",
    "banquetería Rancagua",
    "coffee break empresas O'Higgins",
    "cóctel para eventos",
    "tortas de cumpleaños",
    "comida al paso Graneros",
    "empanadas Graneros",
    "banquetería matrimonios",
    "Anlly Delici",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Anlly Delici · Banquetería & Pastelería" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  robots: { index: true, follow: true },
  verification: {
    google: analytics.googleVerification || undefined,
    other: analytics.bingVerification ? { "msvalidate.01": analytics.bingVerification } : undefined,
  },
  formatDetection: { telephone: true },
  other: { "geo.region": "CL-LI", "geo.placename": "Graneros" },
};

export const viewport: Viewport = {
  themeColor: "#fbf6ef",
  width: "device-width",
  initialScale: 1,
};

// Schema.org: negocio local (pastelería + banquetería) para SEO local.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Bakery", "FoodEstablishment"],
      "@id": `${site.url}/#negocio`,
      name: site.name,
      alternateName: ["Anlli Delici", "Delici Anlly Román", "Anlly Banquetería y Pastelería"],
      description,
      url: site.url,
      image: `${site.url}/og.jpg`,
      logo: `${site.url}/icon.svg`,
      telephone: `+${site.whatsapp}`,
      email: site.email,
      priceRange: "$$",
      servesCuisine: ["Pastelería", "Comida chilena", "Banquetería"],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: ["Graneros", "Rancagua", "Codegua", "Mostazal", "Región de O'Higgins"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "12:00",
          closes: "20:30",
        },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "16:00" },
      ],
      sameAs: [site.instagramUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text },
        })),
      },
      hasMenu: {
        "@type": "Menu",
        name: "Almuerzos y carta del local",
        hasMenuSection: [
          {
            "@type": "MenuSection",
            name: "Almuerzos",
            hasMenuItem: almuerzosVisibles().map((a) => ({
              "@type": "MenuItem",
              name: a.titulo,
              description: `${a.platos.join(", ")}. ${a.incluye}.`,
              offers: { "@type": "Offer", price: a.precio, priceCurrency: "CLP" },
            })),
          },
          {
            "@type": "MenuSection",
            name: "Carta del local",
            hasMenuItem: cartaVisible().map((i) => ({
              "@type": "MenuItem",
              name: i.nombre,
              description: i.detalle,
              ...(i.precio !== null ? { offers: { "@type": "Offer", price: i.precio, priceCurrency: "CLP" } } : {}),
            })),
          },
        ],
      },
      potentialAction: {
        "@type": "OrderAction",
        target: `https://wa.me/${site.whatsapp}`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#web`,
      url: site.url,
      name: site.name,
      inLanguage: "es-CL",
      publisher: { "@id": `${site.url}/#negocio` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL">
      <head>
        <link rel="preload" href="/fonts/playfair-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-cocoa focus:px-5 focus:py-3 focus:text-ivory"
        >
          Saltar al contenido
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
