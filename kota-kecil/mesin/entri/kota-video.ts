// Kota Kecil — entri bundle video di atas mesin littlecity.io (MIT, Derek Yao).
// Dirakit oleh ../siapkan.sh ke dalam salinan littlecity dan di-bundle menjadi
// satu skrip klasik (IIFE) `kota-kecil.js` yang membuat `window.KOTA`, supaya
// halaman proyek bisa dibuka lewat file:// oleh render_mp4.py (sulap-motion).
//
// Prinsip: waktu kota DETERMINISTIK. stage.seek(t) mensimulasikan hidup kota
// dari detik 0 dengan langkah tetap 1/FPS_SIM, jadi frame detik t selalu sama
// berapa pun urutan seek-nya (mundur = bangun ulang hidup dari awal).

import { createLife } from '@/life/runtime';
import { createSignals, partPhases, type TownSignals } from '@/life/signals';
import { applyCalendar } from '@/life/season';
import type { LifeRuntime } from '@/life/api';
import { createTownView } from '@/render/index';
import type { EyePose, TownView } from '@/render/api';
import { resolveDressing, resolveShape } from '@/resolve/index';
import { buildScenario, scenario, scenarioResolveOptions, type TownBuilder, type SeasonOfYear, type WeatherOfDay } from '@/scenario';
import { CHARACTERS, CHARACTER_NAMES, type Character } from '@/townmaker/character';
import { planTown } from '@/townmaker/index';
import { generateTerrain } from '@/terrain/terrain';
import { CELL_H, columnIndex, keyX, keyZ, type CellKey } from '@/core/grid';
import { buatBenda, buatRuang, buatTokoh, WAJAH, ROWAN_WARNA, type DefTokoh, type JenisBenda } from './tokoh';
import { JENIS_PERABOT, type OpsiRuang } from './interior';
import type { TerrainBuilder } from '@/scenario/builder';

type Waktu = 'day' | 'dusk' | 'night' | 'dawn' | number;

export interface OpsiKota {
  /** Buang domba dan ayam (mereka masuk ke ruang interior dan bidikan). */
  tanpaHewan?: boolean;
  /** Kotak sel [x0, z0, x1, z1] yang dikosongkan dari hiasan tanah: alas ruang interior. */
  kosongkan?: [number, number, number, number][];
  canvas: HTMLCanvasElement;
  /** Ukuran CSS panggung (px). */
  W: number;
  H: number;
  /** Skala piksel kanvas (render cepat ?rs=0.667). Bawaan 1. */
  skala?: number;
  /** Super-sampling (1 = mati, 1.5, 2). Bawaan littlecity: 2 bila skala < 1,5 (mahal: 4× piksel). */
  ss?: number;
  /** Garis tinta: 'full' (tajam) atau 'half' (setengah resolusi, lebih murah, lebih lembut). */
  tinta?: 'full' | 'half';
  seed: number;
  /** 'tumbuh' = kota utuh dari generator littlecity (Grow a town); fungsi = susun sendiri. */
  kota: 'tumbuh' | ((b: TownBuilder) => void);
  /** Untuk 'tumbuh': watak kota (harbour, marble, castle, market, river, farming, hill, gardens). */
  watak?: Character;
  /** Medan untuk kota susunan sendiri: 'flat' (bawaan) atau 'generated' (pulau seed). */
  medan?: 'flat' | 'generated' | ((t: TerrainBuilder) => void);
  musim?: SeasonOfYear;
  cuaca?: WeatherOfDay;
  /** Langkah simulasi per detik (bawaan 24). */
  fpsSim?: number;
  /** Detik hidup kota sebelum t=0 (warga sudah berjalan-jalan). Bawaan 20. */
  pemanasan?: number;
  /** Waktu hari per detik video: 'day' | 'dusk' | 'night' | 'dawn' | fase 0..1. Bawaan selalu 'day'. */
  jadwalWaktu?: (t: number) => Waktu;
}

export interface Distrik { nama: string; x: number; z: number; tinggi: number }

function setWaktu(s: TownSignals, w: Waktu): void {
  if (typeof w !== 'number') { s.hold(w); return; }
  const phases = partPhases();
  s.hold((['day', 'dusk', 'night', 'dawn'] as const).find((p) => w < phases[p].end) ?? 'dawn');
  s.setPhase(w);
}

export function buatKota(o: OpsiKota) {
  const fps = o.fpsSim ?? 24;
  const pemanasan = o.pemanasan ?? 20;
  const musim = o.musim ?? 'summer';
  const cuaca = o.cuaca ?? 'clear';

  // 1. Dunia: kota tumbuh dari generator, atau susunan sendiri.
  let distrik: Distrik[] = [];
  let infoWatak = '';
  let scn;
  if (o.kota === 'tumbuh') {
    const terrain = generateTerrain(o.seed, 2);
    const plan = planTown(terrain, o.seed, o.watak ? { character: o.watak } : {});
    const tinggi = (x: number, z: number) => terrain.height[columnIndex(Math.round(x), Math.round(z))] ?? 1;
    distrik = plan.districts.map((d) => ({ nama: d.name, x: d.x, z: d.z, tinggi: tinggi(d.x, d.z) }));
    if (plan.square) distrik.unshift({ nama: 'alun-alun', x: plan.square.x, z: plan.square.z, tinggi: plan.square.h });
    infoWatak = `${CHARACTER_NAMES[plan.character]} + ${CHARACTER_NAMES[plan.secondary]}`;
    scn = scenario({ name: 'kota-kecil', seed: o.seed, terrain: 'generated', terrainGen: 2, build(b) { for (const e of plan.edits) b.edit(e); }, cameras: [] });
  } else {
    const susun = o.kota;
    scn = scenario({ name: 'kota-kecil', seed: o.seed, terrain: o.medan ?? 'flat', terrainGen: 2, build: susun, cameras: [] });
  }
  const built = buildScenario(scn);
  const ropts = scenarioResolveOptions(scn);
  const shape = resolveShape(built.world, built.terrain, ropts);
  const dressing0 = resolveDressing(shape, ropts);
  // Tanpa hewan: domba dan ayam berkeliaran ke padang mana pun (juga ke dalam ruang interior); buang bila diminta.
  // Kosongkan: kotak [x0, z0, x1, z1] (sel, inklusif) tempat ruang interior berdiri; hiasan tanah (bunga, rumput, batu) di dalamnya dibuang.
  const diKosong = (at: { cell?: CellKey } | null | undefined) => !!o.kosongkan && !!at && typeof at === 'object' && 'cell' in at && at.cell !== undefined &&
    o.kosongkan.some(([x0, z0, x1, z1]) => { const x = keyX(at.cell!), z = keyZ(at.cell!); return x >= x0 && x <= x1 && z >= z0 && z <= z1; });
  const dressing = {
    ...dressing0,
    props: dressing0.props.filter((p) => !diKosong(p.at as { cell?: CellKey })),
    actors: dressing0.actors.filter((a) => !(o.tanpaHewan && (a.type === 'sheep' || a.type === 'chicken')) && !diKosong(a.at as { cell?: CellKey })),
  };

  // 2. Tampilan.
  const view: TownView = createTownView(o.canvas, { preserveDrawingBuffer: true, pixelRatio: o.skala ?? 1, ink: o.tinta ?? 'full', ...(o.ss ? { superSample: o.ss } : {}) });
  view.resize(o.W, o.H);
  view.setTown(shape, dressing);

  // 3. Hidup kota, deterministik.
  let signals!: TownSignals;
  let life!: LifeRuntime;
  let langkah = 0; // langkah simulasi yang sudah dijalankan sejak awal (termasuk pemanasan)
  const jadwal = o.jadwalWaktu ?? (() => 'day' as Waktu);
  let waktu: Waktu = jadwal(-pemanasan);
  const mulai = () => {
    waktu = jadwal(-pemanasan);
    life?.dispose();
    signals = createSignals(o.seed);
    life = createLife(view.stage, signals);
    life.sync({ shape, dressing });
    setWaktu(signals, waktu);
    applyCalendar(signals, musim, cuaca, true);
    langkah = 0;
  };
  mulai();
  const majuKe = (n: number) => {
    if (n < langkah) mulai();
    while (langkah < n) {
      // Waktu hari ikut jadwal pada detik simulasi ini: hasilnya sama ke arah mana pun seek bergerak.
      const w = jadwal(langkah / fps - pemanasan);
      if (w !== waktu) { waktu = w; setWaktu(signals, w); }
      life.update(signals.advance(1 / fps));
      langkah++;
    }
    const w = jadwal(langkah / fps - pemanasan);
    if (w !== waktu) { waktu = w; setWaktu(signals, w); }
  };

  const tanah = (x: number, z: number): number => {
    const h = built.terrain.height[columnIndex(Math.floor(x), Math.floor(z))] ?? 1;
    return Math.max(h, 0) * CELL_H;
  };

  return {
    distrik,
    /** Tinggi permukaan tanah di (x, z), satuan dunia. */
    tanah,
    /** Tokoh yang diarahkan per frame (Rowan atau warga pilihan); panggil .atur({...}) di render(t) sebelum seek(t). */
    tokoh(def: DefTokoh) { return buatTokoh(view.stage, def, tanah); },
    /** Properti cerita: 'ranjang', 'mesin', 'papan', 'lampu' (warna opsional). */
    benda(jenis: JenisBenda, nama: string, warna?: string) { return buatBenda(view.stage, jenis, nama, tanah, warna); },
    /** Ruang interior rumah boneka (lantai + 3 dinding, terbuka ke +z; arah memutar). Lihat entri/interior.ts. */
    ruang(nama: string, opsi: OpsiRuang = {}) { return buatRuang(view.stage, nama, opsi, tanah); },
    watak: infoWatak,
    view,
    /** Kamera perspektif (satuan dunia: x,z = kolom grid, y = level×0,8). */
    mata(p: EyePose) { view.setEyeCamera(p); },
    /** Hidup kota ke detik t (deterministik), lalu gambar. */
    seek(t: number) {
      majuKe(Math.round((pemanasan + Math.max(0, t)) * fps));
      view.render(signals);
    },
    /** true bila shader sudah siap (frame pertama). */
    siap() { return view.started?.() !== false && view.pending() === 0; },
    resize(W: number, H: number) { view.resize(W, H); },
    stats() { return view.stats(); },
  };
}

declare global { interface Window { KOTA: unknown } }
window.KOTA = { buatKota, WATAK: CHARACTERS, WAJAH, ROWAN_WARNA, PERABOT: JENIS_PERABOT };
