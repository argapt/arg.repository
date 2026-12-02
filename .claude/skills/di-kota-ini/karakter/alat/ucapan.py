#!/usr/bin/env python3
"""Cari jendela waktu dialog (kalimat dalam tanda kutip) di klip VO, supaya mulut tokoh
hanya bergerak saat dialog diucapkan, bukan saat narasi.

Pemakaian:
  python3 ucapan.py <naskah.tsv> <folder-audio> --awal 0.6,5.96,12.7 > ucap.js
  naskah.tsv : satu klip per baris, "nomor<TAB>teks naskah" (teks persis seperti dikirim ke ElevenLabs,
               tanda kutip dialog dipertahankan; [tag audio] boleh ada)
  folder-audio: berisi vo1.json, vo2.json, ... (hasil Scribe), nomor sama dengan baris naskah
  --awal      : detik mulai tiap klip di video (daftar A di index.html), urut sesuai baris naskah

Pembicara ditebak dari kata sebelum kutipan pembuka: ada "I"/"my"/"me" (I said, I whispered) -> utama,
selain itu -> lain. Paksa dengan tag tepat sebelum kutipan: {utama} atau {lain}.
Keluaran:  const UCAP=[{k:'utama',a:7.12,b:8.4}, ...];   (detik absolut di video)
"""
import argparse, difflib, json, os, re, sys

def norm(w): return re.sub(r"[^a-z0-9']", '', w.lower())

def kalimat_ini(out):
    """True bila 'I/my/me' ada di kalimat yang sama, maksimal 7 kata sebelum kutipan pembuka."""
    for w, *_ in reversed(out[-7:]):
        if norm(w) in ('i', 'my', 'me'): return True
        if re.search(r'[.!?]$', w): return False
    return False

def tokens(teks):
    """-> [(kata, di_dalam_kutip, pembicara, id_kutipan)]"""
    teks = re.sub(r'\[[^\]]*\]', ' ', teks)
    teks = teks.replace('“', '"').replace('”', '"')
    out, di, spk, qid, paksa = [], False, 'lain', 0, None
    for bagian in re.split(r'(\{[a-z]+\}|")', teks):
        if bagian == '"':
            if not di:
                qid += 1
                spk = paksa or ('utama' if kalimat_ini(out) else 'lain')
                paksa = None
            di = not di
        elif re.fullmatch(r'\{[a-z]+\}', bagian):
            paksa = bagian[1:-1]
        else:
            for w in bagian.split():
                if norm(w): out.append((w, di, spk if di else None, qid if di else None))
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('naskah'); ap.add_argument('audio'); ap.add_argument('--awal', required=True)
    ap.add_argument('--lead', type=float, default=.05, help='mulut mulai sedikit lebih awal (dtk)')
    ap.add_argument('--lag', type=float, default=.12, help='mulut menutup sedikit lebih lambat (dtk)')
    a = ap.parse_args()
    awal = [float(x) for x in a.awal.split(',')]
    hasil = []
    for i, baris in enumerate(l for l in open(a.naskah, encoding='utf-8').read().splitlines() if l.strip()):
        nomor, teks = baris.split('\t', 1)
        tok = tokens(teks)
        kata = [w for w in json.load(open(os.path.join(a.audio, f'vo{nomor}.json')))['words'] if w.get('type', 'word') == 'word']
        sm = difflib.SequenceMatcher(None, [norm(t[0]) for t in tok], [norm(w['text']) for w in kata], autojunk=False)
        peta = {}
        for bl in sm.get_matching_blocks():
            for k in range(bl.size): peta[bl.a + k] = bl.b + k
        if len(peta) < len(tok) * .9:
            print(f'! klip {nomor}: hanya {len(peta)}/{len(tok)} kata cocok dengan Scribe, cek naskahnya', file=sys.stderr)
        per = {}
        for j, t in enumerate(tok):
            if t[1] and j in peta: per.setdefault(t[3], [t[2], 1e9, 0])[1:] = [min(per.get(t[3], [0, 1e9, 0])[1], kata[peta[j]]['start']), max(per.get(t[3], [0, 1e9, 0])[2], kata[peta[j]]['end'])]
        for qid in sorted(per):
            k, s, e = per[qid]
            hasil.append({'k': k, 'a': round(awal[i] + s - a.lead, 3), 'b': round(awal[i] + e + a.lag, 3)})
    print('const UCAP=' + json.dumps(hasil, separators=(',', ':')).replace('"k"', 'k').replace('"a"', 'a').replace('"b"', 'b').replace('"utama"', "'utama'").replace('"lain"', "'lain'") + ';')

if __name__ == '__main__': main()
