// Genera icon.svg, apple-touch-icon.png y og.jpg (Open Graph) a partir del logo y fotos.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

function scallop(cx, cy, r, n, depth) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2, am = (a0 + a1) / 2;
    const p = (a, rr) => [(cx + rr * Math.cos(a)).toFixed(2), (cy + rr * Math.sin(a)).toFixed(2)];
    if (!i) d += `M${p(a0, r).join(" ")}`;
    d += `Q${p(am, r + depth).join(" ")} ${p(a1, r).join(" ")}`;
  }
  return d + "Z";
}
const mark = `
  <path d="${scallop(50, 56, 38, 12, 9)}" fill="#ffffff" stroke="#2c6e70" stroke-width="3"/>
  <path d="${scallop(50, 56, 33, 12, 7)}" fill="#dcefec" stroke="#2c6e70" stroke-width="1" stroke-opacity=".45"/>
  <g transform="translate(50 15)">
    <path d="M-13 6c-7 0-9-9-3-11 1-6 9-8 13-4 3-4 11-3 12 2 7-1 9 9 2 12v5h-24z" fill="#fff" stroke="#3b2a22" stroke-width="2" stroke-linejoin="round"/>
    <rect x="-12" y="6" width="25" height="5" rx="1" fill="#fff" stroke="#3b2a22" stroke-width="2"/>
  </g>
  <g transform="translate(50 58)">
    <path d="M-13 2h26l-4 17h-18z" fill="#e9b8bb" stroke="#a94a58" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-6 3l1.5 15M0 3v15M6 3l-1.5 15" stroke="#a94a58" stroke-width="1.1" opacity=".7"/>
    <path d="M-15 3c-3-6 3-11 7-9 1-7 8-9 12-5 6-2 11 4 8 9 4 2 3 6-1 6h-25c-3 0-3-1-1-1z" fill="#f6d2d4" stroke="#a94a58" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="0" cy="-12" r="3" fill="#a94a58"/>
    <path d="M0-15c1-3 3-4 5-4" stroke="#2c6e70" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  </g>`;
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104">${mark}</svg>`;
await writeFile("public/icon.svg", iconSvg);
await writeFile("public/logo-anlli-delici.svg", iconSvg);

const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -6 116 116"><rect x="-8" y="-6" width="116" height="116" fill="#fbf6ef"/>${mark}</svg>`;
await sharp(Buffer.from(apple)).resize(180, 180).png().toFile("public/apple-touch-icon.png");

// OG 1200x630: fotos a la derecha, marca a la izquierda.
const W = 1200, H = 630;
const tile = async (slug, w, h) =>
  sharp(`public/img/productos/${slug}-1200.webp`).resize(w, h, { fit: "cover", position: slug.startsWith("torta-lucuma") ? "south" : "centre" }).toBuffer();
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="#fbf6ef"/>
  <circle cx="1100" cy="-40" r="320" fill="#f3d6d6"/>
  <circle cx="-60" cy="640" r="260" fill="#dcefec"/>
  <svg x="70" y="70" width="130" height="135" viewBox="0 0 100 104">${mark}</svg>
  <text x="70" y="300" font-family="Georgia, serif" font-size="78" fill="#3b2a22">Anlli <tspan fill="#a94a58" font-style="italic">Delici</tspan></text>
  <text x="74" y="350" font-family="Arial, sans-serif" font-size="22" letter-spacing="5" fill="#2c6e70" font-weight="700">BANQUETERÍA &amp; PASTELERÍA</text>
  <text x="74" y="430" font-family="Georgia, serif" font-size="30" fill="#6b4a3a">Tortas personalizadas · Cócteles</text>
  <text x="74" y="472" font-family="Georgia, serif" font-size="30" fill="#6b4a3a">Coffee break · Eventos</text>
  <text x="74" y="560" font-family="Arial, sans-serif" font-size="22" fill="#85652f" font-weight="700">GRANEROS · @ANLLYBANQUETERIAYPASTELERIA</text>
</svg>`;
const frame = (buf, w, h) =>
  sharp(buf).composite([{ input: Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="28" fill="#fff"/></svg>`), blend: "dest-in" }]).png().toBuffer();
await sharp(Buffer.from(bg))
  .composite([
    { input: await frame(await tile("torta-lucuma-manjar-choco", 330, 410), 330, 410), left: 650, top: 60 },
    { input: await frame(await tile("canape-coctel-3", 230, 230), 230, 230), left: 920, top: 330 },
    { input: await frame(await tile("kuchen-sureno", 200, 200), 200, 200), left: 990, top: 90 },
  ])
  .jpeg({ quality: 86 })
  .toFile("public/og.jpg");
console.log("✓ icon.svg, apple-touch-icon.png, og.jpg");
