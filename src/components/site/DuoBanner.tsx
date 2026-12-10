import { motion } from "framer-motion";
import { PRODUCTS, STORE_CONFIG, formatINR } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function DuoBanner() {
  const { add, setOpen } = useCart();
  const a = PRODUCTS["stain-remover"], b = PRODUCTS["detergent-sheets"];
  const total = a.price + b.price;
  const price = STORE_CONFIG.duoPrice ?? total;
  return (
    <section className="px-4 pb-24 md:px-14">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-primary p-8 text-primary-foreground md:grid-cols-2 md:p-14"
      >
        <div>
          <p className="text-[11px] font-semibold tracking-[0.35em] text-primary-foreground/60">BETTER TOGETHER</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            The Complete <span className="font-serif italic">RELUIRE</span> Duo
          </h2>
          <p className="mt-4 max-w-md text-primary-foreground/75">Everything your everyday fabric-care routine needs.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <p className="text-3xl font-semibold">{formatINR(price)}</p>
            {STORE_CONFIG.duoPrice !== null && STORE_CONFIG.duoPrice < total && (
              <p className="text-sm text-primary-foreground/60 line-through">{formatINR(total)}</p>
            )}
            <button
              onClick={() => { add("stain-remover"); add("detergent-sheets"); setOpen(true); }}
              className="rounded-full bg-crimson px-7 py-3 text-sm font-semibold text-crimson-foreground"
            >
              Explore the Duo
            </button>
          </div>
        </div>
        <div className="relative flex h-72 items-end justify-center gap-4 md:h-96">
          <motion.img animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity }} src={a.image} alt={a.name} loading="lazy" className="h-full w-auto rounded-3xl object-cover shadow-lift" />
          <motion.img animate={{ y: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity }} src={b.image} alt={b.name} loading="lazy" className="h-1/2 w-auto rounded-2xl object-cover shadow-lift" />
        </div>
      </motion.div>
    </section>
  );
}
