import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { story } from "@/lib/scroll-state";
import { HeroSection } from "./HeroSection";
import { StoryFallback } from "./StoryFallback";

const SceneCanvas = lazy(() => import("@/components/three/SceneCanvas"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

type Mode = "pending" | "3d" | "fallback";

export function ReluireScrollExperience() {
  const [mode, setMode] = useState<Mode>("pending");
  const [mobile, setMobile] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const act2 = useRef<HTMLDivElement>(null);
  const act3 = useRef<HTMLDivElement>(null);
  const act4 = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMobile(window.innerWidth < 768);
    setMode(!reduce && hasWebGL() ? "3d" : "fallback");
  }, []);

  useEffect(() => {
    if (mode !== "3d" || !stage.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage.current,
          start: "top top",
          end: () => "+=" + window.innerHeight * (mobile ? 2.4 : 3.2),
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            story.progress = self.progress;
          },
        },
      });
      tl.to(hero.current, { autoAlpha: 0, y: -60, duration: 0.08 }, 0.12)
        .fromTo(act2.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.32)
        .to(act2.current, { autoAlpha: 0, y: -40, duration: 0.05 }, 0.47)
        .fromTo(act3.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06 }, 0.54)
        .to(act3.current, { autoAlpha: 0, y: -40, duration: 0.05 }, 0.77)
        .fromTo(act4.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.07 }, 0.88)
        .fromTo(bar.current, { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0)
        .set({}, {}, 1);
    }, stage);
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(refresh);
      ctx.revert();
      story.progress = 0;
    };
  }, [mode, mobile]);

  if (mode === "fallback") return <StoryFallback />;

  return (
    <section id="top" aria-label="Reluire stain remover in action">
      <div ref={stage} className="relative h-screen w-full overflow-hidden bg-studio">
        {mode === "3d" && (
          <Suspense fallback={null}>
            <SceneCanvas mobile={mobile} />
          </Suspense>
        )}
        <div ref={hero}>
          <HeroSection />
        </div>
        <div ref={act2} className="invisible pointer-events-none absolute inset-x-0 top-24 px-6 text-center md:top-28">
          <p className="text-3xl font-semibold tracking-tight text-primary md:text-5xl">
            Coffee. <span className="text-curry">Curry.</span> <span className="text-crimson">Ketchup.</span>
          </p>
          <p className="mt-3 font-serif text-2xl italic text-primary/70 md:text-3xl">No stain stands a chance.</p>
        </div>
        <div ref={act3} className="invisible pointer-events-none absolute inset-x-0 bottom-12 px-6 text-center md:bottom-16">
          <p className="text-[11px] font-semibold tracking-[0.35em] text-accent">ENZYME POWERED FABRIC CARE</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-primary md:text-5xl">Enzyme-Powered Precision</p>
          <p className="mt-2 text-base font-medium tracking-[0.2em] text-crimson md:text-lg">COLOUR SAFE. NO BLEACH.</p>
        </div>
        <div ref={act4} className="invisible pointer-events-none absolute inset-x-0 bottom-12 top-24 flex flex-col items-center justify-between px-6 text-center md:top-28">
          <p className="text-3xl font-semibold tracking-tight text-primary md:text-5xl">
            Complete Care. <span className="font-serif font-medium italic text-crimson">One Reluire Ritual.</span>
          </p>
          <a href="#shop" className="pointer-events-auto inline-block rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-soft">
            Shop the collection
          </a>
        </div>
        <div className="absolute right-5 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-primary/15 md:block">
          <div ref={bar} className="h-full w-full origin-top bg-crimson" />
        </div>
      </div>
    </section>
  );
}
