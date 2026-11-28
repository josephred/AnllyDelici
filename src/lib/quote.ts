// Lógica del formulario de cotización inteligente.

export type FieldType = "text" | "number" | "date" | "time" | "select" | "textarea" | "chips";

export type Field = {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  min?: number;
  required?: boolean;
  half?: boolean;
};

const F = {
  fecha: { id: "fecha", label: "Fecha del evento", type: "date", required: true, half: true } as Field,
  horario: { id: "horario", label: "Horario", type: "time", half: true } as Field,
  personas: { id: "personas", label: "Cantidad de personas", type: "number", min: 1, placeholder: "Ej: 20", required: true, half: true } as Field,
  invitados: { id: "invitados", label: "Número de invitados", type: "number", min: 1, placeholder: "Ej: 50", required: true, half: true } as Field,
  asistentes: { id: "asistentes", label: "Cantidad de asistentes", type: "number", min: 1, placeholder: "Ej: 30", required: true, half: true } as Field,
  direccion: { id: "direccion", label: "Dirección o lugar", type: "text", placeholder: "Calle, número y comuna" } as Field,
  empresa: { id: "empresa", label: "Empresa", type: "text", placeholder: "Nombre de la empresa", required: true, half: true } as Field,
  sabor: {
    id: "sabor",
    label: "Sabor",
    type: "select",
    half: true,
    options: [
      "Hoja manjar",
      "Chocolate",
      "Lúcuma manjar chocolate",
      "Mil hojas manjar nuez",
      "Durazno pastelera",
      "Oreo",
      "4 leches sin azúcar añadida",
      "Torta amor",
      "Otro / no estoy seguro",
    ],
  } as Field,
  diseno: { id: "diseno", label: "Diseño especial", type: "textarea", placeholder: "Temática, colores, nombre, edad, foto de referencia…" } as Field,
  servicio: {
    id: "servicio",
    label: "¿Qué te gustaría incluir?",
    type: "chips",
    options: ["Cóctel", "Almuerzo / cena", "Mesa dulce", "Torta", "Coffee break", "Bebestibles"],
  } as Field,
  requerimientos: { id: "requerimientos", label: "Requerimientos", type: "textarea", placeholder: "Tipo de servicio, restricciones alimentarias, montaje…" } as Field,
};

export type Suggestion = {
  id: string;
  label: string;
  message: string;
  fields: Field[];
  preset?: Record<string, string>;
};

export const suggestions: Suggestion[] = [
  {
    id: "torta",
    label: "Necesito una torta",
    message: "Hola, necesito una torta.",
    fields: [F.personas, F.fecha, F.sabor, F.diseno],
  },
  {
    id: "hoja-manjar",
    label: "Torta Hoja Manjar",
    message: "Hola, quiero cotizar una torta de hoja manjar.",
    fields: [F.personas, F.fecha, F.sabor, F.diseno],
    preset: { sabor: "Hoja manjar" },
  },
  {
    id: "cumple-torta",
    label: "Torta para cumpleaños",
    message: "Hola, necesito una torta para un cumpleaños.",
    fields: [F.personas, F.fecha, F.sabor, F.diseno],
  },
  {
    id: "coctel",
    label: "Cóctel para 50 personas",
    message: "Hola, quiero cotizar un cóctel para 50 personas.",
    fields: [F.fecha, F.horario, F.invitados, F.direccion],
    preset: { invitados: "50" },
  },
  {
    id: "coffee",
    label: "Coffee Break para empresa",
    message: "Hola, necesito un coffee break para mi empresa.",
    fields: [F.empresa, F.asistentes, F.fecha, F.horario, F.direccion],
  },
  {
    id: "matrimonio",
    label: "Banquetería para matrimonio",
    message: "Hola, quiero cotizar banquetería para un matrimonio.",
    fields: [F.fecha, F.invitados, F.direccion, F.servicio],
  },
  {
    id: "cumple-banq",
    label: "Banquetería para cumpleaños",
    message: "Hola, quiero cotizar banquetería para un cumpleaños.",
    fields: [F.fecha, F.invitados, F.direccion, F.servicio],
  },
  {
    id: "familiar",
    label: "Celebración familiar",
    message: "Hola, estoy organizando una celebración familiar.",
    fields: [F.fecha, F.invitados, F.direccion, F.servicio],
  },
  {
    id: "corporativo",
    label: "Cotizar evento corporativo",
    message: "Hola, quiero cotizar un evento corporativo.",
    fields: [F.empresa, F.fecha, F.asistentes, F.requerimientos],
  },
];

const fmtDate = (v: string) => {
  const [y, m, d] = v.split("-");
  return y && m && d ? `${d}-${m}-${y}` : v;
};

/** Arma el texto final que se envía por WhatsApp o correo. */
export function buildMessage(opts: {
  message: string;
  suggestion?: Suggestion;
  values: Record<string, string>;
  nombre: string;
  telefono: string;
  email?: string;
}) {
  const lines: string[] = [opts.message.trim()];
  const details = (opts.suggestion?.fields ?? [])
    .map((f) => {
      const v = (opts.values[f.id] ?? "").trim();
      if (!v) return null;
      return `• ${f.label}: ${f.type === "date" ? fmtDate(v) : v}`;
    })
    .filter(Boolean) as string[];
  if (details.length) lines.push("", "Detalles:", ...details);
  const contact = [
    opts.nombre && `• Nombre: ${opts.nombre}`,
    opts.telefono && `• Teléfono: ${opts.telefono}`,
    opts.email && `• Correo: ${opts.email}`,
  ].filter(Boolean) as string[];
  if (contact.length) lines.push("", "Mis datos:", ...contact);
  return lines.join("\n");
}
