// Kota Kecil — kit interior: ruang tertutup (lantai, empat dinding, plafon; dunia luar hanya tampak lewat jendela) dan perabot,
// digambar dengan MeshBuilder littlecity (pola, kelompok tinta, warna) supaya garis tinta, cahaya, dan
// waktu hari sama dengan kota. littlecity sendiri tidak punya interior: rumahnya hanya kulit luar.
//
// Satuan: 1 = satu sel grid, satu lantai rumah = CELL_H 0,8, orang dewasa 0,46, dudukan 0,11, meja 0,2.
// Semua bentuk menghadap +z (ke kamera), dasar di y 0, pusat di x = z = 0.

import { rotationX } from '@/core/mat4';
import { MeshBuilder, PATTERN, type MeshData } from '@/gen/mesh';
import { smoothBall } from '@/gen/soft';

// ───────────────────────────────────────────── ruang ──

export type SisiDinding = 'belakang' | 'kiri' | 'kanan' | 'depan';

export interface Bukaan {
  /** Dinding tempat bukaan. */
  dinding: SisiDinding;
  /** 'jendela' = lubang sungguhan (dunia luar tampak) dengan kusen dan palang; 'pintu' = daun pintu tertutup; 'lorong' = lubang pintu tanpa daun. */
  jenis: 'jendela' | 'pintu' | 'lorong';
  /** Letak pusat di sepanjang dinding, dari tengah dinding (belakang/depan: +x; kiri/kanan: +z). */
  pos?: number;
  lebar?: number;
  /** Jendela: tinggi ambang bawah dan tinggi lubang. Pintu: tinggi lubang. */
  ambang?: number;
  tinggi?: number;
  /** Warna daun pintu. */
  warna?: string;
}

export interface OpsiRuang {
  /** Lebar (x) dan dalam (z) bagian dalam ruang. Bawaan 3 × 2,4. */
  lebar?: number;
  dalam?: number;
  /** Tinggi dinding. Bawaan 1,2 (≈ 2,6× tinggi orang): kamera di dalam tidak melihat ke luar dinding. */
  tinggi?: number;
  /** Warna dinding dalam, warna dinding luar, warna lantai. */
  dinding?: string;
  luar?: string;
  lantai?: string;
  /** 'kayu' (papan), 'ubin', 'polos'. */
  jenisLantai?: 'kayu' | 'ubin' | 'polos';
  /** Motif dinding dalam: 'polos' atau 'garis' (kertas dinding bergaris). */
  motif?: 'polos' | 'garis';
  /** Plint (papan bawah dinding) dan list atas. */
  plint?: string;
  bukaan?: Bukaan[];
  /** Plafon (atap datar). Bawaan ya. */
  plafon?: boolean;
  /** Dinding depan (+z). Bawaan ya: ruang tertutup. `false` = rumah boneka terbuka ke depan. */
  depan?: boolean;
}

const T = 0.05; // tebal dinding

/** Ruang tertutup. Bagian dalam: x ∈ [−lebar/2, lebar/2], z ∈ [−dalam/2, dalam/2], lantai atas di y 0. */
export function meshRuang(o: OpsiRuang, ink: string): MeshData {
  const W = o.lebar ?? 3, D = o.dalam ?? 2.4, H = o.tinggi ?? 1.2, tutup = o.depan ?? true, atap = o.plafon ?? true;
  const x0 = -W / 2, x1 = W / 2, z0 = -D / 2, z1 = D / 2;
  const dalam = o.dinding ?? '#f1e6cf', luar = o.luar ?? '#e9dcc0', plint = o.plint ?? '#fdfaf3';
  const b = new MeshBuilder({ ink });

  // Lantai: pelat setebal 0,06 sampai bawah dinding.
  const jl = o.jenisLantai ?? 'kayu';
  b.setInk('lantai').setColor(o.lantai ?? (jl === 'ubin' ? '#e7e2d6' : '#d2a273'))
    .setPattern(jl === 'kayu' ? PATTERN.planks : jl === 'ubin' ? PATTERN.paving : PATTERN.none);
  b.box([x0 - T, -0.06, z0 - T], [x1 + T, 0, z1 + (tutup ? T : 0)]);

  // Dinding sebagai pita di sepanjang u, dengan bukaan dipotong. f(u0,u1,y0,y1) membuat kotak dinding.
  const pita = (sisi: SisiDinding, panjang: number, kotak: (u0: number, u1: number, y0: number, y1: number) => void) => {
    const bk = (o.bukaan ?? []).filter((q) => q.dinding === sisi).map((q) => {
      const lebar = q.lebar ?? (q.jenis === 'jendela' ? 0.5 : 0.36);
      const ambang = q.jenis === 'jendela' ? q.ambang ?? 0.3 : 0;
      const tinggi = q.tinggi ?? (q.jenis === 'jendela' ? 0.45 : 0.62);
      return { q, a: (q.pos ?? 0) - lebar / 2, b: (q.pos ?? 0) + lebar / 2, y0: ambang, y1: ambang + tinggi };
    }).sort((p, q) => p.a - q.a);
    let u = -panjang / 2;
    for (const k of bk) {
      if (k.a > u) kotak(u, k.a, 0, H);
      if (k.y0 > 0) kotak(k.a, k.b, 0, k.y0);
      if (k.y1 < H) kotak(k.a, k.b, k.y1, H);
      u = k.b;
    }
    if (u < panjang / 2) kotak(u, panjang / 2, 0, H);
    return bk;
  };

  // Kotak dinding: muka dalam berwarna `dalam` (motif), sisanya `luar`. Dibuat dari dua kotak tipis supaya warnanya beda.
  const pola = o.motif === 'garis' ? PATTERN.stripes : PATTERN.plaster;
  const dindingKotak = (min: [number, number, number], max: [number, number, number], dalamSisi: 'n' | 's' | 'e' | 'w') => {
    const e = 0.012;
    const m1: [number, number, number] = [...min], m2: [number, number, number] = [...max];
    // lapisan dalam setebal e di sisi dalam
    const l1: [number, number, number] = [...min], l2: [number, number, number] = [...max];
    if (dalamSisi === 's') { m2[2] -= e; l1[2] = max[2] - e; }
    if (dalamSisi === 'n') { m1[2] += e; l2[2] = min[2] + e; }
    if (dalamSisi === 'e') { m2[0] -= e; l1[0] = max[0] - e; }
    if (dalamSisi === 'w') { m1[0] += e; l2[0] = min[0] + e; }
    b.setInk('luar').setColor(luar).setPattern(PATTERN.plaster);
    b.box(m1, m2, { skip: [dalamSisi] });
    b.setInk('dinding').setColor(dalam).setPattern(pola);
    b.box(l1, l2, { skip: [({ s: 'n', n: 's', e: 'w', w: 'e' } as const)[dalamSisi]] });
  };

  const bkBelakang = pita('belakang', W + 2 * T, (u0, u1, y0, y1) => dindingKotak([u0, y0, z0 - T], [u1, y1, z0], 's'));
  const bkKiri = pita('kiri', D, (u0, u1, y0, y1) => dindingKotak([x0 - T, y0, u0], [x0, y1, u1], 'e'));
  const bkKanan = pita('kanan', D, (u0, u1, y0, y1) => dindingKotak([x1, y0, u0], [x1 + T, y1, u1], 'w'));
  const bkDepan = tutup ? pita('depan', W + 2 * T, (u0, u1, y0, y1) => dindingKotak([u0, y0, z1], [u1, y1, z1 + T], 'n')) : [];

  // Plint dan list atas di muka dalam.
  b.setInk('plint').setColor(plint).setPattern(PATTERN.none);
  const plintSeg = (bk: { a: number; b: number; y0: number }[], panjang: number, f: (u0: number, u1: number) => void) => {
    let u = -panjang / 2;
    for (const k of bk) { if (k.y0 <= 0.001) { if (k.a > u) f(u, k.a); u = k.b; } }
    if (u < panjang / 2) f(u, panjang / 2);
  };
  plintSeg(bkBelakang, W, (u0, u1) => b.box([u0, 0, z0], [u1, 0.035, z0 + 0.008]));
  plintSeg(bkKiri, D, (u0, u1) => b.box([x0, 0, u0], [x0 + 0.008, 0.035, u1]));
  plintSeg(bkKanan, D, (u0, u1) => b.box([x1 - 0.008, 0, u0], [x1, 0.035, u1]));
  if (tutup) plintSeg(bkDepan, W, (u0, u1) => b.box([u0, 0, z1 - 0.008], [u1, 0.035, z1]));
  // List atas di muka dalam (pertemuan dinding dan plafon).
  b.box([x0, H - 0.03, z0], [x1, H, z0 + 0.01]);
  b.box([x0, H - 0.03, z0], [x0 + 0.01, H, z1]);
  b.box([x1 - 0.01, H - 0.03, z0], [x1, H, z1]);
  if (tutup) b.box([x0, H - 0.03, z1 - 0.01], [x1, H, z1]);
  if (!atap) {
    // Tanpa plafon: tutup ujung atas dinding dengan list putih seperti potongan rumah boneka.
    b.box([x0 - T, H, z0 - T], [x1 + T, H + 0.012, z0]);
    b.box([x0 - T, H, z0], [x0, H + 0.012, z1]);
    b.box([x1, H, z0], [x1 + T, H + 0.012, z1]);
    if (tutup) b.box([x0 - T, H, z1], [x1 + T, H + 0.012, z1 + T]);
  }

  // Kusen, palang jendela, daun pintu.
  const kusen = (sisi: SisiDinding, k: { q: Bukaan; a: number; b: number; y0: number; y1: number }) => {
    // Koordinat lokal dinding: u sepanjang dinding, n tegak lurus ke dalam ruang (0 = muka dalam).
    const kot = (u0: number, u1: number, y0: number, y1: number, n0: number, n1: number) => {
      if (sisi === 'belakang') b.box([u0, y0, z0 + n0], [u1, y1, z0 + n1]);
      else if (sisi === 'kiri') b.box([x0 + n0, y0, u0], [x0 + n1, y1, u1]);
      else if (sisi === 'depan') b.box([u0, y0, z1 - n1], [u1, y1, z1 - n0]);
      else b.box([x1 - n1, y0, u0], [x1 - n0, y1, u1]);
    };
    const f = 0.022;
    b.setInk('kusen').setColor(plint).setPattern(PATTERN.none);
    kot(k.a - f, k.a, 0 + (k.y0 > 0 ? k.y0 - f : 0), k.y1 + f, -T - 0.004, 0.012);
    kot(k.b, k.b + f, 0 + (k.y0 > 0 ? k.y0 - f : 0), k.y1 + f, -T - 0.004, 0.012);
    kot(k.a, k.b, k.y1, k.y1 + f, -T - 0.004, 0.012);
    if (k.q.jenis === 'jendela') {
      kot(k.a - f, k.b + f, k.y0 - f, k.y0, -T - 0.004, 0.03); // ambang menonjol ke dalam
      const um = (k.a + k.b) / 2, ym = (k.y0 + k.y1) / 2, p = 0.008;
      kot(um - p, um + p, k.y0, k.y1, -T / 2 - 0.006, -T / 2 + 0.006);
      kot(k.a, k.b, ym - p, ym + p, -T / 2 - 0.006, -T / 2 + 0.006);
    } else if (k.q.jenis === 'pintu') {
      b.setInk('pintu').setColor(k.q.warna ?? '#a8724a').setPattern(PATTERN.planksAcross);
      kot(k.a, k.b, 0, k.y1, -T / 2 - 0.01, -T / 2 + 0.01);
      b.setInk('gagang').setColor('#d9b64a').setPattern(PATTERN.none);
      const ug = k.b - 0.05;
      kot(ug - 0.012, ug + 0.012, 0.27, 0.295, -T / 2 + 0.01, -T / 2 + 0.03);
    }
  };
  bkBelakang.forEach((k) => kusen('belakang', k));
  bkKiri.forEach((k) => kusen('kiri', k));
  bkKanan.forEach((k) => kusen('kanan', k));
  bkDepan.forEach((k) => kusen('depan', k));

  if (atap) {
    b.setInk('plafon').setColor('#f7f2e8').setPattern(PATTERN.none);
    b.box([x0 - T, H, z0 - T], [x1 + T, H + 0.05, z1 + (tutup ? T : 0)]);
  }
  return b.build();
}

// ───────────────────────────────────────────── perabot ──

export const JENIS_PERABOT = [
  'kasur', 'nakas', 'lampu-meja', 'lampu-berdiri', 'lampu-plafon', 'kursi', 'meja-makan', 'sofa', 'lemari', 'rak', 'bingkai',
  'tirai', 'karpet', 'selimut', 'meja-kerja', 'jam', 'tv', 'kulkas', 'dapur', 'tanaman', 'cermin',
] as const;
export type JenisPerabot = (typeof JENIS_PERABOT)[number];

const KAYU = '#b07a4f', KAYU_GELAP = '#8a5a3a';

/** Perabot menghadap +z, dasar di y 0. `warna` mengganti warna utama (selimut, kain, taplak, gambar). */
export function meshPerabot(jenis: JenisPerabot, ink: string, warna?: string): MeshData {
  const b = new MeshBuilder({ ink });
  const kaki = (pts: [number, number][], h: number, r = 0.012) => { for (const [x, z] of pts) b.box([x - r, 0, z - r], [x + r, h, z + r]); };
  const kayu = (c = KAYU, g = 'kayu') => b.setInk(g).setColor(c).setPattern(PATTERN.planks);
  const kain = (c: string, g = 'kain') => b.setInk(g).setColor(c).setPattern(PATTERN.cloth);
  const polos = (c: string, g: string) => b.setInk(g).setColor(c).setPattern(PATTERN.none);
  const nyala = (c: string, g = 'nyala') => b.setInk(g).setColor(c).setPattern(PATTERN.glow);

  switch (jenis) {
    case 'kasur': {
      // Ranjang rumah 0,36 × 0,64 (kepala di −z), kasur atas y 0,15, selimut menutup dua pertiga ke kaki.
      kayu(KAYU_GELAP);
      kaki([[-0.17, -0.31], [0.17, -0.31], [-0.17, 0.31], [0.17, 0.31]], 0.07);
      b.box([-0.185, 0.05, -0.33], [0.185, 0.09, 0.33]);
      b.box([-0.185, 0.05, -0.35], [0.185, 0.3, -0.32]);
      b.box([-0.185, 0.05, 0.32], [0.185, 0.16, 0.34]);
      polos('#fbf8f1', 'kasur');
      b.box([-0.17, 0.09, -0.32], [0.17, 0.14, 0.32]);
      kain(warna ?? '#6f8fc9', 'selimut');
      b.box([-0.178, 0.1, -0.08], [0.178, 0.15, 0.322]);
      b.box([-0.178, 0.15, -0.08], [0.178, 0.152, -0.03]);
      polos('#ffffff', 'bantal');
      b.box([-0.12, 0.14, -0.31], [0.12, 0.175, -0.2]);
      break;
    }
    case 'nakas': {
      // Meja samping ranjang: 0,16 × 0,16 × 0,14, laci dengan kenop. Atas di y 0,16.
      kayu(warna ?? KAYU);
      b.box([-0.08, 0, -0.07], [0.08, 0.16, 0.07]);
      polos(KAYU_GELAP, 'laci');
      b.box([-0.065, 0.09, 0.07], [0.065, 0.14, 0.076]);
      polos('#d9b64a', 'kenop');
      b.box([-0.008, 0.11, 0.076], [0.008, 0.12, 0.084]);
      break;
    }
    case 'lampu-meja': {
      // Lampu meja kecil (letakkan di atas nakas/meja, y = tinggi daun meja). Kap menyala.
      polos('#5b4a3e', 'kaki-lampu');
      b.box([-0.03, 0, -0.03], [0.03, 0.012, 0.03]);
      b.box([-0.006, 0.012, -0.006], [0.006, 0.09, 0.006]);
      nyala(warna ?? '#ffe3a1');
      b.lathe([[0.045, 0.07], [0.028, 0.13], [0, 0.13]], { segments: 12 });
      break;
    }
    case 'lampu-berdiri': {
      polos('#4a4038', 'kaki-lampu');
      b.lathe([[0.06, 0], [0.06, 0.012], [0, 0.012]], { segments: 12 });
      b.box([-0.007, 0.012, -0.007], [0.007, 0.48, 0.007]);
      nyala(warna ?? '#ffe3a1');
      b.lathe([[0.075, 0.44], [0.045, 0.54], [0, 0.54]], { segments: 14 });
      break;
    }
    case 'lampu-plafon': {
      // Lampu gantung (pasang y = lantai): kabel dari plafon 1,2 turun ke kap di y 0,86, bola menyala di y 0,855.
      polos('#2b2b33', 'kabel');
      b.box([-0.004, 0.9, -0.004], [0.004, 1.2, 0.004]);
      polos('#3f4a3f', 'kap');
      b.lathe([[0.07, 0.86], [0.02, 0.91], [0, 0.91]], { segments: 14 });
      nyala(warna ?? '#ffe9b0');
      smoothBall(b, 0, 0.855, 0, 0.026, 0.026, 0.026, 10, 6);
      break;
    }
    case 'kursi': {
      // Kursi makan: dudukan 0,11, sandaran di −z sampai 0,27. Penduduk duduk menghadap +z.
      kayu(warna ?? KAYU);
      kaki([[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]], 0.1, 0.009);
      b.box([-0.075, 0.095, -0.075], [0.075, 0.115, 0.075]);
      b.box([-0.075, 0.115, -0.077], [-0.058, 0.27, -0.06]);
      b.box([0.058, 0.115, -0.077], [0.075, 0.27, -0.06]);
      b.box([-0.075, 0.2, -0.077], [0.075, 0.26, -0.062]);
      break;
    }
    case 'meja-makan': {
      // Meja makan 0,56 × 0,36, daun meja 0,19–0,21, taplak (warna), dua piring dan cangkir.
      kayu(KAYU);
      kaki([[-0.25, -0.15], [0.25, -0.15], [-0.25, 0.15], [0.25, 0.15]], 0.19, 0.012);
      b.box([-0.28, 0.19, -0.18], [0.28, 0.21, 0.18]);
      kain(warna ?? '#f3ede0', 'taplak');
      b.box([-0.2, 0.21, -0.185], [0.2, 0.213, 0.185]);
      b.box([-0.2, 0.15, 0.18], [0.2, 0.213, 0.185]);
      b.box([-0.2, 0.15, -0.185], [0.2, 0.213, -0.18]);
      polos('#ffffff', 'piring');
      b.box([-0.05, 0.213, -0.15], [0.05, 0.22, -0.07]);
      b.box([-0.05, 0.213, 0.07], [0.05, 0.22, 0.15]);
      polos('#c0392b', 'cangkir');
      b.box([0.1, 0.213, -0.03], [0.13, 0.25, 0.0]);
      polos('#e8c25a', 'roti');
      b.box([-0.03, 0.213, -0.02], [0.03, 0.235, 0.03]);
      break;
    }
    case 'sofa': {
      // Sofa dua dudukan 0,6 lebar, dudukan 0,11, sandaran 0,26, lengan 0,17.
      kain(warna ?? '#c77b5a', 'sofa');
      b.box([-0.3, 0.02, -0.14], [0.3, 0.11, 0.14]);
      b.box([-0.3, 0.02, -0.14], [0.3, 0.26, -0.07]);
      b.box([-0.34, 0.02, -0.14], [-0.3, 0.17, 0.14]);
      b.box([0.3, 0.02, -0.14], [0.34, 0.17, 0.14]);
      kain('#f2e1b8', 'bantal-sofa');
      b.box([-0.25, 0.11, -0.07], [-0.13, 0.2, -0.04]);
      kayu(KAYU_GELAP);
      kaki([[-0.31, -0.12], [0.31, -0.12], [-0.31, 0.12], [0.31, 0.12]], 0.02, 0.01);
      break;
    }
    case 'lemari': {
      // Lemari pakaian 0,38 × 0,64 × 0,2, dua pintu.
      kayu(warna ?? KAYU);
      b.box([-0.19, 0, -0.1], [0.19, 0.64, 0.1]);
      polos(KAYU_GELAP, 'celah');
      b.box([-0.003, 0.03, 0.1], [0.003, 0.61, 0.104]);
      b.box([-0.18, 0.6, 0.1], [0.18, 0.605, 0.104]);
      polos('#d9b64a', 'kenop');
      b.box([-0.03, 0.3, 0.104], [-0.018, 0.33, 0.112]);
      b.box([0.018, 0.3, 0.104], [0.03, 0.33, 0.112]);
      break;
    }
    case 'rak': {
      // Rak buku 0,4 × 0,56 × 0,12, empat tingkat penuh buku berwarna.
      kayu(warna ?? KAYU_GELAP);
      b.box([-0.2, 0, -0.06], [0.2, 0.56, -0.05]);
      b.box([-0.2, 0, -0.06], [-0.185, 0.56, 0.06]);
      b.box([0.185, 0, -0.06], [0.2, 0.56, 0.06]);
      for (const y of [0, 0.135, 0.27, 0.405, 0.545]) b.box([-0.185, y, -0.05], [0.185, y + 0.015, 0.06]);
      const warnaBuku = ['#c0392b', '#2f6fa8', '#e2b23c', '#3b8a5a', '#7a4b8c', '#e07b39', '#f3ede0'];
      let n = 0;
      for (const y of [0.015, 0.15, 0.285, 0.42]) {
        let x = -0.18;
        while (x < 0.17) {
          const w = 0.018 + ((n * 7) % 5) * 0.004, h = 0.08 + ((n * 3) % 4) * 0.012;
          if (x + w > 0.18) break;
          polos(warnaBuku[n % warnaBuku.length]!, 'buku' + (n % 2));
          b.box([x, y, -0.045], [x + w, y + h, 0.045]);
          x += w + 0.002; n++;
          if (n % 9 === 0) x += 0.03;
        }
      }
      break;
    }
    case 'bingkai': {
      // Gambar berbingkai di dinding (tempel ke muka dalam dinding): 0,2 × 0,15, pusat di y 0, tebal 0,012.
      kayu(KAYU_GELAP, 'bingkai');
      b.box([-0.1, -0.075, 0], [0.1, 0.075, 0.012]);
      polos('#f6efd9', 'kertas');
      b.box([-0.085, -0.06, 0.012], [0.085, 0.06, 0.015]);
      polos(warna ?? '#86b6e0', 'gambar');
      b.box([-0.07, -0.045, 0.015], [0.07, 0.045, 0.018]);
      polos('#88c26b', 'bukit');
      b.box([-0.07, -0.045, 0.018], [0.07, -0.015, 0.02]);
      break;
    }
    case 'cermin': {
      kayu(warna ?? KAYU, 'bingkai');
      b.box([-0.07, -0.12, 0], [0.07, 0.12, 0.012]);
      b.setInk('kaca').setColor('#cfe3ef').setPattern(PATTERN.glass);
      b.box([-0.055, -0.105, 0.012], [0.055, 0.105, 0.016]);
      break;
    }
    case 'tirai': {
      // Tirai sepasang untuk jendela selebar 0,5 setinggi 0,45 (tempel di muka dalam dinding, pusat di tengah jendela, y 0 = ambang).
      polos('#6b5a4c', 'batang');
      b.box([-0.33, 0.5, 0.02], [0.33, 0.51, 0.03]);
      kain(warna ?? '#e6a7a0', 'tirai');
      for (const s of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const x = s * (0.24 + i * 0.022), d = i % 2 ? 0.035 : 0.022;
          b.box([x - 0.012, -0.05, 0.01], [x + 0.012, 0.5, d]);
        }
      }
      break;
    }
    case 'selimut': {
      // Selimut untuk tokoh berbaring di kasur: lembar 0,38 × 0,4 dengan sisi menjuntai; pasang di y = kasur (0,15) di atas
      // badan, pusat di pinggang. Atas lembar di y 0,075, juntai sampai y −0,05.
      kain(warna ?? '#6f8fc9', 'selimut');
      b.box([-0.19, 0.05, -0.2], [0.19, 0.075, 0.2]);
      b.box([-0.2, -0.05, -0.2], [-0.18, 0.07, 0.2]);
      b.box([0.18, -0.05, -0.2], [0.2, 0.07, 0.2]);
      b.box([-0.2, -0.05, 0.19], [0.2, 0.07, 0.21]);
      polos('#fbf8f1', 'lipatan');
      b.box([-0.19, 0.05, -0.23], [0.19, 0.08, -0.2]);
      break;
    }
    case 'karpet': {
      // Karpet 0,7 × 0,46 setebal 0,006, pinggir warna gelap.
      polos('#7d4e3c', 'karpet-tepi');
      b.box([-0.35, 0, -0.23], [0.35, 0.005, 0.23]);
      kain(warna ?? '#d9a35b', 'karpet');
      b.box([-0.31, 0.005, -0.19], [0.31, 0.007, 0.19]);
      break;
    }
    case 'meja-kerja': {
      // Meja kerja 0,46 × 0,22, daun 0,2, laci di kanan, laptop terbuka dan kertas.
      kayu(warna ?? KAYU);
      b.box([-0.23, 0.185, -0.11], [0.23, 0.205, 0.11]);
      kaki([[-0.215, -0.095], [-0.215, 0.095]], 0.185, 0.01);
      b.box([0.1, 0, -0.1], [0.22, 0.185, 0.1]);
      polos(KAYU_GELAP, 'laci');
      b.box([0.11, 0.12, 0.1], [0.21, 0.17, 0.104]);
      b.box([0.11, 0.05, 0.1], [0.21, 0.1, 0.104]);
      polos('#5d6473', 'laptop');
      b.box([-0.1, 0.205, -0.02], [0.04, 0.21, 0.07]);
      b.box([-0.1, 0.21, -0.03], [0.04, 0.3, -0.02]);
      nyala('#bfe1ff', 'layar');
      b.box([-0.09, 0.218, -0.02], [0.03, 0.292, -0.017]);
      polos('#ffffff', 'kertas');
      b.box([0.07, 0.205, -0.06], [0.17, 0.208, 0.05]);
      break;
    }
    case 'jam': {
      // Jam dinding bulat (tempel dinding, pusat y 0).
      polos('#fdfaf3', 'jam');
      b.at(rotationX(Math.PI / 2), () => b.lathe([[0.055, 0], [0.055, 0.014], [0, 0.014]], { segments: 16 }));
      polos('#3a2f2a', 'jarum');
      b.box([-0.003, -0.003, 0.014], [0.003, 0.04, 0.018]);
      b.box([-0.003, -0.003, 0.014], [0.03, 0.003, 0.018]);
      break;
    }
    case 'tv': {
      // Televisi di atas lemari rendah 0,5 × 0,14. Layar gelap (warna = layar menyala bila diisi).
      kayu(KAYU_GELAP);
      b.box([-0.25, 0, -0.08], [0.25, 0.14, 0.08]);
      polos('#2b2b33', 'tv');
      b.box([-0.02, 0.14, -0.03], [0.02, 0.16, 0.0]);
      b.box([-0.18, 0.16, -0.03], [0.18, 0.37, -0.01]);
      if (warna) nyala(warna, 'layar'); else polos('#3d4654', 'layar');
      b.box([-0.165, 0.175, -0.01], [0.165, 0.355, -0.006]);
      break;
    }
    case 'kulkas': {
      polos(warna ?? '#e9eef2', 'kulkas');
      b.box([-0.12, 0, -0.11], [0.12, 0.58, 0.11]);
      polos('#b9c3cc', 'celah');
      b.box([-0.12, 0.38, 0.11], [0.12, 0.385, 0.114]);
      polos('#8d8e99', 'gagang');
      b.box([0.08, 0.42, 0.11], [0.095, 0.52, 0.125]);
      b.box([0.08, 0.2, 0.11], [0.095, 0.34, 0.125]);
      break;
    }
    case 'dapur': {
      // Meja dapur 0,7 × 0,22 setinggi 0,22: kompor di kiri, bak cuci di kanan, lemari bawah.
      kayu(warna ?? '#f3ede0', 'lemari-dapur');
      b.box([-0.35, 0, -0.11], [0.35, 0.21, 0.11]);
      polos(KAYU_GELAP, 'celah');
      for (const x of [-0.175, 0, 0.175]) b.box([x - 0.003, 0.02, 0.11], [x + 0.003, 0.19, 0.114]);
      polos('#cfc6b6', 'daun-dapur');
      b.box([-0.36, 0.21, -0.12], [0.36, 0.23, 0.12]);
      polos('#2b2b33', 'kompor');
      b.box([-0.3, 0.23, -0.08], [-0.1, 0.236, 0.08]);
      polos('#8d8e99', 'panci');
      b.lathe([[0.04, 0.236], [0.04, 0.28], [0, 0.28]], { segments: 12 });
      polos('#b9c3cc', 'bak');
      b.box([0.08, 0.23, -0.07], [0.28, 0.234, 0.07]);
      b.box([0.17, 0.234, -0.09], [0.19, 0.3, -0.07]);
      break;
    }
    case 'tanaman': {
      polos('#c0654a', 'pot');
      b.lathe([[0.04, 0], [0.05, 0.08], [0, 0.08]], { segments: 12 });
      b.setInk('daun').setColor(warna ?? '#6fab62').setPattern(PATTERN.leaves);
      smoothBall(b, 0, 0.15, 0, 0.07, 0.08, 0.07, 10, 6);
      break;
    }
  }
  return b.build();
}
