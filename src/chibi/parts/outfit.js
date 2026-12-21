// Pakaian: jubah compang-camping, lengan jubah, tambalan, sabuk, simpul tali dada, tali selempang, tas.
import * as THREE from 'three';
import { registerPart } from '../character.js';
import { gridGeometry, ribbonGeometry, taperedTube, periodicNoise1D, makeRng, lerp, smoothstep } from '../utils.js';
import { patchTexture } from '../textures.js';

/** Interpolasi profil [[radius, y], ...] (y menurun) -> radiusAt(y). */
function profileFn(profile) {
  const pts = [...profile].sort((a, b) => b[1] - a[1]);
  return (y) => {
    if (y >= pts[0][1]) return pts[0][0];
    for (let i = 0; i < pts.length - 1; i++) {
      const [r0, y0] = pts[i], [r1, y1] = pts[i + 1];
      if (y <= y0 && y >= y1) { const t = (y0 - y) / (y0 - y1); const s = t * t * (3 - 2 * t); return lerp(r0, r1, lerp(t, s, 0.5)); }
    }
    return pts[pts.length - 1][0];
  };
}

/** Ujung kain sobek: kombinasi gigi gergaji acak + noise. Hasil 0..1 (1 = sobekan paling dalam). */
function tatterFn(seed, teeth = 22) {
  const rng = makeRng(seed);
  const n = periodicNoise1D(rng, 9);
  const depth = Array.from({ length: teeth }, () => rng());
  return (u) => {
    const x = (((u % 1) + 1) % 1) * teeth, i = Math.floor(x), f = x - i;
    const tooth = depth[i % teeth] * (1 - Math.abs(f - 0.5) * 2) ** 0.7; // segitiga runcing
    return Math.min(1, tooth * 0.75 + n(u) * 0.35);
  };
}

// ---- jubah -----------------------------------------------------------------
registerPart('cloak', (ctx, o) => {
  const P = ctx.P;
  const top = o.top ?? P.neckY + 0.02, hem = o.hem ?? 0.13;
  const radiusAt = profileFn(o.profile ?? [[0.13, top], [0.22, P.shoulderY + 0.01], [0.27, P.shoulderY - 0.1], [0.32, 0.55], [0.38, 0.32], [0.43, hem]]);
  const zScale = o.zScale ?? 0.86;
  const gapTop = o.gapTop ?? 0.18, gapBottom = o.gapBottom ?? 1.0;   // celah depan (radian)
  const gapAt = (y) => lerp(gapBottom, gapTop, smoothstep(hem, top, y) ** 0.6);
  const tatter = tatterFn(o.seed ?? 21, o.teeth ?? 26);
  const tatterDepth = o.tatterDepth ?? 0.11;
  const folds = o.folds ?? 0.045;
  const foldPhase = makeRng((o.seed ?? 21) + 1);
  const fp = [foldPhase() * 6, foldPhase() * 6];

  const point = (phi, y, off = 0, out = new THREE.Vector3()) => {
    const k = smoothstep(top - 0.15, hem, y);                       // lipatan makin besar ke bawah
    const fold = 1 + folds * k * (Math.sin(phi * 7 + fp[0]) * 0.6 + Math.sin(phi * 11 + fp[1]) * 0.4);
    const r = radiusAt(y) * fold + off;
    return out.set(Math.sin(phi) * r, y, Math.cos(phi) * r * zScale);
  };
  const geo = gridGeometry(96, 40, (u, v, out) => {
    const yBase = lerp(top, hem, v);
    const g = gapAt(yBase) / 2;
    const phi = lerp(g, Math.PI * 2 - g, u);
    let y = yBase;
    if (v > 0.999) y = hem + tatter(u) * tatterDepth;            // sobekan di ujung bawah
    else if (v > 0.9) y = yBase + tatter(u) * tatterDepth * (v - 0.9) * 9 * 0.9;
    // tepi celah depan juga sedikit bergerigi
    const edge = Math.min(u, 1 - u);
    let ph = phi;
    if (edge < 0.012) ph += (u < 0.5 ? 1 : -1) * (tatter(y * 3) - 0.5) * 0.06;
    point(ph, y, 0, out);
    // bagian atas melengkung ke dalam menutup leher (kerah)
    if (v < 0.04) out.multiplyScalar(1, 1, 1);
  });
  const mat = ctx.mat({ color: o.color ?? 'cloak', inner: o.inner ?? ctx.color('cloakInner'), side: THREE.DoubleSide, rim: 0.65, highlight: 0.65, stroke: 0.24, brushScale: 6 });
  ctx.mesh(geo, mat, ctx.joints.body, 'cloak');

  ctx.surfaces.cloak = {
    parent: ctx.joints.body,
    point,
    radiusAt,
    gapAt,
    normal(phi, y) {
      const a = point(phi, y), b = point(phi + 0.01, y), c = point(phi, y - 0.01);
      return new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize().negate();
    },
  };
});

// ---- lengan jubah (lebar, ujung sobek) ----------------------------------------
registerPart('sleeves', (ctx, o) => {
  const L = ctx.P.armLength;
  for (const side of ['R', 'L']) {
    const r0 = o.topRadius ?? 0.07, r1 = o.bottomRadius ?? 0.125;
    const len = L * (o.length ?? 0.92);
    const tatter = tatterFn((o.seed ?? 40) + (side === 'R' ? 0 : 7), 9);
    const radiusAt = (y) => lerp(r0, r1, Math.min(1, Math.max(0, (0.05 - y) / (len + 0.05))) ** 0.8);
    const point = (phi, y, off = 0, out = new THREE.Vector3()) => {
      const r = radiusAt(y) * (1 + 0.05 * Math.sin(phi * 5)) + off;
      return out.set(Math.sin(phi) * r, y, Math.cos(phi) * r);
    };
    const geo = gridGeometry(32, 12, (u, v, out) => {
      let y = lerp(0.05, -len, v);
      if (v > 0.999) y += tatter(u) * (o.tatterDepth ?? 0.07);
      point(u * Math.PI * 2, y, 0, out);
    }, { wrapU: true });
    const mat = ctx.mat({ color: o.color ?? 'cloak', inner: ctx.color('cloakInner'), side: THREE.DoubleSide, rim: 0.65, highlight: 0.6, brushScale: 7 });
    ctx.mesh(geo, mat, ctx.joints['shoulder' + side], 'sleeve' + side);
    ctx.surfaces['sleeve' + side] = { parent: ctx.joints['shoulder' + side], point, radiusAt };
  }
});

// ---- tambalan yang menempel mengikuti permukaan -------------------------------
registerPart('patch', (ctx, o) => {
  const surf = ctx.surfaces[o.surface ?? 'cloak'];
  if (!surf) return console.warn('[chibi] permukaan tidak ada:', o.surface);
  const w = o.width ?? 0.2, h = o.height ?? 0.2, rot = o.rotation ?? 0.06;
  const phi0 = o.phi ?? -0.8, y0 = o.y ?? 0.35;
  const cos = Math.cos(rot), sin = Math.sin(rot);
  const geo = gridGeometry(10, 10, (u, v, out) => {
    const lx = (u - 0.5) * w, ly = (0.5 - v) * h;
    const rx = lx * cos - ly * sin, ry = lx * sin + ly * cos;
    const y = y0 + ry;
    const r = surf.radiusAt(y);
    surf.point(phi0 + rx / r, y, o.offset ?? 0.006, out);
  });
  const mat = ctx.mat({ color: '#ffffff', shade: '#8a5a4a', map: patchTexture({ color: ctx.color(o.color ?? 'patch'), seed: o.seed ?? 3 }), rim: 0.5, highlight: 0.4, side: THREE.DoubleSide });
  ctx.mesh(geo, mat, surf.parent, 'patch');
});

// ---- sabuk -----------------------------------------------------------------
registerPart('belt', (ctx, o) => {
  const y = o.y ?? 0.5, R = (ctx.P.torsoRadius * 1.08) + 0.012;
  const geo = new THREE.CylinderGeometry(R, R * 1.02, o.width ?? 0.055, 32, 1, true);
  geo.scale(1, 1, 0.86);
  ctx.mesh(geo, ctx.mat({ color: o.color ?? 'belt', side: THREE.DoubleSide }), ctx.joints.body, 'belt').position.y = y;
  const knot = new THREE.SphereGeometry(0.035, 12, 10); knot.scale(1.3, 1, 0.7);
  ctx.mesh(knot, ctx.mat({ color: o.color ?? 'belt' }), ctx.joints.body).position.set(0.03, y, R * 0.86 + 0.01);
});

// ---- simpul tali di dada ------------------------------------------------------
registerPart('chestTie', (ctx, o) => {
  const surf = ctx.surfaces.cloak; if (!surf) return;
  const y = o.y ?? ctx.P.shoulderY - 0.03;
  const mat = ctx.mat({ color: o.color ?? 'cord', rim: 0.4 });
  const c = surf.point(0, y, 0.015);
  const g = new THREE.Group(); g.position.copy(c); surf.parent.add(g);
  const gap = surf.gapAt(y) / 2;
  // tali melintang dari tepi kiri ke kanan
  const a = surf.point(-gap - 0.12, y + 0.01, 0.01).sub(c), b = surf.point(gap + 0.12, y + 0.01, 0.01).sub(c);
  g.add(new THREE.Mesh(taperedTube(new THREE.CatmullRomCurve3([a, new THREE.Vector3(0, 0, 0.01), b]), { segments: 12, radial: 6, radius: () => 0.011 }), mat));
  // simpul + 2 kelopak + 2 ujung menjuntai
  g.add(new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), mat));
  for (const s of [-1, 1]) {
    const loop = new THREE.TorusGeometry(0.028, 0.009, 6, 14);
    const m = new THREE.Mesh(loop, mat); m.position.set(s * 0.035, 0.008, 0.01); m.rotation.set(0.3, 0, s * 0.4); g.add(m);
    const tail = new THREE.CatmullRomCurve3([[0, 0, 0.01], [s * 0.015, -0.04, 0.02], [s * 0.025, -0.09, 0.015]].map((v) => new THREE.Vector3(...v)));
    g.add(new THREE.Mesh(taperedTube(tail, { segments: 8, radial: 6, radius: (t) => 0.01 * (1 - t * 0.4) }), mat));
  }
});

// ---- tali selempang (mengikuti permukaan jubah) + tas bulat -------------------
registerPart('strap', (ctx, o) => {
  const surf = ctx.surfaces.cloak; if (!surf) return;
  const from = o.from ?? [-0.75, ctx.P.neckY - 0.01], to = o.to ?? [1.1, 0.4];
  const pts = [], nrm = [];
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const phi = lerp(from[0], to[0], t), y = lerp(from[1], to[1], t) + Math.sin(t * Math.PI) * 0.03;
    pts.push(surf.point(phi, y, 0.012));
    nrm.push(surf.normal(phi, y));
  }
  const mat = ctx.mat({ color: o.color ?? 'strap', rim: 0.5, highlight: 0.5 });
  ctx.mesh(ribbonGeometry(pts, nrm, o.width ?? 0.045, 0.012), mat, surf.parent, 'strap');
  ctx.socket('strapEnd', surf.parent, pts[n].toArray());
  ctx.surfaces.strapEnd = { phi: to[0], y: to[1] };
});

registerPart('bag', (ctx, o) => {
  const surf = ctx.surfaces.cloak; if (!surf) return;
  const phi = o.phi ?? ctx.surfaces.strapEnd?.phi ?? 1.1, y = (o.y ?? ctx.surfaces.strapEnd?.y ?? 0.4) - 0.06;
  const s = o.size ?? 0.13;
  const g = new THREE.Group();
  g.position.copy(surf.point(phi, y, s * 0.42));
  const n = surf.normal(phi, y);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(n.x, 0, n.z).normalize());
  g.rotateZ(o.tilt ?? -0.12);
  surf.parent.add(g);
  const body = new THREE.SphereGeometry(s, 28, 20); body.scale(1, 0.88, 0.5);
  g.add(new THREE.Mesh(body, ctx.mat({ color: o.color ?? 'bag', rim: 0.6, highlight: 0.7 })));
  // tutup (flap): setengah elips sedikit lebih besar di bagian atas
  const flap = new THREE.SphereGeometry(s * 1.04, 28, 12, 0, Math.PI * 2, 0, Math.PI * 0.42); flap.scale(1, 0.95, 0.56);
  g.add(new THREE.Mesh(flap, ctx.mat({ color: o.flapColor ?? o.color ?? 'bag', shade: ctx.color('bagShade'), side: THREE.DoubleSide, rim: 0.6 })));
  const front = new THREE.SphereGeometry(s * 0.5, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  front.scale(1.6, 0.6, 0.35); front.rotateX(Math.PI);
  const fl = new THREE.Mesh(front, ctx.mat({ color: o.flapColor ?? o.color ?? 'bag', shade: ctx.color('bagShade') }));
  fl.position.set(0, s * 0.42, s * 0.42); g.add(fl);
  const btn = new THREE.Mesh(new THREE.SphereGeometry(s * 0.1, 10, 8), ctx.mat({ color: o.button ?? 'belt' }));
  btn.position.set(0, s * 0.18, s * 0.52); g.add(btn);
  ctx.socket('bag', g);
});
