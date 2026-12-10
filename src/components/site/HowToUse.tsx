import { motion } from "framer-motion";
import { Clock, Hand, RefreshCw, SprayCan, WashingMachine } from "lucide-react";

const steps = [
  { t: "SPRAY", d: "Spray directly onto the stain.", I: SprayCan },
  { t: "WAIT", d: "Leave for 3–5 minutes.", I: Clock },
  { t: "RUB", d: "Gently rub using your fingers or a soft brush.", I: Hand },
  { t: "WASH", d: "Wash normally by hand or machine.", I: WashingMachine },
  { t: "REPEAT IF NEEDED", d: "For older stains, repeat if necessary.", I: RefreshCw },
];

export function HowToUse() {
  return (
    <section id="how-it-works" className="bg-ice-fade px-6 py-24 md:px-14 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-crimson">HOW TO USE</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-primary md:text-6xl">
          Five simple steps. <span className="font-serif italic text-accent">Zero fuss.</span>
        </h2>
        <ol className="relative mt-16 grid gap-6 md:grid-cols-5">
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute left-8 right-8 top-8 hidden h-px origin-left bg-accent/40 md:block"
          />
          {steps.map(({ t, d, I }, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl bg-background p-6 shadow-soft"
            >
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-ice text-accent">
                <I className="h-7 w-7" />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-crimson text-xs font-bold text-crimson-foreground">{i + 1}</span>
              </div>
              <h3 className="mt-5 text-sm font-bold tracking-[0.2em] text-primary">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
