"""Efek suara gim 8-bit buatan kode (gelombang kotak + derau), bebas dipakai komersial, cukup Python bawaan.

  python scripts/sfx_gim.py assets/audio            -> sfx-lompat.wav, sfx-koin.wav, … (8 berkas)
  python scripts/sfx_gim.py assets/audio --mp3      -> .mp3 (butuh ffmpeg)

Berkas: lompat, koin, tabrak, naik-level, power-up, kalah, pilih, ketik (satu bunyi ketik dialog per huruf).
Tiap berkas dimulai tepat di bunyinya, jadi `at` di AUDIO_PLAN = detik aksinya. Puncak −3 dBFS.
"""
import argparse, array, math, os, random, shutil, subprocess, wave

SR = 44100


def hz(m): return 440 * 2 ** ((m - 69) / 12)


def kotak(nada, duty=.5, vol=1.0, lepas=.02):
    """nada = [(frekuensi_awal, frekuensi_akhir, detik), …] berurutan; satu fase berlanjut supaya tanpa klik."""
    out, fase = [], 0.0
    for f0, f1, d in nada:
        n = int(d * SR)
        for k in range(n):
            f = f0 + (f1 - f0) * k / max(1, n - 1)
            fase = (fase + f / SR) % 1.0
            out.append(vol * (1.0 if fase < duty else -1.0))
    r = int(lepas * SR)
    for k in range(max(0, len(out) - r), len(out)): out[k] *= (len(out) - k) / r
    return out


def derau(d, f_jatuh=1.0, seed=1):
    rnd, n = random.Random(seed), int(d * SR)
    tahan, v, out = max(1, int(SR / 8000)), 0.0, []
    for k in range(n):
        if k % tahan == 0: v = rnd.uniform(-1, 1)
        out.append(v * (1 - k / n) ** f_jatuh)
    return out


def campur(*lapis):
    n = max(len(x) for x in lapis); out = [0.0] * n
    for x in lapis:
        for k, v in enumerate(x): out[k] += v
    return out


def efek():
    note = lambda m, d: (hz(m), hz(m), d)
    return {
        'lompat': kotak([(280, 900, .16)], duty=.5),
        'koin': kotak([note(83, .07), note(88, .28)], duty=.5, lepas=.2),
        'tabrak': campur(kotak([(220, 55, .22)], duty=.5, vol=.7), derau(.22, 1.5, 2)),
        'naik-level': kotak([note(m, .06) for m in (72, 76, 79, 84, 88, 91)] + [note(96, .35)], duty=.25, lepas=.25),
        'power-up': kotak([note(m, .045) for m in (60, 64, 67, 72, 62, 65, 69, 74, 64, 67, 71, 76, 65, 69, 72, 77)], duty=.25),
        'kalah': kotak([note(m, .16) for m in (71, 70, 69, 68)] + [(hz(67), hz(55), .5)], duty=.5, lepas=.3),
        'pilih': kotak([note(86, .05)], duty=.25),
        'ketik': kotak([note(79, .025)], duty=.5, vol=.6, lepas=.01),
    }


def main():
    ap = argparse.ArgumentParser(description='Efek suara gim 8-bit buatan kode.')
    ap.add_argument('folder', help='folder keluaran, mis. assets/audio')
    ap.add_argument('--mp3', action='store_true', help='simpan sebagai .mp3 (butuh ffmpeg)')
    a = ap.parse_args()
    os.makedirs(a.folder, exist_ok=True)
    ff = shutil.which('ffmpeg') if a.mp3 else None
    if a.mp3 and not ff: print('! ffmpeg tidak ada; disimpan sebagai .wav')
    for nama, x in efek().items():
        g = 10 ** (-3 / 20) / (max(map(abs, x)) or 1) * 32767
        pcm = array.array('h', [int(v * g) for v in x])
        wav = os.path.join(a.folder, f'sfx-{nama}.wav')
        with wave.open(wav, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
        if ff:
            subprocess.run([ff, '-y', '-loglevel', 'error', '-i', wav, '-b:a', '160k', wav[:-4] + '.mp3'], check=True)
            os.remove(wav)
        print(f'sfx-{nama} {len(x) / SR:.2f} dtk')


if __name__ == '__main__':
    main()
