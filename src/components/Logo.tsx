// Logo reconstruido en SVG a partir del logo original (Recursos):
// insignia festoneada turquesa/menta, gorro de chef y cupcake rosado.

function scallopPath(cx: number, cy: number, r: number, n: number, depth: number) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
    const am = (a0 + a1) / 2;
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)];
    const p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    const c = [cx + (r + depth) * Math.cos(am), cy + (r + depth) * Math.sin(am)];
    if (i === 0) d += `M${p0[0].toFixed(2)} ${p0[1].toFixed(2)}`;
    d += `Q${c[0].toFixed(2)} ${c[1].toFixed(2)} ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
  }
  return d + "Z";
}

const OUTER = scallopPath(50, 56, 38, 12, 9);
const INNER = scallopPath(50, 56, 33, 12, 7);

export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 104"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={OUTER} fill="#ffffff" stroke="#2c6e70" strokeWidth="3" />
      <path d={INNER} fill="#dcefec" stroke="#2c6e70" strokeWidth="1" strokeOpacity=".45" />
      {/* gorro de chef */}
      <g transform="translate(50 15)">
        <path
          d="M-13 6c-7 0-9-9-3-11 1-6 9-8 13-4 3-4 11-3 12 2 7-1 9 9 2 12v5h-24z"
          fill="#fff"
          stroke="#3b2a22"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="-12" y="6" width="25" height="5" rx="1" fill="#fff" stroke="#3b2a22" strokeWidth="2" />
      </g>
      {/* cupcake */}
      <g transform="translate(50 58)">
        <path d="M-13 2h26l-4 17h-18z" fill="#e9b8bb" stroke="#a94a58" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M-6 3l1.5 15M0 3v15M6 3l-1.5 15" stroke="#a94a58" strokeWidth="1.1" opacity=".7" />
        <path
          d="M-15 3c-3-6 3-11 7-9 1-7 8-9 12-5 6-2 11 4 8 9 4 2 3 6-1 6h-25c-3 0-3-1-1-1z"
          fill="#f6d2d4"
          stroke="#a94a58"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-12" r="3" fill="#a94a58" />
        <path d="M0-15c1-3 3-4 5-4" stroke="#2c6e70" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-11 w-11 shrink-0 drop-shadow-sm sm:h-12 sm:w-12" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-semibold tracking-tight sm:text-2xl ${light ? "text-ivory" : "text-cocoa"}`}>
          Anlly <span className={light ? "text-blush" : "text-berry"}>Delici</span>
        </span>
        <span className={`mt-1 text-[0.62rem] font-semibold tracking-[0.2em] uppercase ${light ? "text-sand" : "text-teal"}`}>
          Banquetería &amp; Pastelería
        </span>
      </span>
    </span>
  );
}
