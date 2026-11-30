// ─────────────────────────────────────────────────────────────
//  CARTA DEL LOCAL · ALMUERZOS Y PRODUCTOS CON PRECIO
//  Edita aquí los platos y precios: se actualizan en todo el sitio.
//
//  • Precios: escribe solo el número, sin puntos ni "$"  →  7500
//    El sitio lo muestra como $7.500 automáticamente.
//  • Para ocultar un producto sin borrarlo: disponible: false
//  • Si un producto no tiene precio fijo, usa precio: null (muestra "Consultar").
//  • Fotos: nombre de una foto de public/img/productos (sin "-640.webp").
//    Para agregar una foto nueva: ponla en Recursos/, corre "npm run images"
//    y escribe aquí su nombre. Sin foto, el producto se muestra igual.
// ─────────────────────────────────────────────────────────────

export type Almuerzo = {
  titulo: string;
  precio: number;
  platos: string[];
  /** Acompañamientos a elección (opcional). */
  agregados?: string[];
  incluye: string;
  foto?: string;
  disponible?: boolean;
};

export type ItemCarta = {
  nombre: string;
  detalle?: string;
  /** null = "Consultar" (por ejemplo, promos que cambian). */
  precio: number | null;
  /** Tamaños o versiones con su propio precio (reemplaza a "precio" en pantalla). */
  variantes?: { nombre: string; precio: number }[];
  foto?: string;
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
    },
    {
      titulo: "Otros almuerzos",
      precio: 6500,
      platos: ["Guatitas a la jardinera", "Pollito al horno", "Pastel de choclo", "Chuleta a la plancha"],
      agregados: ["Arroz", "Puré", "Papas fritas", "Papas mayo"],
      incluye: "Con ensalada y postre",
    },
  ] satisfies Almuerzo[] as Almuerzo[],

  carta: [
    {
      nombre: "Empanadas fritas",
      detalle: "De todos los rellenos, también solo queso",
      precio: 2500,
      foto: "empanada-pino",
      fotoReferencial: true,
    },
    {
      nombre: "Papas Delici Anlly",
      detalle: "Base de papas fritas + 3 agregados a elección",
      precio: 6900,
    },
    {
      nombre: "Gohan e hipocalóricos",
      precio: 6500,
    },
    {
      nombre: "Sándwich y completos",
      detalle: "Pregunta por la promo favorita",
      precio: null,
      foto: "lomitos-coctel",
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
    },
    {
      nombre: "Café de máquina + trozo de queque",
      precio: 2000,
      foto: "quequito-chips",
      fotoReferencial: true,
    },
    {
      nombre: "Pan de pascua casero",
      detalle: "Hecho en casa",
      precio: null,
    },
  ] satisfies ItemCarta[] as ItemCarta[],
};

/** Formato chileno: 7500 → "$7.500". */
export const clp = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);

export const almuerzosVisibles = () => menu.almuerzos.filter((a) => a.disponible !== false);
export const cartaVisible = () => menu.carta.filter((i) => i.disponible !== false);
