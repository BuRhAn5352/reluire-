/** Shared mutable scroll progress (0–1) for the cinematic story. Written by GSAP, read in useFrame — never React state. */
export const story = { progress: 0, smooth: 0 };

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Remaps progress p into 0–1 over [a, b]. */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const ease = (t: number) => t * t * (3 - 2 * t);
export const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Stain centres on the cloth in UV space: coffee, curry, ketchup. */
export const STAINS: [number, number][] = [
  [0.27, 0.58],
  [0.5, 0.42],
  [0.73, 0.6],
];

/** Spray sweep: which stain the mist targets and how clean each stain is, for a given progress. */
export function sprayState(p: number) {
  const s = range(p, 0.5, 0.76); // sweep 0–1 across three stains
  const clean = STAINS.map((_, i) => ease(range(s, i / 3 + 0.03, (i + 1) / 3)));
  const seg = Math.min(2, Math.floor(s * 3));
  const local = s * 3 - seg;
  const a = STAINS[seg] ?? STAINS[0]!;
  const b = STAINS[Math.min(2, seg + 1)] ?? a;
  // Dwell on each stain, then glide to the next one.
  const glide = ease(range(local, 0.8, 1));
  const wobble = Math.sin(local * Math.PI * 4) * 0.04;
  const target: [number, number] = [lerp(a[0], b[0], glide) + wobble, lerp(a[1], b[1], glide) + wobble * 0.6];
  const active = p > 0.49 && p < 0.765 ? 1 : 0;
  return { s, clean, target, active };
}
