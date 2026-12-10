import { motion } from "framer-motion";
import { AtSign } from "lucide-react";
import { Wordmark } from "./Wordmark";

export function FinalCta() {
  return (
    <section className="bg-studio px-6 py-28 text-center md:py-36">
      <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-primary md:text-7xl">
        Make Every Wash <span className="font-serif italic text-crimson">Feel Fresh.</span>
      </motion.h2>
      <p className="mt-5 text-muted-foreground">Bring a little more care to everything you wear.</p>
      <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#shop" className="mt-10 inline-block rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-soft">
        Shop Reluire
      </motion.a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-14 md:px-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Wordmark className="text-3xl" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Reluire Wash & Clean — enzyme powered fabric care. Fabric care beyond ordinary.
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm text-primary/80" aria-label="Footer">
          <a href="#shop" className="hover:text-crimson">Shop</a>
          <a href="#how-it-works" className="hover:text-crimson">How It Works</a>
          <a href="mailto:hello@reluire.com" className="hover:text-crimson">Contact</a>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-crimson"><AtSign className="h-4 w-4" /> Instagram</a>
        </nav>
        <div className="flex flex-col gap-2 text-sm text-primary/80">
          <a href="#top" className="hover:text-crimson">Privacy Policy</a>
          <a href="#top" className="hover:text-crimson">Terms and Conditions</a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs text-muted-foreground">© {new Date().getFullYear()} Reluire. All rights reserved.</p>
    </footer>
  );
}
