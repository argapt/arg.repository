#!/usr/bin/env python3
"""Merakit the-last-broadcast/index.html dari ../the-night-watchman/index.html (dunia, tokoh, kamera, render) + berkas di folder ini.
Jalankan dari mana saja: python3 the-last-broadcast/sumber/rakit.py"""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(D); ROOT = os.path.dirname(P)
nw = open(os.path.join(ROOT, 'the-night-watchman/index.html'), encoding='utf-8').read().split('\n')
rd = lambda p: open(p, encoding='utf-8').read()
join = '\n'.join
i_vow = next(i for i, l in enumerate(nw) if l.startswith('const VOW='))
head = nw[:i_vow]
i_c = next(i for i, l in enumerate(head) if l.startswith('const DV='))
head[i_c:i_c + 4] = rd(os.path.join(D, 'konstanta.js')).rstrip('\n').split('\n')
import re as _re; head = _re.sub(r'<title>[^<]*</title>', '<title>The Last Broadcast — Rowan</title>', join(head), count=1)
src = join(nw)
a = src.index('/* ================= LAMPU JENDELA'); b = src.index('/* ================= PINTU RUMAH NARATOR')
lampu = src[a:b]
c = src.index('/* ================= jam = timeline GSAP'); rest = src[c:]
m = 'window.AUDIO_PLAN = window.AUDIO_PLAN ||'
k = rest.index('/* AUDIO_PLAN The Night Watchman')
rest = rest[:k] + rd(os.path.join(D, 'audio.js')) + '\n' + rest[rest.index(m):]
vow = [[[w['text'], w['start'], w['end']] for w in json.load(open(os.path.join(P, f'assets/audio/vo{i}.json')))['words'] if w.get('type', 'word') == 'word'] for i in range(1, 16)]
ucap = rd(os.path.join(D, 'ucap.js')).strip()
wajahx = rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/wajah.js'))   # 12 ekspresi tambahan, wajib sebelum rowan.js
rowan = rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/rowan.js'))
out = join([head, 'const VOW=' + json.dumps(vow, ensure_ascii=False, separators=(',', ':')) + ';', ucap, wajahx, rowan, lampu, rd(os.path.join(D, 'tengah.js')), rd(os.path.join(D, 'ekor.js')), rest])
open(os.path.join(P, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out))
