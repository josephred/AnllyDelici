// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN CENTRAL DEL SITIO
//  Edita aquí los datos de contacto: se actualizan en todo el sitio.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Anlli Delici",
  legalName: "Anlli Delici · Banquetería & Pastelería",
  tagline: "Banquetería & Pastelería",
  // Dominio del sitio (sin "/" al final).
  url: "https://anllydelici.zya.me",

  // WhatsApp y móvil. Formato internacional sin "+".
  whatsapp: "56985918272",
  whatsappDisplay: "+56 9 8591 8272",

  email: "anllybanqueteriaypasteleria@gmail.com",

  instagramUser: "anllybanqueteriaypasteleria",
  instagramUrl: "https://www.instagram.com/anllybanqueteriaypasteleria/",

  address: {
    street: "Antonio Varas 15",
    city: "Graneros",
    region: "Región de O'Higgins",
    country: "CL",
    postalCode: "",
  },
  // Coordenadas aproximadas del centro de Graneros (ajustar si se desea).
  geo: { lat: -34.0656, lng: -70.7264 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Antonio+Varas+15,+Graneros,+Chile",

  // Horario del afiche "Nuestro horario".
  hours: [
    { days: "Martes a sábado", time: "12:00 – 20:30" },
    { days: "Domingo", time: "12:00 – 16:00" },
    { days: "Lunes", time: "Cerrado" },
  ],
  delivery: true,
} as const;

// ─────────────────────────────────────────────────────────────
//  ESTADÍSTICAS Y BUSCADORES (gratis)
//  Deja "" lo que no uses: si no hay IDs, no se carga nada ni se
//  muestra el aviso de cookies.
// ─────────────────────────────────────────────────────────────
export const analytics = {
  // Google Analytics 4 → Administrar → Flujos de datos → "ID de medición" (G-XXXXXXXXXX)
  gaId: "G-0JWD6P8E0P",
  // Microsoft Clarity → Settings → Overview → "Project ID"
  clarityId: "zkxbfeoomk",
  // Google Search Console → Etiqueta HTML → solo el valor de content="..."
  googleVerification: "zu9emQYDXYx4nb8g4Ooyusk0NCCJfrv7M_Y73G3bjpY",
  // Bing Webmaster Tools → Meta tag msvalidate.01 → solo el valor de content="..."
  bingVerification: "",
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const WA_DEFAULT =
  "¡Hola Anlli Delici! 👋 Quisiera hacer un pedido / cotización.";
