// Mejora y optimiza las fotografías de /Recursos para la web.
// Ajustes suaves (niveles, balance, nitidez, reescalado de alta calidad)
// sin alterar la apariencia real del producto. Genera WebP en 2 tamaños.
//
// Uso: npm run images
import sharp from "sharp";
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("Recursos");
const OUT = path.resolve("public/img/productos");
const SIZES = [640, 1200];

await mkdir(OUT, { recursive: true });

const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\.(png|jpe?g|webp)$/i, "")
    .replace(/([a-z])([A-Z0-9])/g, "$1-$2")
    .toLowerCase();

// Excluidas: afiches (capturas) y fotos con rostros de terceros.
const EXCLUDE = [/^Captura/, /^TortaChocolatosaBiscocho/];
const files = (await readdir(SRC)).filter(
  (f) => /\.(png|jpe?g|webp)$/i.test(f) && !EXCLUDE.some((r) => r.test(f))
);

// Recorte (fracción de alto) para quitar los textos sobreimpresos de Instagram
// sin tocar el producto. top = recorte superior, bottom = recorte inferior.
const CROP = {
  "alfajor-personalizado": { top: 0.17 },
  "berlin-frito": { bottom: 0.13 },
  "ceviche-coctel": { bottom: 0.42 },
  "empanada-pino": { bottom: 0.19 },
  "galleta-jengibre-cola-mono": { bottom: 0.45 },
  "galletas-sin-azucar": { top: 0.16 },
  "hamburgueza-mini-coctel": { top: 0.47 },
  "kuchen-mix": { top: 0.47 },
  "kuchen-sureno": { top: 0.12 },
  "kuchen-todo-tipo": { top: 0.54 },
  "pastel-hojaldre-manjar-pastelera": { top: 0.27 },
  "torta-4leches-sin-azucar": { bottom: 0.19 },
  "torta-amor": { bottom: 0.2 },
  "torta-chocolate": { bottom: 0.18 },
  "torta-dia-nino": { bottom: 0.13 },
  "torta-durazno-pastelera": { bottom: 0.33 },
  "torta-en-vaso": { bottom: 0.18 },
  "torta-lucuma-manjar-choco": { top: 0.17 },
  "torta-mil-hoja-manjar-nuez": { top: 0.23 },
  "torta-mini-pompadour": { bottom: 0.15 },
  "torta-oreo": { bottom: 0.15 },
};
const manifest = {};

for (const file of files) {
  const src = sharp(path.join(SRC, file));
  const { width = 0, height = 0 } = await src.metadata();
  // Recorta 3% lateral para quitar los indicadores de carrusel de Instagram.
  const cx = Math.round(width * 0.03);
  const c = CROP[slug(file)] ?? {};
  const top = Math.round(height * (c.top ?? 0));
  const h = height - top - Math.round(height * (c.bottom ?? 0));
  const base = sharp(path.join(SRC, file))
    .extract({ left: cx, top, width: width - cx * 2, height: h })
    .flatten({ background: "#ffffff" })
    // Corrección tonal suave: estira niveles sin recortar luces/sombras.
    .normalise({ lower: 1, upper: 99.5 })
    // Leve aumento de luz y viveza, tipo foto de estudio.
    .modulate({ brightness: 1.03, saturation: 1.06 })
    .gamma(2.2, 2.1);

  for (const w of SIZES) {
    const name = `${slug(file)}-${w}.webp`;
    await base
      .clone()
      .resize({ width: w, withoutEnlargement: false, kernel: "lanczos3" })
      .sharpen({ sigma: w > 800 ? 0.9 : 0.6, m1: 0.6, m2: 1.2 })
      .webp({ quality: 80, effort: 6 })
      .toFile(path.join(OUT, name));
  }
  manifest[slug(file)] = { w: 640, h: Math.round((640 * h) / (width - cx * 2)) };
  console.log("✓", file);
}
await writeFile("src/lib/images.json", JSON.stringify(manifest, null, 2));
