import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { formatINR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { QuantitySelector } from "./QuantitySelector";

export function ProductDetails({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  useEffect(() => { setQty(1); setImg(0); }, [product]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-[60] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-primary/30 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            data-lenis-prevent
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.97 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-background shadow-lift md:grid-cols-2"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-background/80 text-primary backdrop-blur" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <div className="bg-studio p-6">
              <img src={product.gallery[img] ?? product.image} alt={product.name} className="mx-auto max-h-[52vh] rounded-2xl object-contain" />
              <div className="mt-4 flex justify-center gap-3">
                {product.gallery.map((g, i) => (
                  <button key={g} onClick={() => setImg(i)} className={`h-16 w-16 overflow-hidden rounded-xl border-2 ${i === img ? "border-accent" : "border-transparent"}`} aria-label={`Photo ${i + 1}`}>
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="p-6 md:p-10">
              <p className="text-xs font-semibold tracking-[0.25em] text-crimson">{product.tagline.toUpperCase()}</p>
              <h2 className="mt-3 text-2xl font-semibold text-primary md:text-3xl">{product.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{product.size}</p>
              <p className="mt-5 leading-relaxed text-charcoal/80">{product.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.badges.map((b) => <li key={b} className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-primary/80">{b}</li>)}
              </ul>
              <h3 className="mt-7 text-sm font-semibold tracking-[0.2em] text-primary">HOW TO USE</h3>
              <ol className="mt-3 space-y-2 text-sm text-charcoal/80">
                {product.usage.map((u, i) => (
                  <li key={u} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-crimson text-xs font-semibold text-crimson-foreground">{i + 1}</span>{u}</li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="text-3xl font-semibold text-primary">{formatINR(product.price)}</p>
                <QuantitySelector value={qty} onChange={setQty} label={product.shortName} />
              </div>
              <button
                onClick={() => { add(product.id, qty); onClose(); setOpen(true); }}
                className="mt-6 w-full rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-crimson-foreground"
              >
                Add to Cart — {formatINR(product.price * qty)}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
