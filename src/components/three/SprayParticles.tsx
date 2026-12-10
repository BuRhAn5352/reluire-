import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { story, sprayState } from "@/lib/scroll-state";
import { sceneRefs } from "./sceneRefs";

/**
 * Fine mist emitted from the bottle's nozzle anchor. Each frame we read the nozzle's
 * world position + direction, and the cloth's world-space impact point, so the spray
 * moves and rotates with the bottle as one connected system.
 */
export function SprayParticles({ count = 900 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const intensity = useRef(0);

  const { geo, seeds } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(count), 1));
    const size = new Float32Array(count);
    const s = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      size[i] = 0.5 + Math.random() * 1.6;
      s[i * 4] = Math.random();
      s[i * 4 + 1] = Math.random() * Math.PI * 2;
      s[i * 4 + 2] = Math.sqrt(Math.random());
      s[i * 4 + 3] = 0.6 + Math.random() * 0.8;
    }
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    return { geo: g, seeds: s };
  }, [count]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uScale: { value: 60 } },
        vertexShader: /* glsl */ `
          attribute float aAlpha; attribute float aSize; uniform float uScale; varying float vA;
          void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
            gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: /* glsl */ `
          varying float vA;
          void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c);
            float a = smoothstep(0.5, 0.0, d); if (a < 0.01) discard;
            vec3 col = mix(vec3(0.55,0.78,1.0), vec3(1.0), smoothstep(0.35,0.0,d));
            gl_FragColor = vec4(col, a * vA * 0.55); }`,
      }),
    [],
  );

  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);

  const tmp = useMemo(
    () => ({
      origin: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      target: new THREE.Vector3(),
      aim: new THREE.Vector3(),
      u: new THREE.Vector3(),
      v: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      p: new THREE.Vector3(),
    }),
    [],
  );

  useFrame((state, dt) => {
    const nozzle = sceneRefs.nozzle;
    const cloth = sceneRefs.cloth;
    const pts = points.current;
    if (!nozzle || !cloth || !pts) return;
    const sp = sprayState(story.smooth);
    intensity.current += (sp.active - intensity.current) * Math.min(1, dt * 6);
    const I = intensity.current;
    pts.visible = I > 0.01;
    if (!pts.visible) return;

    mat.uniforms["uScale"]!.value = state.size.height * 0.05;
    nozzle.getWorldPosition(tmp.origin);
    nozzle.getWorldQuaternion(tmp.q);
    tmp.dir.set(-1, 0, 0).applyQuaternion(tmp.q).normalize();

    const [W, H] = sceneRefs.clothSize;
    tmp.target.set((sp.target[0] - 0.5) * W, (sp.target[1] - 0.5) * H, 0.05);
    cloth.localToWorld(tmp.target);
    const dist = tmp.origin.distanceTo(tmp.target);
    // Blend the nozzle's true facing with the line to the impact point.
    tmp.aim.copy(tmp.target).sub(tmp.origin).normalize().multiplyScalar(0.75).addScaledVector(tmp.dir, 0.25).normalize();
    tmp.u.set(0, 1, 0).cross(tmp.aim).normalize();
    tmp.v.copy(tmp.aim).cross(tmp.u).normalize();

    const pos = geo.attributes["position"] as THREE.BufferAttribute;
    const alpha = geo.attributes["aAlpha"] as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const al = alpha.array as Float32Array;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const s0 = seeds[i * 4]!, ang = seeds[i * 4 + 1]!, rad = seeds[i * 4 + 2]!, spd = seeds[i * 4 + 3]!;
      const life = (time * 0.9 * spd + s0) % 1;
      const travel = Math.pow(life, 0.8) * dist * (0.9 + rad * 0.15);
      const cone = life * dist * 0.16 * rad;
      const wob = Math.sin(time * 3 + i) * 0.02 * life;
      tmp.p
        .copy(tmp.origin)
        .addScaledVector(tmp.aim, travel)
        .addScaledVector(tmp.u, Math.cos(ang) * cone + wob)
        .addScaledVector(tmp.v, Math.sin(ang) * cone - life * life * 0.12);
      arr[i * 3] = tmp.p.x;
      arr[i * 3 + 1] = tmp.p.y;
      arr[i * 3 + 2] = tmp.p.z;
      al[i] = I * Math.sin(Math.min(1, life * 1.15) * Math.PI) * (0.35 + 0.65 * (1 - rad * 0.5));
    }
    pos.needsUpdate = true;
    alpha.needsUpdate = true;
  });

  return <points ref={points} geometry={geo} material={mat} frustumCulled={false} />;
}
