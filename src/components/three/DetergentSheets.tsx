import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import boxAsset from "@/assets/sheets-box.jpg";
import sheetAsset from "@/assets/sheet-texture.jpg";
import { story, range, easeIO, lerp } from "@/lib/scroll-state";

/**
 * Real Reluire Laundry Detergent Sheets box (front artwork from the owner's photo) with
 * three curved cream sheets textured from the photographed sheets (red enzyme speckles).
 * Replace with useGLTF('/models/detergent-sheets.glb') when a scan is available.
 */
export function DetergentSheets({ k = 1 }: { k?: number }) {
  const group = useRef<THREE.Group>(null);
  const sheets = useRef<(THREE.Mesh | null)[]>([]);
  const boxTex = useTexture(boxAsset);
  const sheetTex = useTexture(sheetAsset);
  useMemo(() => {
    boxTex.colorSpace = THREE.SRGBColorSpace;
    sheetTex.colorSpace = THREE.SRGBColorSpace;
    boxTex.anisotropy = 8;
  }, [boxTex, sheetTex]);

  const sheetGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.72, 0.98, 24, 24);
    const pos = g.attributes["position"] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, 0.09 * Math.cos((x / 0.72) * Math.PI) + 0.03 * Math.sin(y * 3));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => sheetGeo.dispose(), [sheetGeo]);

  const side = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e9edf8", roughness: 0.55 }), []);
  const front = useMemo(() => new THREE.MeshStandardMaterial({ map: boxTex, emissiveMap: boxTex, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.25, roughness: 0.5 }), [boxTex]);
  const boxMats = useMemo(() => [side, side, side, side, front, side], [side, front]);
  useEffect(() => () => { side.dispose(); front.dispose(); }, [side, front]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const a = easeIO(range(story.smooth, 0.8, 0.96));
    g.position.set(lerp(7 * k, 1.35 * k, a), lerp(-0.5, -0.25, a) + Math.sin(t * 0.8) * 0.04, 0);
    g.rotation.set(0.12, lerp(-1.1, -0.32, a), lerp(0.3, 0.04, a));
    g.visible = a > 0.001;
    sheets.current.forEach((m, i) => {
      if (!m) return;
      m.position.y = 0.95 + i * 0.12 + Math.sin(t * 0.9 + i * 1.7) * 0.07 * a;
      m.rotation.z = -0.35 + i * 0.28 + Math.sin(t * 0.6 + i) * 0.05;
      m.rotation.x = -0.2 + Math.cos(t * 0.7 + i) * 0.06;
    });
  });

  return (
    <group ref={group} scale={k < 1 ? 0.75 : 1}>
      <mesh material={boxMats} castShadow>
        <boxGeometry args={[1.75, 1.34, 0.42]} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(m) => { sheets.current[i] = m; }}
          geometry={sheetGeo}
          position={[-0.55 + i * 0.5, 1, 0.3 - i * 0.12]}
        >
          <meshStandardMaterial map={sheetTex} emissiveMap={sheetTex} emissive="#ffffff" emissiveIntensity={0.7} roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}
