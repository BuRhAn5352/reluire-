import { useState } from "react";
import { PRODUCTS } from "@/lib/products";

/** Non-pinned demo for reduced motion or no WebGL, using the real product photos. */
export function StoryFallback() {
  const [clean, setClean] = useState(false);
  const stains = [
    { label: "Coffee", cls: "bg-[radial-gradient(circle,oklch(0.45_0.08_55)_0%,oklch(0.55_0.09_60/0.6)_45%,transparent_70%)]" },
    { label: "Curry", cls: "bg-[radial-gradient(circle,oklch(0.8_0.16_85)_0%,oklch(0.85_0.14_85/0.6)_45%,transparent_70%)]" },
    { label: "Ketchup", cls: "bg-[radial-gradient(circle,oklch(0.5_0.19_25)_0%,oklch(0.58_0.18_25/0.6)_45%,transparent_70%)]" },
  ];
  return (
    <section id="top" className="bg-studio px-6 pb-20 pt-32 md:px-14">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.35em] text-crimson">FABRIC CARE BEYOND ORDINARY</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight text-primary md:text-7xl">
            A fresher kind of <span className="font-serif italic text-accent">clean.</span>
          </h1>
          <p className="mt-6 text-lg font-semibold tracking-[0.18em] text-crimson">SPRAY. RUB. WASH. GONE.</p>
          <div className="mt-10 rounded-3xl border border-border bg-background p-6 shadow-soft">
            <p className="text-sm font-medium text-primary">Coffee. Curry. Ketchup. No stain stands a chance.</p>
            <div className="mt-5 grid grid-cols-3 gap-4">
              {stains.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="relative aspect-square rounded-2xl bg-ivory">
                    <div className={`absolute inset-3 rounded-full transition-opacity duration-700 ${s.cls} ${clean ? "opacity-0" : "opacity-100"}`} />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setClean((v) => !v)} className="mt-5 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-crimson-foreground">
              {clean ? "Show stains again" : "Spray Reluire"}
            </button>
          </div>
        </div>
        <img src={PRODUCTS["stain-remover"].image} alt="Reluire Instant Stain Remover 100 ml" className="mx-auto max-h-[70vh] rounded-3xl shadow-lift" />
      </div>
    </section>
  );
}
