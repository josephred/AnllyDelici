// ─────────────────────────────────────────────────────────────
//  CARTA DEL LOCAL · ALMUERZOS Y PRODUCTOS CON PRECIO
//  Edita aquí los platos y precios: se actualizan en todo el sitio.
//
//  • Precios: escribe solo el número, sin puntos ni "$"  →  7500
//    El sitio lo muestra como $7.500 automáticamente.
//  • Para ocultar un producto sin borrarlo: disponible: false
//  • Si un producto no tiene precio fijo, usa precio: null (muestra "Consultar").
//  • Fotos: nombre de una foto de public/img/productos (sin "-640.webp").
//    Puede ser una lista: se usa la primera que exista. Así cada plato ya
//    espera su foto "carta-…": basta con poner el archivo en Recursos/
//    (ej. CartaPapasDelici.png) y correr "npm run images". Mientras no
//    exista, se usa la siguiente de la lista o la inicial del plato.
//    Guía de fotos y nombres de archivo: Recursos/FOTOS-CARTA.md
// ─────────────────────────────────────────────────────────────

import imageDims from "./images.json";

export type Almuerzo = {
  titulo: string;
  precio: number;
  platos: string[];
  /** Acompañamientos a elección (opcional). */
  agregados?: string[];
  incluye: string;
  foto?: string | string[];
  disponible?: boolean;
};

export type ItemCarta = {
  nombre: string;
  detalle?: string;
  /** null = "Consultar" (por ejemplo, promos que cambian). */
  precio: number | null;
  /** Tamaños o versiones con su propio precio (reemplaza a "precio" en pantalla). */
  variantes?: { nombre: string; precio: number }[];
  foto?: string | string[];
  /** true si la foto es parecida pero no exactamente el producto. */
  fotoReferencial?: boolean;
  disponible?: boolean;
};

export const menu = {
  /** Horario en que se sirven los almuerzos. */
  horarioAlmuerzo: "12:00 a 16:00",

  /**
   * Aviso destacado del día (opcional). Déjalo "" para ocultarlo.
   * Ejemplo: "Hoy todos los pastelitos en oferta"
   */
  aviso: "",

  almuerzos: [
    {
      titulo: "Almuerzo casero",
      precio: 7500,
      platos: ["Pechuga a la plancha", "Carne mechada", "Bistec de vacuno"],
      incluye: "Con agregado, ensalada y postre",
      foto: "carta-almuerzo-casero",
    },
    {
      titulo: "Otros almuerzos",
      precio: 6500,
      platos: ["Guatitas a la jardinera", "Pollito al horno", "Pastel de choclo", "Chuleta a la plancha"],
      agregados: ["Arroz", "Puré", "Papas fritas", "Papas mayo"],
      incluye: "Con ensalada y postre",
      foto: "carta-otros-almuerzos",
    },
  ] satisfies Almuerzo[] as Almuerzo[],

  carta: [
    {
      nombre: "Empanadas fritas",
      detalle: "De todos los rellenos, también solo queso",
      precio: 2500,
      foto: ["carta-empanadas-fritas", "empanada-pino"],
      fotoReferencial: true,
    },
    {
      nombre: "Papas Delici Anlly",
      detalle: "Base de papas fritas + 3 agregados a elección",
      precio: 6900,
      foto: "carta-papas-delici",
      fotoReferencial: true,
    },
    {
      nombre: "Gohan e hipocalóricos",
      precio: 6500,
      foto: "carta-gohan",
      fotoReferencial: true,
    },
    {
      nombre: "Sándwich y completos",
      detalle: "Pregunta por la promo favorita",
      precio: null,
      foto: ["carta-sandwich-completos", "lomitos-coctel"],
      fotoReferencial: true,
    },
    {
      nombre: "Mote con huesillo",
      detalle: "Normal o tamaño XL",
      precio: 2000,
      variantes: [
        { nombre: "Normal", precio: 2000 },
        { nombre: "XL", precio: 3000 },
      ],
      foto: "carta-mote-huesillo",
      fotoReferencial: true,
    },
    {
      nombre: "Café de máquina + trozo de queque",
      precio: 2000,
      foto: ["carta-cafe-queque", "quequito-chips"],
      fotoReferencial: true,
    },
    {
      nombre: "Pan de pascua casero",
      detalle: "Hecho en casa",
      precio: null,
      foto: "carta-pan-de-pascua",
      fotoReferencial: true,
    },
  ] satisfies ItemCarta[] as ItemCarta[],
};

/** Formato chileno: 7500 → "$7.500". */
export const clp = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);


/** Devuelve la primera foto de la lista que exista en public/img/productos, o undefined. */
export const fotoDisponible = (foto?: string | string[]) =>
  (Array.isArray(foto) ? foto : foto ? [foto] : []).find((f) => f in (imageDims as Record<string, unknown>));

export const almuerzosVisibles = () => menu.almuerzos.filter((a) => a.disponible !== false);
export const cartaVisible = () => menu.carta.filter((i) => i.disponible !== false);
