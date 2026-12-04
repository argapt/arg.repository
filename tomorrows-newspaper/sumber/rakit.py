#!/usr/bin/env python3
"""Merakit tomorrows-newspaper/index.html dari ../the-night-watchman/index.html (dunia, tokoh, kamera, render) + berkas di folder ini.
Jalankan dari mana saja: python3 tomorrows-newspaper/sumber/rakit.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(D); ROOT = os.path.dirname(P)
nw = open(os.path.join(ROOT, 'the-night-watchman/index.html'), encoding='utf-8').read().split('\n')
rd = lambda p: open(p, encoding='utf-8').read()
join = '\n'.join
i_vow = next(i for i, l in enumerate(nw) if l.startswith('const VOW='))
head = nw[:i_vow]
i_c = next(i for i, l in enumerate(head) if l.startswith('const DV='))
head[i_c:i_c + 4] = rd(os.path.join(D, 'konstanta.js')).rstrip('\n').split('\n')
head = join(head).replace('<title>The Night Watchman — In this town</title>', "<title>Tomorrow's Newspaper — In this town</title>")
head = head.replace('RUMAH.forEach(rumah);selesaikanBagian();', 'RUMAH.forEach(o=>rumah(o.z===-17||o.z===54?Object.assign({},o,{tanpaPintu:true}):o));selesaikanBagian();')
assert 'tanpaPintu:true}):o)' in head
src = join(nw)
a = src.index('/* ================= LAMPU JENDELA'); b = src.index('/* ================= PINTU RUMAH NARATOR')
lampu = src[a:b]
c = src.index('/* ================= jam = timeline GSAP'); rest = src[c:]
m = 'window.AUDIO_PLAN = window.AUDIO_PLAN ||'
k = rest.index('/* AUDIO_PLAN The Night Watchman')
rest = rest[:k] + rd(os.path.join(D, 'audio.js')) + '\n' + rest[rest.index(m):]
vow = [[[w['text'], w['start'], w['end']] for w in json.load(open(os.path.join(P, f'assets/audio/vo{i}.json')))['words'] if w.get('type', 'word') == 'word'] for i in range(1, 11)]
ucap = rd(os.path.join(D, 'ucap.js')).strip()
rowan = rd(os.path.join(ROOT, '.claude/skills/di-kota-ini/karakter/rowan.js'))
# PINTU narator dan sisanya dari kepala dipakai bersama: bagian 'PINTU RUMAH NARATOR' sampai 'KAMAR' ada di nw tetapi tidak disalin (hanya yang dirakit di bawah)
pin = src[b:src.index('/* ================= POS RONDA MALAM')]
out = join([head, 'const VOW=' + json.dumps(vow, ensure_ascii=False, separators=(',', ':')) + ';', ucap, rowan, lampu, rd(os.path.join(D, 'tengah.js')), rd(os.path.join(D, 'ekor.js')), rest])
open(os.path.join(P, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html', len(out))
