import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { Navbar } from "@/components/site/Navbar";
import { ReluireScrollExperience } from "@/components/site/ReluireScrollExperience";
import { ProductShowcase } from "@/components/site/ProductShowcase";
import { DuoBanner } from "@/components/site/DuoBanner";
import { HowToUse } from "@/components/site/HowToUse";
import { WhyEnzymes } from "@/components/site/WhyEnzymes";
import { CartDrawer } from "@/components/site/CartDrawer";
import { FinalCta, Footer } from "@/components/site/Footer";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RELUIRE — Instant Stain Remover & Laundry Detergent Sheets" },
      { name: "description", content: "Enzyme powered fabric care. Spray. Rub. Wash. Gone. Shop the Reluire Instant Stain Remover and Laundry Detergent Sheets." },
      { property: "og:title", content: "RELUIRE — A fresher kind of clean" },
      { property: "og:description", content: "Enzyme powered fabric care. Spray. Rub. Wash. Gone." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useSmoothScroll();
  return (
    <CartProvider>
      <Navbar />
      <main>
        <ReluireScrollExperience />
        <ProductShowcase />
        <DuoBanner />
        <HowToUse />
        <WhyEnzymes />
        <FinalCta />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
