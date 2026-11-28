"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { loadGsap } from "@/lib/gsap";
import { Award, HandHeart, Sparkles, Users } from "lucide-react";
import { Counter, Reveal, TextReveal } from "./motion";
import { img, stats } from "@/lib/data";

const values = [
  { icon: Award, title: "Calidad", text: "Ingredientes seleccionados y recetas probadas, horneadas cada día." },
  { icon: HandHeart, title: "Cercanía", text: "Te atendemos directo, por WhatsApp o en nuestro local de Graneros." },
  { icon: Users, title: "Experiencia", text: "Desde la once familiar hasta cócteles y eventos para empresas." },
  { icon: Sparkles, title: "Personalización", text: "Cada torta y cada evento se diseña según lo que imaginas." },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !root.current) return;
    let ctx: { revert(): void } | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-img]",
        { yPercent: 8 },
        { yPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
      gsap.fromTo(
        "[data-about-img2]",
        { yPercent: 20 },
        { yPercent: -20, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
      }, root);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduce]);

  return (
    <section id="nosotros" ref={root} aria-labelledby="nosotros-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute top-20 -right-40 -z-10 h-[32rem] w-[32rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(220 239 236 / .85), transparent)" }} />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 mx-auto w-full max-w-lg lg:order-1">
          <div data-about-img className="overflow-hidden rounded-[2.2rem] shadow-lift">
            <img
              src={img("torta-mil-hoja-manjar-nuez", 1200)}
              alt="Torta de mil hojas con manjar y nueces, decorada a mano"
              loading="lazy"
              width={1200}
              height={1247}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div
            data-about-img2
            className="absolute -right-4 -bottom-10 w-[46%] overflow-hidden rounded-[1.6rem] border-[6px] border-cream shadow-lift sm:-right-10"
          >
            <img
              src={img("empolvado-manjar")}
              alt="Empolvados rellenos de manjar"
              loading="lazy"
              width={640}
              height={683}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -left-4 rounded-2xl bg-ivory px-5 py-4 shadow-soft sm:-left-8">
            <p className="font-display text-3xl text-berry">
              <Counter to={100} suffix="%" />
            </p>
            <p className="text-xs font-semibold tracking-wide text-mocha uppercase">artesanal</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">Sobre nosotros</p>
          </Reveal>
          <TextReveal
            text="Una cocina familiar con alma de pastelería boutique."
            accentWords={["familiar", "boutique"]}
            className="h-section mt-4"
          />
          <span id="nosotros-title" className="sr-only">Sobre Anlli Delici</span>
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-mocha">
              <p>
                Anlli Delici nació del gusto por cocinar para los nuestros: tortas de cumpleaños, kuchen para la
                once y bandejas para compartir. Ese cariño hoy llega a cada pedido que sale de nuestro local en
                Antonio Varas 15, Graneros.
              </p>
              <p>
                Combinamos recetas caseras con una presentación cuidada para que cada celebración, grande o
                pequeña, tenga ese detalle que se recuerda.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={0.05 * i}>
                <div className="group h-full rounded-2xl border border-sand/70 bg-ivory/70 p-5 transition duration-500 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose text-berry transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <v.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-xl text-cocoa">{v.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mocha">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      {/* Contadores */}
      <div className="container-x mt-24">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-sand/70 shadow-soft lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse items-center bg-ivory px-4 py-8 text-center sm:py-10">
              <dt className="mt-2 text-sm font-medium text-mocha">{s.label}</dt>
              <dd className="font-display text-4xl text-cocoa sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
