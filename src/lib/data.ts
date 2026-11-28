// Contenido editable del sitio: servicios, galería, testimonios.

import dims from "./images.json";
export const imgDims = (slug: string) =>
  (dims as Record<string, { w: number; h: number }>)[slug] ?? { w: 640, h: 640 };

export const img = (slug: string, w: 640 | 1200 = 640) =>
  `/img/productos/${slug}-${w}.webp`;
export const srcSet = (slug: string) =>
  `${img(slug, 640)} 640w, ${img(slug, 1200)} 1200w`;

export type ServiceKey =
  | "tortas"
  | "pasteleria"
  | "alpaso"
  | "coffee"
  | "banqueteria"
  | "cocteles"
  | "eventos";

export const services: {
  key: ServiceKey;
  title: string;
  text: string;
  image: string;
  quote: string; // id de sugerencia rápida que abre en el formulario
}[] = [
  {
    key: "tortas",
    title: "Tortas Personalizadas",
    text: "Diseñadas a tu gusto para cumpleaños, aniversarios y fechas especiales. Tú sueñas, nosotros la horneamos.",
    image: "torta-lucuma-manjar-choco",
    quote: "torta",
  },
  {
    key: "pasteleria",
    title: "Pastelería Artesanal",
    text: "Kuchen sureño, pies, tartaletas, empolvados, berlines y galletas, hechos a mano cada día.",
    image: "kuchen-sureno",
    quote: "torta",
  },
  {
    key: "alpaso",
    title: "Comida al Paso",
    text: "Empanadas, sándwiches, hamburguesas y pizzas caseras para tu colación. ¡Con delivery!",
    image: "empanada-pino",
    quote: "familiar",
  },
  {
    key: "coffee",
    title: "Coffee Break",
    text: "Mesas dulces y saladas para reuniones, capacitaciones y jornadas de trabajo.",
    image: "dulces-coctel",
    quote: "coffee",
  },
  {
    key: "banqueteria",
    title: "Banquetería",
    text: "Servicio completo para matrimonios, cumpleaños y celebraciones familiares, de principio a fin.",
    image: "canape-coctel-3",
    quote: "matrimonio",
  },
  {
    key: "cocteles",
    title: "Cócteles para Empresas",
    text: "Canapés, mini hamburguesas, lomitos y ceviche en vasito para impresionar a tus invitados.",
    image: "canape-coctel",
    quote: "coctel",
  },
  {
    key: "eventos",
    title: "Eventos y Celebraciones",
    text: "Cumpleaños, bautizos, aniversarios y celebraciones corporativas con sello propio.",
    image: "torta-dia-nino",
    quote: "corporativo",
  },
];

export type GalleryCat = "tortas" | "postres" | "cocteles" | "alpaso";
export const galleryCats: { key: GalleryCat | "todo"; label: string }[] = [
  { key: "todo", label: "Todo" },
  { key: "tortas", label: "Tortas" },
  { key: "postres", label: "Postres" },
  { key: "cocteles", label: "Cócteles y eventos" },
  { key: "alpaso", label: "Comida al paso" },
];

// La grilla masonry usa la proporción real de cada foto (src/lib/images.json).
export const gallery: { slug: string; title: string; cat: GalleryCat }[] = [
  { slug: "torta-lucuma-manjar-choco", title: "Torta lúcuma manjar chocolate", cat: "tortas" },
  { slug: "canape-coctel-3", title: "Canapés para cóctel", cat: "cocteles" },
  { slug: "kuchen-sureno", title: "Kuchen sureño", cat: "postres" },
  { slug: "torta-amor", title: "Torta amor", cat: "tortas" },
  { slug: "ceviche-coctel", title: "Ceviche en vasito", cat: "cocteles" },
  { slug: "berlin-frito", title: "Berlines fritos", cat: "postres" },
  { slug: "torta-mil-hoja-manjar-nuez", title: "Mil hojas manjar nuez", cat: "tortas" },
  { slug: "empanada-pino", title: "Empanaditas de pino", cat: "alpaso" },
  { slug: "dulces-coctel", title: "Dulces para cóctel", cat: "cocteles" },
  { slug: "torta-oreo", title: "Torta de Oreo", cat: "tortas" },
  { slug: "hamburgueza-mini-coctel", title: "Mini hamburguesas", cat: "cocteles" },
  { slug: "pastel-hojaldre-manjar-pastelera", title: "Pastel de hojaldre manjar y pastelera", cat: "postres" },
  { slug: "torta-dia-nino", title: "Tortitas temáticas", cat: "tortas" },
  { slug: "pizza-coctel", title: "Pizza para cóctel", cat: "alpaso" },
  { slug: "torta-en-vaso", title: "Tortas en vaso", cat: "postres" },
  { slug: "canape-coctel", title: "Bandeja de canapés", cat: "cocteles" },
  { slug: "torta-deco-choco", title: "Torta decorada chocolate", cat: "tortas" },
  { slug: "kuchen-mix", title: "Mix de kuchen y pie", cat: "postres" },
  { slug: "lomitos-coctel", title: "Lomitos para cóctel", cat: "cocteles" },
  { slug: "torta-4leches-sin-azucar", title: "Torta 4 leches sin azúcar añadida", cat: "tortas" },
  { slug: "empolvado-manjar", title: "Empolvados de manjar", cat: "postres" },
  { slug: "tapaditos-sopaipilla-coctel", title: "Tapaditos y sopaipillas", cat: "cocteles" },
  { slug: "torta-durazno-pastelera", title: "Torta durazno pastelera", cat: "tortas" },
  { slug: "pizza-2", title: "Pizza casera", cat: "alpaso" },
  { slug: "alfajor-personalizado", title: "Alfajores personalizados", cat: "postres" },
  { slug: "torta-chocolate", title: "Torta de chocolate", cat: "tortas" },
  { slug: "dulces-coctel-2", title: "Mesa dulce", cat: "cocteles" },
  { slug: "quequito-chips", title: "Quequitos con chips", cat: "postres" },
  { slug: "torta-mini-pompadour", title: "Tortita mini pompadour", cat: "tortas" },
  { slug: "galletas-sin-azucar", title: "Galletitas sin azúcar", cat: "postres" },
  { slug: "pizza-1", title: "Pizza vegetariana", cat: "alpaso" },
  { slug: "kuchen-todo-tipo", title: "Kuchen, pies y tartaletas", cat: "postres" },
  { slug: "galleta-jengibre-cola-mono", title: "Galletas de jengibre y cola de mono", cat: "postres" },
];

// ⚠️ TESTIMONIOS DE EJEMPLO. Reemplazar por reseñas reales de clientes
// (con su permiso) y luego cambiar TESTIMONIALS_ARE_PLACEHOLDER a false.
export const TESTIMONIALS_ARE_PLACEHOLDER = true;
export const testimonials = [
  {
    name: "Nombre de cliente",
    role: "Cumpleaños familiar",
    text: "Aquí irá el comentario real de un cliente sobre su torta personalizada: el sabor, la presentación y la atención.",
    photo: "torta-dia-nino",
  },
  {
    name: "Nombre de empresa",
    role: "Coffee break corporativo",
    text: "Aquí irá la reseña de una empresa que contrató coffee break o cóctel: puntualidad, variedad y calidad.",
    photo: "dulces-coctel",
  },
  {
    name: "Nombre de cliente",
    role: "Matrimonio",
    text: "Aquí irá el testimonio de una pareja o familia sobre el servicio de banquetería en su celebración.",
    photo: "canape-coctel-3",
  },
];

export const stats = [
  { value: 30, suffix: "+", label: "variedades en carta" },
  { value: 100, suffix: "%", label: "hecho a mano" },
  { value: 6, suffix: "", label: "días a la semana" },
  { value: 7, suffix: "", label: "tipos de servicio" },
];
