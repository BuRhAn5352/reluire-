import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import labelAsset from "@/assets/bottle-label.jpg";
import { story, range, ease, easeIO, lerp, sprayState } from "@/lib/scroll-state";
import { sceneRefs } from "./sceneRefs";

/**
 * Procedural reconstruction of the real 100 ml Reluire spray bottle, built from the owner's photos:
 * white cylinder (body h/d ≈ 2.5), short flat shoulder, ribbed white collar, white actuator with a
 * side nozzle, and a translucent protective cap. The label texture is unwrapped from the real photos.
 *
 * To swap in a scanned model later:
 *   const { scene } = useGLTF('/models/bottle.glb')  →  <primitive object={scene} />
 * and keep the <object3D ref={nozzle}> anchor at the nozzle tip.
 */
export function StainRemoverBottle({ k = 1 }: { k?: number }) {
  const group = useRef<THREE.Group>(null);
  const cap = useRef<THREE.Mesh>(null);
  const capMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const actuator = useRef<THREE.Group>(null);
  const nozzle = useRef<THREE.Object3D>(null);

  const label = useTexture(labelAsset);
  useMemo(() => {
    label.colorSpace = THREE.SRGBColorSpace;
    label.wrapS = THREE.RepeatWrapping;
    label.offset.x = 0.5;
    label.anisotropy = 8;
  }, [label]);

  const collarGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.25, 0.25, 0.4, 144, 1);
    const pos = g.attributes["position"] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r < 0.01) continue;
      const a = Math.atan2(z, x);
      const f = 1 + 0.035 * Math.pow(Math.abs(Math.cos(a * 36)), 3);
      pos.setX(i, x * f);
      pos.setZ(i, z * f);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const shoulderGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.48, 0),
      new THREE.Vector2(0.475, 0.04),
      new THREE.Vector2(0.44, 0.09),
      new THREE.Vector2(0.33, 0.12),
      new THREE.Vector2(0.24, 0.13),
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  useEffect(() => {
    sceneRefs.nozzle = nozzle.current;
    return () => {
      sceneRefs.nozzle = null;
      collarGeo.dispose();
      shoulderGeo.dispose();
    };
  }, [collarGeo, shoulderGeo]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const p = story.smooth;
    const t = state.clock.elapsedTime;
    const a2 = easeIO(range(p, 0.22, 0.46));
    const a4 = easeIO(range(p, 0.79, 0.95));
    const hero = 1 - a2;

    // Act 1 hero idle + pointer tilt
    const px = state.pointer.x, py = state.pointer.y;
    let x = lerp(0, 2.25 * k, a2);
    let y = lerp(-0.15, 0.25, a2);
    let rz = lerp(0, 0.42, a2) + hero * px * -0.08;
    let ry = lerp(Math.sin(t * 0.35) * 0.3 + px * 0.35, 0.45, a2);
    let rx = hero * py * -0.08;

    // Act 3: small aiming adjustments as the mist sweeps the stains
    const sp = sprayState(p);
    if (p > 0.47 && p < 0.8) {
      rz += (0.5 - sp.target[1]) * 0.25;
      y += (sp.target[1] - 0.5) * 0.3;
    }
    // Act 4: glide into the two-product composition
    x = lerp(x, -1.35 * k, a4);
    y = lerp(y, -0.05, a4);
    rz = lerp(rz, 0, a4);
    ry = lerp(ry, 0.25 + Math.sin(t * 0.3) * 0.15, a4);
    rx = lerp(rx, 0, a4);

    g.position.set(x, y, lerp(0, 0.4, a2 * (1 - a4)));
    g.rotation.set(rx, ry, rz);

    // Cap lifts away before spraying, returns for the showcase
    const capOff = ease(range(p, 0.24, 0.36)) * (1 - ease(range(p, 0.84, 0.95)));
    if (cap.current && capMat.current) {
      cap.current.position.y = 1.92 + capOff * 1.6;
      cap.current.position.x = capOff * 0.6;
      cap.current.rotation.z = capOff * -0.6;
      capMat.current.opacity = 0.32 * (1 - capOff);
      cap.current.visible = capOff < 0.99;
    }
    // Actuator press while spraying
    if (actuator.current) {
      const press = sp.active ? (Math.sin(t * 14) * 0.5 + 0.5) * 0.025 : 0;
      actuator.current.position.y = 1.555 - press;
    }
  });

  const white = (
    <meshPhysicalMaterial color="#fbfbfa" roughness={0.38} clearcoat={0.4} clearcoatRoughness={0.4} />
  );

  return (
    <group ref={group}>
      <group position={[0, -0.35, 0]} scale={0.9}>
        {/* Body with real label */}
        <mesh castShadow position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 2.36, 128, 1, false, Math.PI, Math.PI * 2]} />
          <meshPhysicalMaterial attach="material-0" map={label} roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.3} />
          <meshPhysicalMaterial attach="material-1" color="#fbfbfa" roughness={0.4} />
          <meshPhysicalMaterial attach="material-2" color="#f3f3f1" roughness={0.5} />
        </mesh>
        {/* Rounded bottom lip */}
        <mesh position={[0, -1.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.462, 0.02, 12, 96]} />
          {white}
        </mesh>
        {/* Shoulder */}
        <mesh geometry={shoulderGeo} position={[0, 1.0, 0]} castShadow>
          {white}
        </mesh>
        {/* Ribbed collar */}
        <mesh geometry={collarGeo} position={[0, 1.33, 0]} castShadow>
          {white}
        </mesh>
        <mesh position={[0, 1.53, 0]}>
          <cylinderGeometry args={[0.2, 0.24, 0.02, 64]} />
          {white}
        </mesh>
        {/* Actuator + nozzle */}
        <group ref={actuator} position={[0, 1.555, 0]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.1, 0.11, 0.12, 48]} />
            {white}
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.135, 0.135, 0.22, 48]} />
            {white}
          </mesh>
          <mesh position={[0, 0.335, 0]}>
            <sphereGeometry args={[0.135, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {white}
          </mesh>
          {/* Nozzle orifice faces local −X */}
          <mesh position={[-0.134, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.022, 0.026, 0.012, 20]} />
            <meshStandardMaterial color="#d9dde3" roughness={0.6} />
          </mesh>
          <object3D ref={nozzle} position={[-0.15, 0.25, 0]} />
        </group>
        {/* Translucent protective cap */}
        <mesh ref={cap} position={[0, 1.92, 0]}>
          <cylinderGeometry args={[0.2, 0.205, 0.74, 64, 1, false]} />
          <meshPhysicalMaterial
            ref={capMat}
            color="#eef4fb"
            transparent
            opacity={0.32}
            roughness={0.12}
            metalness={0}
            clearcoat={1}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
