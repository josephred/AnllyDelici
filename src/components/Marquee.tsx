const items = [
  "Tortas personalizadas",
  "Pastelería artesanal",
  "Comida al paso",
  "Coffee break",
  "Banquetería",
  "Cócteles empresariales",
  "Matrimonios",
  "Cumpleaños",
];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 font-display text-2xl whitespace-nowrap text-ivory italic sm:text-3xl">
          {t}
          <span className="text-base text-gold not-italic" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden py-3">
    <div className="relative -mx-4 -rotate-1 overflow-hidden bg-cocoa py-5 shadow-soft">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <style>{`
        .marquee { animation: marquee 38s linear infinite; }
        .marquee:hover { animation-play-state: paused; }
        @keyframes marquee { to { transform: translateX(-50%); } }
      `}</style>
    </div>
    </div>
  );
}
