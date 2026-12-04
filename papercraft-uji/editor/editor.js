// Editor karakter kertas: mengubah data karakter (JSON, lihat karakter/boneka.js) dengan pratinjau 3D langsung.
import { warnaDari, cerminkan, INDUK } from '../karakter/boneka.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null) e.append(c);
  return e;
};
const SVGNS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}) => { const e = document.createElementNS(SVGNS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const bulat = (v, n = 3) => Math.round(v * 10 ** n) / 10 ** n;
const KUNCI_LOKAL = 'editor-boneka:spek';

// ---- status ------------------------------------------------------------------------------------------------------------
let spek = null, pilihId = null, pilihB = -1;
const riwayat = [], ulang = [];
let terakhirCatat = 0;
const status = (teks, galat = false) => { const s = $('#status'); s.textContent = teks; s.classList.toggle('galat', galat); };
const bagian = () => spek.bagian.find((b) => b.id === pilihId) || null;
const bentuk = () => bagian()?.bentuk[pilihB] || null;

// catat(): simpan keadaan sebelum perubahan. Perubahan beruntun dalam 700 ms (seret, ketik) menjadi satu langkah batal.
function catat(paksa = false) {
  const now = performance.now();
  if (paksa || now - terakhirCatat > 700) { riwayat.push(JSON.stringify(spek)); if (riwayat.length > 300) riwayat.shift(); ulang.length = 0; }
  terakhirCatat = now;
}
let kirimJadwal = 0;
function berubah({ struktur = false, svg = true } = {}) {
  if (!kirimJadwal) kirimJadwal = requestAnimationFrame(() => { kirimJadwal = 0; kirim({ cmd: 'spek', spek }); });
  try { localStorage.setItem(KUNCI_LOKAL, JSON.stringify(spek)); } catch {}
  if (struktur) gambarSemua(); else if (svg) gambarSVG();
}
function batal() {
  if (!riwayat.length) return status('Tidak ada yang bisa dibatalkan.');
  ulang.push(JSON.stringify(spek)); spek = JSON.parse(riwayat.pop()); terakhirCatat = 0; rapikanPilihan(); berubah({ struktur: true }); status('Dibatalkan.');
}
function ulangi() {
  if (!ulang.length) return status('Tidak ada yang bisa diulang.');
  riwayat.push(JSON.stringify(spek)); spek = JSON.parse(ulang.pop()); terakhirCatat = 0; rapikanPilihan(); berubah({ struktur: true }); status('Diulang.');
}
function rapikanPilihan() {
  if (!spek.bagian.some((b) => b.id === pilihId)) pilihId = spek.bagian[0]?.id ?? null;
  const b = bagian(); if (!b || pilihB >= b.bentuk.length) pilihB = -1;
}

// ---- pratinjau (iframe) -----------------------------------------------------------------------------------------------
const frame = $('#pratinjau');
let siap = false;
const kirim = (data) => { if (siap) frame.contentWindow.postMessage(data, '*'); };
// jabat tangan: sapa pratinjau sampai ia menjawab 'siap' (iframe bisa selesai dimuat sebelum atau sesudah editor)
const sapa = setInterval(() => { if (siap) clearInterval(sapa); else frame.contentWindow?.postMessage({ cmd: 'halo' }, '*'); }, 300);
window.addEventListener('message', (e) => {
  if (e.source !== frame.contentWindow) return;
  const d = e.data || {};
  if (d.cmd === 'siap') { if (siap) return; siap = true; if (spek) kirim({ cmd: 'spek', spek }); kirim({ cmd: 'kamera', nama: 'tigaperempat', langsung: true }); kirim({ cmd: 'mood', nama: $('#mood').value }); kirimMulut(); }
  else if (d.cmd === 'dibangun') status(`Pratinjau diperbarui (${d.ms} ms).`);
  else if (d.cmd === 'galat') status('Galat: ' + d.pesan, true);
  else if (d.cmd === 'lembar') { $('#lembarImg').src = d.png; $('#lembarOverlay').style.display = 'flex'; status('Lembar karakter siap.'); }
});
$$('[data-kamera]').forEach((b) => b.addEventListener('click', () => kirim({ cmd: 'kamera', nama: b.dataset.kamera })));
$('#mood').addEventListener('change', (e) => kirim({ cmd: 'mood', nama: e.target.value }));
$('#cekJalan').addEventListener('change', (e) => kirim({ cmd: 'jalan', aktif: e.target.checked }));
$('#bLembar').addEventListener('click', () => { status('Membuat lembar karakter…'); kirim({ cmd: 'lembar' }); });
$('#bTutupLembar').addEventListener('click', () => { $('#lembarOverlay').style.display = 'none'; });
$('#bUnduhLembar').addEventListener('click', () => unduh($('#lembarImg').src, `${slug(spek.nama)}-lembar.png`));

// ---- uji mulut: diam, manual (penggeser), dialog (audio + waktu kata) ---------------------------------------------------
let modeMulut = 'diam', ucap = [], memutar = false;
const audio = $('#audio');
fetch('dialog-kata.json').then((r) => r.json()).then((k) => { ucap = keUcap(k); }).catch(() => {});
function keUcap(data) {
  // terima: kata ElevenLabs [{text, start, end, type}], { words: [...] }, atau UCAP [[mulai, selesai, siapa], ...]
  const kata = Array.isArray(data) ? data : data.words || data.kata || [];
  if (Array.isArray(kata[0])) return kata.map(([a, b, k]) => [a, b, k ?? 'rowan']);
  return kata.filter((w) => (w.type ?? 'word') === 'word').map((w) => [w.start, w.end, 'rowan']);
}
function kirimMulut() { kirim({ cmd: 'mulut', mode: modeMulut, buka: +$('#bukaMulut').value, ucap }); }
$$('[data-mulut]').forEach((b) => b.addEventListener('click', () => {
  modeMulut = b.dataset.mulut; $$('[data-mulut]').forEach((x) => x.classList.toggle('aktif', x === b)); kirimMulut();
}));
$('#bukaMulut').addEventListener('input', () => { if (modeMulut !== 'manual') $('[data-mulut="manual"]').click(); else kirimMulut(); });
$('#bPutar').addEventListener('click', async () => {
  if (memutar) { audio.pause(); return; }
  if (!ucap.length) return status('Belum ada waktu kata dialog. Muat dialog dulu.', true);
  $('[data-mulut="ucap"]').click(); kirim({ cmd: 'kamera', nama: 'wajah' });
  audio.currentTime = 0;
  try { await audio.play(); } catch (e) { return status('Audio tidak bisa diputar: ' + e.message, true); }
  memutar = true; $('#bPutar').textContent = '■ Henti';
  const lup = () => { if (!memutar) return; kirim({ cmd: 'waktu', t: audio.currentTime }); requestAnimationFrame(lup); };
  lup();
});
audio.addEventListener('pause', () => { memutar = false; $('#bPutar').textContent = '▶ Putar'; kirim({ cmd: 'waktu', t: null }); });
$('#bMuatAudio').addEventListener('click', () => { status('Pilih file audio dialog, lalu file JSON waktu katanya.'); $('#fileAudio').click(); });
$('#fileAudio').addEventListener('change', (e) => { const f = e.target.files[0]; if (!f) return; audio.src = URL.createObjectURL(f); $('#fileKata').click(); });
$('#fileKata').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try { ucap = keUcap(JSON.parse(await f.text())); kirimMulut(); status(`Dialog dimuat: ${ucap.length} kata.`); }
  catch (err) { status('JSON waktu kata tidak terbaca: ' + err.message, true); }
});

// ---- berkas ------------------------------------------------------------------------------------------------------------
const slug = (s) => (s || 'karakter').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'karakter';
const unduh = (url, nama) => { const a = el('a', { href: url, download: nama }); document.body.append(a); a.click(); a.remove(); };
function valid(s) {
  if (!s || typeof s !== 'object' || !Array.isArray(s.bagian) || !s.palet || !s.rangka) throw new Error('bukan data karakter (perlu palet, rangka, bagian)');
  for (const b of s.bagian) { if (!b.id || !Array.isArray(b.bentuk)) throw new Error(`bagian tanpa id/bentuk: ${JSON.stringify(b).slice(0, 60)}`); }
  return s;
}
function pakai(s, pesan) { spek = valid(s); pilihId = spek.bagian[0]?.id ?? null; pilihB = -1; riwayat.length = 0; ulang.length = 0; berubah({ struktur: true }); status(pesan); }
$('#bMuat').addEventListener('click', () => $('#fileJson').click());
$('#fileJson').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try { catat(true); pakai(JSON.parse(await f.text()), `Dibuka: ${f.name}`); } catch (err) { status('Gagal membuka: ' + err.message, true); }
  e.target.value = '';
});
$('#bUnduh').addEventListener('click', () => {
  unduh(URL.createObjectURL(new Blob([JSON.stringify(spek, null, 2) + '\n'], { type: 'application/json' })), `${slug(spek.nama)}.json`);
  status(`Diunduh: ${slug(spek.nama)}.json — taruh di papercraft-uji/karakter/.`);
});
$('#bSimpan').addEventListener('click', async () => {
  const nama = `${slug(spek.nama)}.json`;
  try {
    const r = await fetch(`/simpan?nama=${encodeURIComponent(nama)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(spek, null, 2) + '\n' });
    if (!r.ok) throw new Error(await r.text() || r.statusText);
    status(`Tersimpan: karakter/${nama}`);
  } catch (err) {
    status('Simpan ke proyek butuh server editor (python3 alat/server-editor.py). Pakai "Unduh JSON" dulu.', true);
  }
});
$('#bReset').addEventListener('click', async () => {
  if (!confirm('Ganti karakter yang sedang diedit dengan karakter/rowan.json dari proyek?')) return;
  try { catat(true); pakai(await (await fetch('../karakter/rowan.json', { cache: 'no-store' })).json(), 'Rowan dimuat dari proyek.'); }
  catch (err) { status('Gagal memuat: ' + err.message, true); }
});
$('#namaKarakter').addEventListener('input', (e) => { catat(); spek.nama = e.target.value; berubah({ svg: false }); });
$('#bUndo').addEventListener('click', batal);
$('#bRedo').addEventListener('click', ulangi);

// ---- panel kiri: daftar bagian, palet, rangka --------------------------------------------------------------------------
function gambarSemua() {
  $('#namaKarakter').value = spek.nama || '';
  gambarDaftar(); gambarPalet(); gambarRangka(); gambarKanan();
}
function pilih(id) { pilihId = id; pilihB = -1; gambarDaftar(); gambarKanan(); kirim({ cmd: 'sorot', id }); }
function gambarDaftar() {
  const ul = $('#daftar'); ul.replaceChildren();
  for (const b of spek.bagian) {
    ul.append(el('li', { class: (b.id === pilihId ? 'pilih ' : '') + (b.sembunyi ? 'tersembunyi' : ''), onclick: () => pilih(b.id) },
      el('button', { class: 'mata', title: b.sembunyi ? 'Tampilkan' : 'Sembunyikan', onclick: (e) => { e.stopPropagation(); catat(true); b.sembunyi = !b.sembunyi; berubah({ struktur: true }); } }, b.sembunyi ? '◌' : '●'),
      el('span', { class: 'nama' }, b.nama || b.id),
      el('span', { class: 'induk' }, b.profil ? b.induk + ' ⟂' : b.induk)));
  }
}
const idBaru = (dasar) => { let i = 1, id = dasar; while (spek.bagian.some((b) => b.id === id)) id = `${dasar}${++i}`; return id; };
$('#bTambahBagian').addEventListener('click', () => {
  catat(true);
  const c = '$' + Object.keys(spek.palet)[0];
  const b = { id: idBaru('bagian'), nama: 'bagian baru', induk: 'badan', x: 0, y: 1.2, z: 0.2, w: 0.6, h: 0.6, gaya: 'lapis', seed: 500 + Math.floor(Math.random() * 400),
    bentuk: [{ t: 'ell', x: 0, y: 0.3, rx: 0.24, ry: 0.24, c }] };
  spek.bagian.push(b); pilihId = b.id; pilihB = 0; berubah({ struktur: true });
});
$('#bDuplikatBagian').addEventListener('click', () => {
  const b = bagian(); if (!b) return; catat(true);
  const k = JSON.parse(JSON.stringify(b)); k.id = idBaru(b.id); k.nama = (b.nama || b.id) + ' (salinan)'; k.seed = (b.seed ?? 1) + 50; delete k.peran;
  spek.bagian.splice(spek.bagian.indexOf(b) + 1, 0, k); pilihId = k.id; berubah({ struktur: true });
});
$('#bHapusBagian').addEventListener('click', () => {
  const b = bagian(); if (!b || !confirm(`Hapus bagian "${b.nama || b.id}"?`)) return; catat(true);
  const i = spek.bagian.indexOf(b); spek.bagian.splice(i, 1); pilihId = spek.bagian[Math.min(i, spek.bagian.length - 1)]?.id ?? null; pilihB = -1; berubah({ struktur: true });
});
const geser = (d) => { const b = bagian(); if (!b) return; const i = spek.bagian.indexOf(b), j = i + d; if (j < 0 || j >= spek.bagian.length) return; catat(true); [spek.bagian[i], spek.bagian[j]] = [spek.bagian[j], spek.bagian[i]]; berubah({ struktur: true }); };
$('#bNaik').addEventListener('click', () => geser(-1));
$('#bTurun').addEventListener('click', () => geser(1));

const refWarna = (nama) => new RegExp(`^\\$${nama.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(~|$)`);
function semuaRefWarna(fn) {
  for (const b of spek.bagian) {
    for (const s of b.bentuk) s.c = fn(s.c);
    if (b.belakang && typeof b.belakang === 'object') b.belakang.polos = fn(b.belakang.polos);
  }
}
function gambarPalet() {
  const box = $('#palet'); box.replaceChildren();
  for (const [nama, hex] of Object.entries(spek.palet)) {
    const ip = el('input', { type: 'color', value: hex, oninput: (e) => { catat(); spek.palet[nama] = e.target.value; berubah(); } });
    const lbl = el('span', { title: 'Klik ganda untuk ganti nama', ondblclick: () => {
      const baru = prompt('Nama warna baru:', nama)?.trim(); if (!baru || baru === nama) return;
      if (!/^[A-Za-z][A-Za-z0-9]*$/.test(baru)) return status('Nama warna: huruf dan angka saja, diawali huruf.', true);
      if (spek.palet[baru]) return status('Nama itu sudah ada.', true);
      catat(true);
      spek.palet = Object.fromEntries(Object.entries(spek.palet).map(([k, v]) => [k === nama ? baru : k, v]));
      const re = refWarna(nama); semuaRefWarna((c) => (c && re.test(c) ? '$' + baru + c.slice(nama.length + 1) : c));
      berubah({ struktur: true });
    } }, nama);
    const hapus = el('button', { title: 'Hapus warna', onclick: () => {
      const re = refWarna(nama); let dipakai = 0; semuaRefWarna((c) => { if (c && re.test(c)) dipakai++; return c; });
      if (dipakai) return status(`Warna "${nama}" masih dipakai ${dipakai} bentuk.`, true);
      catat(true); delete spek.palet[nama]; berubah({ struktur: true });
    } }, '×');
    box.append(el('div', { class: 'warna' }, ip, lbl, hapus));
  }
}
$('#bTambahWarna').addEventListener('click', () => {
  const nama = $('#namaWarnaBaru').value.trim();
  if (!/^[A-Za-z][A-Za-z0-9]*$/.test(nama)) return status('Nama warna: huruf dan angka saja, diawali huruf.', true);
  if (spek.palet[nama]) return status('Nama itu sudah ada.', true);
  catat(true); spek.palet[nama] = $('#warnaBaru').value; $('#namaWarnaBaru').value = ''; berubah({ struktur: true });
});

// input angka yang langsung mengubah data: get() membaca, set(v) menulis
const angka = (get, set, { step = 0.01, min = null, max = null, judul = '' } = {}) => el('input', { type: 'number', step, min, max, value: bulat(get()), title: judul,
  oninput: (e) => { const v = parseFloat(e.target.value); if (Number.isFinite(v)) { catat(); set(v); berubah(); } } });
function gambarRangka() {
  const R = spek.rangka, box = $('#rangka'); box.replaceChildren();
  box.append(el('div', { class: 'baris' }, el('label', {}, 'skala'), angka(() => R.skala, (v) => (R.skala = v), { step: 0.05, min: 0.2 })));
  const xyzArr = (label, arr) => el('div', { class: 'grid3' }, el('label', {}, label), ...[0, 1, 2].map((i) => angka(() => arr[i], (v) => (arr[i] = v), { judul: 'xyz'[i] })));
  const xyzObj = (label, o) => el('div', { class: 'grid3' }, el('label', {}, label), ...['x', 'y', 'z'].map((k) => angka(() => o[k], (v) => (o[k] = v), { judul: k })));
  box.append(el('div', { class: 'grid3' }, el('span'), ...['x', 'y', 'z'].map((k) => el('span', { class: 'petunjuk', style: 'margin:0;text-align:center' }, k))));
  box.append(xyzArr('kepala', R.kepala), xyzObj('bahu', R.bahu), xyzObj('pinggul', R.pinggul), xyzArr('engsel mulut', R.mulut));
  box.append(el('p', { class: 'petunjuk' }, 'Bahu dan pinggul dipasang kiri-kanan (x dicerminkan). Angka dalam unit kertas; tinggi tubuh ±3,1 sebelum skala.'));
}

// ---- panel kanan: bagian terpilih, editor gambar 2D, bentuk terpilih ----------------------------------------------------
let svg, dunia;
function gambarKanan() {
  const p = $('#panelKanan'); p.replaceChildren();
  const b = bagian();
  if (!b) { p.append(el('p', { class: 'kosong' }, 'Pilih satu bagian di kiri.')); return; }
  const set = (k) => (v) => { b[k] = v; };
  const pilihan = (nilai, opsi, onchange) => el('select', { onchange }, ...opsi.map(([v, t]) => el('option', { value: v, selected: v === nilai }, t)));
  const ubahStruktur = (fn) => (e) => { catat(true); fn(e.target.type === 'checkbox' ? e.target.checked : e.target.value); berubah({ struktur: true }); };
  p.append(el('section', {},
    el('h2', {}, 'Bagian', el('span', { class: 'petunjuk', style: 'margin:0;text-transform:none;letter-spacing:0' }, b.id)),
    el('div', { class: 'baris' }, el('label', {}, 'nama'), el('input', { type: 'text', value: b.nama || '', style: 'flex:1', oninput: (e) => { catat(); b.nama = e.target.value; berubah({ svg: false }); gambarDaftar(); } })),
    el('div', { class: 'baris' }, el('label', {}, 'induk'), pilihan(b.induk, INDUK.map((v) => [v, { badan: 'badan', kepala: 'kepala', kaki: 'kaki (×2)', lengan: 'lengan (×2)', mulut: 'engsel mulut' }[v]]), ubahStruktur(set('induk'))),
      el('label', { style: 'min-width:0' }, 'peran'), pilihan(b.peran || '', [['', '—'], ['mulutTutup', 'mulut tutup'], ['mulutBuka', 'mulut buka']], ubahStruktur((v) => { if (v) b.peran = v; else delete b.peran; }))),
    el('div', { class: 'grid3' }, el('label', {}, 'posisi'), angka(() => b.x ?? 0, set('x'), { judul: 'x' }), angka(() => b.y ?? 0, set('y'), { judul: 'y' }),
      b.profil ? el('input', { type: 'text', value: 'z otomatis', disabled: true, title: 'Kartu profil: z dihitung dari zDepan' }) : angka(() => b.z ?? 0, set('z'), { judul: 'z (maju ke kamera)' })),
    el('div', { class: 'grid2' }, el('label', { class: 'cek' }, el('input', { type: 'checkbox', checked: !!b.profil, onchange: ubahStruktur((v) => { b.profil = v; if (v && b.zDepan == null) b.zDepan = 0; }) }), 'profil'),
      el('span', { class: 'petunjuk', style: 'margin:0' }, 'kartu samping'),
      el('label', {}, 'zDepan'), b.profil ? angka(() => b.zDepan ?? 0, set('zDepan'), { judul: 'z kartu depan yang ditempeli' }) : el('span')),
    el('div', { class: 'grid2' }, el('label', {}, 'lebar'), angka(() => b.w, (v) => { b.w = Math.max(0.05, v); }, { step: 0.05 }), el('label', {}, 'tinggi'), angka(() => b.h, (v) => { b.h = Math.max(0.05, v); }, { step: 0.05 })),
    el('div', { class: 'baris' }, el('label', {}, 'gaya'), pilihan(b.gaya || 'lapis', [['lapis', 'lapisan kertas'], ['gradasi', 'gradasi + serat (rambut)']], ubahStruktur(set('gaya')))),
    el('div', { class: 'grid2' }, el('label', { title: 'Mengubah pola serat dan bintik kertas' }, 'seed'), angka(() => b.seed ?? 1, (v) => { b.seed = Math.round(v); }, { step: 1 }), el('span'), el('span')),
    el('div', { class: 'baris' }, el('label', {}, 'belakang'),
      pilihan(typeof b.belakang === 'object' ? 'polos' : b.belakang || 'cermin', [['cermin', 'cermin depan'], ['kraft', 'kertas kraft'], ['polos', 'warna polos']],
        ubahStruktur((v) => { b.belakang = v === 'polos' ? { polos: '$' + Object.keys(spek.palet)[0] } : v; })),
      typeof b.belakang === 'object' ? pemilihWarna(b.belakang.polos, (c) => { b.belakang.polos = c; }) : null),
  ));
  // editor gambar 2D
  svg = sv('svg', { id: 'kanvas2d' }); dunia = sv('g', { transform: 'scale(1,-1)' }); svg.append(dunia);
  p.append(el('section', {},
    el('h2', {}, 'Gambar bagian', el('span', { class: 'tombol' },
      el('button', { title: 'Tambah kotak', onclick: () => tambahBentuk('rect') }, '▭'),
      el('button', { title: 'Tambah elips', onclick: () => tambahBentuk('ell') }, '◯'),
      el('button', { title: 'Tambah poligon', onclick: () => tambahBentuk('poly') }, '⬠'),
      el('button', { title: 'Duplikat bentuk', onclick: duplikatBentuk }, '⧉'),
      el('button', { title: 'Hapus bentuk (Delete)', onclick: hapusBentuk }, '🗑'),
      el('button', { title: 'Ke depan (digambar belakangan)', onclick: () => urutBentuk(1) }, '⤒'),
      el('button', { title: 'Ke belakang', onclick: () => urutBentuk(-1) }, '⤓'))),
    el('div', { id: 'svgwrap' }, svg),
    el('p', { class: 'petunjuk' }, 'Klik bentuk untuk memilih, seret untuk memindah, seret titik biru untuk mengubah ukuran. Poligon: klik ganda di sisi untuk menambah titik, ', el('kbd', {}, 'Alt'), '+klik titik untuk menghapus. Garis tengah = sumbu cermin. Bentuk bergaris putus = detail cetak.'),
    el('div', { id: 'formBentuk' })));
  pasangSVG(); gambarSVG(); gambarFormBentuk();
}

// pemilih warna: palet ('$nama' + tingkat gelap) atau warna bebas
function pemilihWarna(nilai, setel, { struktur = false } = {}) {
  const isRef = nilai?.[0] === '$';
  const [nama, k] = isRef ? nilai.slice(1).split('~') : ['', '0'];
  const wrap = el('span', { style: 'display:flex;gap:5px;align-items:center;flex:1' });
  const sel = el('select', { style: 'flex:1' }, ...Object.keys(spek.palet).map((n) => el('option', { value: n, selected: n === nama }, n)), el('option', { value: '', selected: !isRef }, '(warna bebas)'));
  const bebas = el('input', { type: 'color', value: isRef ? warnaDari(spek, nilai) : (nilai || '#888888') });
  const tingkat = el('input', { type: 'range', min: -0.5, max: 0.5, step: 0.02, value: parseFloat(k || 0), title: 'lebih gelap ← → lebih terang', style: 'width:70px' });
  const contoh = el('span', { style: `width:16px;height:16px;border-radius:3px;border:1px solid #0006;background:${warnaDari(spek, nilai)}` });
  const tulis = () => {
    const v = sel.value ? '$' + sel.value + (Math.abs(+tingkat.value) > 1e-3 ? '~' + (+tingkat.value).toFixed(2) : '') : bebas.value;
    catat(); setel(v); contoh.style.background = warnaDari(spek, v); bebas.hidden = !!sel.value; tingkat.hidden = !sel.value; berubah({ struktur });
  };
  sel.addEventListener('change', tulis); bebas.addEventListener('input', tulis); tingkat.addEventListener('input', tulis);
  bebas.hidden = isRef; tingkat.hidden = !isRef;
  wrap.append(contoh, sel, tingkat, bebas);
  return wrap;
}

function gambarFormBentuk() {
  const box = $('#formBentuk'); if (!box) return; box.replaceChildren();
  const s = bentuk();
  if (!s) { box.append(el('p', { class: 'kosong' }, 'Belum ada bentuk terpilih.')); return; }
  const nama = { rect: 'Kotak', ell: 'Elips', poly: 'Poligon' }[s.t];
  const f = (k, { step = 0.01, min = null } = {}) => angka(() => s[k] ?? 0, (v) => { s[k] = min != null ? Math.max(min, v) : v; }, { step, judul: k });
  box.append(el('h2', {}, `Bentuk terpilih: ${nama} #${pilihB + 1}`));
  if (s.t === 'rect') box.append(el('div', { class: 'grid2' }, el('label', {}, 'x'), f('x'), el('label', {}, 'y'), f('y')), el('div', { class: 'grid2' }, el('label', {}, 'lebar'), f('w', { min: 0.005 }), el('label', {}, 'tinggi'), f('h', { min: 0.005 })), el('div', { class: 'grid2' }, el('label', {}, 'sudut'), f('r', { min: 0 }), el('span'), el('span')));
  if (s.t === 'ell') box.append(el('div', { class: 'grid2' }, el('label', {}, 'x'), f('x'), el('label', {}, 'y'), f('y')), el('div', { class: 'grid2' }, el('label', {}, 'rx'), f('rx', { min: 0.003 }), el('label', {}, 'ry'), f('ry', { min: 0.003 })),
    el('div', { class: 'grid2' }, el('label', {}, 'putar°'), angka(() => (s.rot || 0) * 180 / Math.PI, (v) => { s.rot = v * Math.PI / 180; }, { step: 1 }), el('span'), el('span')));
  if (s.t === 'poly') box.append(el('p', { class: 'petunjuk' }, `${s.pts.length} titik. Seret titik di gambar; klik ganda sisi untuk menambah.`));
  box.append(el('div', { class: 'baris' }, el('label', {}, 'warna'), pemilihWarna(s.c, (c) => { s.c = c; })));
  const cek = (k, teks, judul) => el('label', { class: 'cek', title: judul }, el('input', { type: 'checkbox', checked: !!s[k], onchange: (e) => { catat(true); if (e.target.checked) s[k] = true; else delete s[k]; berubah(); } }), teks);
  box.append(el('div', { class: 'baris' }, cek('cetak', 'detail cetak', 'Digambar datar di atas kertas, tidak mengubah bentuk potongan'), cek('cermin', 'cerminkan kiri-kanan', 'Juga digambar terbalik di sisi -x')));
}

function tambahBentuk(t) {
  const b = bagian(); if (!b) return; catat(true);
  const c = bentuk()?.c || b.bentuk[0]?.c || '$' + Object.keys(spek.palet)[0], cy = b.h / 2;
  const s = t === 'rect' ? { t, x: -0.08, y: cy - 0.08, w: 0.16, h: 0.16, r: 0.02, c }
    : t === 'ell' ? { t, x: 0, y: cy, rx: 0.1, ry: 0.1, c }
    : { t, pts: Array.from({ length: 5 }, (_, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / 5; return [bulat(Math.cos(a) * 0.12), bulat(cy + Math.sin(a) * 0.12)]; }), c };
  b.bentuk.push(s); pilihB = b.bentuk.length - 1; berubah(); gambarFormBentuk();
}
function duplikatBentuk() {
  const b = bagian(), s = bentuk(); if (!s) return; catat(true);
  const k = JSON.parse(JSON.stringify(s));
  if (k.t === 'poly') k.pts = k.pts.map(([x, y]) => [bulat(x + 0.04), bulat(y - 0.04)]); else { k.x = bulat(k.x + 0.04); k.y = bulat(k.y - 0.04); }
  b.bentuk.splice(pilihB + 1, 0, k); pilihB++; berubah(); gambarFormBentuk();
}
function hapusBentuk() {
  const b = bagian(); if (!b || pilihB < 0) return; catat(true);
  b.bentuk.splice(pilihB, 1); pilihB = Math.min(pilihB, b.bentuk.length - 1); berubah(); gambarFormBentuk();
}
function urutBentuk(d) {
  const b = bagian(); if (!b || pilihB < 0) return; const j = pilihB + d; if (j < 0 || j >= b.bentuk.length) return; catat(true);
  [b.bentuk[pilihB], b.bentuk[j]] = [b.bentuk[j], b.bentuk[pilihB]]; pilihB = j; berubah(); gambarFormBentuk();
}

// ---- editor gambar 2D (SVG, y ke atas) ---------------------------------------------------------------------------------
let ukuranTitik = 0.015;
function gambarSVG() {
  const b = bagian(); if (!svg || !b) return;
  const pad = Math.max(b.w, b.h) * 0.12, x0 = -b.w / 2 - pad, x1 = b.w / 2 + pad, y0 = -pad, y1 = b.h + pad;
  const sisi = Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  svg.setAttribute('viewBox', `${cx - sisi / 2} ${-(cy + sisi / 2)} ${sisi} ${sisi}`);
  ukuranTitik = sisi * 0.014;
  dunia.replaceChildren();
  const garis = { 'vector-effect': 'non-scaling-stroke' };
  const langkah = sisi > 2 ? 0.25 : 0.1;
  for (let x = Math.ceil((cx - sisi / 2) / langkah) * langkah; x < cx + sisi / 2; x += langkah) dunia.append(sv('line', { x1: x, x2: x, y1: cy - sisi / 2, y2: cy + sisi / 2, stroke: '#0000000f', ...garis }));
  for (let y = Math.ceil((cy - sisi / 2) / langkah) * langkah; y < cy + sisi / 2; y += langkah) dunia.append(sv('line', { y1: y, y2: y, x1: cx - sisi / 2, x2: cx + sisi / 2, stroke: '#0000000f', ...garis }));
  dunia.append(sv('rect', { x: -b.w / 2, y: 0, width: b.w, height: b.h, fill: '#ffffff55', stroke: '#8a7450', 'stroke-dasharray': '4 3', ...garis }));
  dunia.append(sv('line', { x1: 0, x2: 0, y1: y0, y2: y1, stroke: '#c0392b55', 'stroke-dasharray': '2 3', ...garis }));
  const elemen = (s, i, cermin) => {
    const t = cermin ? cerminkan(s) : s, warna = warnaDari(spek, s.c);
    const at = { fill: warna, 'data-i': i, 'data-m': cermin ? 1 : 0, style: 'cursor:move', ...garis,
      stroke: i === pilihB ? '#39a7ff' : s.cetak ? '#00000066' : '#00000033', 'stroke-width': i === pilihB ? 2 : 1, 'stroke-dasharray': s.cetak ? '3 2' : 'none', opacity: cermin ? 0.85 : 1 };
    if (t.t === 'rect') return sv('rect', { ...at, x: t.x, y: t.y, width: Math.max(1e-4, t.w), height: Math.max(1e-4, t.h), rx: Math.min(t.r || 0, t.w / 2, t.h / 2) });
    if (t.t === 'ell') return sv('ellipse', { ...at, cx: t.x, cy: t.y, rx: Math.max(1e-4, t.rx), ry: Math.max(1e-4, t.ry), transform: `rotate(${(t.rot || 0) * 180 / Math.PI} ${t.x} ${t.y})` });
    return sv('polygon', { ...at, points: t.pts.map((p) => p.join(',')).join(' ') });
  };
  b.bentuk.forEach((s, i) => { dunia.append(elemen(s, i, false)); if (s.cermin) dunia.append(elemen(s, i, true)); });
  const s = bentuk(); if (!s) return;
  const titik = (x, y, h, warna = '#39a7ff') => dunia.append(sv('circle', { cx: x, cy: y, r: ukuranTitik, fill: '#fff', stroke: warna, 'stroke-width': 2, 'data-h': h, style: 'cursor:crosshair', ...garis }));
  if (s.t === 'rect') { titik(s.x, s.y, 'bl'); titik(s.x + s.w, s.y + s.h, 'tr'); }
  if (s.t === 'ell') { titik(s.x + s.rx, s.y, 'rx'); titik(s.x, s.y + s.ry, 'ry'); }
  if (s.t === 'poly') s.pts.forEach(([x, y], k) => titik(x, y, 'v' + k));
}
function keUnit(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(dunia.getScreenCTM().inverse()); return [q.x, q.y]; }
let tarik = null;
function pasangSVG() {
  svg.addEventListener('pointerdown', (e) => {
    const b = bagian(); if (!b) return;
    const [ux, uy] = keUnit(e), h = e.target.dataset?.h, i = e.target.dataset?.i;
    if (h) {
      const s = bentuk();
      if (s.t === 'poly' && (e.altKey || e.button === 2)) {
        if (s.pts.length > 3) { catat(true); s.pts.splice(+h.slice(1), 1); berubah(); gambarFormBentuk(); }
        e.preventDefault(); return;
      }
      tarik = { jenis: h, ux, uy, asal: JSON.parse(JSON.stringify(s)) };
    } else if (i != null) {
      if (+i !== pilihB) { pilihB = +i; gambarFormBentuk(); }
      tarik = { jenis: 'pindah', ux, uy, cermin: e.target.dataset.m === '1', asal: JSON.parse(JSON.stringify(b.bentuk[+i])) };
      gambarSVG();
    } else { pilihB = -1; gambarSVG(); gambarFormBentuk(); return; }
    catat(true); svg.setPointerCapture(e.pointerId); e.preventDefault();
  });
  svg.addEventListener('pointermove', (e) => {
    if (!tarik) return;
    const s = bentuk(); if (!s) return;
    const [ux, uy] = keUnit(e), a = tarik.asal;
    let dx = ux - tarik.ux, dy = uy - tarik.uy; if (tarik.cermin) dx = -dx;
    const r = (v) => bulat(v, 3);
    if (tarik.jenis === 'pindah') {
      if (s.t === 'poly') s.pts = a.pts.map(([x, y]) => [r(x + dx), r(y + dy)]); else { s.x = r(a.x + dx); s.y = r(a.y + dy); }
    } else if (tarik.jenis === 'tr') { s.w = r(Math.max(0.005, a.w + dx)); s.h = r(Math.max(0.005, a.h + dy)); }
    else if (tarik.jenis === 'bl') { const w = Math.max(0.005, a.w - dx), h = Math.max(0.005, a.h - dy); s.x = r(a.x + a.w - w); s.y = r(a.y + a.h - h); s.w = r(w); s.h = r(h); }
    else if (tarik.jenis === 'rx') s.rx = r(Math.max(0.003, a.rx + dx));
    else if (tarik.jenis === 'ry') s.ry = r(Math.max(0.003, a.ry + dy));
    else if (tarik.jenis[0] === 'v') { const k = +tarik.jenis.slice(1); s.pts[k] = [r(a.pts[k][0] + dx), r(a.pts[k][1] + dy)]; }
    terakhirCatat = performance.now();
    berubah();
  });
  const lepas = () => { if (tarik) { tarik = null; gambarFormBentuk(); } };
  svg.addEventListener('pointerup', lepas); svg.addEventListener('pointercancel', lepas);
  svg.addEventListener('contextmenu', (e) => e.preventDefault());
  svg.addEventListener('dblclick', (e) => {
    const s = bentuk(); if (!s || s.t !== 'poly') return;
    const [ux, uy] = keUnit(e); let best = -1, bd = Infinity, bp = null;
    s.pts.forEach((p, k) => {
      const q = s.pts[(k + 1) % s.pts.length], vx = q[0] - p[0], vy = q[1] - p[1], L = vx * vx + vy * vy || 1e-9;
      const t = Math.max(0, Math.min(1, ((ux - p[0]) * vx + (uy - p[1]) * vy) / L)), px = p[0] + vx * t, py = p[1] + vy * t, d = Math.hypot(ux - px, uy - py);
      if (d < bd) { bd = d; best = k; bp = [bulat(px), bulat(py)]; }
    });
    if (best >= 0 && bd < ukuranTitik * 4) { catat(true); s.pts.splice(best + 1, 0, bp); berubah(); gambarFormBentuk(); }
  });
}

// ---- papan ketik -------------------------------------------------------------------------------------------------------
document.addEventListener('keydown', (e) => {
  const ketik = /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName) && document.activeElement.type !== 'range' && document.activeElement.type !== 'checkbox';
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !ketik) { e.preventDefault(); e.shiftKey ? ulangi() : batal(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !ketik) { e.preventDefault(); ulangi(); }
  else if ((e.key === 'Delete' || e.key === 'Backspace') && !ketik && pilihB >= 0) { e.preventDefault(); hapusBentuk(); }
});

// ---- mulai -------------------------------------------------------------------------------------------------------------
(async () => {
  let pesan = 'Rowan dimuat dari proyek.';
  try {
    const lokal = localStorage.getItem(KUNCI_LOKAL);
    if (lokal) { spek = valid(JSON.parse(lokal)); pesan = 'Dipulihkan dari sesi sebelumnya (tersimpan otomatis di browser).'; }
  } catch { spek = null; }
  if (!spek) spek = valid(await (await fetch('../karakter/rowan.json', { cache: 'no-store' })).json());
  pilihId = spek.bagian.find((b) => b.id === 'wajah')?.id ?? spek.bagian[0]?.id ?? null;
  gambarSemua(); status(pesan);
  if (siap) kirim({ cmd: 'spek', spek });
  window.__editor = { get spek() { return spek; }, pilih, batal, ulangi };
})();
