#!/usr/bin/env python3
"""Merakit the-price-of-nothing/index.html dari ../the-night-watchman/index.html (kepala: dunia dasar, tokoh, kamera, render) + berkas di folder ini.
Model 3D Polyfork (assets/model/*.glb, CC BY 4.0) disisipkan base64 ke index.html (file:// tidak bisa fetch GLB), dimuat dengan GLTFLoader r128.
Jalankan dari mana saja: python3 the-price-of-nothing/sumber/rakit.py"""
import base64, glob, json, os, re
D = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(D); ROOT = '/home/user/arg.repository'
nw = open(os.path.join(ROOT, 'the-night-watchman/index.html'), encoding='utf-8').read().split('\n')
rd = lambda p: open(p, encoding='utf-8').read()
join = '\n'.join
i_vow = next(i for i, l in enumerate(nw) if l.startswith('const VOW='))
head = nw[:i_vow]
i_c = next(i for i, l in enumerate(head) if l.startswith('const DV='))
head[i_c:i_c + 4] = rd(os.path.join(D, 'konstanta.js')).rstrip('\n').split('\n')
head = re.sub(r'<title>[^<]*</title>', '<title>The Price of Nothing — Rowan</title>', join(head), count=1)
src = join(nw)
a = src.index('/* ================= LAMPU JENDELA'); b = src.index('/* ================= PINTU RUMAH NARATOR')
lampu = src[a:b]
c = src.index('/* ================= jam = timeline GSAP'); rest = src[c:]
m = 'window.AUDIO_PLAN = window.AUDIO_PLAN ||'
k = rest.index('/* AUDIO_PLAN The Night Watchman')
rest = rest[:k] + rd(os.path.join(D, 'audio.js')) + '\n' + rest[rest.index(m):]
vow = [[[w['text'], w['start'], w['end']] for w in json.load(open(os.path.join(P, f'assets/audio/vo{i}.json')))['words'] if w.get('type', 'word') == 'word'] for i in range(1, 19)]
ucap = rd(os.path.join(D, 'ucap.js')).strip()
wajahx = rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/wajah.js'))   # 12 ekspresi tambahan, wajib sebelum rowan.js
rowan = rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/rowan.js')) + '\n' + rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/gerak.js'))
tengah = rd(os.path.join(D, 'tengah.js'))
# hanya model yang dipakai tengah.js yang disisipkan
pakai = sorted(set(re.findall(r"'([a-z0-9-]+-[0-9a-f]{6})'", tengah)))
data = {}
for n in pakai:
    f = os.path.join(P, 'assets/model', n + '.glb')
    data[n] = base64.b64encode(open(f, 'rb').read()).decode()
import sys as _s;_s.path.insert(0,'/home/user/arg.repository/.claude/skills/di-kota-ini/lingkungan')
from kit_tanam import tanam
pf = tanam('/home/user/arg.repository/kota-modern/model') + 'const TEMPAT='+open('/home/user/arg.repository/kota-modern/tempat.json').read()+';\nconst KOTA_DATA='+open('/home/user/arg.repository/kota-modern/kota.json').read()+';\n' + '/* Polyfork (polyfork.dev) GLB, CC BY 4.0 */\nconst PF_DATA=' + json.dumps(data, separators=(',', ':')) + ';\n' + rd(os.path.join(D, 'GLTFLoader-r128.js'))
out = join([head, 'const VOW=' + json.dumps(vow, ensure_ascii=False, separators=(',', ':')) + ';', ucap, wajahx, rowan, lampu, pf, tengah, rd('/home/user/arg.repository/.claude/skills/di-kota-ini/lingkungan/kota-kit.js'), rd('/home/user/arg.repository/kota-modern/sumber/kota-modern.js'), rd(os.path.join(D,'kota-baru.js')), rd('/home/user/arg.repository/.claude/skills/di-kota-ini/lingkungan/cuaca.js'), rd(os.path.join(D, 'ekor.js')), rest])
# tunggu model selesai dimuat sebelum halaman siap (font + KANVAS)
n0 = len(out)
out = out.replace('Promise.all(["700 100px Arimo"', 'window.PF_SIAP.then(()=>Promise.all(["700 100px Arimo"', 1).replace('.then(()=>document.fonts.ready).then(()=>{\n  KANVAS', '.then(()=>document.fonts.ready)).then(()=>{\n  KANVAS', 1)
assert out.count('window.PF_SIAP.then') == 1 and '.then(()=>document.fonts.ready)).then' in out, 'patch PF_SIAP gagal'
open(os.path.join(P, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out), 'model', len(pakai))
