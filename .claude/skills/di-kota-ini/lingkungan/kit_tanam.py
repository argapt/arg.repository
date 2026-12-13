#!/usr/bin/env python3
"""Tanam kit Polyfork (zip dari get_kit, sudah diekstrak) ke index.html sebagai JS.

Pakai di rakit.py:
    import sys; sys.path.insert(0, '<ROOT>/.claude/skills/di-kota-ini/lingkungan')
    from kit_tanam import tanam
    kit_js = tanam('/path/kit')            # sisipkan SEBELUM GLTFLoader + kota-kit.js
CLI uji:  python3 -I kit_tanam.py /path/kit > kit.js   (cetak ringkasan ke stderr)

Hasil JS:
  KIT_DATA   {part: base64 GLB}  (tanpa tokoh kit; 'terrain' = terrain.glb)
  KIT_LAYOUT penempatan dari LAYOUT.json tanpa tokoh kit
  KIT_ORANG  [[x,y,z,ryDerajat], ...]  titik tokoh kit (meter kit) -> diisi warga kita
  KIT_LAMPU  [[x,y,z], ...]  posisi lampu/lentera kit (meter kit)
Jangan meng-commit file .mjs atau edisi HD; GLB gratis boleh (CC BY 4.0, kredit di README).
"""
import base64, json, os, re, sys

def tokoh_kit(q):
    return q['part'].endswith('-character') or 'anim' in q

LAMPU = re.compile(r'lamp|lantern|torch|sconce|street-light')

def tanam(kit_dir, buang=()):
    lay = json.load(open(os.path.join(kit_dir, 'LAYOUT.json')))
    data, tata, orang, lampu = {}, [], [], []
    for q in lay:
        if tokoh_kit(q):
            orang.append([q['x'], q.get('y', 0), q['z'], q.get('ry', 0)]); continue
        if q['part'] in buang: continue
        k = 'terrain' if q['part'] == '_terrain' else q['part']
        f = os.path.join(kit_dir, k + '.glb')
        if not os.path.exists(f): continue
        if k not in data: data[k] = base64.b64encode(open(f, 'rb').read()).decode()
        tata.append({a: q[a] for a in ('part', 'x', 'y', 'z', 'rx', 'ry', 'rz', 's') if a in q})
        if LAMPU.search(q['part']): lampu.append([q['x'], q.get('y', 0), q['z']])
    j = lambda o: json.dumps(o, separators=(',', ':'))
    print(f'kit: {len(tata)} penempatan, {len(data)} GLB, {len(orang)} titik orang, {len(lampu)} lampu, '
          f'{sum(len(v) for v in data.values())/1e6:.1f} MB base64', file=sys.stderr)
    return (f'/* Polyfork kit (polyfork.dev), GLB CC BY 4.0 */\nconst KIT_DATA={j(data)};\nconst KIT_LAYOUT={j(tata)};\n'
            f'const KIT_ORANG={j(orang)};\nconst KIT_LAMPU={j(lampu)};\n')

if __name__ == '__main__':
    sys.stdout.write(tanam(sys.argv[1]))
