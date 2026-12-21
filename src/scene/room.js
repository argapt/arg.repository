// Latar: interior kayu malam — lantai papan, dinding papan, jendela besar dengan langit berbintang, rak buram di kiri.
import * as THREE from 'three';
import { paintMaterial } from '../chibi/paintMaterial.js';
import { makeRng } from '../chibi/utils.js';
import { nightSkyTexture, blobShadowTexture } from '../chibi/textures.js';

export function buildRoom() {
  const room = new THREE.Group(); room.name = 'room';
  const rng = makeRng(99);
  const woodMats = ['#8a5634', '#7a4a2c', '#94603a', '#6e4228'].map((c) => paintMaterial({ color: c, rim: 0.1, highlight: 0.1, stroke: 0.22, brushScale: 2.2 }));
  const wallMats = ['#5a3a26', '#4e3220', '#633f28'].map((c) => paintMaterial({ color: c, rim: 0.05, highlight: 0.1, stroke: 0.22, brushScale: 2.2 }));
  const darkWood = paintMaterial({ color: '#3e2618', rim: 0.1 });

  // lantai papan (memanjang ke arah kamera)
  const plankW = 0.26;
  for (let x = -4; x < 4; x += plankW) {
    for (let z = -2.2; z < 3.5;) {
      const len = 0.9 + rng() * 1.4;
      const m = new THREE.Mesh(new THREE.BoxGeometry(plankW - 0.012, 0.05, len - 0.012), woodMats[Math.floor(rng() * woodMats.length)]);
      m.position.set(x + plankW / 2, -0.025 + (rng() - 0.5) * 0.004, z + len / 2);
      room.add(m); z += len;
    }
  }

  // dinding belakang dengan lubang jendela
  const wallZ = -1.7, win = { x0: -0.55, x1: 1.85, y0: 0.85, y1: 2.75 };
  const wallH = 3.6, wallX0 = -4, wallX1 = 4;
  const board = (x0, x1, y0, y1, z, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.06), mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); room.add(m); return m;
  };
  const bw = 0.3;
  for (let x = wallX0; x < wallX1; x += bw) {
    const mat = wallMats[Math.floor(rng() * wallMats.length)];
    const xa = x + 0.006, xb = x + bw - 0.006;
    if (xb <= win.x0 || xa >= win.x1) board(xa, xb, 0, wallH, wallZ, mat);
    else {
      board(xa, xb, 0, win.y0, wallZ, mat);
      board(xa, xb, win.y1, wallH, wallZ, mat);
    }
  }
  // kusen + kisi jendela
  const fr = 0.08;
  board(win.x0 - fr, win.x1 + fr, win.y0 - fr, win.y0, wallZ + 0.05, darkWood);
  board(win.x0 - fr, win.x1 + fr, win.y1, win.y1 + fr, wallZ + 0.05, darkWood);
  board(win.x0 - fr, win.x0, win.y0, win.y1, wallZ + 0.05, darkWood);
  board(win.x1, win.x1 + fr, win.y0, win.y1, wallZ + 0.05, darkWood);
  const mid = (win.x0 + win.x1) / 2;
  board(mid - 0.03, mid + 0.03, win.y0, win.y1, wallZ + 0.03, darkWood);
  board(win.x0, win.x1, (win.y0 + win.y1) / 2 - 0.03, (win.y0 + win.y1) / 2 + 0.03, wallZ + 0.03, darkWood);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(win.x1 - win.x0 + 0.35, 0.06, 0.25), woodMats[0]);
  sill.position.set(mid, win.y0 - fr - 0.03, wallZ + 0.1); room.add(sill);

  // langit malam di balik jendela
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.2), new THREE.MeshBasicMaterial({ map: nightSkyTexture(), color: new THREE.Color(1.15, 1.15, 1.25) }));
  sky.position.set(mid, 1.9, wallZ - 1.2); room.add(sky);

  // rak dinding kiri + benda kecil (akan buram oleh DoF)
  const shelfX = -1.75;
  const items = paintMaterial;
  for (const y of [1.15, 1.75]) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.32), darkWood);
    s.position.set(shelfX, y, wallZ + 0.2); room.add(s);
    for (let i = 0; i < 4; i++) {
      const kind = rng();
      let m;
      if (kind < 0.35) m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.2, 16), items({ color: rng() < 0.5 ? '#5f9bc4' : '#c9b27a', rim: 0.4 }));
      else if (kind < 0.7) m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.18), items({ color: rng() < 0.5 ? '#8a3f2c' : '#4f6a44' }));
      else m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), items({ color: '#d9c7a0' }));
      m.geometry.computeBoundingBox();
      m.position.set(shelfX - 0.4 + i * 0.26, y + 0.025 - m.geometry.boundingBox.min.y, wallZ + 0.2);
      room.add(m);
    }
  }
  // tiang kiri & balok lantai (kedalaman ruang)
  board(-2.5, -2.32, 0, wallH, wallZ + 0.4, darkWood);
  // peti kayu di kanan belakang
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.45, 0.45), woodMats[2]);
  crate.position.set(2.1, 0.225, wallZ + 0.5); crate.rotation.y = -0.2; room.add(crate);

  // bayangan kontak lembut di bawah karakter
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshBasicMaterial({ map: blobShadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.003; shadow.renderOrder = 1; shadow.userData.noOutline = true;
  room.add(shadow);

  return { room, shadow };
}
