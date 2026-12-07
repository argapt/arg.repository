#!/usr/bin/env python3
"""Memotong lembar karakter Rowan (karakter/aset/rowan-lembar.png) menjadi potongan PNG transparan.

Setiap potongan = komponen alpha terbesar di dalam kotaknya (latar lembar sudah transparan), dipangkas dengan sedikit
ruang. Mata, alis, dan mulut diambil sebagai tinta gelap dari baris "Opsi" (alpha dari kegelapan, jadi tepinya halus).

    python3 alat/potong-lembar.py        # lembar 1 (rowan-lembar.png) -> aset/potongan/ (termasuk mata, alis, mulut)
    python3 alat/potong-lembar.py 2      # lembar 2 (rowan-lembar-2.png) -> aset/potongan-2/ (badan saja)
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# kotak (x0, y0, x1, y1) di lembar; potong_y membelah dua potongan yang menempel (betis kanan + sepatu kanan)
POTONGAN = {
    'rambut-depan':      (355, 47, 623, 285),
    'rambut-belakang':   (618, 70, 828, 278),
    'kepala':            (831, 96, 1022, 274),
    'jaket':             (519, 360, 826, 624),
    'lengan-atas-kiri':  (425, 357, 523, 470),
    'lengan-atas-kanan': (827, 357, 925, 470),
    'lengan-bawah-kiri': (406, 473, 496, 659),
    'lengan-bawah-kanan': (855, 473, 944, 659),
    'paha-kiri':         (500, 630, 620, 755),
    'paha-kanan':        (724, 629, 847, 755),
    'betis-kiri':        (500, 764, 616, 887),
    'betis-kanan':       (730, 764, 860, 887),
    'sepatu-kiri':       (487, 889, 606, 990),
    'sepatu-kanan':      (730, 887, 860, 990),
}
# tinta wajah: (x0, y0, x1, y1) tiap glif
WAJAH = {
    'mata-bulat': (1077, 193, 1098, 214), 'mata-senyum': (1194, 193, 1225, 212),
    'mata-pejam-kiri': (1313, 189, 1337, 216), 'mata-pejam-kanan': (1352, 189, 1377, 216),
    'mata-oval': (1423, 189, 1437, 215),
    'alis-lengkung': (1070, 342, 1104, 358), 'alis-marah-kiri': (1175, 342, 1200, 360),
    'alis-marah-kanan': (1214, 342, 1239, 360), 'alis-sedih-kiri': (1261, 342, 1287, 359),
    'alis-sedih-kanan': (1301, 342, 1326, 360), 'alis-datar': (1433, 350, 1457, 355),
    'mulut-senyum': (1068, 491, 1109, 509), 'mulut-buka': (1145, 485, 1182, 511), 'mulut-o': (1224, 482, 1249, 512),
    'mulut-datar': (1288, 495, 1326, 500), 'mulut-gelombang': (1363, 493, 1410, 504), 'mulut-miring': (1448, 485, 1480, 507),
}
PAD = 3

# Lembar 2: kertas lipat (rambut, kepala berleher, jaket, lengan baju, tangan, kaki utuh celana + sepatu)
POTONGAN_2 = {
    'rambut-depan':    (119, 50, 545, 381),
    'rambut-belakang': (569, 46, 975, 422),
    'kepala':          (1037, 114, 1370, 434),
    'jaket':           (315, 471, 722, 913),
    'lengan-kiri':     (103, 490, 254, 761),
    'lengan-kanan':    (785, 491, 937, 760),
    'tangan-kiri':     (102, 776, 222, 896),
    'tangan-kanan':    (811, 776, 929, 896),
    'kaki-kiri':       (986, 473, 1179, 969),
    'kaki-kanan':      (1248, 473, 1446, 968),
}
LEMBAR = {
    '1': ('karakter/aset/rowan-lembar.png', 'karakter/aset/potongan', POTONGAN, WAJAH),
    '2': ('karakter/aset/rowan-lembar-2.png', 'karakter/aset/potongan-2', POTONGAN_2, {}),
}


def main(kode='1'):
    sumber, tujuan, potongan, wajah = LEMBAR[kode]
    TUJUAN = os.path.join(AKAR, tujuan)
    a = np.array(Image.open(os.path.join(AKAR, sumber)).convert('RGBA'))
    os.makedirs(TUJUAN, exist_ok=True)
    info = {}
    for nama, (x0, y0, x1, y1) in potongan.items():
        sub = a[y0:y1, x0:x1].copy()
        lab, n = ndimage.label(sub[..., 3] > 128)
        besar = 1 + int(np.argmax(ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))))
        isi = ndimage.binary_dilation(lab == besar, iterations=2)   # sertakan tepi halus anti-alias
        sub[..., 3] = np.where(isi, sub[..., 3], 0)
        sub[..., 3] = np.where(sub[..., 3] > 128, sub[..., 3], (sub[..., 3] * 0.5).astype(np.uint8))   # redam sisa cahaya latar di tepi
        ys, xs = np.nonzero(sub[..., 3] > 8)
        bx0, by0 = max(0, xs.min() - PAD), max(0, ys.min() - PAD)
        bx1, by1 = min(sub.shape[1], xs.max() + 1 + PAD), min(sub.shape[0], ys.max() + 1 + PAD)
        Image.fromarray(sub[by0:by1, bx0:bx1]).save(os.path.join(TUJUAN, nama + '.png'))
        info[nama] = {'x': int(x0 + bx0), 'y': int(y0 + by0), 'w': int(bx1 - bx0), 'h': int(by1 - by0)}
    lum = a[..., :3].astype(float) @ [0.299, 0.587, 0.114]
    for nama, (x0, y0, x1, y1) in wajah.items():
        x0, y0, x1, y1 = x0 - 3, y0 - 3, x1 + 3, y1 + 3
        l = lum[y0:y1, x0:x1]
        alpha = np.clip((215 - l) / 120, 0, 1)
        out = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
        out[..., :3] = (42, 26, 16)
        out[..., 3] = (alpha * 255).astype(np.uint8)
        if nama in ('mulut-buka', 'mulut-o'):          # glif berongga: isi bagian dalam dengan merah tua rongga mulut
            dalam = ndimage.binary_fill_holes(alpha > 0.35) & (alpha <= 0.35)
            out[dalam] = (110, 32, 26, 255)
        Image.fromarray(out).save(os.path.join(TUJUAN, nama + '.png'))
        info[nama] = {'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)}
    with open(os.path.join(TUJUAN, 'potongan.json'), 'w') as f:
        json.dump(info, f, indent=1)
    print(len(info), 'potongan ->', TUJUAN)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '1')
