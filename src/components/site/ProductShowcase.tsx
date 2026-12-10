import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCT_LIST, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { ProductDetails } from "./ProductDetails";

export function ProductShowcase() {
  const [detail, setDetail] = useState<Product | null>(null);
  return (
    <section id="shop" className="bg-background px-6 py-24 md:px-14 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.35em] text-crimson">THE COLLECTION</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-primary md:text-6xl">
            Two essentials. <span className="font-serif italic text-accent">Endless fresh.</span>
          </h2>
        </motion.div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {PRODUCT_LIST.map((p) => <ProductCard key={p.id} product={p} onDetails={() => setDetail(p)} />)}
        </div>
      </div>
      <ProductDetails product={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
