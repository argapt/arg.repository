// Part tubuh dasar: kepala, wajah, leher, badan (atasan), kaki/celana, tangan bulat.
import * as THREE from 'three';
import { registerPart } from '../character.js';
import { gridGeometry } from '../utils.js';
import { faceTexture } from '../textures.js';

/** Titik pada bola satuan: phi=0 menghadap +Z, theta=0 di atas. */
export function sphereDir(phi, theta, out = new THREE.Vector3()) {
  return out.set(Math.sin(theta) * Math.sin(phi), Math.cos(theta), Math.sin(theta) * Math.cos(phi));
}

// ---- kepala ---------------------------------------------------------------
registerPart('head', (ctx, o) => {
  const r = ctx.P.headRadius;
  const geo = new THREE.SphereGeometry(r, 48, 32);
  // dagu sedikit lebih sempit & pipi sedikit membulat
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / r;
    const k = y < 0 ? 1 - 0.08 * y * y : 1;
    p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (y < 0 ? 1 - 0.04 * y * y : 1));
  }
  geo.computeVertexNormals();
  ctx.mesh(geo, ctx.mat({ color: o.skin ?? 'skin', shade: o.skinShade ?? ctx.palette.skinShade, rim: 0.08, highlight: 0.2, stroke: 0.1 }), ctx.joints.headSpace, 'head');
  ctx.socket('headTop', ctx.joints.headSpace, [0, r, 0]);
  ctx.socket('headSideR', ctx.joints.headSpace, [-r * 0.85, r * 0.45, 0]);
  ctx.socket('headSideL', ctx.joints.headSpace, [r * 0.85, r * 0.45, 0]);
});

// ---- wajah (decal tekstur canvas pada potongan bola) ------------------------
registerPart('face', (ctx, o) => {
  const r = ctx.P.headRadius * 1.004;
  const span = o.span ?? 0.85, t0 = Math.PI * (o.top ?? 0.26), t1 = Math.PI * (o.bottom ?? 0.8);
  const geo = gridGeometry(48, 32, (u, v, out) => {
    sphereDir(-span + 2 * span * u, t0 + (t1 - t0) * v, out).multiplyScalar(r);
    const y = out.y / ctx.P.headRadius; // samakan dengan deformasi dagu
    if (y < 0) { out.x *= 1 - 0.08 * y * y; out.z *= 1 - 0.04 * y * y; }
  });
  const m = ctx.mat({ color: '#ffffff', shade: '#c9a79a', map: faceTexture({ ...ctx.palette.face, ...o }), transparent: true, depthWrite: false, rim: 0, highlight: 0, stroke: 0.05, grain: 0.04 });
  const mesh = ctx.mesh(geo, m, ctx.joints.headSpace, 'face');
  mesh.renderOrder = 2;
});

// ---- leher + badan (atasan) -----------------------------------------------
registerPart('torso', (ctx, o) => {
  const P = ctx.P;
  const neck = new THREE.CylinderGeometry(0.06, 0.07, 0.12, 16);
  ctx.mesh(neck, ctx.mat({ color: o.skin ?? 'skin' }), ctx.joints.neck).position.y = 0.02;
  // profil lathe atasan: dari pinggul ke leher
  const R = P.torsoRadius;
  const prof = [
    [0.001, P.hipY - 0.06], [R * 0.95, P.hipY - 0.05], [R * 1.05, P.hipY + 0.12], [R * 1.08, (P.hipY + P.neckY) / 2],
    [R * 1.0, P.shoulderY - 0.04], [R * 0.75, P.neckY - 0.03], [0.07, P.neckY + 0.01], [0.001, P.neckY + 0.012],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(prof, 32);
  geo.scale(1, 1, o.depth ?? 0.85);
  ctx.mesh(geo, ctx.mat({ color: o.color ?? 'shirt' }), ctx.joints.body, 'torso');
  ctx.surfaces.torso = {
    parent: ctx.joints.body,
    radiusAt: (y) => R * 1.06,
  };
});

// ---- kaki / celana + sepatu ---------------------------------------------------
registerPart('legs', (ctx, o) => {
  const P = ctx.P;
  const len = P.hipY + 0.02;
  for (const side of ['R', 'L']) {
    const leg = ctx.joints['leg' + side];
    const g = new THREE.CylinderGeometry(P.legRadius * 0.9, P.legRadius * (o.flare ?? 1.25), len, 16, 4);
    ctx.mesh(g, ctx.mat({ color: o.color ?? 'pants', rim: 0.2 }), leg, 'leg' + side).position.y = -len / 2 + 0.02;
    const foot = new THREE.SphereGeometry(1, 20, 12);
    foot.scale(P.legRadius * 1.05, 0.045, P.footLength / 2);
    const f = ctx.mesh(foot, ctx.mat({ color: o.shoes ?? 'shoes' }), leg, 'foot' + side);
    f.position.set(0, -P.hipY + 0.04, 0.035);
  }
});

// ---- tangan bulat (seperti sarung tangan tanpa jari) -------------------------
registerPart('hands', (ctx, o) => {
  const r = ctx.P.handRadius * (o.scale ?? 1);
  for (const side of ['R', 'L']) {
    const g = new THREE.SphereGeometry(r, 24, 16);
    g.scale(1, 1.08, 0.95);
    const m = ctx.mesh(g, ctx.mat({ color: o.color ?? 'gloves', shade: o.shade ?? '#050405', rim: 0.6, highlight: 0.1 }), ctx.joints['hand' + side], 'hand' + side);
    m.position.y = -r * 0.25;
  }
});

/** Lengan polos (tanpa lengan jubah), dipakai manekin / karakter tanpa jubah. */
registerPart('arms', (ctx, o) => {
  const L = ctx.P.armLength;
  for (const side of ['R', 'L']) {
    const g = new THREE.CylinderGeometry(o.radius ?? 0.05, (o.radius ?? 0.05) * 1.1, L, 12);
    ctx.mesh(g, ctx.mat({ color: o.color ?? 'shirt' }), ctx.joints['shoulder' + side]).position.y = -L / 2;
  }
});
