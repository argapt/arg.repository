// Properti: lentera (dengan cahaya), tongkat kayu bercabang + tali, lentera gantung.
import * as THREE from 'three';
import { registerPart } from '../character.js';
import { taperedTube, makeRng, curveFrom } from '../utils.js';
import { lanternGlassTexture } from '../textures.js';
import { buildBranch } from './headwear.js';

/**
 * Lentera kayu kecil. Origin = cincin gantungan di atas. Mendaftarkan sumber cahaya ke ctx.lights.
 * opts: size, glow (0..1), lightColor, frame, intensity, range, swing
 */
export function buildLantern(ctx, o = {}) {
  const s = o.size ?? 1;
  const W = 0.15 * s, H = 0.17 * s;
  const g = new THREE.Group(); g.name = 'lantern';
  const body = new THREE.Group(); g.add(body);
  const frameMat = ctx.mat({ color: o.frame ?? 'lanternFrame', rim: 0.5, highlight: 0.5, stroke: 0.3 });
  const glow = o.glow ?? 1;
  const glass = lanternGlassTexture({ frame: '#3a2416' });
  // kaca: material bercahaya (unlit) dengan kisi X dari tekstur
  const glassMat = new THREE.MeshBasicMaterial({ map: glass, color: new THREE.Color(1, 1, 1).multiplyScalar(0.6 + 2.6 * glow) });
  const hang = 0.07 * s;   // tinggi cincin + atap
  const cy = -hang - 0.03 * s - H / 2;
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(W * 0.92, H, W * 0.92), glassMat);
  glassBox.position.y = cy; body.add(glassBox);
  // tiang sudut
  const post = new THREE.BoxGeometry(0.022 * s, H + 0.02 * s, 0.022 * s);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const m = new THREE.Mesh(post, frameMat); m.position.set(x * W / 2, cy, z * W / 2); body.add(m);
  }
  // alas & tutup + atap piramida + cincin
  const plate = new THREE.BoxGeometry(W * 1.25, 0.03 * s, W * 1.25);
  const bottom = new THREE.Mesh(plate, frameMat); bottom.position.y = cy - H / 2 - 0.012 * s; body.add(bottom);
  const topP = new THREE.Mesh(plate, frameMat); topP.position.y = cy + H / 2 + 0.01 * s; body.add(topP);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(W * 0.85, 0.07 * s, 4), frameMat);
  roof.rotation.y = Math.PI / 4; roof.position.y = cy + H / 2 + 0.05 * s; body.add(roof);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022 * s, 0.006 * s, 6, 16), frameMat);
  ring.position.y = -0.018 * s; body.add(ring);
  // titik cahaya
  const anchor = new THREE.Group(); anchor.position.y = cy; body.add(anchor);
  ctx.lights.push({
    anchor, color: new THREE.Color(o.lightColor ?? '#ffb347'),
    intensity: (o.intensity ?? 1.6) * glow, range: (o.range ?? 1.1) * (0.5 + glow * 0.5), flicker: o.flicker ?? 0.12,
  });
  // ayunan pelan
  const amp = o.swing ?? 0.07, ph = ctx.rng() * 6;
  ctx.animators.push((t) => { body.rotation.z = Math.sin(t * 1.4 + ph) * amp; body.rotation.x = Math.sin(t * 1.1 + ph * 2) * amp * 0.5; });
  return g;
}

registerPart('lantern', (ctx, o) => {
  const parent = ctx.sockets[o.socket ?? 'handL'] ?? ctx.joints.root;
  const l = buildLantern(ctx, o);
  if (o.position) l.position.set(...o.position);
  parent.add(l);
});

/**
 * Tongkat kayu: batang melengkung dengan kulit kayu bergerigi, ujung atas melengkung (crook)
 * dan bercabang berdaun, ikatan tali di tengah, lentera di ujung, lentera kecil di bawah.
 */
registerPart('staff', (ctx, o) => {
  const hand = o.hand ?? 'R';
  const handPos = ctx.rig.jointPositionInRoot('hand' + hand);
  const g = new THREE.Group(); g.name = 'staff';
  g.position.set(handPos.x + (o.offset?.[0] ?? 0), 0, handPos.z + (o.offset?.[2] ?? 0.02));
  g.rotation.set(o.lean?.[0] ?? 0.02, 0, o.lean?.[1] ?? 0.03);
  ctx.joints.root.add(g);
  const rng = makeRng(o.seed ?? 77);
  const H = o.height ?? 1.95;
  const woodMat = ctx.mat({ color: o.color ?? 'staff', shade: ctx.color('staffShade'), rim: 0.6, highlight: 0.55, stroke: 0.35, brushScale: 16 });

  const curve = curveFrom(o.path ?? [
    [0, 0, 0], [0.025, H * 0.25, 0], [-0.005, H * 0.5, 0.01], [0.02, H * 0.75, -0.01], [0.01, H * 0.9, 0],
    [-0.04, H * 0.99, 0.0], [-0.13, H * 1.02, 0.01], [-0.2, H * 0.985, 0.02],
  ]);
  ctx.mesh(taperedTube(curve, { segments: 90, radial: 10, radius: (t) => 0.032 * (1 - t * 0.45) * (t > 0.92 ? 1 - (t - 0.92) * 4 : 1), jitter: 0.1, rng }), woodMat, g, 'staffShaft');

  // tonjolan kecil kulit kayu (mata kayu)
  for (let i = 0; i < 5; i++) {
    const t = 0.15 + i * 0.15, p = curve.getPointAt(t);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), woodMat);
    k.position.copy(p).add(new THREE.Vector3(rng() - 0.5, 0, rng() - 0.5).normalize().multiplyScalar(0.028)); g.add(k);
  }

  // ikatan tali
  const cordMat = ctx.mat({ color: o.rope ?? 'cord', rim: 0.4 });
  const ropeAt = o.ropeAt ?? 0.8;
  for (let i = 0; i < 5; i++) {
    const t = ropeAt + i * 0.012, p = curve.getPointAt(t);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.008, 6, 18), cordMat);
    ring.position.copy(p); ring.rotation.set(Math.PI / 2 + (rng() - 0.5) * 0.3, 0, (rng() - 0.5) * 0.3); g.add(ring);
  }
  const tailStart = curve.getPointAt(ropeAt + 0.03);
  const tail = new THREE.CatmullRomCurve3([tailStart, tailStart.clone().add(new THREE.Vector3(0.04, -0.05, 0.02)), tailStart.clone().add(new THREE.Vector3(0.05, -0.12, 0.03))]);
  g.add(new THREE.Mesh(taperedTube(tail, { segments: 8, radial: 6, radius: () => 0.008 }), cordMat));

  // cabang berdaun di ujung atas
  for (const [t, dir, len] of o.twigs ?? [[0.93, [0.5, 1, 0.1], 0.3], [0.86, [0.8, 0.7, -0.2], 0.22], [0.96, [-0.2, 1, 0.3], 0.18]]) {
    const br = buildBranch(ctx, { length: len, radius: 0.016, dir, bend: 0.2, depth: 1, twigs: 1, leaves: 3, buds: 0.6, wood: o.color ?? 'staff', leafSize: 0.08 }, rng);
    br.position.copy(curve.getPointAt(t)); g.add(br);
  }

  // lentera utama tergantung di ujung crook
  if (o.lantern !== false) {
    const tip = curve.getPointAt(0.995);
    const cordLen = o.lanternDrop ?? 0.08;
    g.add(new THREE.Mesh(taperedTube(new THREE.CatmullRomCurve3([tip, tip.clone().add(new THREE.Vector3(0, -cordLen, 0))]), { segments: 4, radial: 5, radius: () => 0.006 }), cordMat));
    const l = buildLantern(ctx, { size: 1, glow: 1, ...(o.lanternOpts || {}) });
    l.position.copy(tip).add(new THREE.Vector3(0, -cordLen, 0)); g.add(l);
  }
  // lentera kecil yang lebih redup, tergantung rendah
  if (o.smallLantern !== false) {
    const at = curve.getPointAt(o.smallLanternAt ?? 0.3);
    const hook = at.clone().add(new THREE.Vector3(-0.07, 0.03, 0.02));
    g.add(new THREE.Mesh(taperedTube(new THREE.CatmullRomCurve3([at, hook]), { segments: 4, radial: 6, radius: (t) => 0.012 * (1 - t * 0.6) }), woodMat));
    const drop = 0.14;
    g.add(new THREE.Mesh(taperedTube(new THREE.CatmullRomCurve3([hook, hook.clone().add(new THREE.Vector3(0, -drop, 0))]), { segments: 4, radial: 5, radius: () => 0.005 }), cordMat));
    const l2 = buildLantern(ctx, { size: 0.7, glow: 0.45, intensity: 0.9, range: 0.7, swing: 0.1, ...(o.smallLanternOpts || {}) });
    l2.position.copy(hook).add(new THREE.Vector3(0, -drop, 0)); g.add(l2);
  }
  ctx.sockets.staff = g;
});
