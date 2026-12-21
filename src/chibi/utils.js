// Utilitas umum: RNG deterministik, noise, dan builder geometri dasar.
import * as THREE from 'three';

/** RNG deterministik (mulberry32) supaya bentuk "acak" (sobekan, ranting) selalu sama per seed. */
export function makeRng(seed = 1) {
  let a = seed >>> 0;
  const rnd = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rnd.range = (min, max) => min + (max - min) * rnd();
  rnd.pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  return rnd;
}

/** Value noise 1D periodik (untuk sobekan ujung kain yang menyambung di sekeliling). */
export function periodicNoise1D(rng, count) {
  const v = Array.from({ length: count }, () => rng());
  return (u) => {
    const x = (((u % 1) + 1) % 1) * count;
    const i = Math.floor(x), f = x - i;
    const a = v[i % count], b = v[(i + 1) % count];
    const s = f * f * (3 - 2 * f);
    return a + (b - a) * s;
  };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smoothstep = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };

/**
 * Geometri grid parametrik generik: fn(u, v, target) mengisi Vector3.
 * Dipakai untuk jubah, tudung, rambut, lengan baju, dsb.
 */
export function gridGeometry(nu, nv, fn, { wrapU = false } = {}) {
  const pos = [], uv = [], idx = [];
  const p = new THREE.Vector3();
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv;
      fn(u, v, p);
      pos.push(p.x, p.y, p.z);
      uv.push(u, 1 - v);
    }
  }
  const row = nu + 1;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (wrapU) { // samakan normal di jahitan u=0/u=1 supaya tidak muncul garis
    const n = g.attributes.normal;
    for (let j = 0; j <= nv; j++) {
      const a = j * row, b = j * row + nu;
      const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b);
      const l = Math.hypot(x, y, z) || 1;
      n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l);
    }
  }
  return g;
}

/**
 * Tabung meruncing mengikuti kurva (rambut, ranting, tongkat, tali).
 * radius: number | (t) => number. jitter: kekasaran permukaan (kulit kayu).
 */
export function taperedTube(curve, { segments = 24, radial = 8, radius = 0.05, jitter = 0, rng = Math.random, capEnd = true, flatten = 1 } = {}) {
  const rFn = typeof radius === 'function' ? radius : (t) => radius * (1 - t * 0.9);
  const frames = curve.computeFrenetFrames(segments, false);
  const pos = [], idx = [], uv = [];
  const P = new THREE.Vector3();
  const bumps = jitter > 0 ? Array.from({ length: (segments + 1) * radial }, () => (rng() - 0.5) * 2 * jitter) : null;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, P);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = Math.max(rFn(t), 0.0005);
    for (let k = 0; k <= radial; k++) {
      const a = (k / radial) * Math.PI * 2;
      const kk = k % radial;
      const rr = r * (1 + (bumps ? bumps[i * radial + kk] : 0));
      const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr * flatten;
      pos.push(P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy);
      uv.push(k / radial, t);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segments; i++) for (let k = 0; k < radial; k++) {
    const a = i * row + k, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  // tutup pangkal (supaya tidak bolong saat terlihat)
  const start = pos.length / 3;
  curve.getPointAt(0, P); pos.push(P.x, P.y, P.z); uv.push(0.5, 0);
  for (let k = 0; k < radial; k++) idx.push(start, k + 1, k);
  if (capEnd) {
    const end = pos.length / 3;
    curve.getPointAt(1, P); pos.push(P.x, P.y, P.z); uv.push(0.5, 1);
    const base = segments * row;
    for (let k = 0; k < radial; k++) idx.push(end, base + k, base + k + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Pita datar yang mengikuti titik-titik di permukaan (tali selempang, sabuk). */
export function ribbonGeometry(points, normals, width = 0.05, thickness = 0.01) {
  const pos = [], idx = [];
  const T = new THREE.Vector3(), S = new THREE.Vector3();
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const p = points[i], nn = normals[i];
    T.subVectors(points[Math.min(i + 1, n - 1)], points[Math.max(i - 1, 0)]).normalize();
    S.crossVectors(nn, T).normalize().multiplyScalar(width / 2);
    const o = nn.clone().multiplyScalar(thickness);
    // 4 titik: kiri-luar, kanan-luar, kanan-dalam, kiri-dalam
    const q = [p.clone().add(S).add(o), p.clone().sub(S).add(o), p.clone().sub(S), p.clone().add(S)];
    q.forEach((v) => pos.push(v.x, v.y, v.z));
  }
  for (let i = 0; i < n - 1; i++) {
    const a = i * 4, b = (i + 1) * 4;
    for (let s = 0; s < 4; s++) {
      const s2 = (s + 1) % 4;
      idx.push(a + s, b + s, a + s2, a + s2, b + s, b + s2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Bentuk daun (almond) sebagai geometri datar dua sisi. */
export function leafGeometry(length = 0.08, width = 0.04) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(width * 0.6, length * 0.2, width * 0.55, length * 0.75, 0, length);
  s.bezierCurveTo(-width * 0.55, length * 0.75, -width * 0.6, length * 0.2, 0, 0);
  const g = new THREE.ShapeGeometry(s, 8);
  // sedikit lengkung agar tidak rata sempurna
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, -Math.abs(x) * 0.6 + Math.sin((y / length) * Math.PI) * length * 0.08);
  }
  g.computeVertexNormals();
  return g;
}

/** Kurva halus dari array [x,y,z]. */
export const curveFrom = (pts, tension = 0.5) =>
  new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', tension);
