// Lantern (lentera): frame 0.6 x 0.8 x 0.6 with bevel-ish corner posts, an X
// lattice on each side, warm emissive glass, J hook and an inner point light.
// Origin = top of the hook, so the group can swing like a pendulum.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { mesh } from '../core/geometry.js';

export const LANTERN_DEFAULTS = {
  scale: 1,
  glow: 5, // emission intensity (4-6 for the lit lantern, 1-2 for the dim one)
  glassColor: '#FFD27A',
  frameColor: '#3E2A1F',
  lightColor: '#FFC462',
  lightIntensity: 6,
  lightDistance: 3, // radius 3 units
  castShadow: false,
};

export function createLantern(opts = {}) {
  const o = { ...LANTERN_DEFAULTS, ...opts };
  const group = new THREE.Group();
  group.name = 'lantern';
  const frame = createToonMaterial({ name: 'lanternFrame', color: o.frameColor, shadow: '#1E1218', bands: 3, rim: 1.6, brush: 0.08 });
  const glassMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.glassColor).multiplyScalar(o.glow) });
  glassMat.name = 'lanternGlass';
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFF1C4').multiplyScalar(o.glow * 1.6) });

  const add = (geo, mat, name, pos, rot) => {
    const m = mesh(geo, mat, name, { shadow: false, outline: mat !== glassMat && mat !== flameMat });
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    group.add(m);
    return m;
  };

  const w = 0.6;
  const h = 0.8;
  const top = -0.45;
  const cy = top - h / 2;
  // hook (J) + ring
  add(new THREE.TorusGeometry(0.075, 0.018, 6, 16), frame, 'hookRing', [0, -0.07, 0]);
  add(new THREE.TorusGeometry(0.08, 0.02, 6, 14, Math.PI), frame, 'hookJ', [0, -0.15, 0], [0, 0, Math.PI]);
  // roof
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.1, 8), frame, 'cap', [0, -0.2, 0]);
  add(new THREE.ConeGeometry(0.47, 0.22, 4, 1), frame, 'roof', [0, -0.34, 0], [0, Math.PI / 4, 0]);
  add(new THREE.BoxGeometry(w + 0.08, 0.06, w + 0.08), frame, 'railTop', [0, top + 0.01, 0]);
  // posts
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) add(new THREE.BoxGeometry(0.06, h, 0.06), frame, 'post', [sx * (w / 2 - 0.02), cy, sz * (w / 2 - 0.02)]);
  // X lattice on four faces
  const diag = Math.hypot(w - 0.04, h);
  const ang = Math.atan2(w - 0.04, h);
  for (const face of [0, 1, 2, 3]) {
    const yaw = (face * Math.PI) / 2;
    const n = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(w / 2 - 0.005);
    for (const s of [-1, 1]) {
      const bar = add(new THREE.BoxGeometry(0.035, diag, 0.025), frame, 'lattice', [n.x, cy, n.z]);
      bar.rotation.set(0, yaw, s * ang, 'YXZ');
    }
    const mid = add(new THREE.BoxGeometry(w - 0.04, 0.035, 0.025), frame, 'latticeMid', [n.x, cy, n.z]);
    mid.rotation.y = yaw;
  }
  // base
  add(new THREE.BoxGeometry(w + 0.1, 0.09, w + 0.1), frame, 'base', [0, top - h - 0.03, 0]);
  add(new THREE.BoxGeometry(w - 0.1, 0.05, w - 0.1), frame, 'foot', [0, top - h - 0.1, 0]);
  // glass + flame (no outline so the glow stays clean)
  const glass = add(new THREE.BoxGeometry(w - 0.08, h - 0.04, w - 0.08), glassMat, 'glass', [0, cy, 0]);
  glass.userData.bloom = true;
  const flame = add(new THREE.SphereGeometry(0.08, 12, 10), flameMat, 'flame', [0, cy - 0.05, 0]);
  flame.scale.set(1, 1.5, 1);

  const light = new THREE.PointLight(o.lightColor, o.lightIntensity, o.lightDistance, 1.5);
  light.position.set(0, cy, 0);
  light.castShadow = o.castShadow;
  group.add(light);

  group.scale.setScalar(o.scale);
  group.userData.light = light;
  group.userData.glass = glassMat;
  group.userData.baseGlow = o.glow;
  group.userData.glassColor = new THREE.Color(o.glassColor);
  group.userData.center = new THREE.Vector3(0, cy, 0);
  return group;
}

/** Pendulum swing + flame flicker. Returns an animator fn(time). */
export function lanternAnimator(lantern, { amount = 1, speed = 1.3, phase = 0, extraLights = [] } = {}) {
  const lights = [lantern.userData.light, ...extraLights];
  const base = lights.map((l) => l.intensity);
  return (t) => {
    lantern.rotation.z = Math.sin(t * speed + phase) * 0.06 * amount;
    lantern.rotation.x = Math.sin(t * speed * 0.7 + phase + 1) * 0.03 * amount;
    const flick = 1 + 0.06 * Math.sin(t * 13 + phase) + 0.04 * Math.sin(t * 23.7 + phase * 2);
    lights.forEach((l, i) => (l.intensity = base[i] * flick));
    lantern.userData.glass.color.copy(lantern.userData.glassColor).multiplyScalar(lantern.userData.baseGlow * flick);
  };
}
