import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { story, range, easeIO, lerp, sprayState, STAINS } from "@/lib/scroll-state";
import { sceneRefs } from "./sceneRefs";

const vert = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vView;
float fold(vec2 p, float t){
  return 0.09*sin(p.x*2.2 + p.y*0.6 + t*0.55)
       + 0.05*sin(p.y*3.1 - p.x*1.3 + t*0.8)
       + 0.035*sin(p.x*5.3 + p.y*4.1 + t*0.4)
       + 0.06*smoothstep(0.9,1.8,p.x)*sin(p.y*4.0);
}
void main(){
  vUv = uv;
  vec3 pos = position;
  float e = 0.01;
  float h = fold(pos.xy, uTime);
  float hx = fold(pos.xy + vec2(e,0.0), uTime);
  float hy = fold(pos.xy + vec2(0.0,e), uTime);
  pos.z += h;
  vec3 n = normalize(vec3(-(hx-h)/e, -(hy-h)/e, 1.0));
  vN = normalize(normalMatrix * n);
  vec4 mv = modelViewMatrix * vec4(pos,1.0);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

const frag = /* glsl */ `
uniform vec3 uClean;
uniform vec2 uHit;
uniform float uSpray;
uniform float uOpacity;
uniform float uTime;
uniform vec2 uC0; uniform vec2 uC1; uniform vec2 uC2;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vView;
const vec2 ASP = vec2(1.333, 1.0);

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }

// Organic absorbed-liquid stain density: irregular body, darker tide-line ring, satellite splatter.
float stain(vec2 uv, vec2 c, float r, float seed){
  vec2 d = (uv - c) * ASP;
  float ang = atan(d.y, d.x);
  float wob = fbm(vec2(ang*1.6 + seed, seed)) * 0.55 + fbm(uv*7.0 + seed)*0.5;
  float dist = length(d) / (r * (0.7 + wob*0.6));
  float body = smoothstep(1.0, 0.5, dist) * (0.75 + 0.25*fbm(uv*18.0 + seed));
  float ring = smoothstep(0.16, 0.0, abs(dist - 0.93)) * 0.55;
  float sp = 0.0;
  float n = fbm(uv*38.0 + seed*3.0);
  sp = smoothstep(0.66, 0.74, n) * smoothstep(1.9, 1.05, dist);
  float bleed = smoothstep(1.35, 0.9, dist) * 0.18 * fbm(uv*30.0 + seed);
  return clamp(body + ring + sp + bleed, 0.0, 1.0);
}

float reveal(vec2 uv, vec2 c, float amt, float seed){
  if (amt <= 0.0) return 0.0;
  if (amt >= 0.999) return 1.0;
  float R = amt * 0.34;
  float d = length((uv - c) * ASP) + (fbm(uv*12.0 + seed + uTime*0.2) - 0.5) * 0.09;
  return smoothstep(R, R - 0.05, d);
}
float edgeGlow(vec2 uv, vec2 c, float amt, float seed){
  if (amt <= 0.0 || amt >= 0.999) return 0.0;
  float R = amt * 0.34;
  float d = length((uv - c) * ASP) + (fbm(uv*12.0 + seed + uTime*0.2) - 0.5) * 0.09;
  return smoothstep(0.045, 0.0, abs(d - R + 0.02));
}

void main(){
  // Woven cotton
  vec2 w = vUv * vec2(260.0, 195.0);
  float warp = 0.5 + 0.5*sin(w.x*6.2831 + noise(vUv*60.0)*1.5);
  float weft = 0.5 + 0.5*sin(w.y*6.2831 + noise(vUv*70.0+3.0)*1.5);
  float checker = step(0.5, fract(floor(w.x)*0.5 + floor(w.y)*0.5));
  float weave = mix(warp, weft, checker);
  vec3 cotton = vec3(0.965, 0.962, 0.95) * (0.93 + 0.07*weave) * (0.97 + 0.03*fbm(vUv*40.0));

  vec3 coffee = vec3(0.45, 0.25, 0.10);
  vec3 curry  = vec3(0.92, 0.66, 0.08);
  vec3 ketchup= vec3(0.66, 0.05, 0.06);

  float s0 = stain(vUv, uC0, 0.13, 1.7) * (1.0 - reveal(vUv, uC0, uClean.x, 1.0));
  float s1 = stain(vUv, uC1, 0.12, 5.3) * (1.0 - reveal(vUv, uC1, uClean.y, 2.0));
  float s2 = stain(vUv, uC2, 0.125, 9.1) * (1.0 - reveal(vUv, uC2, uClean.z, 3.0));

  vec3 col = cotton;
  col = mix(col, coffee, s0 * 0.85);
  col = mix(col, curry, s1 * 0.8);
  col = mix(col, ketchup, s2 * 0.85);

  // Enzyme-blue shimmer where the mist is working
  float glow = edgeGlow(vUv, uC0, uClean.x, 1.0) + edgeGlow(vUv, uC1, uClean.y, 2.0) + edgeGlow(vUv, uC2, uClean.z, 3.0);
  float wet = uSpray * smoothstep(0.16, 0.0, length((vUv - uHit) * ASP));
  float sparkle = smoothstep(0.93, 1.0, noise(vUv*220.0 + uTime*3.0)) * wet;
  vec3 blue = vec3(0.11, 0.48, 0.99);
  col = mix(col, col * vec3(0.86, 0.92, 1.0), wet * 0.55);
  col += blue * (glow * 0.16 + sparkle * 0.6);

  // Soft studio lighting
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(vec3(0.35, 0.6, 0.75));
  vec3 V = normalize(vView);
  float diff = max(dot(N, L), 0.0);
  float wrap = (dot(N, L) + 0.6) / 1.6;
  float sheen = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.12;
  vec3 lit = col * (0.42 + 0.48 * max(wrap, 0.0) + 0.12 * diff) + sheen;
  gl_FragColor = vec4(lit, uOpacity);
  #include <colorspace_fragment>
}`;

export function StainCloth({ k = 1 }: { k?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const [W, H] = sceneRefs.clothSize;
  const geo = useMemo(() => new THREE.PlaneGeometry(W, H, 120, 90), [W, H]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uClean: { value: new THREE.Vector3() },
      uHit: { value: new THREE.Vector2(0.5, 0.5) },
      uSpray: { value: 0 },
      uOpacity: { value: 1 },
      uC0: { value: new THREE.Vector2(...STAINS[0]!) },
      uC1: { value: new THREE.Vector2(...STAINS[1]!) },
      uC2: { value: new THREE.Vector2(...STAINS[2]!) },
    }),
    [],
  );
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms,
        side: THREE.DoubleSide,
        transparent: true,
      }),
    [uniforms],
  );

  useEffect(() => {
    sceneRefs.cloth = mesh.current;
    return () => {
      sceneRefs.cloth = null;
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat]);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const p = story.smooth;
    const enter = easeIO(range(p, 0.24, 0.46));
    const exit = easeIO(range(p, 0.79, 0.92));
    const x = lerp(-9 * k, -0.95 * k, enter) + lerp(0, -9 * k, exit);
    m.position.set(x, lerp(-0.6, -0.1, enter), -0.4);
    m.rotation.set(-0.12, lerp(0.9, 0.2, enter) - exit * 0.6, lerp(-0.25, 0.04, enter));
    m.visible = enter > 0.001 && exit < 0.999;
    m.scale.setScalar(k < 1 ? 0.8 : 1);

    const sp = sprayState(p);
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uClean.value.set(sp.clean[0] ?? 0, sp.clean[1] ?? 0, sp.clean[2] ?? 0);
    uniforms.uHit.value.set(sp.target[0], sp.target[1]);
    uniforms.uSpray.value = lerp(uniforms.uSpray.value, sp.active, 0.12);
    uniforms.uOpacity.value = 1 - range(p, 0.86, 0.92);
  });

  return <mesh ref={mesh} geometry={geo} material={mat} />;
}
