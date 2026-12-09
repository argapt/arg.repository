// Rowan versi papercraft: tokoh utama serial "Di kota ini" sebagai boneka kertas 3D.
// Desainnya sekarang data (rowan.json) dan bisa diubah di editor (../editor/). Modul ini hanya pembungkus supaya
// adegan lama tetap jalan:
//
//   import { rowanDoll, hidupkanRowan } from './karakter/rowan-kertas.js';
//   const doll = rowanDoll(H);
//   H.popup(null, null, { node: doll, height: 3.1, x, z, scale: 1.4, sway: 0.1 });
//   const UCAP = [[6.00, 6.72, 'rowan'], ...];          // jendela waktu kata dialog (detik)
//   H.onStep((t) => hidupkanRowan(doll, t, UCAP));
//
// Aturan mulut (sama dengan skill di-kota-ini): narasi VO TIDAK menggerakkan mulut; mulut bergerak hanya di dalam
// jendela UCAP milik 'rowan'.
import spek from './rowan.json' with { type: 'json' };
import { bangunBoneka, mulutBuka as buka, hidupkanBoneka } from './boneka.js';

export const ROWAN = spek;
export const rowanDoll = (H, opsi) => bangunBoneka(H, spek, opsi);
export const mulutBuka = (t, UCAP, siapa = 'rowan') => buka(t, UCAP, siapa);
export const hidupkanRowan = (doll, t, UCAP = [], opsi = {}) => hidupkanBoneka(doll, t, UCAP, { siapa: 'rowan', ...opsi });
