// Wooden staff (tongkat): ~9 units, diameter 0.35 -> 0.25, gentle bend with a
// crook at the top, bark displacement (~0.03), bottom-to-top colour gradient,
// 3-4 rope bindings in the middle and small leafy twigs on top.
// Origin = foot of the staff. Sockets: userData.hookTop / userData.hookLow.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { sweep, mesh } from '../core/geometry.js';
import { createBranch } from './branch.js';
import { smoothstep } from '../core/rng.js';

export const STAFF_DEFAULTS = {
  length: 9,
  radiusBottom: 0.175,
  radiusTop: 0.125,
  crook: true,
  bark: 0.03,
  colorBottom: '#4A2F1E',
  colorTop: '#8A5C3A',
  shadow: '#3A2230',
  bindings: 4,
  bindingY: 3.7,
  bindingColor: '#4E3020',
  twigs: true,
  leafColor: '#D8CB5C',
};

export function createStaff(opts = {}) {
  const o = { ...STAFF_DEFAULTS, ...opts };
  const k = o.length / 9;
  const group = new THREE.Group();
  group.name = 'staff';
  const pts = [
    [0, 0, 0],
    [0.06, 1.5, 0],
    [0.04, 3, 0.02],
    [-0.02, 4.5, 0],
    [-0.08, 6, 0],
    [-0.18, 7.3, 0],
  ];
  if (o.crook) pts.push([-0.38, 8.15, 0], [-0.75, 8.72, 0], [-1.18, 8.85, 0], [-1.45, 8.62, 0], [-1.52, 8.32, 0]);
  else pts.push([-0.25, 8.2, 0], [-0.3, 9, 0]);
  const curve = new THREE.CatmullRomCurve3(
    pts.map(([x, y, z]) => new THREE.Vector3(x * k, y * k, z * k)),
    false,
    'centripetal'
  );
  const cb = new THREE.Color(o.colorBottom);
  const ct = new THREE.Color(o.colorTop);
  const geo = sweep(curve, {
    segments: 160,
    radial: 12,
    radius: (t) => {
      const r = o.radiusBottom + (o.radiusTop - o.radiusBottom) * Math.min(1, t / 0.75);
      return r * (o.crook ? 1 - 0.35 * smoothstep(0.75, 1, t) : 1);
    },
    displace: (t, a) =>
      o.bark * (0.55 * Math.sin(a * 5 + t * 70 + Math.sin(t * 40) * 2) + 0.45 * Math.sin(t * 260 + a * 2) * Math.sin(a * 3)),
    color: (t, a) => {
      const c = cb.clone().lerp(ct, Math.pow(t, 0.8));
      return c.multiplyScalar(0.88 + 0.12 * Math.sin(a * 5 + t * 70));
    },
    capStart: true,
  });
  const mat = createToonMaterial({ name: 'wood', color: '#ffffff', vertexColors: true, shadow: o.shadow, shadowMix: 0.45, brush: 0.18, noiseScale: 3 });
  group.add(mesh(geo, mat, 'staffShaft'));

  // find t for a given height on the straight part
  const tAtY = (y) => {
    let best = 0;
    let bd = Infinity;
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * 0.75;
      const d = Math.abs(curve.getPointAt(t).y - y);
      if (d < bd) {
        bd = d;
        best = t;
      }
    }
    return best;
  };

  const rope = createToonMaterial({ name: 'binding', color: o.bindingColor, shadow: '#20121A', brush: 0.1 });
  for (let i = 0; i < o.bindings; i++) {
    const t = tAtY(o.bindingY * k + i * 0.13);
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const r = o.radiusBottom + (o.radiusTop - o.radiusBottom) * (t / 0.75);
    const torus = mesh(new THREE.TorusGeometry(r + 0.02, 0.04, 6, 20), rope, 'binding');
    torus.scale.set(1, 1, 0.7);
    torus.position.copy(p);
    torus.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    torus.rotateZ(i * 0.7);
    group.add(torus);
  }

  if (o.twigs) {
    const t1 = curve.getPointAt(o.crook ? 0.8 : 0.95);
    const twigA = createBranch({
      seed: 31,
      direction: new THREE.Vector3(0.1, 1, 0.15),
      bendAxis: [0, 0, 1],
      bend: 0.4,
      length: 1.1 * k,
      radius: 0.06,
      subBranches: 1,
      subLength: [0.4, 0.6],
      leaves: 6,
      buds: 0,
      leafColor: o.leafColor,
    });
    twigA.position.copy(t1);
    const twigB = createBranch({
      seed: 37,
      direction: new THREE.Vector3(0.6, 1, -0.1),
      bendAxis: [0, 0, 1],
      bend: -0.3,
      length: 0.8 * k,
      radius: 0.05,
      subBranches: 1,
      subLength: [0.3, 0.5],
      leaves: 4,
      buds: 1,
      leafColor: o.leafColor,
    });
    twigB.position.copy(curve.getPointAt(o.crook ? 0.72 : 0.9));
    group.add(twigA, twigB);
  }

  // sockets for lanterns
  const hookTop = new THREE.Object3D();
  hookTop.name = 'hookTop';
  hookTop.position.copy(curve.getPointAt(1)).add(new THREE.Vector3(0, -0.08, 0));
  const lowT = tAtY(2.35 * k);
  const hookLow = new THREE.Object3D();
  hookLow.name = 'hookLow';
  hookLow.position.copy(curve.getPointAt(lowT)).add(new THREE.Vector3(-0.2, 0, 0.05));
  group.add(hookTop, hookLow);
  group.userData.hookTop = hookTop;
  group.userData.hookLow = hookLow;
  group.userData.curve = curve;
  group.userData.tAtY = tAtY;
  return group;
}
