// Boneka kertas dari POTONGAN GAMBAR (PNG transparan hasil alat/potong-lembar.py), bukan dari bentuk vektor.
// Setiap potongan menjadi satu kartu kertas (imageCard) yang digantung di sebuah sendi: leher, bahu, siku, pinggul,
// lutut. Tata letak ditulis dalam piksel lembar asli (pos = pusat potongan, y ke atas), jadi mudah dicocokkan dengan
// gambar referensi; pembangun ini mengubahnya ke satuan dunia (pxPerUnit) dan menaruh kaki di y = 0.
//
//   import spek from './rowan-gambar.json' with { type: 'json' };
//   const doll = bonekaGambar(H, spek);                    // langsung bisa dipasang; kartu muncul saat gambar termuat
//   await doll.userData.siap;                              // (opsional) tunggu semua gambar
//   H.popup(null, null, { node: doll, height: 3.8, x, z, sway: 0.1 });
//   H.onStep((t) => hidupkanBoneka(doll, t, UCAP));       // dari boneka.js: mulut, napas, angguk sama seperti boneka vektor
//
// userData sama dengan bangunBoneka: { head, body, arms, legs, mouth: { closed, open, openPivot }, stride, kartu, siap }.
// arms/legs = sendi bahu/pinggul [kiri layar, kanan layar]; siku dan lutut ikut menekuk saat berjalan.
import { imageCard } from 'papercraft/lib/paperkit-3d.js';

const muat = (url) => new Promise((ok, gagal) => {
  const img = new Image();
  img.onload = () => ok(img);
  img.onerror = () => gagal(new Error('gambar tidak termuat: ' + url));
  img.src = url;
});

// Potongan kecil (mata, mulut) diperbesar dulu di kanvas supaya tetap tajam saat kamera mendekat.
function perbesar(img, minTinggi = 192) {
  const k = Math.max(1, Math.ceil(minTinggi / img.naturalHeight));
  if (k === 1) return img;
  const c = document.createElement('canvas');
  c.width = img.naturalWidth * k; c.height = img.naturalHeight * k;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
  g.drawImage(img, 0, 0, c.width, c.height);
  return c;
}

export function bonekaGambar(H, spek, { base = new URL('./', import.meta.url), pxPerUnit = spek.pxPerUnit ?? 210 } = {}) {
  const THREE = H.THREE, ppu = pxPerUnit, S = spek.sendi || {};
  const dasar = spek.dasar ?? 0;                              // y piksel yang menjadi lantai (bawah sepatu)
  const ke = ([x, y]) => [x / ppu, (y - dasar) / ppu];        // piksel lembar -> satuan dunia

  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  // sendi: { nama: { titik: [x, y], induk: 'namaSendi' | undefined } }, dibuat berurutan dari induk ke anak
  const sendi = { badan: { grup: body, titik: [0, dasar] } };
  const buat = (nama) => {
    if (sendi[nama]) return sendi[nama];
    const d = S[nama]; if (!d) throw new Error('sendi tidak dikenal: ' + nama);
    const induk = buat(d.induk || 'badan');
    const grup = new THREE.Group(); grup.name = nama;
    const [x, y] = ke(d.titik), [ix, iy] = ke(induk.titik);
    grup.position.set(x - ix, y - iy, d.z ?? 0);
    induk.grup.add(grup);
    return (sendi[nama] = { grup, titik: d.titik });
  };
  Object.keys(S).forEach(buat);
  const ambil = (nama) => sendi[nama]?.grup;
  const head = ambil('leher') || body;
  const arms = [ambil('bahuKiri') || new THREE.Group(), ambil('bahuKanan') || new THREE.Group()];
  const legs = [ambil('pinggulKiri') || new THREE.Group(), ambil('pinggulKanan') || new THREE.Group()];
  const siku = [ambil('sikuKiri'), ambil('sikuKanan')], lutut = [ambil('lututKiri'), ambil('lututKanan')];

  // mulut terbuka digantung di pivot sendiri supaya hidupkanBoneka bisa menskalakannya
  const mulutTutup = spek.bagian.find((b) => b.peran === 'mulutTutup');
  const openPivot = new THREE.Group(); openPivot.name = 'mulut';
  if (mulutTutup) {
    const [mx, my] = ke(mulutTutup.pos), [hx, hy] = ke(sendi[mulutTutup.induk || 'leher']?.titik || [0, dasar]);
    openPivot.position.set(mx - hx, my - hy, mulutTutup.z ?? 0);
  }
  head.add(openPivot);
  const mouth = { closed: null, open: null, openPivot }, kartu = {};

  const pasang = (bag, img) => {
    const s = bag.skala ?? 1, tinggi = (img.naturalHeight * s) / ppu;
    const card = imageCard(perbesar(img), {
      height: tinggi, paper: H.paper, thickness: bag.tebal ?? spek.tebal ?? 0.035, flipX: !!bag.cermin,
      contact: 0, tooth: bag.serat ?? 0.32, back: 'kraft', alphaTest: bag.alphaTest ?? 0.42,
    });
    card.traverse((m) => { if (m.isMesh) m.castShadow = bag.bayangan !== false; });
    const wadah = new THREE.Group(); wadah.name = bag.nama || bag.id; wadah.userData.bagian = bag.id;
    card.position.y = -tinggi / 2; wadah.add(card);
    if (bag.putar) wadah.rotation.z = (bag.putar * Math.PI) / 180;
    if (bag.peran === 'mulutBuka') {
      wadah.position.set(0, 0, 0.004); openPivot.add(wadah); mouth.open = wadah;
    } else {
      const j = sendi[bag.induk || 'badan'], [x, y] = ke(bag.pos), [jx, jy] = ke(j.titik);
      wadah.position.set(x - jx, y - jy, bag.z ?? 0);
      j.grup.add(wadah);
      if (bag.peran === 'mulutTutup') mouth.closed = wadah;
    }
    (kartu[bag.id] ||= []).push(wadah);
  };

  const daftar = spek.bagian.filter((b) => !b.sembunyi && b.gambar);
  const siap = Promise.all(daftar.map((b) => muat(new URL(b.gambar, base).href))).then((imgs) => {
    imgs.forEach((img, i) => pasang(daftar[i], img));
    if (mouth.open) mouth.open.visible = false;
    return g;
  });

  // jalan: kaki mengayun dari pinggul (maju-mundur), lutut menekuk saat kaki di belakang; lengan berlawanan dengan
  // kaki, siku sedikit menekuk; badan naik-turun dua kali per siklus dan bergoyang kecil ke kiri-kanan seperti boneka.
  // walked = jarak tempuh (satuan dunia), gait 0..1 (0 = berdiri). spek.langkah = panjang satu langkah (default 0.7).
  const langkah = spek.langkah ?? 0.7;
  const stride = (walked, gait) => {
    const ph = (walked / langkah) * Math.PI, sw = Math.sin(ph), a = sw * 0.42 * gait;
    legs[0].rotation.x = -a; legs[1].rotation.x = a;
    legs[0].rotation.z = 0.04 * gait * Math.max(0, sw); legs[1].rotation.z = -0.04 * gait * Math.max(0, -sw);
    if (lutut[0]) lutut[0].rotation.x = Math.max(0, a) * 0.9;
    if (lutut[1]) lutut[1].rotation.x = Math.max(0, -a) * 0.9;
    arms[0].rotation.x = a * 1.1; arms[1].rotation.x = -a * 1.1;
    arms[0].rotation.z = -0.06 * gait; arms[1].rotation.z = 0.06 * gait;
    if (siku[0]) siku[0].rotation.x = -0.3 * gait;
    if (siku[1]) siku[1].rotation.x = -0.3 * gait;
    body.position.y = Math.abs(Math.cos(ph)) * 0.06 * gait;
    body.rotation.z = sw * 0.035 * gait;
    head.rotation.z = -sw * 0.03 * gait;
  };
  g.userData = { head, body, arms, legs, mouth, stride, kartu, siap, sendi };
  return g;
}
