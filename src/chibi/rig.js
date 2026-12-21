// Rig dasar chibi: hirarki "tulang" kaku (Object3D) + proporsi parametrik + pose.
// Semua karakter memakai rig yang sama, hanya proporsi/pose/part yang berbeda.
import * as THREE from 'three';

/**
 * Proporsi bawaan (satuan ~meter). Kepala : tinggi ≈ 1 : 2,2 (chibi).
 * Konvensi: karakter menghadap +Z, sisi kanan karakter = -X ('R'), kiri = +X ('L').
 */
export const DEFAULT_PROPORTIONS = {
  headRadius: 0.36,
  headSquash: 0.94,   // pipih vertikal
  headDepth: 0.96,    // pipih depan-belakang
  neckY: 0.9,         // pangkal leher
  shoulderY: 0.83,
  shoulderWidth: 0.19,
  hipY: 0.32,
  torsoRadius: 0.17,
  armLength: 0.32,
  handRadius: 0.072,
  legSpacing: 0.085,
  legRadius: 0.075,
  footLength: 0.16,
};

/** Pose bawaan: rotasi Euler (radian) per sendi. */
export const DEFAULT_POSE = {
  body: { x: 0.06, y: 0, z: 0 },      // sedikit condong ke depan
  head: { x: 0.08, y: 0, z: 0.04 },
  armR: { x: -0.1, y: 0, z: -0.25 },
  armL: { x: -0.1, y: 0, z: 0.25 },
  root: { x: 0, y: 0, z: 0 },
};

export function buildRig(proportions = {}, pose = {}) {
  const P = { ...DEFAULT_PROPORTIONS, ...proportions };
  const pz = {};
  for (const k of new Set([...Object.keys(DEFAULT_POSE), ...Object.keys(pose)])) pz[k] = { ...DEFAULT_POSE[k], ...(pose[k] || {}) };

  const J = {};
  const joint = (name, parent, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group(); g.name = name; g.position.set(x, y, z);
    if (parent) parent.add(g);
    J[name] = g; return g;
  };
  joint('root', null);
  joint('legs', J.root);
  joint('body', J.root);                       // origin di lantai: koordinat lokal = koordinat root saat diam
  joint('neck', J.body, 0, P.neckY, 0);
  joint('head', J.neck, 0, 0.02, 0);
  // headSpace: pusat kepala, sudah diskalakan (squash). Semua yang menempel di kepala masuk ke sini.
  const headSpace = joint('headSpace', J.head, 0, P.headRadius * P.headSquash * 0.86, 0);
  headSpace.scale.set(1, P.headSquash, P.headDepth);
  joint('shoulderR', J.body, -P.shoulderWidth, P.shoulderY, 0);
  joint('shoulderL', J.body, P.shoulderWidth, P.shoulderY, 0);
  joint('handR', J.shoulderR, 0, -P.armLength, 0);
  joint('handL', J.shoulderL, 0, -P.armLength, 0);
  joint('legR', J.legs, -P.legSpacing, P.hipY, 0);
  joint('legL', J.legs, P.legSpacing, P.hipY, 0);

  const setRot = (o, r) => o.rotation.set(r.x || 0, r.y || 0, r.z || 0);
  setRot(J.root, pz.root); setRot(J.body, pz.body); setRot(J.head, pz.head);
  setRot(J.shoulderR, pz.armR); setRot(J.shoulderL, pz.armL);
  J.root.updateMatrixWorld(true);

  return {
    P, pose: pz, joints: J,
    /** Posisi sendi dalam ruang root (untuk menempatkan properti seperti tongkat). */
    jointPositionInRoot(name, target = new THREE.Vector3()) {
      J.root.updateMatrixWorld(true);
      J[name].getWorldPosition(target);
      return J.root.worldToLocal(target);
    },
  };
}
