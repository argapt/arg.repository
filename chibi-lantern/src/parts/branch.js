// Twig / branch generator: 8-sided tapered tubes (tip = 0.2 x base), soft bend,
// side branches, instanced oval leaves (random rotation) and a few pink buds.
// Used for the "antler" branches on the hood and the twigs on top of the staff.
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { sweep, mesh } from '../core/geometry.js';
import { createRng } from '../core/rng.js';
import { leafTexture } from '../core/textures.js';

export const BRANCH_DEFAULTS = {
  length: 2.5,
  radius: 0.11,
  bend: 0.35, // how much the branch curls (radians spread over its length)
  bendAxis: [0, 0, 1],
  subBranches: 2,
  subLength: [0.8, 1.2],
  leaves: 8,
  leafSize: [0.25, 0.4], // width x length (spec: 0.4 x 0.25)
  buds: 1,
  budSize: 0.1,
  woodColor: '#7A4E2E',
  woodShadow: '#3F2230',
  leafColor: '#D8CB5C',
  leafEdge: '#5A4A1C',
  budColor: '#E98FA6',
  seed: 1,
};

let leafGeoCache = null;
function leafGeometry() {
  if (leafGeoCache) return leafGeoCache;
  // oval leaf (length along +Y, base at origin), folded slightly along the midrib
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.6, 0.25, 0.45, 0.85, 0, 1);
  shape.bezierCurveTo(-0.45, 0.85, -0.6, 0.25, 0, 0);
  const g = new THREE.ShapeGeometry(shape, 10);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, x / 1.0 + 0.5, y);
    pos.setZ(i, -Math.abs(x) * 0.35 + Math.sin(y * Math.PI) * 0.08);
  }
  g.computeVertexNormals();
  leafGeoCache = g;
  return g;
}

const _materials = new Map();
function materialsFor(o) {
  const key = [o.woodColor, o.leafColor, o.leafEdge, o.budColor].join();
  if (_materials.has(key)) return _materials.get(key);
  const m = {
    wood: createToonMaterial({ name: 'twig', color: '#ffffff', vertexColors: true, shadow: o.woodShadow, brush: 0.15, noiseScale: 4 }),
    leaf: createToonMaterial({
      name: 'leaf',
      color: '#ffffff',
      map: leafTexture({ color: o.leafColor, edge: o.leafEdge }),
      side: THREE.DoubleSide,
      shadow: '#6B5A3A',
      shadowMix: 0.4,
      bands: 2,
      brush: 0.02,
      rim: 0.6,
    }),
    bud: createToonMaterial({ name: 'bud', color: o.budColor, shadow: '#8A3F5E', bands: 2, rim: 1.2 }),
  };
  _materials.set(key, m);
  return m;
}

function bentPath(start, dir, length, bend, axis, rng, segs = 6) {
  const pts = [start.clone()];
  const d = dir.clone().normalize();
  const p = start.clone();
  const step = length / segs;
  const ax = axis.clone().normalize();
  for (let i = 0; i < segs; i++) {
    d.applyAxisAngle(ax, bend / segs);
    d.add(new THREE.Vector3(rng.range(-0.12, 0.12), rng.range(-0.05, 0.08), rng.range(-0.12, 0.12))).normalize();
    p.addScaledVector(d, step);
    pts.push(p.clone());
  }
  return pts;
}

/**
 * @param {object} opts  see BRANCH_DEFAULTS; plus `direction` (Vector3, local growth direction)
 * @returns THREE.Group, origin at the branch base
 */
export function createBranch(opts = {}) {
  const o = { ...BRANCH_DEFAULTS, ...opts };
  const rng = createRng(o.seed);
  const mats = materialsFor(o);
  const group = new THREE.Group();
  group.name = 'branch';
  const dir = (o.direction ?? new THREE.Vector3(0, 1, 0)).clone().normalize();
  const axis = new THREE.Vector3(...o.bendAxis);
  const wood = new THREE.Color(o.woodColor);
  const woodDark = wood.clone().multiplyScalar(0.6);

  const tipCurves = [];
  const makeLimb = (pts, r0, name) => {
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const geo = sweep(curve, {
      segments: 20,
      radial: 8,
      radius: (t) => r0 * (1 - 0.8 * t),
      displace: (t, a) => Math.sin(a * 3 + t * 20) * 0.006,
      color: (t, a) => woodDark.clone().lerp(wood, 0.5 + 0.5 * t).multiplyScalar(0.9 + 0.1 * Math.sin(a * 4)),
      capStart: true,
    });
    const m = mesh(geo, mats.wood, name);
    group.add(m);
    tipCurves.push({ curve, r0 });
    return curve;
  };

  const main = makeLimb(bentPath(new THREE.Vector3(), dir, o.length, o.bend, axis, rng), o.radius, 'branchMain');
  for (let i = 0; i < o.subBranches; i++) {
    const t = 0.35 + (i / Math.max(1, o.subBranches)) * 0.4 + rng.range(-0.05, 0.05);
    const p = main.getPointAt(t);
    const tan = main.getTangentAt(t);
    const side = i % 2 === 0 ? 1 : -1;
    const sdir = tan.clone().applyAxisAngle(axis, side * rng.range(0.6, 0.9));
    sdir.y += 0.25;
    const len = rng.range(o.subLength[0], o.subLength[1]);
    makeLimb(bentPath(p, sdir, len, -side * 0.4, axis, rng, 4), o.radius * (1 - t * 0.8) * 0.9, 'branchSub');
  }

  // leaves: instanced, spread along all limbs, more toward the tips
  if (o.leaves > 0) {
    const leaves = new THREE.InstancedMesh(leafGeometry(), mats.leaf, o.leaves);
    leaves.name = 'leaves';
    leaves.castShadow = true;
    const m = new THREE.Matrix4();
    for (let i = 0; i < o.leaves; i++) {
      const limb = tipCurves[i % tipCurves.length];
      const t = i < tipCurves.length ? 1 : rng.range(0.3, 0.98);
      const p = limb.curve.getPointAt(t);
      const tan = limb.curve.getTangentAt(t);
      // leaf points roughly along the twig, rotated out to a random side
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rng.range(-0.9, 0.9), rng.range(0, Math.PI * 2), rng.range(0.5, 1.2) * rng.sign())));
      const sx = rng.range(0.9, 1.1);
      m.compose(p, q, new THREE.Vector3(o.leafSize[0] * 1.1 * sx, o.leafSize[1] * sx, o.leafSize[0] * 1.1 * sx));
      leaves.setMatrixAt(i, m);
    }
    group.add(leaves);
  }
  for (let i = 0; i < o.buds; i++) {
    const limb = tipCurves[(i + 1) % tipCurves.length];
    const p = limb.curve.getPointAt(rng.range(0.55, 0.85));
    const bud = mesh(new THREE.SphereGeometry(o.budSize, 12, 10), mats.bud, 'bud');
    bud.scale.set(1, 1.3, 1);
    bud.position.copy(p).add(new THREE.Vector3(rng.range(-0.05, 0.05), 0.06, rng.range(0.02, 0.08)));
    group.add(bud);
  }
  return group;
}
