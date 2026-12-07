// Rowan versi potongan gambar: lembar karakter kain-kertas (aset/rowan-lembar.png) dipotong menjadi PNG
// (alat/potong-lembar.py) lalu dirakit menjadi boneka 3D bersendi (boneka-gambar.js, tata letak di rowan-gambar.json).
//
//   import { rowanGambar, hidupkanRowanGambar } from './karakter/rowan-gambar.js';
//   const doll = rowanGambar(H);
//   H.popup(null, null, { node: doll, height: 3.8, x, z, sway: 0.1 });
//   H.onStep((t) => hidupkanRowanGambar(doll, t, UCAP));
import spek from './rowan-gambar.json' with { type: 'json' };
import spek2 from './rowan-gambar-2.json' with { type: 'json' };
import { bonekaGambar } from './boneka-gambar.js';
import { hidupkanBoneka } from './boneka.js';

export const ROWAN_GAMBAR = spek;
export const ROWAN_GAMBAR_2 = spek2;
export const rowanGambar = (H, opsi) => bonekaGambar(H, spek, opsi);
// lembar 2 (kertas lipat): badan dari rowan-lembar-2.png, mata dan mulut tetap dari lembar 1
export const rowanGambar2 = (H, opsi) => bonekaGambar(H, spek2, opsi);
export const hidupkanRowanGambar = (doll, t, UCAP = [], opsi = {}) => hidupkanBoneka(doll, t, UCAP, { siapa: 'rowan', ...opsi });
