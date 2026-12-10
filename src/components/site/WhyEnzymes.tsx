import { motion } from "framer-motion";
import { Droplets, Leaf, Palette, ShieldCheck } from "lucide-react";

const points = [
  { I: Droplets, t: "Enzyme powered", d: "Both products are built around enzyme-based fabric care, made for everyday food stains." },
  { I: Palette, t: "Colour safe", d: "The stain remover is colour safe and works on whites and colours." },
  { I: ShieldCheck, t: "No bleach", d: "A gentler approach — the stain remover contains no bleach." },
  { I: Leaf, t: "Gentle on fabrics", d: "Safe on all fabrics, with sheets that are gentle on fabrics and suit all machines." },
];

export function WhyEnzymes() {
  return (
    <section id="why-enzymes" className="relative overflow-hidden bg-background px-6 py-24 md:px-14 md:py-32">
      <svg aria-hidden className="absolute -right-24 top-10 h-[480px] w-[480px] text-accent/10" viewBox="0 0 200 200">
        {[...Array(9)].map((_, i) => {
          const a = (i / 9) * Math.PI * 2;
          const x = Number((100 + Math.cos(a) * 70).toFixed(4));
          const y = Number((100 + Math.sin(a) * 70).toFixed(4));

          return (
            <g key={i}>
              <line x1="100" y1="100" x2={x} y2={y} stroke="currentColor" strokeWidth="1.5" />
              <circle cx={x} cy={y} r={6 + (i % 3) * 3} fill="currentColor" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="16" fill="currentColor" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.35em] text-crimson">WHY ENZYMES</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-primary md:text-6xl">
            Clean that works <span className="font-serif italic text-accent">with</span> your fabric.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Enzymes are what make Reluire's fabric care work on everyday stains like coffee, curry and ketchup — so you can
            treat stains without harsh bleach.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {points.map(({ I, t, d }, i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-3xl border border-border bg-ice/60 p-6">
              <I className="h-6 w-6 text-accent" />
              <h3 className="mt-4 font-semibold text-primary">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
