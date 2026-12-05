// Kota Kecil — tokoh yang diarahkan (sutradara): Rowan versi littlecity dan warga pilihan,
// dengan wajah sederhana (mata titik, alis garis, mulut garis) dan ekspresi.
//
// Tokoh dibangun dari figur littlecity (src/parts/people/person.ts: lima bagian kaku + pose.ts),
// digambar lewat LifeStage.spawnMesh seperti garnisun littlecity, jadi ikut garis tinta, cahaya,
// dan waktu hari mesin. Wajah adalah mesh terpisah yang menempel pada bagian badan (kepala ada di
// badan), satu mesh per ekspresi × mulut tutup/buka; yang tidak dipakai disembunyikan.
//
// Satuan figur: tinggi 0,42 (DESIGN_HEIGHT), kepala bola jari-jari r di (0, headY, 0), menghadap +Z.
// Dunia: tinggi orang dewasa PERSON.height (0,46).

import { compose, rotationX, scaling, translation } from '@/core/mat4';
import { MeshBuilder, PATTERN, type MeshData } from '@/gen/mesh';
import { smoothBall, smoothLathe, soft } from '@/gen/soft';
import { buildPerson, DESIGN_HEIGHT, lookOf, PIECES, rigOf, type Look, type Rig } from '@/parts/people/person';
import { poseOf, rigMatrices, type PoseName } from '@/parts/people/pose';
import type { InstanceHandle, LifeStage } from '@/life/api';
import { PALETTE } from '@/style/palette';
import { PERSON } from '@/style/people';
import { JENIS_PERABOT, meshPerabot, meshRuang, type JenisPerabot, type OpsiRuang } from './interior';

// ───────────────────────────────────────────── Rowan ──

/** Ciri tetap Rowan (sama dengan versi kota balok). */
export const ROWAN_WARNA = { rambut: '#ee7413', jumper: '#2f8a4a', kaos: '#f6f5f0', celana: '#7a4a24', kulit: '#f6d2b4' };

export function lookRowan(): Look {
  return {
    skin: ROWAN_WARNA.kulit, hair: ROWAN_WARNA.rambut, top: ROWAN_WARNA.jumper, bottom: ROWAN_WARNA.celana,
    hairStyle: 'short', hat: 'none', hatColor: PALETTE.ink, dress: false, child: false,
    scale: PERSON.height / DESIGN_HEIGHT, girth: 1,
  };
}

const HS = 22; // sisi kepala: lebih bulat dari warga (12), karena Rowan sering close-up

/** Titik di permukaan kepala: θ ke samping (+ = +x), φ ke atas, d = kelipatan jari-jari. */
function diKepala(rig: Rig, th: number, ph: number, d = 1): [number, number, number] {
  const r = rig.head * d;
  return [r * Math.sin(th) * Math.cos(ph), rig.headY + r * Math.sin(ph), r * Math.cos(th) * Math.cos(ph)];
}

const arc = (radius: number, cy: number, a0: number, a1: number, steps: number): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = steps; i >= 0; i--) {
    const a = a0 + ((a1 - a0) * i) / steps;
    out.push([Math.max(0, radius * Math.sin(a)), cy + radius * Math.cos(a)]);
  }
  return out;
};

/** Badan Rowan: jumper hijau berhoodie (tudung di tengkuk, resleting atas terbuka, kaos putih), rambut oranye berponi lancip. */
function badanRowan(b: MeshBuilder, look: Look, rig: Rig): void {
  const segs = 12;
  b.setInk('body').setPattern(PATTERN.none);
  b.at(scaling(1, 1, 0.8), () => {
    b.setColor(look.bottom);
    smoothLathe(b, [[0, 0.098], [0.05, 0.102], [0.058, 0.152]], { segments: segs, crease: 1.2 });
    b.setColor(look.top);
    // Jumper sedikit lebih longgar dari baju warga, ujung bawahnya menutup pinggang.
    smoothLathe(b, [[0.06, 0.142], [0.061, 0.152], [0.06, 0.21], [0.052, 0.25], [0.031, 0.283], [0, 0.29]], { segments: segs, crease: 1.2 });
  });
  // Kaos putih di bukaan resleting: segitiga di dada, sedikit di depan permukaan jumper.
  b.setColor(ROWAN_WARNA.kaos);
  const zf = (y: number): number => (y < 0.25 ? 0.06 - (0.06 - 0.052) * ((y - 0.21) / 0.04) : 0.052 - (0.052 - 0.031) * ((y - 0.25) / 0.033)) * 0.8 + 0.0025;
  const yA = 0.222, yB = 0.279;
  const tri = (sgn: number): void => {
    const p0: [number, number, number] = [0, yA, zf(yA)];
    const p1: [number, number, number] = [0.016 * sgn, yB, zf(yB) + 0.004];
    const p2: [number, number, number] = [0, yB, zf(yB) + 0.006];
    if (sgn > 0) b.polygon([p0, p1, p2]); else b.polygon([p0, p2, p1]);
  };
  tri(1); tri(-1);
  // Resleting tertutup di bawah bukaan: garis hijau tua.
  b.setColor('#256f3b');
  b.box([-0.0025, 0.15, zf(0.21) - 0.002], [0.0025, yA, zf(0.21) + 0.0015]);
  // Saku kanguru: pita hijau tua melintang di perut.
  b.setColor('#2a7d43');
  b.box([-0.03, 0.168, zf(0.21) - 0.003], [0.03, 0.172, zf(0.21) + 0.0015]);
  // Tudung yang jatuh di tengkuk.
  b.setColor(look.top);
  smoothBall(b, 0, 0.278, -0.034, 0.05, 0.026, 0.032, 10, 5);

  // Kepala + rambut: satu benda lembut (seperti warga), jadi tinta menggambar bulatnya saja.
  const r = rig.head, cy = rig.headY, hr = r * 1.08;
  soft(b, { ink: 'head' }, (s) => {
    s.b.setColor(look.skin);
    s.ball(0, cy, 0, r, r, r, HS, 11);
    s.b.setColor(look.hair);
    s.at(compose(translation(0, cy, 0), rotationX(-0.5), translation(0, -cy, 0)), () => s.b.lathe(arc(hr, cy, 0, 1.6, 5), { segments: HS }));
  });
  // Poni lancip sampai alis: lima segitiga oranye di dahi (satu kelompok tinta dengan kepala: tanpa garis di wajah).
  b.setInk('head').setColor(look.hair);
  const poni: [number, number, number][] = [[-0.62, 0.6, 0.38], [-0.31, 0.66, 0.31], [0, 0.68, 0.28], [0.31, 0.66, 0.31], [0.62, 0.6, 0.38]];
  for (const [th, top, tip] of poni) {
    const w = 0.2;
    const a = diKepala(rig, th - w, top, 1.07), c = diKepala(rig, th + w, top, 1.07), t = diKepala(rig, th + 0.04, tip, 1.035);
    b.polygon([a, t, c]);
    b.polygon([a, c, t]);
  }
}

// ───────────────────────────────────────────── wajah ──

export type Wajah = 'netral' | 'senyum' | 'tegang' | 'kaget' | 'marah' | 'sedih' | 'curiga' | 'seringai' | 'ngantuk' | 'menangis' | 'teriak';
export const WAJAH: readonly Wajah[] = ['netral', 'senyum', 'tegang', 'kaget', 'marah', 'sedih', 'curiga', 'seringai', 'ngantuk', 'menangis', 'teriak'];

interface DefWajah {
  /** Alis kiri/kanan: [φ ujung luar, φ ujung dalam]. Kiri = −x. */
  alisL: [number, number];
  alisR: [number, number];
  /** Lengkung alis seperti huruf U terbalik (∩): tinggi puncak di tengah alis (φ). Bawaan 0,035. */
  lengkungAlis?: number;
  /** Mata: 'titik' dengan skala, 'garis' (menyipit), 'tutup' (lengkung). */
  mata: 'titik' | 'garis' | 'tutup';
  mataSkala?: number;
  /** Mulut tutup: lebar (θ), lengkung sudut (+ naik / − turun), geser θ, kemiringan (sudut kanan naik). */
  lebar: number;
  lengkung: number;
  geser?: number;
  miring?: number;
  /** Mulut buka (saat bicara): lebar dan tinggi oval (θ, φ). */
  buka: [number, number];
  /** Mulut "o" saat tidak bicara (kaget): jari-jari oval (kelipatan r). */
  mulutO?: [number, number];
  /** Air mata biru di bawah kedua mata. */
  airMata?: boolean;
}

const DEF: Record<Wajah, DefWajah> = {
  netral: { alisL: [0.24, 0.24], alisR: [0.24, 0.24], mata: 'titik', lebar: 0.13, lengkung: 0, buka: [0.1, 0.09] },
  senyum: { alisL: [0.25, 0.27], alisR: [0.25, 0.27], mata: 'titik', lebar: 0.17, lengkung: 0.09, buka: [0.14, 0.11] },
  tegang: { lengkungAlis: 0.015, alisL: [0.2, 0.3], alisR: [0.2, 0.3], mata: 'titik', mataSkala: 1.1, lebar: 0.11, lengkung: -0.035, buka: [0.09, 0.08] },
  kaget: { lengkungAlis: 0.045, alisL: [0.3, 0.31], alisR: [0.3, 0.31], mata: 'titik', mataSkala: 1.45, lebar: 0.07, lengkung: 0, mulutO: [0.055, 0.075], buka: [0.09, 0.16] },
  marah: { lengkungAlis: 0.012, alisL: [0.29, 0.14], alisR: [0.29, 0.14], mata: 'titik', lebar: 0.13, lengkung: -0.07, buka: [0.13, 0.08] },
  sedih: { lengkungAlis: 0.015, alisL: [0.17, 0.3], alisR: [0.17, 0.3], mata: 'titik', mataSkala: 0.9, lebar: 0.11, lengkung: -0.08, buka: [0.08, 0.07] },
  curiga: { lengkungAlis: 0.018, alisL: [0.19, 0.16], alisR: [0.29, 0.31], mata: 'garis', lebar: 0.11, lengkung: 0, geser: 0.05, miring: 0.03, buka: [0.08, 0.06] },
  seringai: { alisL: [0.22, 0.21], alisR: [0.28, 0.26], mata: 'titik', lebar: 0.14, lengkung: 0.015, geser: 0.03, miring: 0.075, buka: [0.12, 0.08] },
  menangis: { lengkungAlis: 0.012, alisL: [0.17, 0.3], alisR: [0.17, 0.3], mata: 'tutup', lebar: 0.12, lengkung: -0.09, airMata: true, buka: [0.1, 0.09] },
  teriak: { lengkungAlis: 0.01, alisL: [0.29, 0.13], alisR: [0.29, 0.13], mata: 'titik', mataSkala: 1.2, lebar: 0.1, lengkung: 0, mulutO: [0.17, 0.15], buka: [0.18, 0.17] },
  ngantuk: { alisL: [0.19, 0.19], alisR: [0.19, 0.19], mata: 'tutup', lebar: 0.1, lengkung: 0.02, buka: [0.08, 0.1] },
};

/** Alis paling tinggi φ 0,31: di atas itu tertutup ujung poni. */
const MATA_TH = 0.34, MATA_PH = -0.02, MULUT_PH = -0.34;

type V3 = [number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Poligon yang menghadap keluar (searah n), apa pun urutan titiknya. */
function hadapKeluar(b: MeshBuilder, pts: V3[], n: V3): void {
  const f = cross(sub(pts[1]!, pts[0]!), sub(pts[2]!, pts[0]!));
  b.polygon(dot(f, n) >= 0 ? pts : [...pts].reverse());
}

/** Bulatan pipih di permukaan kepala (mata, ujung goresan, mulut "o"). */
function bulatan(b: MeshBuilder, rig: Rig, th: number, ph: number, rx: number, ry: number, sisi = 16): void {
  const c: V3 = diKepala(rig, th, ph, 1.006);
  const n = norm(sub(c, [0, rig.headY, 0]));
  const kanan = norm(cross([0, 1, 0], n)), atas = norm(cross(n, kanan));
  const pts: V3[] = [];
  for (let i = 0; i < sisi; i++) { const a = (i / sisi) * Math.PI * 2; pts.push(add3(add3(c, kanan, Math.cos(a) * rx), atas, Math.sin(a) * ry)); }
  hadapKeluar(b, pts, n);
}

/** Garis di permukaan kepala: pita halus dengan ujung bulat, seperti goresan pena. */
function goresan(b: MeshBuilder, rig: Rig, titik: (u: number) => [number, number], tebal: number, n = 14): void {
  const P: V3[] = [], N: V3[] = [];
  for (let i = 0; i <= n; i++) {
    const [th, ph] = titik(i / n);
    const p = diKepala(rig, th, ph, 1.006);
    P.push(p); N.push(norm(sub(p, [0, rig.headY, 0])));
  }
  const S: V3[] = P.map((p, i) => {
    const t = norm(sub(P[Math.min(n, i + 1)]!, P[Math.max(0, i - 1)]!));
    return norm(cross(N[i]!, t));
  });
  for (let i = 0; i < n; i++) {
    const a = add3(P[i]!, S[i]!, -tebal), b2 = add3(P[i]!, S[i]!, tebal), c = add3(P[i + 1]!, S[i + 1]!, tebal), d = add3(P[i + 1]!, S[i + 1]!, -tebal);
    hadapKeluar(b, [a, b2, c, d], N[i]!);
  }
  for (const u of [0, 1]) { const [th, ph] = titik(u); bulatan(b, rig, th, ph, tebal, tebal, 10); }
}

/** Mesh wajah satu ekspresi, dalam satuan figur (menempel pada matriks badan). */
export function meshWajah(look: Look, w: Wajah, bukaMulut: boolean, ink: string): MeshData {
  const rig = rigOf(look);
  const d = DEF[w];
  const b = new MeshBuilder({ ink });
  b.setInk('head').setPattern(PATTERN.none).setColor(PALETTE.ink);
  const r = rig.head;
  const tebal = r * 0.026;
  // Mata.
  for (const sx of [-1, 1]) {
    const th = sx * MATA_TH;
    if (d.mata === 'titik') {
      const e = r * 0.095 * (d.mataSkala ?? 1);
      bulatan(b, rig, th, MATA_PH, e, e * 1.15, 20);
    } else if (d.mata === 'garis') {
      goresan(b, rig, (u) => [th + (u - 0.5) * 0.2, MATA_PH], tebal * 1.1, 8);
    } else {
      goresan(b, rig, (u) => [th + (u - 0.5) * 0.22, MATA_PH - 0.035 * Math.sin(u * Math.PI)], tebal, 10);
    }
  }
  if (d.airMata) {
    b.setColor('#6fb6ff');
    for (const sx of [-1, 1]) goresan(b, rig, (u) => [sx * (MATA_TH + 0.04), MATA_PH - 0.07 - u * 0.26], tebal * 1.25, 8);
    b.setColor(PALETTE.ink);
  }
  // Alis: dari ujung luar ke ujung dalam.
  for (const sx of [-1, 1]) {
    const [pLuar, pDalam] = sx < 0 ? d.alisL : d.alisR;
    const k = d.lengkungAlis ?? 0.035;
    goresan(b, rig, (u) => [sx * (0.5 - u * 0.3), pLuar + (pDalam - pLuar) * u + k * Math.sin(u * Math.PI)], tebal, 14);
  }
  // Mulut.
  const g = d.geser ?? 0, m = d.miring ?? 0;
  if (!bukaMulut && d.mulutO) {
    bulatan(b, rig, g, MULUT_PH, r * d.mulutO[0], r * d.mulutO[1], 18);
  } else if (!bukaMulut) {
    goresan(b, rig, (u) => {
      const s = u * 2 - 1;
      return [g + s * d.lebar, MULUT_PH + d.lengkung * s * s + m * s];
    }, tebal, 16);
  } else {
    const [lb, tg] = d.buka;
    bulatan(b, rig, g, MULUT_PH + d.lengkung * 0.3 - tg * 0.25, r * Math.sin(lb), r * Math.sin(tg), 20);
  }
  return b.build();
}

// ───────────────────────────────────────────── tokoh di panggung ──

export interface DefTokoh {
  /** 'rowan', atau seed warga littlecity (penampilan acak tetap), atau Look lengkap. */
  rupa: 'rowan' | number | Look;
  /** Nama unik (kelompok tinta: dua tokoh berdempetan tetap bergaris di antaranya). */
  nama: string;
}

export interface Aksi {
  x: number;
  z: number;
  /** Tinggi kaki; bawaan tanah di (x, z). */
  y?: number;
  /** Arah hadap dalam derajat: 0 = menghadap +z (selatan), 90 = +x (timur), 180 = −z, 270 = −x. */
  arah: number;
  pose?: PoseName;
  /** Fase pose: walk/run 0..1 per dua langkah; pose diam = detik (gerak kecil). */
  fase?: number;
  wajah?: Wajah;
  /** Mulut terbuka (bicara). */
  buka?: boolean;
  tampak?: boolean;
}

const IDENT = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

export function buatTokoh(stage: LifeStage, def: DefTokoh, tanah: (x: number, z: number) => number) {
  const look: Look = def.rupa === 'rowan' ? lookRowan() : typeof def.rupa === 'number' ? lookOf(def.rupa) : def.rupa;
  const rig = rigOf(look);
  const ink = `tokoh-${def.nama}`;
  const m = buildPerson(look, ink);
  if (def.rupa === 'rowan') {
    const b = new MeshBuilder({ ink });
    badanRowan(b, look, rig);
    m.body = b.build();
  }
  const bagian: InstanceHandle[] = PIECES.map((p) => stage.spawnMesh(m[p], IDENT));
  const wajah = new Map<string, InstanceHandle>();
  let wajahAktif: InstanceHandle | null = null;
  const lokal = new Float32Array(80), dunia = new Float32Array(80);
  let tampak = true;

  const ambilWajah = (w: Wajah, buka: boolean): InstanceHandle => {
    const k = `${w}:${buka ? 1 : 0}`;
    let h = wajah.get(k);
    if (!h) { h = stage.spawnMesh(meshWajah(look, w, buka, ink), IDENT); h.setVisible(false); wajah.set(k, h); }
    return h;
  };

  return {
    look,
    /** Tinggi mata tokoh di atas kakinya (satuan dunia): untuk kamera POV. */
    tinggiMata: (rig.headY + rig.head * Math.sin(MATA_PH)) * look.scale,
    atur(a: Aksi) {
      const v = a.tampak ?? true;
      if (v !== tampak) { tampak = v; for (const h of bagian) h.setVisible(v); if (wajahAktif) wajahAktif.setVisible(v); }
      if (!v) return;
      const pose = poseOf(a.pose ?? 'stand', a.fase ?? 0, 7);
      rigMatrices(look, pose, lokal, 0, rig);
      const y = a.y ?? tanah(a.x, a.z);
      const hd = (a.arah * Math.PI) / 180;
      const c = Math.cos(hd) * look.scale, s = Math.sin(hd) * look.scale;
      for (let i = 0; i < 5; i++) {
        const k = i * 16;
        for (let col = 0; col < 4; col++) {
          const o = k + col * 4;
          const lx = lokal[o]!, ly = lokal[o + 1]!, lz = lokal[o + 2]!;
          dunia[o] = c * lx + s * lz + (col === 3 ? a.x : 0);
          dunia[o + 1] = look.scale * ly + (col === 3 ? y : 0);
          dunia[o + 2] = -s * lx + c * lz + (col === 3 ? a.z : 0);
          dunia[o + 3] = col === 3 ? 1 : 0;
        }
        bagian[i]!.setMatrix(dunia.subarray(k, k + 16));
      }
      const h = ambilWajah(a.wajah ?? 'netral', !!a.buka);
      if (h !== wajahAktif) { wajahAktif?.setVisible(false); h.setVisible(true); wajahAktif = h; }
      h.setMatrix(dunia.subarray(0, 16));
    },
  };
}

// ───────────────────────────────────────────── benda (properti cerita) ──

export type JenisBenda = 'ranjang' | 'mesin' | 'papan' | 'lampu' | 'palang' | 'pintu' | 'meja' | 'bangku' | JenisPerabot;

function meshBenda(jenis: JenisBenda, ink: string, warna?: string): MeshData {
  if ((JENIS_PERABOT as readonly string[]).includes(jenis)) return meshPerabot(jenis as JenisPerabot, ink, warna);
  const b = new MeshBuilder({ ink });
  b.setInk('benda').setPattern(PATTERN.none);
  if (jenis === 'ranjang') {
    // Ranjang rumah sakit: rangka besi, kasur putih, bantal; panjang ke arah +z. Atas kasur y 0,17.
    b.setColor('#8d8e99');
    for (const [x, z] of [[-0.13, -0.3], [0.13, -0.3], [-0.13, 0.3], [0.13, 0.3]]) b.box([x! - 0.012, 0, z! - 0.012], [x! + 0.012, 0.12, z! + 0.012]);
    b.box([-0.15, 0.1, -0.33], [0.15, 0.125, 0.33]);
    b.box([-0.15, 0.1, -0.34], [0.15, 0.26, -0.32]);
    b.setColor(warna ?? '#eef0f2');
    b.box([-0.14, 0.125, -0.32], [0.14, 0.17, 0.32]);
    b.setColor('#ffffff');
    b.box([-0.1, 0.17, -0.3], [0.1, 0.2, -0.2]);
  } else if (jenis === 'mesin') {
    // Mesin di samping ranjang: kotak abu tinggi dengan layar menyala di depan (+z), kabel ke ranjang.
    b.setColor('#5d6473');
    b.box([-0.07, 0, -0.06], [0.07, 0.34, 0.06]);
    b.setColor(warna ?? '#43ff8e');
    b.box([-0.05, 0.2, 0.06], [0.05, 0.3, 0.068]);
    b.setColor('#c0392b');
    b.box([-0.05, 0.08, 0.06], [-0.02, 0.11, 0.068]);
    b.setColor('#2b2b33');
    b.box([-0.006, 0.02, 0.06], [0.006, 0.03, 0.3]);
  } else if (jenis === 'papan') {
    // Papan protes: tiang kayu, papan putih dengan tulisan merah (garis). Pegangan di y 0.
    b.setColor('#8a6f5a');
    b.box([-0.008, -0.05, -0.008], [0.008, 0.32, 0.008]);
    b.setColor('#fdfaf3');
    b.box([-0.13, 0.2, -0.006], [0.13, 0.36, 0.006]);
    b.setColor(warna ?? '#d6312b');
    b.box([-0.1, 0.31, 0.006], [0.1, 0.33, 0.009]);
    b.box([-0.08, 0.27, 0.006], [0.07, 0.29, 0.009]);
    b.box([-0.1, 0.23, 0.006], [0.04, 0.25, 0.009]);
  } else if (jenis === 'palang') {
    // Papan nama rumah sakit: papan putih 0,6 persegi berbingkai, palang merah menghadap +z. Bawah di y 0.
    b.setColor('#c9ccd4');
    b.box([-0.32, 0, -0.03], [0.32, 0.64, 0.01]);
    b.setColor('#ffffff');
    b.box([-0.29, 0.03, 0.01], [0.29, 0.61, 0.02]);
    b.setColor(warna ?? '#e0302a');
    b.box([-0.07, 0.1, 0.02], [0.07, 0.54, 0.03]);
    b.box([-0.22, 0.25, 0.02], [0.22, 0.39, 0.03]);
  } else if (jenis === 'pintu') {
    // Pintu masuk gelap berbingkai (tempel di dinding, menghadap +z): lebar 0,44, tinggi 0,62. Bawah di y 0.
    b.setColor('#c9ccd4');
    b.box([-0.25, 0, -0.02], [0.25, 0.68, 0.02]);
    b.setColor(warna ?? '#2c3440');
    b.box([-0.21, 0, 0.02], [0.21, 0.62, 0.03]);
    b.setColor('#9fb7c9');
    b.box([-0.17, 0.4, 0.03], [-0.02, 0.56, 0.035]);
    b.box([0.02, 0.4, 0.03], [0.17, 0.56, 0.035]);
  } else if (jenis === 'meja') {
    // Meja makan kecil di luar: daun meja 0,4 × 0,3 setinggi 0,2, kaki tengah; piring dan cangkir di atasnya.
    b.setColor('#9a6b45');
    b.box([-0.02, 0, -0.02], [0.02, 0.19, 0.02]);
    b.box([-0.08, 0, -0.06], [0.08, 0.015, 0.06]);
    b.setColor(warna ?? '#f3ede0');
    b.box([-0.2, 0.19, -0.15], [0.2, 0.21, 0.15]);
    b.setColor('#ffffff');
    b.box([-0.13, 0.21, -0.04], [-0.05, 0.218, 0.04]);
    b.box([0.05, 0.21, -0.04], [0.13, 0.218, 0.04]);
    b.setColor('#c0392b');
    b.box([-0.02, 0.21, 0.07], [0.02, 0.25, 0.11]);
  } else if (jenis === 'bangku') {
    // Bangku kecil: dudukan setinggi 0,11.
    b.setColor(warna ?? '#7d5a3c');
    b.box([-0.07, 0.09, -0.07], [0.07, 0.11, 0.07]);
    for (const [x, z] of [[-0.055, -0.055], [0.055, -0.055], [-0.055, 0.055], [0.055, 0.055]]) b.box([x! - 0.01, 0, z! - 0.01], [x! + 0.01, 0.09, z! + 0.01]);
  } else {
    // Lampu gantung kecil: bola terang (warna bisa diatur), untuk menandai sumber cahaya di ruang gelap.
    b.setColor('#2b2b33');
    b.box([-0.004, 0.06, -0.004], [0.004, 0.4, 0.004]);
    b.setColor(warna ?? '#ffe59a');
    smoothBall(b, 0, 0.04, 0, 0.04, 0.04, 0.04, 10, 6);
  }
  return b.build();
}

export function buatBenda(stage: LifeStage, jenis: JenisBenda, nama: string, tanah: (x: number, z: number) => number, warna?: string) {
  return pasangMesh(stage, meshBenda(jenis, `benda-${nama}`, warna), tanah);
}

/** Ruang rumah boneka dari kit interior (lihat interior.ts). */
export function buatRuang(stage: LifeStage, nama: string, opsi: OpsiRuang, tanah: (x: number, z: number) => number) {
  // Mesin menyembunyikan benda bergerak yang titik asalnya (x, z) kurang dari ±0,3 dari mata (NEAR_FADE, agar orang tidak
  // menembus kamera), kecuali beda tingginya lebih dari 0,9. Titik asal ruang ada di tengah lantai, jadi kamera di tengah
  // ruang membuat seluruh ruang hilang. Maka titik asal ruang diturunkan TURUN di bawah lantai dan geometrinya dinaikkan sama.
  const TURUN = 5;
  const m = meshRuang(opsi, `ruang-${nama}`);
  for (let i = 1; i < m.position.length; i += 3) m.position[i]! += TURUN;
  const h = pasangMesh(stage, m, tanah);
  return {
    atur(a: { x: number; z: number; y?: number; arah?: number; tampak?: boolean }) {
      h.atur({ ...a, y: (a.y ?? tanah(a.x, a.z)) - TURUN });
    },
  };
}

function pasangMesh(stage: LifeStage, mesh: MeshData, tanah: (x: number, z: number) => number) {
  const h = stage.spawnMesh(mesh, IDENT);
  let tampak = true;
  const m = new Float32Array(16);
  return {
    /** Letak benda: x, z, y (bawaan tanah), arah derajat (0 = depan menghadap +z), miring derajat (rotasi sumbu x lokal). */
    atur(a: { x: number; z: number; y?: number; arah?: number; miring?: number; tampak?: boolean }) {
      const v = a.tampak ?? true;
      if (v !== tampak) { tampak = v; h.setVisible(v); }
      if (!v) return;
      const hd = ((a.arah ?? 0) * Math.PI) / 180, mr = ((a.miring ?? 0) * Math.PI) / 180;
      const c = Math.cos(hd), s = Math.sin(hd), cm = Math.cos(mr), sm = Math.sin(mr);
      // M = T · Ry(hd) · Rx(mr)
      m.set([c, 0, -s, 0, s * sm, cm, c * sm, 0, s * cm, -sm, c * cm, 0, a.x, a.y ?? tanah(a.x, a.z), a.z, 1]);
      h.setMatrix(m);
    },
  };
}
