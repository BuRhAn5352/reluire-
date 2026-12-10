import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { PRODUCTS, STORE_CONFIG, formatINR, type ProductId } from "@/lib/products";
import { QuantitySelector } from "./QuantitySelector";

export function CartDrawer() {
  const { items, open, setOpen, subtotal, count, setQty, remove } = useCart();
  const [checkout, setCheckout] = useState(false);
  const ids = Object.keys(items) as ProductId[];
  const threshold = STORE_CONFIG.freeShippingThreshold;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-primary/25 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog"
            aria-label="Shopping cart"
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-lift"
          >
            <header className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="text-lg font-semibold text-primary">Your cart ({count})</h2>
              <button onClick={() => { setOpen(false); setCheckout(false); }} className="grid h-10 w-10 place-items-center rounded-full hover:bg-ice" aria-label="Close cart">
                <X className="h-5 w-5 text-primary" />
              </button>
            </header>
            {threshold !== null && ids.length > 0 && (
              <div className="border-b border-border px-6 py-4 text-sm text-primary">
                {subtotal >= threshold ? "You've unlocked free shipping." : `Add ${formatINR(threshold - subtotal)} more for free shipping.`}
                <div className="mt-2 h-1.5 rounded-full bg-ice">
                  <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${Math.min(100, (subtotal / threshold) * 100)}%` }} />
                </div>
              </div>
            )}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {ids.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-primary/30" />
                  <p className="mt-4 font-medium text-primary">Your cart is empty</p>
                  <a href="#shop" onClick={() => setOpen(false)} className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">Shop Reluire</a>
                </div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence initial={false}>
                    {ids.map((id) => {
                      const p = PRODUCTS[id];
                      const q = items[id] ?? 0;
                      return (
                        <motion.li key={id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4">
                          <img src={p.image} alt={p.name} className="h-[72px] w-[72px] rounded-xl bg-ice object-cover" />
                          <div className="min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold leading-snug text-primary">{p.shortName}<span className="block text-xs font-normal text-muted-foreground">{p.size} · {formatINR(p.price)}</span></p>
                              <button onClick={() => remove(id)} className="shrink-0 rounded-full p-2 text-muted-foreground hover:bg-ice hover:text-crimson" aria-label={`Remove ${p.shortName}`}>
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <QuantitySelector value={q} onChange={(v) => setQty(id, v)} label={p.shortName} />
                              <span className="text-sm font-semibold text-primary">{formatINR(p.price * q)}</span>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>
            {ids.length > 0 && (
              <footer className="border-t border-border px-6 py-5">
                <div className="flex justify-between text-primary">
                  <span>Subtotal</span>
                  <span className="text-xl font-semibold">{formatINR(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Shipping and any taxes are confirmed at checkout.</p>
                <AnimatePresence mode="wait">
                  {checkout ? (
                    <motion.div key="c" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-2xl bg-ice p-4 text-sm text-primary">
                      Online payment isn't switched on yet. Your cart is ready — checkout will open here once payments are connected.
                    </motion.div>
                  ) : (
                    <motion.button key="b" onClick={() => setCheckout(true)} className="mt-4 w-full rounded-full bg-crimson py-3.5 text-sm font-semibold text-crimson-foreground">
                      Checkout
                    </motion.button>
                  )}
                </AnimatePresence>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
