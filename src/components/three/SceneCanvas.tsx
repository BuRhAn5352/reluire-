import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { story } from "@/lib/scroll-state";
import { StainRemoverBottle } from "./StainRemoverBottle";
import { StainCloth } from "./StainCloth";
import { SprayParticles } from "./SprayParticles";
import { DetergentSheets } from "./DetergentSheets";
import { ProductLighting } from "./ProductLighting";

function ScrollDamper() {
  useFrame((_, dt) => {
    story.smooth += (story.progress - story.smooth) * Math.min(1, dt * 7);
  });
  return null;
}

export default function SceneCanvas({ mobile }: { mobile: boolean }) {
  const k = mobile ? 0.45 : 1;
  return (
    <Canvas
      dpr={[1, 2]}
      shadows={!mobile}
      camera={{ position: [0, 0.2, mobile ? 11.5 : 9.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ScrollDamper />
      <Suspense fallback={null}>
        <ProductLighting mobile={mobile} />
        <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.35} floatingRange={[-0.06, 0.06]}>
          <StainRemoverBottle k={k} />
        </Float>
        <StainCloth k={k} />
        <SprayParticles count={mobile ? 320 : 900} />
        <DetergentSheets k={k} />
      </Suspense>
    </Canvas>
  );
}
