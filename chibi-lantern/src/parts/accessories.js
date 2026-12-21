// Belt (sabuk), shoulder strap (tali selempang) and satchel (tas selempang).
import * as THREE from 'three';
import { createToonMaterial } from '../core/toon.js';
import { latheSurface, profileCurve, finalize, solidify, gridGeometry, sweep, mesh, projectOnto } from '../core/geometry.js';
import { smoothstep, lerp } from '../core/rng.js';

// ---------------------------------------------------------------------------
export function createBelt(base, { y = null, height = 0.25, color = '#5A3A22', buckle = true, buckleColor = '#9C6B45' } = {}) {
  const b = base.params.body;
  const yy = y ?? b.waistY - 0.1;
  const r = 1.13 * b.width + 0.05;
  const geo = latheSurface({
    rows: 3,
    cols: 48,
    profile: profileCurve([
      [r, yy + height / 2],
      [r + 0.01, yy],
      [r, yy - height / 2],
    ]),
    shape: (az, s, p) => p.set(p.x, p.y, p.z * (b.depth + 0.02)),
  });
  const mat = createToonMaterial({ name: 'belt', color, shadow: '#2A1620', brush: 0.08 });
  const group = new THREE.Group();
  group.name = 'belt';
  group.add(mesh(solidify(finalize(geo, { drop: ['normal', 'uv'] }), 0.04), mat, 'beltBand'));
  if (buckle) {
    const metal = createToonMaterial({ name: 'copper', color: buckleColor, shadow: '#4A2A2A', bands: 3, rim: 1.4 });
    const frame = mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 4).rotateZ(Math.PI / 4).scale(1, 1.25, 1), metal, 'buckle');
    frame.position.set(0.25, yy, r * (b.depth + 0.02) + 0.03);
    group.add(frame);
  }
  base.attach('body', group);
  return group;
}

// ---------------------------------------------------------------------------
/**
 * Flat leather strap laid over `target` (e.g. the robe) from shoulder to hip.
 * points: [[x, y], ...] in body space, projected onto the target from the front.
 */
export function createStrap(base, target, { points, width = 0.15, thickness = 0.025, color = '#7B4B2A', lift = 0.05 } = {}) {
  base.updateMatrixWorld(true);
  const sock = base.socket('body');
  const pts = [];
  const ups = [];
  for (const [x, y, zHint] of points) {
    const o = sock.localToWorld(new THREE.Vector3(x, y, 8));
    const h = projectOnto(target, o, new THREE.Vector3(0, 0, -1));
    if (h) {
      pts.push(sock.worldToLocal(h.point.clone().addScaledVector(h.normal, lift + thickness)));
      ups.push(h.normal.clone());
    } else {
      pts.push(new THREE.Vector3(x, y, zHint ?? 1.6));
      ups.push(new THREE.Vector3(0, 0, 1));
    }
  }
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const geo = sweep(curve, {
    segments: 48,
    radial: 8,
    width,
    thickness,
    up: (t) => {
      const f = t * (ups.length - 1);
      const i = Math.floor(f);
      const j = Math.min(ups.length - 1, i + 1);
      return ups[i].clone().lerp(ups[j], f - i).normalize();
    },
    capStart: true,
  });
  const mat = createToonMaterial({ name: 'leather', color, shadow: '#3A1E22', brush: 0.08, rim: 1.2 });
  const m = mesh(geo, mat, 'strap');
  sock.add(m);
  return { mesh: m, curve };
}

// ---------------------------------------------------------------------------
export function createBag(base, target, { at = [1.95, 2.2], size = [1.1, 1.3, 0.6], color = '#C98B5E', flapColor = '#B8784B', lift = 0.32, yaw = 0.15 } = {}) {
  base.updateMatrixWorld(true);
  const sock = base.socket('body');
  const o = sock.localToWorld(new THREE.Vector3(at[0], at[1], 8));
  const hit = projectOnto(target, o, new THREE.Vector3(0, 0, -1));
  const group = new THREE.Group();
  group.name = 'bag';
  if (hit) {
    group.position.copy(sock.worldToLocal(hit.point.clone().addScaledVector(hit.normal, lift)));
    const n = hit.normal.clone();
    n.y = 0;
    n.normalize();
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  } else group.position.set(at[0], at[1], 1.8);
  group.rotateY(yaw);
  group.rotateZ(-0.08);

  const [W, H, D] = size;
  const flatTop = H * 0.36;
  const body = new THREE.SphereGeometry(1, 36, 24);
  const pos = body.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * (W / 2);
    let y = pos.getY(i) * (H / 2);
    const z = pos.getZ(i) * (D / 2) * (pos.getZ(i) < 0 ? 0.7 : 1);
    if (y > flatTop) y = flatTop + (y - flatTop) * 0.25;
    pos.setXYZ(i, x, y, z);
  }
  body.computeVertexNormals();
  const bagCol = new THREE.Color(color);
  const mat = createToonMaterial({ name: 'bag', color: bagCol, shadow: '#7A3E36', fabric: 0.5, fabricScale: 30, dirt: 0.3, brush: 0.1 });
  group.add(mesh(body, mat, 'bagBody'));

  // flap: curved shell over the top-front, lower edge rounded and darker
  const fc = new THREE.Color(flapColor);
  const edge = fc.clone().multiplyScalar(0.72);
  const flapEl = (az) => -0.05 - 0.28 * Math.cos(az * 0.9);
  const flapPoint = (az, el, k = 1.07) => {
    let y = Math.sin(el) * (H / 2) * k;
    if (y > flatTop * k) y = flatTop * k + (y - flatTop * k) * 0.25;
    return new THREE.Vector3(Math.sin(az) * Math.cos(el) * (W / 2) * k, y + 0.02, Math.cos(az) * Math.cos(el) * (D / 2) * k);
  };
  const flapGeo = gridGeometry(
    14,
    28,
    (i, j, u, v) => {
      const az = lerp(-1.5, 1.5, v);
      const el = lerp(Math.PI / 2 - 0.02, flapEl(az), u);
      return flapPoint(az, el);
    },
    { colorFn: (i, j, u) => fc.clone().lerp(edge, smoothstep(0.8, 1, u)) }
  );
  const flapMat = createToonMaterial({ name: 'bagFlap', color: '#ffffff', vertexColors: true, shadow: '#6A3430', fabric: 0.5, fabricScale: 30, brush: 0.1 });
  group.add(mesh(solidify(finalize(flapGeo, { drop: ['normal', 'uv'] }), 0.04), flapMat, 'bagFlap'));

  // small strap + button on the flap
  const leather = createToonMaterial({ name: 'bagStrap', color: '#7B4B2A', shadow: '#3A1E22' });
  const sp = [];
  for (let k = 0; k <= 6; k++) {
    const el = lerp(1.2, flapEl(0) - 0.1, k / 6);
    sp.push(flapPoint(0, el, 1.13));
  }
  group.add(mesh(sweep(sp, { width: 0.07, thickness: 0.02, segments: 16, radial: 6, up: () => new THREE.Vector3(0, 0.3, 1), capStart: true }), leather, 'bagTab'));
  const button = mesh(new THREE.SphereGeometry(0.06, 12, 8), createToonMaterial({ name: 'button', color: '#E8D6A8', shadow: '#7A5A4A', bands: 2 }), 'bagButton');
  button.position.copy(flapPoint(0, flapEl(0) - 0.12, 1.12));
  group.add(button);
  // side rings where the shoulder strap attaches
  for (const s of [-1, 1]) {
    const ring = mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 12), leather, 'bagRing');
    ring.position.set(s * W * 0.44, flatTop + 0.02, 0);
    ring.rotation.y = Math.PI / 2;
    group.add(ring);
  }
  sock.add(group);
  return group;
}
