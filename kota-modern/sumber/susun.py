#!/usr/bin/env python3
"""KOTA MODERN Rowan: satu kota besar berpetak yang dipakai ulang di banyak cerita.
Dari dua kit Polyfork (GLB gratis, CC BY 4.0):
  - New York City Kit (nyc-city-kit-fbca88): pusat kota = susunan asli kit di (0,0), gedung-gedung distrik kota
  - Neighborhood Pathways (neighborhood-pathways-kit-a992cf): rumah, halaman, taman bermain di distrik perumahan
Denah (meter, +x timur, +z selatan): jalan 8 m tiap 48 m (x -240..192, z -96..96), blok 40 m (trotoar 4 m + isi 32 m).
  distrik kota   x >= -48 : gedung rapat dua baris per blok, menghadap jalan; makin dekat pusat makin tinggi
  perumahan      x <  -48 : rumah dengan halaman depan, jalan masuk, pagar belakang, pohon
  cincin luar    di balik jalan terluar ada deretan gedung/rumah lagi dan sabuk pohon, supaya latar tidak kosong
Hasil (kota-modern/): model/*.glb + model/LAYOUT.json (format kit), kota.json (trotoar, zona), tempat.json (titik penting).
Pakai: python3 -I kota-modern/sumber/susun.py <folder kit NYC> <folder kit Neighborhood> <folder GLB tambahan>
Folder GLB tambahan (aset Polyfork lepas, nama file = part): toy-town-hospital (toy-town-hospital-81dd0c),
  station-garden-bed (station-garden-bed-d369e3), flower-bed (flower-bed-708e73), azalea-hedge-planter-run (azalea-hedge-planter-run-cb5c3c);
  unduh dari https://polyfork.dev/cdn/<id>.glb
Folder kit = ekstrak zip get_kit (URL berlaku 15 menit; unduh ke folder sementara, bukan repo)."""
import json, os, random, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ukur import ukur
NYC, NB, EXT = sys.argv[1], sys.argv[2], sys.argv[3]
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = random.Random(11)
XS = list(range(-240, 193, 48)); ZS = list(range(-96, 97, 48)); X_KOTA = -48
lay, asal, ukr = [], {}, {}
def kit_of(part):
    for d in (NYC, EXT):
        if os.path.exists(os.path.join(d, part + '.glb')): return d
    return NB
def ukuran(part):
    if part not in ukr:
        b = ukur(os.path.join(kit_of(part), part + '.glb')); ukr[part] = (b[3] - b[0], b[5] - b[2], b[4] - b[1])
    return ukr[part]
SIBUK = []   # persegi terpakai [x0,z0,x1,z1]
def bentrok(x0, z0, x1, z1, m=.3):
    return any(x0 < b[2] - m and x1 > b[0] + m and z0 < b[3] - m and z1 > b[1] + m for b in SIBUK)
def taruh(part, x, z, ry=0, y=0, catat=True, cek=False):
    w, d, _ = ukuran(part)
    if ry % 180: w, d = d, w
    kot = (x - w / 2, z - d / 2, x + w / 2, z + d / 2)
    if cek and bentrok(*kot): return False
    lay.append({'part': part, 'x': round(x, 3), 'y': y, 'z': round(z, 3), 'ry': ry}); asal.setdefault(part, kit_of(part))
    if catat: SIBUK.append(kot)
    return True
def orang(x, z, ry=0): lay.append({'part': 'orang', 'x': round(x, 2), 'y': 0, 'z': round(z, 2), 'ry': ry, 'anim': 'orang'})

# ---------- A. pusat kota: susunan asli NYC ----------
for q in json.load(open(os.path.join(NYC, 'LAYOUT.json'))):
    if q['part'] == '_terrain': continue
    r = {k: q[k] for k in ('part', 'x', 'y', 'z', 'rx', 'ry', 'rz', 's') if k in q}
    if q['part'].startswith('char-') or 'anim' in q: r['anim'] = 'orang'; lay.append(r); continue
    lay.append(r); asal.setdefault(q['part'], NYC)
    if q['part'].startswith(('bldg', 'tile', 'veh')) or q['part'] in ('prop-bus-shelter', 'prop-newsstand'):
        w, d, _ = ukuran(q['part']); ry = q.get('ry', 0)
        if ry % 180: w, d = d, w
        SIBUK.append((q['x'] - w / 2, q['z'] - d / 2, q['x'] + w / 2, q['z'] + d / 2))
INTI = (-30, -26, 30, 38)          # kotak pusat kota asli (trotoar/jalan sudah ada dari kit)
def di_inti(x, z, m=0): return INTI[0] - m < x < INTI[2] + m and INTI[1] - m < z < INTI[3] + m

# ---------- B. gedung umum (tempat tetap) ----------
TEMPAT = {}
def gedung(nama, part, x, z, ry, ket, pintu=None):
    assert taruh(part, x, z, ry, cek=True), nama
    TEMPAT[nama] = {'x': x, 'z': z, 'ket': ket}
    if pintu: TEMPAT[nama]['pintu'] = pintu
gedung('sekolah', 'bldg-public-school', -72, -62, 0, 'sekolah umum (sisi utara jalan z=-48)', [-72, -53])
gedung('bank', 'bldg-bank', 60, -14, 0, 'bank', [60, -6])
gedung('toserba', 'bldg-department-store', 60, 14.4, 180, 'department store', [60, 6])
gedung('stasiun', 'bldg-beaux-arts-terminal', 120, 16, 180, 'stasiun kereta Beaux-Arts', [120, 6])
gedung('menara', 'bldg-setback-tower', 108, -16, 0, 'menara art deco 60 m')
gedung('apartemen', 'bldg-postwar-apartment', 20, -62, 0, 'apartemen 50 m')
gedung('kantor2', 'bldg-wedge-office', 36, 62, 180, 'kantor segitiga')
TEMPAT.update({'gereja': {'x': -14, 'z': -20, 'ket': 'gereja bata (pusat kota)'}, 'pemadam': {'x': -12, 'z': 20, 'ket': 'pos pemadam'},
               'bioskop': {'x': -22, 'z': 12, 'ket': 'bioskop'}, 'kantor': {'x': 12, 'z': 12, 'ket': 'menara kantor kaca'},
               'subway': {'x': -2, 'z': 26, 'ket': 'pintu subway + alun-alun kecil'}, 'diner': {'x': 2, 'z': 34, 'ket': 'diner'},
               'parkir': {'x': 22, 'z': -14, 'ket': 'gedung parkir'}})
# taman kota (alun-alun air mancur) dan taman bermain perumahan
taruh('prop-park-fountain-terrace', 168, -24, 90); TEMPAT['alunAlun'] = {'x': 168, 'z': -24, 'ket': 'teras air mancur (taman kota)'}
SIBUK.append((152, -40, 184, -8))
for x, z in [(156, -36), (180, -36), (156, -12), (180, -12), (160, -6 - 3), (176, -9)]:
    taruh('broad-canopy-shade-tree', x, z, R.choice([0, 90, 180, -90]), catat=False)
for x, z, ry in [(158, -40 + 1.2, 0), (178, -40 + 1.2, 0), (158, -8 - 1.2, 180), (178, -8 - 1.2, 180)]: taruh('prop-bench', x, z, ry, catat=False)
TAMAN = (-144, -48, -96, 0)       # blok taman bermain perumahan
TEMPAT['tamanBermain'] = {'x': -120, 'z': -24, 'ket': 'taman bermain: paviliun piknik, ayunan, perosotan'}
for part, x, z, ry in [('park-picnic-shelter', -120, -24, 0), ('backyard-swing-set', -132, -34, 0), ('playground-slide', -108, -34, 90),
                       ('playground-roundabout', -132, -14, 0), ('spring-rider', -110, -14, 30), ('spring-rider', -107, -16, -20),
                       ('teeter-totter', -124, -12, 0), ('sandbox', -114, -30, 0), ('park-drinking-fountain', -128, -26, 0),
                       ('prop-bench', -120, -36, 0), ('prop-bench', -120, -12, 180)]:
    taruh(part, x, z, ry, catat=False)
for x, z in [(-138, -42), (-102, -42), (-138, -6), (-102, -6), (-140, -24), (-100, -24)]: taruh('broad-canopy-shade-tree', x, z, R.choice([0, 90, 180]), catat=False)
SIBUK.append((TAMAN[0] + 4, TAMAN[1] + 4, TAMAN[2] - 4, TAMAN[3] - 4))

# ---------- C. jalan (ubin 8 m kit) + trotoar (kotak sederhana, dibuat di JS) ----------
ubin = set()
for z in ZS:
    for x in range(XS[0] - 8, XS[-1] + 9, 8): ubin.add((x, z))
for x in XS:
    for z in range(ZS[0] - 8, ZS[-1] + 9, 8): ubin.add((x, z))
for (x, z) in sorted(ubin):
    if bentrok(x - 4, z - 4, x + 4, z + 4, .5) or (x == 0 and -20 < z < 40): continue   # pusat kota punya jalan/alun-alun sendiri
    lay.append({'part': 'tile-street', 'x': x, 'y': -.05, 'z': z, 'ry': 0}); asal.setdefault('tile-street', NYC)
TROTOAR = []   # [x0,z0,x1,z1] pita trotoar 4 m di tepi tiap blok, dipotong di pusat kota
def pita(x0, z0, x1, z1):
    sel = []
    if x1 - x0 >= z1 - z0:
        x = x0
        while x < x1 - .01:
            if not di_inti(x + 2, (z0 + z1) / 2, 0): sel.append((x, x + 4))
            x += 4
        for a, b in gabung(sel): TROTOAR.append([a, z0, b, z1])
    else:
        z = z0
        while z < z1 - .01:
            if not di_inti((x0 + x1) / 2, z + 2, 0): sel.append((z, z + 4))
            z += 4
        for a, b in gabung(sel): TROTOAR.append([x0, a, x1, b])
def gabung(sel):
    out = []
    for a, b in sel:
        if out and abs(out[-1][1] - a) < .01: out[-1] = (out[-1][0], b)
        else: out.append((a, b))
    return out
def blok_trotoar(x0, z0):
    pita(x0 + 4, z0 + 4, x0 + 44, z0 + 8); pita(x0 + 4, z0 + 40, x0 + 44, z0 + 44)
    pita(x0 + 4, z0 + 8, x0 + 8, z0 + 40); pita(x0 + 40, z0 + 8, x0 + 44, z0 + 40)

# ---------- D. isi blok ----------
TINGGI = ['bldg-office-tower', 'bldg-corner-tenement', 'bldg-tenement', 'bldg-loft-warehouse', 'bldg-prewar-apartment',
          'bldg-postwar-apartment', 'bldg-wedge-office', 'bldg-brownstone', 'bldg-parking-garage']
RENDAH = ['bldg-shop-row', 'bldg-auto-garage', 'bldg-corner-shop', 'bldg-brownstone', 'bldg-walkup-infill', 'bldg-diner',
          'bldg-movie-palace', 'bldg-firehouse', 'bldg-tenement', 'bldg-loft-warehouse', 'bldg-brick-church']
def isi_baris_kota(xa, xb, tepi, arah, dekat):
    """deretan gedung di sepanjang x xa..xb; tepi = z muka gedung; arah -1: menghadap -z (ry 180), +1: menghadap +z (ry 0)"""
    x = xa
    while xb - x >= 4:
        sisa = xb - x; pil = TINGGI if R.random() < dekat else RENDAH
        cocok = [p for p in pil if ukuran(p)[0] <= sisa + .01 and ukuran(p)[1] <= 16.1]
        p = R.choice(cocok) if cocok else 'bldg-walkup-infill'
        w, d, _ = ukuran(p); ry = 180 if arah < 0 else 0
        z = tepi + d / 2 if arah < 0 else tepi - d / 2
        if taruh(p, x + w / 2, z, ry, cek=True): x += w
        else: x += 4
def isi_kolom_kota(za, zb, tepi, arah, dekat):
    """deretan gedung menghadap -x (arah -1, ry -90) atau +x (arah +1, ry 90) sepanjang z"""
    z = za
    while zb - z >= 4:
        sisa = zb - z; pil = TINGGI if R.random() < dekat else RENDAH
        cocok = [p for p in pil if ukuran(p)[0] <= sisa + .01 and ukuran(p)[1] <= 16.1]
        p = R.choice(cocok) if cocok else 'bldg-walkup-infill'
        w, d, _ = ukuran(p)
        x = tepi + d / 2 if arah < 0 else tepi - d / 2
        if taruh(p, x, z + w / 2, -90 if arah < 0 else 90, cek=True): z += w
        else: z += 4
RUMAH = [('two-storey-family-house', 3), ('porch-front-cottage', 3), ('single-storey-ranch-house', 2), ('split-level-house', 2), ('townhouse', 1)]
BELAKANG = ['backyard-garden-shed', 'backyard-trampoline', 'above-ground-pool', 'backyard-swing-set', 'backyard-doghouse', 'backyard-barbecue-grill', None, None]
MOBIL_RUMAH = ['family-crossover-suv', 'family-minivan', 'suburban-pickup-truck']
def pilih_rumah():
    t = sum(b for _, b in RUMAH); r = R.random() * t
    for n, b in RUMAH:
        r -= b
        if r <= 0: return n
    return RUMAH[0][0]
def isi_baris_rumah(xa, xb, tepi, arah, paksa=None):
    """rumah dengan halaman depan 3 m; tepi = garis trotoar; arah -1: rumah menghadap -z"""
    x = xa + 1
    while xb - x >= 10:
        n = paksa.pop(0) if paksa else pilih_rumah()
        ry = 180 if arah < 0 else 0
        if n == 'townhouse':
            if xb - x < 13: n = 'porch-front-cottage'
            else:
                zc = tepi + 3 + 4 if arah < 0 else tepi - 3 - 4
                for k in range(3): taruh('townhouse-row-unit', x + 2 + 4 * k, zc, ry)
                for k in range(3): taruh('front-walk-path-run', x + 2 + 4 * k, tepi + 1.5 * (-arah), 0, catat=False)
                x += 12 + 3; continue
        w, d, _ = ukuran(n); cx = x + w / 2; zc = tepi + 3 + d / 2 if arah < 0 else tepi - 3 - d / 2
        if not taruh(n, cx, zc, ry, cek=True): x += 4; continue
        if n in ('two-storey-family-house', 'porch-front-cottage') and R.random() < .5:
            taruh('front-porch-bay-module', cx, zc + arah * (d / 2 + 1), ry, catat=False)
        taruh('front-walk-path-run', cx, tepi - arah * 1.5, 0, catat=False)
        # jalan masuk + mobil di samping rumah
        dx = cx + w / 2 + 2
        if dx + 2 <= xb:
            for k in (0, 1): taruh('driveway-slab-tile', dx, tepi - arah * (2 + 4 * k), 0, catat=False)
            if R.random() < .55: taruh(R.choice(MOBIL_RUMAH), dx, tepi - arah * 5, 0 if arah > 0 else 180, catat=False)
        taruh('trimmed-foundation-shrub', cx - w / 2 + 1, zc + arah * (d / 2 + .7), 0, catat=False)
        taruh('trimmed-foundation-shrub', cx + w / 2 - 1, zc + arah * (d / 2 + .7), 0, catat=False)
        if R.random() < .7: taruh(R.choice(['ornamental-front-yard-tree', 'columnar-evergreen-shrub']), cx - w / 2 + .8, tepi - arah * 1.6, R.choice([0, 90]), catat=False)
        taruh('curbside-mailbox', cx + 1.5, tepi - arah * .4, 0 if arah > 0 else 180, catat=False)
        b = R.choice(BELAKANG)
        if b: taruh(b, cx + R.uniform(-2, 2), zc - arah * (d / 2 + 3), R.choice([0, 90]), catat=False)
        x += w + 4 + R.choice([0, 0, 2])
for i, x0 in enumerate(XS[:-1]):
    for j, z0 in enumerate(ZS[:-1]):
        blok_trotoar(x0, z0)
        cx, cz = x0 + 24, z0 + 24
        if (x0, z0) == (TAMAN[0], TAMAN[1]): continue
        if x0 >= X_KOTA:
            dekat = max(.25, .85 - (abs(cx) + abs(cz)) / 260)
            isi_baris_kota(x0 + 8, x0 + 40, z0 + 8, -1, dekat); isi_baris_kota(x0 + 8, x0 + 40, z0 + 40, 1, dekat)
        else:
            paksa = ['two-storey-family-house'] if (x0, z0) == (-144, 0) else None
            isi_baris_rumah(x0 + 8, x0 + 40, z0 + 8, -1, paksa); isi_baris_rumah(x0 + 8, x0 + 40, z0 + 40, 1)
            for k in range(8):   # pagar belakang di tengah blok
                taruh('board-privacy-fence-run', x0 + 10 + 4 * k, z0 + 24, 0, catat=False)
# rumah Rowan = rumah pertama yang dipaksa di blok (-144,0) baris utara
rr = next(q for q in lay if q['part'] == 'two-storey-family-house' and -144 < q['x'] < -96 and 0 < q['z'] < 24)
TEMPAT['rumahRowan'] = {'x': rr['x'], 'z': rr['z'], 'pintu': [rr['x'], rr['z'] - 5.5], 'ket': 'rumah dua lantai, menghadap utara ke jalan z=0'}
# rumah sakit (Toy Town Hospital) di blok (-48..0, 48..96): gedung di belakang menghadap utara ke jalan z=48, taman di depannya
# (dipasang SESUDAH blok terisi lalu isinya dikosongkan, supaya urutan acak R dan sisa kota tetap sama seperti sebelum rumah sakit ditambahkan)
RS_KOTAK = (-40, 56, -8, 88)
dlm = lambda x, z: RS_KOTAK[0] < x < RS_KOTAK[2] and RS_KOTAK[1] < z < RS_KOTAK[3]
lay[:] = [q for q in lay if not dlm(q['x'], q['z'])]
SIBUK[:] = [k for k in SIBUK if not dlm((k[0] + k[2]) / 2, (k[1] + k[3]) / 2)]
gedung('rumahSakit', 'toy-town-hospital', -24, 79, 180, 'rumah sakit; taman depan (rumput, bedeng bunga, pagar azalea) di z 57..72', [-24, 73])
TEMPAT['tamanRS'] = {'x': -24, 'z': 64, 'ket': 'taman depan rumah sakit: bedeng sayur/bunga, bangku, pohon'}
RUMPUT = [[-40, 56, -8, 72.5], [-40, 72.5, -31.5, 88], [-16.5, 72.5, -8, 88]]
SIBUK.append((-40, 56, -8, 88))
for x in (-36, -32, -16, -12): taruh('azalea-hedge-planter-run', x, 56.8, 0, catat=False)            # pagar tanaman di tepi trotoar (celah jalan masuk di tengah)
for x, z in [(-33, 61), (-33, 66), (-15, 61), (-15, 66)]: taruh('station-garden-bed', x, z, 0, catat=False)
for x, z in [(-26.5, 62), (-21.5, 62), (-26.5, 67), (-21.5, 67)]: taruh('flower-bed', x, z, 0, catat=False)
for x, z, ry in [(-28.5, 70, 180), (-19.5, 70, 180)]: taruh('prop-bench', x, z, ry, catat=False)
for x, z in [(-38, 70), (-10, 70), (-36, 84), (-12, 84), (-38, 77), (-10, 77)]: taruh('broad-canopy-shade-tree', x, z, (0, 90, 180)[int(x - z) % 3], catat=False)
for x, z, ry in [(-31, 63.5, 90), (-17, 63.5, -90), (-24, 64.5, 0), (-28, 68, 180), (-20, 59, 0)]: orang(x, z, ry)
# ---------- E. cincin luar: deretan di balik jalan terluar ----------
for x0 in XS[:-1]:
    if x0 >= X_KOTA:
        isi_baris_kota(x0 + 8, x0 + 40, ZS[0] - 8, 1, .7); isi_baris_kota(x0 + 8, x0 + 40, ZS[-1] + 8, -1, .7)
    else:
        isi_baris_rumah(x0 + 8, x0 + 40, ZS[0] - 8, 1); isi_baris_rumah(x0 + 8, x0 + 40, ZS[-1] + 8, -1)
    pita(x0 + 4, ZS[0] - 8, x0 + 44, ZS[0] - 4); pita(x0 + 4, ZS[-1] + 4, x0 + 44, ZS[-1] + 8)
for z0 in ZS[:-1]:
    isi_kolom_kota(z0 + 8, z0 + 40, XS[-1] + 8, -1, .8); pita(XS[-1] + 4, z0 + 4, XS[-1] + 8, z0 + 44)
for k in range(140):   # sabuk pohon di barat dan di balik cincin perumahan
    x = R.uniform(-300, -252) if k < 60 else R.uniform(-252, -48); z = R.uniform(-150, 150) if k < 60 else R.choice([R.uniform(-150, -122), R.uniform(122, 150)])
    taruh(R.choice(['broad-canopy-shade-tree', 'broad-canopy-shade-tree', 'ornamental-front-yard-tree', 'columnar-evergreen-shrub']), round(x, 1), round(z, 1), R.choice([0, 90, 180, -90]), catat=False)
# ---------- F. perabot jalan, mobil parkir, titik orang ----------
MOBIL_KOTA = ['veh-taxi', 'veh-taxi', 'veh-compact-car', 'veh-town-car', 'veh-police-cruiser', 'veh-box-truck', 'veh-food-truck']
def ruas(sumbu, garis, a, b):
    """satu ruas jalan antar persimpangan; sumbu 'x' = jalan timur-barat di z=garis"""
    kota = (a + b) / 2 >= X_KOTA if sumbu == 'x' else garis >= X_KOTA
    for s in range(int(a) + 10, int(b) - 8, 8):
        for sisi in (-1, 1):
            if sumbu == 'x': px, pz, ry = s, garis + sisi * 2.7, 90 if sisi > 0 else -90
            else: px, pz, ry = garis + sisi * 2.7, s, 180 if sisi > 0 else 0
            if di_inti(px, pz, 4) or R.random() > (.33 if kota else .18): continue
            taruh(R.choice(MOBIL_KOTA if kota else MOBIL_RUMAH), px, pz, ry, catat=False)
    for s in range(int(a) + 12, int(b) - 6, 16):
        for sisi in (-1, 1):
            if sumbu == 'x': lx, lz, ry = s + (8 if sisi > 0 else 0), garis + sisi * 4.9, 90 if sisi > 0 else -90
            else: lx, lz, ry = garis + sisi * 4.9, s + (8 if sisi > 0 else 0), 180 if sisi > 0 else 0
            if di_inti(lx, lz, 2): continue
            if not kota: ry = (0 if sisi < 0 else 180) if sumbu == 'x' else (90 if sisi < 0 else -90)   # lengan lampu perumahan ke arah jalan
            taruh('prop-street-lamp' if kota else 'cobra-head-street-light', lx, lz, ry, catat=False)
            if R.random() < .6:
                tx, tz = (lx + 4, garis + sisi * 6.2) if sumbu == 'x' else (garis + sisi * 6.2, lz + 4)
                taruh('prop-street-tree' if kota else 'ornamental-front-yard-tree', tx, tz, R.choice([0, 90]), catat=False)
            if kota and R.random() < .35:
                ox, oz = (lx - 3, garis + sisi * 6) if sumbu == 'x' else (garis + sisi * 6, lz - 3)
                taruh(R.choice(['prop-hydrant', 'prop-trash-can', 'prop-newspaper-box', 'prop-bench', 'prop-mailbox', 'prop-bus-shelter']), ox, oz, ry + 180, catat=False)
    for s in range(int(a) + 6, int(b) - 4, 14 if kota else 22):   # titik orang di trotoar
        sisi = R.choice((-1, 1))
        if sumbu == 'x': ox, oz, ry = s + R.uniform(0, 4), garis + sisi * R.uniform(5.2, 7.2), R.choice([90, -90, 0, 180])
        else: ox, oz, ry = garis + sisi * R.uniform(5.2, 7.2), s + R.uniform(0, 4), R.choice([90, -90, 0, 180])
        if not di_inti(ox, oz, 1): orang(ox, oz, ry)
for z in ZS:
    for a, b in zip(XS[:-1], XS[1:]): ruas('x', z, a, b)
for x in XS:
    for a, b in zip(ZS[:-1], ZS[1:]): ruas('z', x, a, b)

# ---------- tulis ----------
os.makedirs(os.path.join(P, 'model'), exist_ok=True)
for f in os.listdir(os.path.join(P, 'model')): os.remove(os.path.join(P, 'model', f))
pakai = sorted({q['part'] for q in lay if 'anim' not in q})
for p in pakai: shutil.copy(os.path.join(asal[p], p + '.glb'), os.path.join(P, 'model', p + '.glb'))
json.dump(lay, open(os.path.join(P, 'model', 'LAYOUT.json'), 'w'), separators=(',', ':'))
json.dump({'trotoar': TROTOAR, 'rumput': RUMPUT, 'kota': [X_KOTA - 4, XS[-1] + 60], 'batas': [XS[0] - 60, ZS[0] - 60, XS[-1] + 60, ZS[-1] + 60],
           'jalanX': ZS, 'jalanZ': XS}, open(os.path.join(P, 'kota.json'), 'w'), separators=(',', ':'))
json.dump(TEMPAT, open(os.path.join(P, 'tempat.json'), 'w'), indent=1, ensure_ascii=False)
mb = sum(os.path.getsize(os.path.join(P, 'model', p + '.glb')) for p in pakai) / 1e6
n_g = sum(1 for q in lay if q['part'].startswith('bldg') or 'house' in q['part'] or 'cottage' in q['part'] or 'townhouse' in q['part'])
print(f"{len(lay)} penempatan ({n_g} bangunan, {sum(1 for q in lay if 'anim' in q)} titik orang), {len(pakai)} model, {mb:.1f} MB, trotoar {len(TROTOAR)} kotak")
