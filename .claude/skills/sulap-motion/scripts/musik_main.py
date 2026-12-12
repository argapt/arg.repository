"""Musik latar buatan kode, empat gaya:
  anak      xilofon, ukulele, glockenspiel, bas, tepuk, shaker; ceria seperti bermain (120 BPM)
  gim       chiptune: kotak, arpeggio cepat, bas segitiga, drum derau (140 BPM)
  properti  piano lembut, pad hangat, bas panjang, perkusi halus; tenang dan rapi (92 BPM)
  data      pluk synth, akor sinkop, bas berdenyut, tendang tiap ketukan; mendorong (120 BPM)

Lagu baru setiap seed, digubah dari nol oleh skrip ini, tanpa sampel atau rekaman pihak lain, jadi bebas dipakai
komersial. Cukup Python bawaan; ffmpeg hanya dipakai bila keluaran .mp3.

  python scripts/musik_main.py assets/audio/music.mp3 --detik 19 --ketukan 3.0
  python scripts/musik_main.py assets/audio/music.mp3 --gaya properti --detik 20 --seed 2
  python scripts/musik_main.py assets/audio/music.wav --gaya gim --detik 14 --bpm 150 --nada G

--ketukan  satu detik yang harus jatuh tepat di ketukan pertama birama (mis. hitungan "Satu!"); 120 BPM = 1 birama 2 dtk,
           jadi hitungan tiap 2 dtk selalu jatuh di ketukan pertama. Sebelum birama pertama diisi arpeggio pembuka.
--akhir    detik akor penutup, dibulatkan ke ketukan pertama birama terdekat (bawaan: yang terakhir ≤ detik − 1,2);
           sesudahnya hanya dengung akor.
"""
import argparse, math, random, wave, array, os, subprocess, shutil, tempfile
from functools import lru_cache

SR = 44100
NADA = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9}
MAYOR = [0, 2, 4, 5, 7, 9, 11]
PROGRESI = [[0, 3, 4, 0], [0, 5, 3, 4], [0, 3, 0, 4], [5, 3, 0, 4]]          # derajat akor per birama (I IV V vi …)
RITME = [[2, 2, 2, 2], [1, 1, 2, 2, 2], [2, 1, 1, 2, 2], [2, 2, 1, 1, 2], [3, 1, 2, 2], [2, 2, 4], [1, 1, 1, 1, 4]]


def hz(m): return 440 * 2 ** ((m - 69) / 12)


class Campur:                                      # satu jalur mono; stereo dibuat ffmpeg saat mixing video
    def __init__(s, detik):
        s.n = int(detik * SR) + SR
        s.M = array.array('d', bytes(8 * s.n))

    def tambah(s, t0, sampel, vol):
        i0 = int(t0 * SR); a, b = max(0, -i0), min(len(sampel), s.n - i0)
        if b > a: s.M[i0 + a:i0 + b] = array.array('d', [x + v * vol for x, v in zip(s.M[i0 + a:i0 + b], sampel[a:b])])


@lru_cache(None)
def nada_ketuk(f, durasi, parsial):                # parsial: (rasio, amp, peluruhan dtk); osilator teredam rekursif
    n = int(durasi * SR); out = [0.0] * n
    for rasio, amp, pel in parsial:
        w = 2 * math.pi * f * rasio / SR
        if w >= math.pi: continue
        r = math.exp(-1 / (SR * pel)); c, r2 = 2 * r * math.cos(w), r * r
        y2, y1 = 0.0, amp * r * math.sin(w)
        for k in range(2, n):
            y = c * y1 - r2 * y2; out[k] += y; y2, y1 = y1, y
    for k in range(max(0, n - 660), n): out[k] *= (n - k) / 660   # lepas 15 ms tanpa klik
    return out


def xilofon(m, d=.6): return nada_ketuk(hz(m), d, ((1, 1, .32), (3.93, .32, .07), (9.3, .1, .025)))
def glock(m, d=1.2): return nada_ketuk(hz(m), d, ((1, 1, .7), (2.76, .3, .25), (5.4, .14, .1)))
def bas(m, d=.5): return nada_ketuk(hz(m), d, ((1, 1, .28), (2, .3, .12)))
def kotak(m, d=.3): return nada_ketuk(hz(m), d, tuple((n, abs(math.sin(math.pi * n / 4)) / n, .4) for n in range(1, 11)))  # pulsa 25 %
def segitiga(m, d=.2): return nada_ketuk(hz(m), d, ((1, 1, .5), (3, 1 / 9, .5), (5, 1 / 25, .5)))
def piano(m, d=1.2): return nada_ketuk(hz(m), d, ((1, 1, .9), (2, .45, .5), (3, .22, .3), (4, .1, .2)))
def pluk(m, d=.4): return nada_ketuk(hz(m), d, ((1, 1, .25), (2, .5, .15), (3, .33, .1), (4, .25, .07), (5, .2, .05)))


@lru_cache(None)
def pad(m, d):                                     # pad hangat: naik .25 dtk, turun .4 dtk, sedikit dilaras ganda
    f, n = hz(m), int(d * SR); out = [0.0] * n
    for k in range(n):
        t = k / SR; e = min(1.0, t / .25, (n - k) / (.4 * SR))
        out[k] = e * (math.sin(2 * math.pi * f * t) + .5 * math.sin(2 * math.pi * f * 1.004 * t) + .25 * math.sin(4 * math.pi * f * t))
    return out


@lru_cache(None)
def petik(m, d, var=0):                            # ukulele: Karplus-Strong pendek
    rnd = random.Random(m * 7 + var)
    p = max(2, int(SR / hz(m))); buf = [rnd.uniform(-1, 1) for _ in range(p)]
    n = int(d * SR); out = [0.0] * n
    for k in range(n):
        i = k % p; v = buf[i]
        buf[i] = .498 * (v + buf[(i + 1) % p])
        out[k] = v * min(1.0, (n - k) / 600)
    return out


@lru_cache(None)
def derau(d, pel, var=0):                          # derau terang (selisih sampel) yang meluruh
    rnd = random.Random(var); n = int(d * SR); r = math.exp(-1 / (SR * pel))
    out, prev, g = [0.0] * n, 0.0, 1.0
    for k in range(n):
        x = rnd.uniform(-1, 1); out[k] = (x - prev) * g; prev = x; g *= r
    return out


@lru_cache(None)
def tendang(): return [math.sin(2 * math.pi * (45 * k / SR + 65 * .04 * (1 - math.exp(-k / SR / .04)))) * math.exp(-k / SR / .13)
                       for k in range(int(.3 * SR))]


def main():
    ap = argparse.ArgumentParser(description='Musik latar buatan kode (bebas dipakai komersial).')
    ap.add_argument('out', help='berkas keluaran .wav atau .mp3')
    ap.add_argument('--detik', type=float, required=True, help='panjang musik (samakan dengan DURATION video)')
    ap.add_argument('--gaya', default='anak', choices=['anak', 'gim', 'properti', 'data'])
    ap.add_argument('--bpm', type=float, default=None, help='bawaan: anak 120, gim 140, properti 92, data 120')
    ap.add_argument('--ketukan', type=float, default=0, help='detik yang jatuh tepat di ketukan pertama birama')
    ap.add_argument('--akhir', type=float, default=None, help='detik akor penutup')
    ap.add_argument('--nada', default='C', choices=sorted(NADA))
    ap.add_argument('--seed', type=int, default=1, help='ganti angka untuk lagu lain')
    a = ap.parse_args()

    rnd = random.Random(a.seed)
    G = a.gaya
    a.bpm = a.bpm or {'anak': 120, 'gim': 140, 'properti': 92, 'data': 120}[G]
    beat = 60 / a.bpm; bar = 4 * beat
    MEL = {'anak': xilofon, 'gim': kotak, 'properti': piano, 'data': pluk}[G]
    ritme = [[4, 4], [2, 2, 4], [4, 2, 2], [6, 2]] if G == 'properti' else RITME
    mula = a.ketukan % bar                                         # birama pertama mulai di sini
    akhir = mula + bar * (round((a.akhir - mula) / bar) if a.akhir is not None else math.floor((a.detik - 1.2 - mula) / bar))
    akar = 60 + NADA[a.nada]
    prA, prB = rnd.sample(PROGRESI, 2)
    mix = Campur(a.detik)

    def akor(der, okt=0, tujuh=False):                             # nada MIDI triad (atau akor ke-7) dari derajat skala
        return [akar + okt + MAYOR[(der + i) % 7] + 12 * ((der + i) // 7) for i in ((0, 2, 4, 6) if tujuh else (0, 2, 4))]

    def skala(m):                                                  # langkah skala terdekat di atas/bawah
        return [x for x in range(m - 4, m + 5) if (x - akar) % 12 in MAYOR and x != m]

    # pembuka: arpeggio naik menuju birama pertama
    if mula >= beat:
        nada_buka = akor(0, 12) + [akar + 24]
        for i, m in enumerate(nada_buka):
            t = mula - (len(nada_buka) - i) * beat / 2
            if t >= 0: mix.tambah(t, glock(m, .9) if G == 'anak' else MEL(m, .5), .22 if G == 'anak' else .3)

    m_prev, nb = akar + 16, 0
    t = mula
    while t < akhir - 1e-6:
        fr = (nb // 4) % 4; prog = prB if fr == 2 else prA           # bentuk A A B A
        der = prog[nb % 4]; ak = akor(der)
        # ritme & melodi xilofon; birama ke-2 tiap frasa mengulang ritme birama ke-1 (motif)
        if nb % 2 == 0: rit = rnd.choice(ritme)
        pos, nadas = 0, []
        akhir_frasa = nb % 4 == 3
        isi = [4, 4] if akhir_frasa else rit
        for d in isi:
            kuat = pos % 4 == 0
            if kuat or not nadas:
                cand = [x + 12 * o for x in ak for o in (1, 2) if 70 <= x + 12 * o <= 88]
            else:
                cand = [x for x in skala(m_prev) if 70 <= x <= 88] or [m_prev]
            tuju = 78 + 6 * math.sin(math.pi * ((nb % 2) * 8 + pos) / 16)      # kontur naik lalu turun tiap 2 birama
            m = min(cand, key=lambda x: .6 * abs(x - tuju) + .4 * abs(x - m_prev) + rnd.random() * 3)
            if akhir_frasa and pos == 0: m = min([x + 12 for x in ak] + [x + 24 for x in ak], key=lambda x: abs(x - m_prev))
            if G == 'anak': panjang = .9 if d >= 2 else .6
            else: panjang = round(min(1.6, d * beat / 2 + (.5 if G == 'properti' else .1)), 2)
            mix.tambah(t + pos * beat / 2, MEL(m, panjang), (.5 if kuat else .38) * (.75 if G == 'gim' else 1))
            nadas.append(m); m_prev = m; pos += d
        bawah = -12 if akar > 62 else 0
        akar_bas = akar - 24 + MAYOR[der % 7]
        kuint = akar - 24 + MAYOR[(der + 4) % 7] - (12 if MAYOR[(der + 4) % 7] > 7 else 0)
        if G == 'anak':
            for b in range(4):                                     # ukulele tiap ketukan, aksen di 2 dan 4
                for j, m in enumerate(akor(der, bawah)):
                    mix.tambah(t + b * beat + j * .012, petik(m, .5, b % 2), .16 if b % 2 else .11)
            mix.tambah(t, bas(akar_bas), .42); mix.tambah(t + 2 * beat, bas(kuint), .35)
            for b in range(4):                                     # tendang 1 & 3, tepuk 2 & 4, shaker tiap seperdelapan
                if b % 2 == 0: mix.tambah(t + b * beat, tendang(), .26)
                else:
                    for j in range(3): mix.tambah(t + b * beat + j * .011, derau(.09, .025, j), .2)
            for e in range(8):
                mix.tambah(t + e * beat / 2, derau(.06, .018, 3 + e % 4), .07 if e % 2 == 0 else .1)
            if nb % 4 == 0:                                        # kilau glockenspiel di awal frasa
                for i, m in enumerate(akor(der, 24)): mix.tambah(t + i * beat / 2, glock(m), .14)
        elif G == 'gim':
            ar = akor(der, 12) + [akor(der, 24)[0]]
            for e in range(16):                                    # arpeggio seperenambelas naik-turun
                mix.tambah(t + e * beat / 4, kotak(ar[[0, 1, 2, 3, 2, 1][e % 6]], .11), .1)
            for e in range(8):                                     # bas segitiga seperdelapan: akar / oktaf
                mix.tambah(t + e * beat / 2, segitiga(akar_bas + (24 if e % 2 else 12), .2), .5)
            for b in range(4):                                     # tendang 1 & 3, derau 2 & 4, hi-hat tiap seperdelapan
                if b % 2 == 0: mix.tambah(t + b * beat, tendang(), .3)
                else: mix.tambah(t + b * beat, derau(.12, .05, 7), .22)
            for e in range(8): mix.tambah(t + e * beat / 2, derau(.03, .008, 8 + e % 3), .08)
        elif G == 'properti':
            for m in akor(der, bawah, True): mix.tambah(t, pad(m, round(bar + .4, 3)), .07)     # pad akor ke-7 sebirama
            mix.tambah(t, bas(akar_bas, round(bar, 3)), .3)
            mix.tambah(t, tendang(), .12)
            for e in range(8): mix.tambah(t + e * beat / 2, derau(.05, .015, 3 + e % 4), .035 if e % 2 == 0 else .05)
        else:                                                      # data
            for e in range(1, 8, 2):                               # akor sinkop di ketukan "an"
                for m in akor(der, bawah): mix.tambah(t + e * beat / 2, pluk(m, .18), .1)
            for e in range(8): mix.tambah(t + e * beat / 2, bas(akar_bas, round(beat / 2, 3)), .4)
            for b in range(4):                                     # tendang tiap ketukan, tepuk 2 & 4, hi-hat sinkop
                mix.tambah(t + b * beat, tendang(), .34)
                if b % 2:
                    for j in range(3): mix.tambah(t + b * beat + j * .011, derau(.09, .025, j), .18)
            for e in range(1, 8, 2): mix.tambah(t + e * beat / 2, derau(.04, .01, 3 + e % 4), .1)
        t += bar; nb += 1

    # penutup: akor tonika berdengung, tanpa perkusi
    for i, m in enumerate(akor(0, 12) + [akar + 24]): mix.tambah(akhir + i * .03, MEL(m, 1.6), .32)
    if G in ('anak', 'gim'):
        for i, m in enumerate(akor(0, 24)): mix.tambah(akhir + .05 + i * .04, glock(m, 2.0), .14)
    if G == 'properti':
        for m in akor(0, -12 if akar > 62 else 0, True): mix.tambah(akhir, pad(m, 2.0), .07)
    mix.tambah(akhir, bas(akar - 24, 1.4), .42)
    mix.tambah(akhir, tendang(), .26)

    n = int(a.detik * SR)
    M = mix.M[:n]
    g = 10 ** (-1 / 20) / (max(map(abs, M)) or 1) * 32767           # puncak -1 dBFS
    fade = int(.4 * SR)
    for k in range(n - fade, n): M[k] *= (n - k) / fade
    pcm = array.array('h', [int(x * g) for x in M])
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    wav = a.out if a.out.lower().endswith('.wav') else os.path.join(tempfile.mkdtemp(), 'musik.wav')
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    if wav != a.out:
        ff = shutil.which('ffmpeg')
        if not ff:
            shutil.move(wav, os.path.splitext(a.out)[0] + '.wav')
            print('! ffmpeg tidak ada; disimpan sebagai .wav (tulis .wav di AUDIO_PLAN)'); return
        subprocess.run([ff, '-y', '-loglevel', 'error', '-i', wav, '-b:a', '192k', a.out], check=True)
        os.remove(wav)
    print(f'musik {G} {a.detik:.1f} dtk, {a.bpm:g} BPM, nada {a.nada}, seed {a.seed}, birama mulai {mula:.2f} dtk, '
          f'akor penutup {akhir:.2f} dtk: {a.out}')


if __name__ == '__main__':
    main()
