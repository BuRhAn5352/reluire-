import { motion } from "framer-motion";

const reveal = {
  hidden: { y: 40, opacity: 0 },
  show: (i: number) => ({ y: 0, opacity: 1, transition: { delay: 0.3 + i * 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] as const } }),
};

/** Act 1 copy. GSAP fades the outer wrapper on scroll; Framer only animates the inner entrance. */
export function HeroSection() {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 pb-10 pt-28 md:px-14 md:pb-14">
      <div className="max-w-xl">
        <motion.p variants={reveal} initial="hidden" animate="show" custom={0} className="text-[11px] font-semibold tracking-[0.35em] text-crimson">
          FABRIC CARE BEYOND ORDINARY
        </motion.p>
        <motion.h1 variants={reveal} initial="hidden" animate="show" custom={1} className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight text-primary md:text-7xl">
          A fresher
          <br />
          kind of <span className="font-serif font-medium italic text-accent">clean.</span>
        </motion.h1>
      </div>
      <div className="flex items-end justify-between gap-6">
        <motion.p variants={reveal} initial="hidden" animate="show" custom={2} className="text-lg font-semibold tracking-[0.18em] text-crimson md:text-xl">
          SPRAY. RUB. WASH. GONE.
        </motion.p>
        <motion.div variants={reveal} initial="hidden" animate="show" custom={3} className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-primary/70">
          <span className="hidden sm:inline">SCROLL TO SEE IT WORK</span>
          <span className="relative h-9 w-5 rounded-full border border-primary/40">
            <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent animate-scroll-dot" />
          </span>
        </motion.div>
      </div>
    </div>
  );
}
