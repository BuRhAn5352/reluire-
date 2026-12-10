import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

export function ProductLighting({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} castShadow={!mobile} />
      <directionalLight position={[-5, 2, 3]} intensity={0.6} color="#dbe8ff" />
      <pointLight position={[0, 2, -4]} intensity={6} color="#1d7afc" distance={12} />
      <Environment resolution={mobile ? 64 : 256}>
        <Lightformer intensity={2} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer intensity={1.2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer intensity={1.2} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} color="#eaf2ff" />
        <Lightformer intensity={0.6} position={[0, -3, 2]} rotation-x={-Math.PI / 2} scale={[8, 4, 1]} />
      </Environment>
      <ContactShadows position={[0, -1.85, 0]} opacity={0.28} scale={14} blur={2.6} far={4} frames={mobile ? 1 : Infinity} />
    </>
  );
}
