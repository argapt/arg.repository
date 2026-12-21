// Definisi karakter. Semua memakai base yang sama (rig + part); yang berbeda hanya data.
// Untuk membuat karakter baru: salin salah satu preset, ubah palet / proporsi / pose / daftar part.

/** Palet & part dasar tubuh chibi, dipakai bersama. */
export const BASE_BODY_PARTS = [
  { type: 'head' },
  { type: 'face' },
  { type: 'torso' },
  { type: 'legs' },
  { type: 'hands' },
];

/** Karakter utama: pengelana hutan bertudung ranting, sesuai gambar referensi. */
export const forestWanderer = {
  name: 'Pengelana Hutan',
  seed: 3,
  palette: {
    skin: '#f6d9c2', skinShade: '#d69a86',
    hair: '#24305a', hairShade: '#0d1128',
    cloak: '#c48e48', cloakInner: '#5c3a20',
    shirt: '#efe2c6',
    pants: '#4d4039', shoes: '#33251c',
    gloves: '#161113',
    patch: '#cf5a2b',
    belt: '#5a3820', cord: '#8c7b68', strap: '#7c4a28',
    bag: '#eaa678', bagShade: '#9a5636',
    wood: '#7a4a28', staff: '#8f5d33', staffShade: '#3c2212',
    leaf: '#d2c954', leaf2: '#a3bb4c', bud: '#f39bb3',
    lanternFrame: '#6c4126',
    face: { eyes: 'closed', mouth: 'smile', blush: '#f2878a' },
  },
  proportions: { shoulderWidth: 0.23 },
  pose: {
    body: { x: 0.07 },
    head: { x: 0.1, z: 0.05 },
    armR: { x: -0.6, z: -0.7 },     // memegang tongkat
    armL: { x: -0.15, z: 0.5 },
  },
  parts: [
    ...BASE_BODY_PARTS,
    { type: 'hair', bangs: 7, sweep: 1, bangLength: 0.42, bangWidth: 0.24, hairline: 0.2, fringe: 0.5, fringeTeeth: 7, spikes: 3, spikeSide: 1, sideLockCount: 3, sideLength: 0.66 },
    { type: 'hood', size: 1.26, opening: 0.9, tilt: 0.28, peak: 0.2, rimThickness: 0.05 },
    { type: 'antlers', length: 0.24, radius: 0.03, depth: 2, twigs: 2, leaves: 3, buds: 0.7 },
    { type: 'cloak', hem: 0.12, profile: [[0.13, 0.92], [0.2, 0.84], [0.25, 0.73], [0.31, 0.55], [0.38, 0.32], [0.43, 0.12]], tatterDepth: 0.12, gapTop: 0.2, gapBottom: 1.05 },
    { type: 'sleeves' },
    { type: 'belt', y: 0.5 },
    { type: 'chestTie' },
    { type: 'patch', surface: 'cloak', phi: -0.78, y: 0.34, width: 0.2, height: 0.21, rotation: 0.07, seed: 3 },
    { type: 'patch', surface: 'sleeveL', phi: 1.3, y: -0.1, width: 0.075, height: 0.08, rotation: -0.2, seed: 8 },
    { type: 'strap', from: [-0.72, 0.9], to: [1.12, 0.42] },
    { type: 'bag', size: 0.13 },
    { type: 'staff', hand: 'R', height: 1.95 },
  ],
};

/** Contoh karakter lain dari base yang sama: penyihir kecil bertopi, mata terbuka. */
export const littleWitch = {
  name: 'Penyihir Kecil',
  seed: 12,
  palette: {
    skin: '#f3d2c0',
    hair: '#c96f3b', hairShade: '#6a2d16',
    cloak: '#5d4a8c', cloakInner: '#2c2246',
    hat: '#3f3366',
    shirt: '#f2e7d0',
    pants: '#3a3046', shoes: '#2a1f2a',
    gloves: '#e9d9c0',
    patch: '#7fae6a',
    belt: '#7a4a2a', cord: '#d9c28a', strap: '#8a5a34',
    bag: '#c9a36a', bagShade: '#7a5a34',
    wood: '#6a4a2e', staff: '#7a5434', staffShade: '#33200f',
    leaf: '#9fd0a0', leaf2: '#cfe39a', bud: '#ffd36a',
    lanternFrame: '#3b2c4a',
    face: { eyes: 'open', mouth: 'small', blush: '#f49aa0', eyeColor: '#2a1d3a' },
  },
  proportions: { headRadius: 0.37, armLength: 0.3 },
  pose: {
    body: { x: 0.03 },
    head: { x: 0.04, z: -0.08 },
    armR: { x: -0.55, z: -0.5 },
    armL: { x: -0.5, z: 0.3 },
  },
  parts: [
    ...BASE_BODY_PARTS,
    { type: 'hair', bangs: 6, sweep: -1, bangLength: 0.32, sideLength: 0.82, sideLockCount: 3, backLength: 0.8 },
    { type: 'hat', height: 0.75, brim: 1.6, band: '#d9a441', droop: 0.22 },
    { type: 'cloak', hem: 0.16, tatterDepth: 0.04, teeth: 12, gapTop: 0.35, gapBottom: 0.8, folds: 0.03 },
    { type: 'sleeves', tatterDepth: 0.02 },
    { type: 'belt', y: 0.52 },
    { type: 'chestTie', y: 0.78 },
    { type: 'patch', surface: 'cloak', phi: 2.4, y: 0.4, width: 0.12, height: 0.1 },
    { type: 'strap', from: [0.75, 0.9], to: [-1.1, 0.44] },
    { type: 'bag', size: 0.11 },
    { type: 'lantern', socket: 'handL', position: [0, -0.02, 0.04], size: 0.85, lightColor: '#8fd8ff', intensity: 1.8 },
    { type: 'staff', hand: 'R', height: 1.7, smallLantern: false, lantern: false,
      twigs: [[0.95, [0.3, 1, 0.1], 0.22], [0.9, [-0.6, 0.8, 0.2], 0.16]],
      path: [[0, 0, 0], [0.02, 0.45, 0], [0, 0.9, 0.01], [0.015, 1.3, 0], [0.0, 1.6, 0], [0.03, 1.7, 0]] },
  ],
};

/** Manekin: base polos tanpa pakaian — titik awal untuk karakter baru. */
export const mannequin = {
  name: 'Manekin Dasar',
  seed: 1,
  palette: {
    skin: '#e9d7c4', shirt: '#cdbba6', pants: '#8f8070', shoes: '#5c5046', gloves: '#5c5046',
    face: { eyes: 'closed', mouth: 'flat', blush: '#e8a0a0', blushStrength: 0.3 },
  },
  pose: { armR: { x: 0, z: -0.35 }, armL: { x: 0, z: 0.35 } },
  parts: [...BASE_BODY_PARTS, { type: 'arms' }],
};

export const PRESETS = { forestWanderer, littleWitch, mannequin };
