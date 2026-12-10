import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Wordmark } from "./Wordmark";

const links = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#shop", label: "Shop" },
  { href: "#why-enzymes", label: "Why Enzymes" },
];

export function Navbar() {
  const { count, setOpen } = useCart();
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-border/70 bg-background/70 px-5 py-2.5 shadow-soft backdrop-blur-xl">
        <a href="#top" className="text-2xl"><Wordmark /></a>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3 py-2 text-sm font-medium text-primary/80 transition-colors hover:bg-ice hover:text-primary md:inline-block"
            >
              {l.label}
            </a>
          ))}
          <a href="#shop" className="rounded-full px-3 py-2 text-sm font-medium text-primary/80 md:hidden">Shop</a>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => setOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            aria-label={`Open cart, ${count} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <motion.span
              key={count}
              initial={{ scale: 0.4 }}
              animate={{ scale: 1 }}
              className="grid h-5 min-w-5 place-items-center rounded-full bg-crimson px-1 text-[11px] text-crimson-foreground"
            >
              {count}
            </motion.span>
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}
