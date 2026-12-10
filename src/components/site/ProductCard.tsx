import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { formatINR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { QuantitySelector } from "./QuantitySelector";

export function ProductCard({ product, onDetails }: { product: Product; onDetails: () => void }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
    >
      <div
        className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden bg-studio [perspective:900px]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{ rotateX: rx, rotateY: ry }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="h-[82%] w-auto max-w-[85%] rounded-2xl object-contain shadow-soft transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-5 top-5 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">{product.size}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-crimson">{product.tagline.toUpperCase()}</p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-primary md:text-2xl">{product.name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {product.badges.map((b) => (
            <li key={b} className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-primary/80">{b}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-3xl font-semibold text-primary">{formatINR(product.price)}</p>
            <QuantitySelector value={qty} onChange={setQty} label={product.shortName} />
          </div>
          <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => { add(product.id, qty); setAdded(true); setTimeout(() => setAdded(false), 1400); }}
              className="flex items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 text-sm font-semibold text-crimson-foreground transition-colors hover:bg-crimson/90"
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              {added ? "Added" : "Add to Cart"}
            </motion.button>
            <button onClick={onDetails} className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-primary hover:bg-ice">
              View Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
