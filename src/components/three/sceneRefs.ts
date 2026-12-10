import type { Mesh, Object3D } from "three";

/** Live handles shared between scene parts (spray needs the nozzle and cloth transforms). */
export const sceneRefs: { nozzle: Object3D | null; cloth: Mesh | null; clothSize: [number, number] } = {
  nozzle: null,
  cloth: null,
  clothSize: [3.6, 2.7],
};
