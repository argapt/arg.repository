#!/usr/bin/env python3
"""Sulap Motion — ekspor index.html menjadi MP4 LENGKAP DENGAN AUDIO, satu frame demi satu frame.

Tidak perlu Node maupun pip: cukup Python 3.8+, Google Chrome (atau Edge/Chromium), dan ffmpeg.
Chrome headless dikendalikan melalui DevTools Protocol (klien websocket memakai stdlib saja),
setiap frame dipotret sesudah timeline di-seek, sehingga tidak ada frame yang hilang. Audio
dipadukan dari window.AUDIO_PLAN (VO per adegan + efek suara + musik opsional) lalu
dinormalisasi ke sekitar -15 LUFS (patokan YouTube/Reels).

Cara pakai (bisa dijalankan dari folder mana pun):
  python3 render_mp4.py <folder-proyek>                  # 30 fps, hasil <nama-folder>.mp4
  python3 render_mp4.py <folder-proyek> --fps 60
  python3 render_mp4.py <folder-proyek> --sampai 5       # hanya 5 detik pertama (uji cepat)
  python3 render_mp4.py <folder-proyek> --out promo.mp4
  python3 render_mp4.py <folder-proyek> --tanpa-audio
  python3 render_mp4.py <folder-proyek> --tegak          # versi 9:16 (membuka halaman dengan ?r=916)
  python3 render_mp4.py <folder-proyek> --port 9400      # port DevTools tertentu (bawaan: port bebas otomatis)
  python3 render_mp4.py <folder-proyek> --dari 12 --sampai 20   # hanya rentang 12–20 dtk (uji satu bagian)
  python3 render_mp4.py <folder-proyek> --padu-ulang     # AUDIO_PLAN diubah saja: audio dipadu ulang ke MP4 yang ada, tanpa render frame
  python3 render_mp4.py <folder-proyek> --crf 23         # berkas lebih kecil (bawaan 17; gaya berbutir/berderau makan banyak bit)

Render dikerjakan per segmen 10 detik di folder .render-<nama>/ dalam proyek. Bila terputus (Chrome crash,
laptop tidur, Ctrl+C), jalankan perintah yang sama lagi: segmen yang sudah jadi dilewati. Chrome yang
terputus di tengah segmen dibuka ulang otomatis. Beberapa render boleh berjalan bersamaan.

Kebutuhan halaman (sudah tersedia di semua starter Sulap Motion):
  window.OPENER = { ready, DURATION, seek(t) [, seekFrame(t) -> Promise] [, W, H] }
  window.AUDIO_PLAN = { vo:[{at,src,vol}], sfx:[{at,src,vol[,dari][,panjang][,pudar]}], music:null|{src,vol[,loop][,pudar]},
                       loops:[{src,from,to,vol}] }   (opsional)
Sesudah render: jumlah frame dan puncak sejati audio dicek; puncak di atas -1 dBTP diturunkan otomatis. Efek yang menutup VO
(kurang dari 6 dB di bawah VO saat bersamaan) diberi peringatan. vol boleh > 1 di MP4 (pratinjau browser berhenti di 1).
Lokasi program lain: env CHROME=/path/ke/chrome, FFMPEG=/path/ke/ffmpeg.
"""
import argparse, array, base64, itertools, json, math, os, pathlib, platform, re, shutil, socket, struct, subprocess, sys, tempfile, time, urllib.request

SEG_DTK = 10   # panjang satu segmen render


def find_chrome():
    env = os.environ.get('CHROME')
    if env and os.path.exists(env):
        return env
    sysname = platform.system()
    cands = []
    if sysname == 'Darwin':
        cands = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
                 '/Applications/Chromium.app/Contents/MacOS/Chromium',
                 '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
                 '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser']
    elif sysname == 'Windows':
        for base in [os.environ.get('PROGRAMFILES', r'C:\Program Files'), os.environ.get('PROGRAMFILES(X86)', r'C:\Program Files (x86)'),
                     os.environ.get('LOCALAPPDATA', '')]:
            cands += [os.path.join(base, r'Google\Chrome\Application\chrome.exe'),
                      os.path.join(base, r'Microsoft\Edge\Application\msedge.exe')]
    for c in cands:
        if c and os.path.exists(c):
            return c
    for name in ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome', 'msedge']:
        p = shutil.which(name)
        if p:
            return p
    sys.exit('Chrome belum terpasang. Instal Google Chrome, atau atur env CHROME=/path/ke/chrome.')


def find_ffmpeg():
    env = os.environ.get('FFMPEG')
    if env and os.path.exists(env):
        return env
    p = shutil.which('ffmpeg')
    if p:
        return p
    sys.exit('ffmpeg belum terpasang. Instal terlebih dulu: Mac "brew install ffmpeg", Windows "winget install Gyan.FFmpeg", '
             'kemudian jalankan lagi. (Bisa juga atur env FFMPEG=/path/ke/ffmpeg.)')


class WS:
    """Klien websocket sederhana untuk berbicara dengan Chrome DevTools Protocol."""

    def __init__(self, url):
        host, rest = url[len('ws://'):].split('/', 1)
        h, p = host.split(':')
        self.s = socket.create_connection((h, int(p)), timeout=120)
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall((f'GET /{rest} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n'
                        f'Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n').encode())
        buf = b''
        while b'\r\n\r\n' not in buf:
            buf += self.s.recv(4096)
        self.buf = buf.split(b'\r\n\r\n', 1)[1]
        self.id = 0
        self.errors = []   # galat halaman dari Runtime.exceptionThrown, termasuk SyntaxError di skrip inline

    def _read(self, n):
        while len(self.buf) < n:
            chunk = self.s.recv(1 << 20)
            if not chunk:
                raise ConnectionError('sambungan ke Chrome putus')
            self.buf += chunk
        d, self.buf = self.buf[:n], self.buf[n:]
        return d

    def send(self, text):
        data = text.encode()
        hdr = bytearray([0x81])
        n = len(data)
        if n < 126:
            hdr.append(0x80 | n)
        elif n < 65536:
            hdr.append(0x80 | 126); hdr += struct.pack('>H', n)
        else:
            hdr.append(0x80 | 127); hdr += struct.pack('>Q', n)
        mask = os.urandom(4)
        self.s.sendall(bytes(hdr) + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def recv(self):
        msg = b''
        while True:
            b1, b2 = self._read(2)
            n = b2 & 0x7f
            if n == 126:
                n = struct.unpack('>H', self._read(2))[0]
            elif n == 127:
                n = struct.unpack('>Q', self._read(8))[0]
            payload = self._read(n)
            if (b1 & 0x0f) in (0x0, 0x1, 0x2):
                msg += payload
                if b1 & 0x80:
                    return msg.decode()

    def call(self, method, **params):
        self.id += 1
        mid = self.id
        self.send(json.dumps({'id': mid, 'method': method, 'params': params}))
        while True:
            m = json.loads(self.recv())
            if m.get('method') == 'Runtime.exceptionThrown':
                d = m['params']['exceptionDetails']
                msg = str((d.get('exception') or {}).get('description') or d.get('text')).split('\n')[0]
                self.errors.append(msg + (f" (baris {d['lineNumber'] + 1})" if 'lineNumber' in d else ''))
            elif m.get('method') == 'Inspector.targetCrashed':
                raise ConnectionError('tab Chrome crash')
            elif m.get('id') == mid:
                if 'error' in m:
                    raise RuntimeError(m['error'])
                return m.get('result', {})


def evaluate(ws, expr):
    r = ws.call('Runtime.evaluate', expression=expr, awaitPromise=True, returnByValue=True)
    if r.get('exceptionDetails'):
        raise RuntimeError('halaman mengalami error: ' + json.dumps(r['exceptionDetails'])[:400])
    return r.get('result', {}).get('value')


def free_port():
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    p = s.getsockname()[1]
    s.close()
    return p


class Chrome:
    """Satu Chrome headless dengan port dan profil sementara sendiri, sehingga render boleh berjalan paralel."""

    def __init__(self, port=0):
        self.port = port or free_port()
        self.prof = tempfile.mkdtemp(prefix='sm-render-')
        self.proc = subprocess.Popen([find_chrome(), '--headless=new', f'--remote-debugging-port={self.port}',
                                      f'--user-data-dir={self.prof}', '--hide-scrollbars', '--force-device-scale-factor=1',
                                      '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required',
                                      '--mute-audio', '--enable-webgl', '--ignore-gpu-blocklist', 'about:blank'],
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        page = None
        for _ in range(150):
            try:
                tabs = json.load(urllib.request.urlopen(f'http://127.0.0.1:{self.port}/json'))
                page = next(t for t in tabs if t.get('type') == 'page')
                break
            except Exception:
                time.sleep(.2)
        if not page:
            self.close()
            sys.exit(f'Chrome tidak memberi respons di port {self.port}. Ulangi, atau pilih port lain dengan --port.')
        self.ws = WS(page['webSocketDebuggerUrl'])
        self.ws.call('Page.enable')
        self.ws.call('Runtime.enable')

    def size(self, w, h):
        self.ws.call('Emulation.setDeviceMetricsOverride', width=w, height=h, deviceScaleFactor=1, mobile=False)

    def load(self, url, w, h):
        """Viewport diset sebelum halaman dimuat, lalu tunggu OPENER.ready. Galat halaman langsung dilaporkan."""
        self.size(w, h)
        self.ws.errors.clear()
        self.ws.call('Page.navigate', url=url)
        t_err = 0
        for _ in range(1800):   # ±3 menit: mesin yang sibuk bisa lambat memuat
            try:
                if evaluate(self.ws, '!!(window.OPENER && window.OPENER.ready && (!window.OPENER.clipsReady || window.OPENER.clipsReady()))'):
                    break
            except RuntimeError:   # konteks halaman sedang berganti saat navigasi
                pass
            if self.ws.errors and not t_err:
                t_err = time.time()
            if t_err and time.time() - t_err > 3:
                sys.exit('Halaman galat: ' + ' | '.join(self.ws.errors))
            time.sleep(.1)
        else:
            sys.exit('Halaman belum siap (window.OPENER.ready tak kunjung true). Buka index.html di browser lalu periksa error-nya.')
        evaluate(self.ws, 'document.fonts.ready.then(()=>1)')
        return json.loads(evaluate(self.ws, 'JSON.stringify({d:OPENER.DURATION,w:OPENER.W||1920,h:OPENER.H||1080,'
                                              'a:window.AUDIO_PLAN||null})'))

    def close(self):
        try:
            self.proc.terminate()
            self.proc.wait(5)
        except Exception:
            pass
        shutil.rmtree(self.prof, ignore_errors=True)


def open_page(port, url, tegak):
    ch = Chrome(port)
    w, h = (1080, 1920) if tegak else (1920, 1080)
    info = ch.load(url, w, h)
    if (int(info['w']), int(info['h'])) != (w, h):   # ukuran halaman lain: muat ulang pada ukurannya sendiri
        info = ch.load(url, int(info['w']), int(info['h']))
    time.sleep(.6)
    return ch, info


def render_segment(ch, a, b, fps, W, H, path, ffmpeg, lapor, crf=17, mulai=0.0):
    enc = subprocess.Popen([ffmpeg, '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'mjpeg',
                            '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(crf), '-pix_fmt', 'yuv420p',
                            '-f', 'mp4', path], stdin=subprocess.PIPE)
    seek = ('(async()=>{const O=window.OPENER;await (O.seekFrame?O.seekFrame(%s):O.seek(%s));'
            'await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return 1})()')
    try:
        for i in range(a, b):
            t = f'{mulai + i / fps:.5f}'
            evaluate(ch.ws, seek % (t, t))
            shot = ch.ws.call('Page.captureScreenshot', format='jpeg', quality=95,
                              clip={'x': 0, 'y': 0, 'width': W, 'height': H, 'scale': 1})
            enc.stdin.write(base64.b64decode(shot['data']))
            lapor(i + 1)
    finally:
        enc.stdin.close()
        if enc.wait():
            raise OSError('ffmpeg gagal menulis segmen')


def render_frames(html, fps, until, silent_path, work, ffmpeg, port, tegak, crf=17, mulai=0.0, escala=1.0):
    url = pathlib.Path(html).resolve().as_uri() + '?clean=1' + ('&r=916' if tegak else '') + (f'&rs={escala:g}' if escala < 1 else '')
    ch, info = open_page(port, url, tegak)
    try:
        W, H = int(info['w']), int(info['h'])
        if tegak and H < W:
            print(f'   ! halaman tetap {W}×{H}: halaman ini tidak membaca ?r=916; tulis const TEGAK=true di salinannya')
        dur = float(info['d'])
        if until:
            dur = min(dur, until)
        nframes = int(round((dur - mulai) * fps))
        st = os.stat(html)
        key = {'html': [st.st_size, st.st_mtime_ns], 'url': url, 'fps': fps, 'n': nframes, 'w': W, 'h': H, 'crf': crf, 'dari': mulai}
        kf = os.path.join(work, 'info.json')
        if os.path.exists(kf) and json.load(open(kf, encoding='utf-8')) != key:
            shutil.rmtree(work, ignore_errors=True)   # halaman atau setelan berubah: mulai dari awal
        os.makedirs(work, exist_ok=True)
        json.dump(key, open(kf, 'w', encoding='utf-8'))
        seg = fps * SEG_DTK
        segs = [os.path.join(work, f'seg{k:04d}.mp4') for k in range(math.ceil(nframes / seg))]
        done = sum(os.path.exists(x) for x in segs)
        print(f'[1/3] merender {nframes} frame · {W}×{H} · {fps} fps · {dur - mulai:.1f} detik' + (f' (mulai {mulai:g})' if mulai else '')
              + (f' · {done} dari {len(segs)} segmen sudah jadi, dilanjutkan' if done else ''))
        todo = sum(min(nframes, (k + 1) * seg) - k * seg for k, x in enumerate(segs) if not os.path.exists(x))
        t0, made = time.time(), 0

        def lapor(i):   # tiap 5 detik video: perkiraan sisa waktu
            n = made + i - a
            if i % (fps * 5) == 0 and 0 < n < todo:
                print(f'   {i}/{nframes} frame · kira-kira {(time.time() - t0) / n * (todo - n):.0f} detik lagi')
        for k, path in enumerate(segs):
            if os.path.exists(path):
                continue
            a, b = k * seg, min(nframes, (k + 1) * seg)
            for coba in range(3):
                try:
                    render_segment(ch, a, b, fps, W, H, path + '.tmp', ffmpeg, lapor, crf, mulai)
                    os.replace(path + '.tmp', path)
                    break
                except (ConnectionError, OSError) as e:
                    if coba == 2:
                        raise
                    print(f'   ! Chrome terputus ({e}); dibuka ulang, segmen {k + 1} diulang', flush=True)
                    ch.close()
                    ch, info = open_page(port, url, tegak)
            made += b - a
        lst = os.path.join(work, 'daftar.txt')
        with open(lst, 'w', encoding='utf-8') as f:
            f.writelines("file '%s'\n" % pathlib.Path(x).as_posix() for x in segs)
        subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy',
                        '-movflags', '+faststart', silent_path], check=True)
        shutil.rmtree(work, ignore_errors=True)
        return dur, info.get('a')
    finally:
        ch.close()


def ukur(path, ffmpeg, af=None):
    """(durasi dtk, puncak sejati dBTP | None) dari ffmpeg; af='ebur128=peak=true' untuk puncak."""
    cmd = [ffmpeg, '-hide_banner', '-nostats', '-i', path] + (['-af', af, '-f', 'null', '-'] if af else [])
    e = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', e)
    tp = re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', e)
    return (int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else None,
            float(tp[-1]) if tp and tp[-1] != '-inf' else None)


def cek_tutup(proj, plan, dur, ffmpeg, batas=-6.0):
    """Peringatan efek yang menutup VO (satu cara ukur skill, suara-elevenlabs.md §5): tiap jalur diberi pembobotan mirip K
    (highpass 60 Hz + treble +4 dB di 1,5 kHz) di 16 kHz, yaitu pita bicara (energi di atas 8 kHz hampir tidak menutup
    ucapan), lalu energi jendela 200 ms (langkah 50 ms). Per efek: jumlah energi efek dibagi jumlah energi VO di jendela saat
    keduanya berbunyi (efek > -45 dB, VO > -40 dB). Bersamaan >= .3 dtk: di atas batas -6 dB = menutup; .1-.3 dtk: bila
    lebih keras dari VO."""
    SR, WIN, HOP, cache = 16000, 3200, 800, {}
    def baca(src):
        if src not in cache:
            r = subprocess.run([ffmpeg, '-nostdin', '-loglevel', 'error', '-i', os.path.join(proj, src), '-af',
                                'highpass=f=60,treble=g=4:f=1500', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
            a = array.array('f'); a.frombytes(r.stdout[:len(r.stdout) // 4 * 4]); cache[src] = a
        return cache[src]
    vo = [e for e in plan.get('vo') or [] if os.path.exists(os.path.join(proj, e['src']))]
    if not vo:
        return
    N = int(dur * SR) + WIN
    V = array.array('d', bytes(8 * N))
    for e in vo:
        a, o, v = baca(e['src']), int(float(e.get('at', 0)) * SR), float(e.get('vol', 1))
        for k in range(min(len(a), N - o)): V[o + k] += a[k] * v
    cv = list(itertools.accumulate((x * x for x in V), initial=0.0))
    for e in plan.get('sfx') or []:
        if not os.path.exists(os.path.join(proj, e['src'])):
            continue
        a, o, v = baca(e['src']), int(float(e.get('at', 0)) * SR), float(e.get('vol', .5))
        a = a[int(float(e.get('dari', 0)) * SR):][:int(float(e['panjang']) * SR) if e.get('panjang') else None]
        cs = list(itertools.accumulate((x * x * v * v for x in a), initial=0.0))
        es = ev = 0.0; n = 0
        for k0 in range(max(0, (o - WIN) // HOP * HOP), min(N - WIN, o + len(a)), HOP):   # grid jendela waktu yang sama untuk semua efek
            j0, j1 = min(max(0, k0 - o), len(a)), min(max(0, k0 + WIN - o), len(a))
            e_s = (cs[j1] - cs[j0]) / WIN; e_v = (cv[k0 + WIN] - cv[k0]) / WIN
            if e_s < 3e-5 or e_v < 1e-4: continue
            es += e_s; ev += e_v; n += 1
        lama = n * HOP / SR
        if n and lama >= .1:
            d = 10 * math.log10(es / ev)
            if (lama >= .3 and d > batas) or d > 0:
                print(f'   ! efek {e["src"]} di {float(e.get("at", 0)):.2f} dtk menutup VO: {d:+.1f} dB dari VO selama {lama:.1f} dtk'
                      f' (patokan <= {batas:+.0f} dB); turunkan vol-nya')


def mix_audio(proj, plan, dur, out_m4a, ffmpeg, mulai=0.0):
    inputs, filters, labels = [], [], []
    pakai = {}                       # VO/SFX: satu input per berkas, dipakai ulang lewat asplit (perintah tetap pendek)

    def ada(src):
        path = os.path.join(proj, src)
        if not os.path.exists(path):
            print(f'   ! file audio tidak ada, dilewati: {src}')
            return None
        return path

    def add(src, at, vol, extra='', loop=False):
        path = ada(src)
        if not path:
            return
        k = inputs.count('-i')
        if loop:
            inputs.extend(['-stream_loop', '-1'])
        inputs.extend(['-i', path])
        ms = int(round(max(0.0, float(at)) * 1000))
        filters.append(f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo{extra},volume={vol},adelay={ms}|{ms}[a{len(labels)}]')
        labels.append(f'[a{len(labels)}]')

    for e, bawaan in [(x, 1) for x in plan.get('vo') or []] + [(x, .5) for x in plan.get('sfx') or []]:
        if float(e.get('at', 0)) < dur:
            path = ada(e['src'])
            if path:
                pakai.setdefault(path, []).append((e.get('vol', bawaan), int(round(max(0.0, float(e.get('at', 0))) * 1000)),
                                                   float(e.get('dari', 0)), e.get('panjang'), float(e.get('pudar', 0))))
    for path, guna in pakai.items():
        k = inputs.count('-i')
        inputs.extend(['-i', path])
        f = f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo'
        filters.append(f + (f',asplit={len(guna)}' + ''.join(f'[s{k}_{j}]' for j in range(len(guna))) if len(guna) > 1 else f'[s{k}_0]'))
        for j, (vol, ms, dari, panjang, pd) in enumerate(guna):   # potong & pudar per entri: dari, panjang, pudar (detik)
            potong = (f'atrim=start={dari}' + (f':duration={panjang}' if panjang else '') + ',asetpts=PTS-STARTPTS,') if dari or panjang else ''
            pudar = f'afade=t=out:st={max(0, float(panjang) - pd):.3f}:d={pd},' if pd and panjang else ''
            filters.append(f'[s{k}_{j}]{potong}{pudar}volume={vol},adelay={ms}|{ms}[a{len(labels)}]')
            labels.append(f'[a{len(labels)}]')
    mus = plan.get('music')
    if mus and ada(mus['src']):
        md = ukur(os.path.join(proj, mus['src']), ffmpeg)[0]
        if md and md < dur - .05 and not mus.get('loop'):
            print(f'   ! musik {md:.1f} dtk lebih pendek dari video {dur:.1f} dtk: sisanya tanpa musik. Buat musik sepanjang video'
                  f' + 1 dtk, atau tulis loop:true bila musiknya memang bisa diulang.')
        pd = float(mus.get('pudar', 1.8))          # pudar akhir; 0 = tanpa pudar (pukulan akhir tetap utuh)
        add(mus['src'], 0, mus.get('vol', .15),
            f',atrim=0:{dur:.2f}' + (f',afade=t=out:st={max(0, dur - pd - .2):.2f}:d={pd}' if pd > 0 else ''), loop=bool(mus.get('loop')))
    for lp in plan.get('loops') or []:   # suara suasana yang diulang pada rentang tertentu: {src, from, to, vol}
        a, b = float(lp['from']), min(float(lp['to']), dur)
        if b > a:
            add(lp['src'], a, lp.get('vol', .4), f',atrim=0:{b - a:.2f},asetpts=N/SR/TB,afade=t=in:d=0.5,'
                                                   f'afade=t=out:st={max(0, b - a - .7):.2f}:d=0.7', loop=True)
    if not labels:
        return False
    if plan.get('sfx'):
        cek_tutup(proj, plan, dur, ffmpeg)
    fc = (';'.join(filters) + ';' + ''.join(labels) +
          f'amix=inputs={len(labels)}:normalize=0:dropout_transition=0,apad=whole_dur={dur:.3f},atrim={mulai:.3f}:{dur:.3f},'
          f'asetpts=N/SR/TB[mix]')
    raw = out_m4a + '.wav'
    subprocess.run([ffmpeg, '-y', '-loglevel', 'error', *inputs, '-filter_complex', fc, '-map', '[mix]', '-c:a', 'pcm_s16le', raw],
                   check=True)
    turun = 0.0
    for _ in range(3):                             # loudnorm satu lintasan bisa melewati TP; ukur lalu turunkan bila perlu
        subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-i', raw, '-af', f'loudnorm=I=-15:TP=-1.5:LRA=11,volume={-turun:.2f}dB,apad=whole_dur={dur - mulai:.3f},atrim=0:{dur - mulai:.3f}',
                        '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', out_m4a], check=True)
        tp = ukur(out_m4a, ffmpeg, 'ebur128=peak=true')[1]
        if tp is None or tp <= -1.0:
            break
        turun += tp + 1.5
        print(f'   puncak sejati {tp:+.1f} dBTP, diturunkan {turun:.1f} dB')
    os.remove(raw)
    return True


def main():
    sys.stdout.reconfigure(line_buffering=True, errors='replace')
    ap = argparse.ArgumentParser(description='Ekspor proyek Sulap Motion menjadi MP4 lengkap dengan audio.')
    ap.add_argument('proyek', nargs='?', default='.', help='folder yang memuat index.html (bawaan: folder aktif)')
    ap.add_argument('--fps', type=int, default=30)
    ap.add_argument('--sampai', type=float, default=0, help='hanya merender N detik pertama (uji cepat)')
    ap.add_argument('--out', default='', help='nama file MP4 (bawaan: nama folder proyek)')
    ap.add_argument('--html', default='index.html')
    ap.add_argument('--tanpa-audio', action='store_true')
    ap.add_argument('--tegak', action='store_true', help='versi 9:16: halaman dibuka dengan ?r=916')
    ap.add_argument('--port', type=int, default=0, help='port DevTools Chrome (bawaan: port bebas otomatis)')
    ap.add_argument('--dari', type=float, default=0, help='mulai dari detik ini (dengan --sampai: rentang)')
    ap.add_argument('--crf', type=int, default=17, help='kualitas x264 (bawaan 17; 20–23 untuk berkas lebih kecil)')
    ap.add_argument('--escala', type=float, default=1.0, help='render cepat: kanvas WebGL diperkecil (0.667 = 720p pada 1080p), keluaran tetap penuh; halaman harus membaca ?rs=')
    ap.add_argument('--padu-ulang', action='store_true', help='padukan ulang audio ke MP4 yang sudah ada, tanpa render frame')
    a = ap.parse_args()

    proj = os.path.abspath(a.proyek)
    html = os.path.join(proj, a.html)
    if not os.path.exists(html):
        sys.exit(f'{a.html} tidak ditemukan di {proj}')
    ffmpeg = find_ffmpeg()
    out = a.out or (os.path.basename(proj.rstrip(os.sep)) + ('-cek' if a.sampai or a.dari else '') + '.mp4')
    out = out if os.path.isabs(out) else os.path.join(proj, out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    stem = os.path.splitext(os.path.basename(out))[0]
    silent = os.path.join(proj, f'.{stem}-silent.mp4')
    mix = os.path.join(proj, f'.{stem}-mix.m4a')

    try:
        if a.padu_ulang:                           # hanya audio: video diambil dari MP4 yang sudah ada
            if not os.path.exists(out):
                sys.exit(f'{out} belum ada: render dulu tanpa --padu-ulang')
            url = pathlib.Path(html).resolve().as_uri() + '?clean=1' + ('&r=916' if a.tegak else '')
            ch, info = open_page(a.port, url, a.tegak); ch.close()
            dur, plan = min(float(info['d']), a.sampai or 1e9), info.get('a')
            subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-i', out, '-map', '0:v', '-c', 'copy', silent], check=True)
            print('[1/3] frame tidak dirender ulang (--padu-ulang)')
        else:
            dur, plan = render_frames(html, a.fps, a.sampai, silent, os.path.join(proj, f'.render-{stem}'), ffmpeg, a.port,
                                      a.tegak, a.crf, a.dari, a.escala)
    except KeyboardInterrupt:
        sys.exit('\nDihentikan. Jalankan perintah yang sama lagi untuk melanjutkan dari segmen terakhir yang jadi.')

    print('[2/3] memadukan audio')
    has_audio = False
    if plan and not a.tanpa_audio:
        has_audio = mix_audio(proj, plan, dur, mix, ffmpeg, a.dari)
    if not has_audio:
        print('   (tidak ada audio)')

    print('[3/3] menyatukan video + audio')
    if has_audio:
        subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-i', silent, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-c:a', 'copy', '-t', f'{dur - a.dari:.3f}', '-movflags', '+faststart', out], check=True)
        os.remove(mix)
        os.remove(silent)
    else:
        shutil.move(silent, out)
    nf = int(round((dur - a.dari) * a.fps))
    e = subprocess.run([ffmpeg, '-hide_banner', '-i', out, '-map', '0:v', '-c', 'copy', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    hit = re.findall(r'frame=\s*(\d+)', e)
    if hit and int(hit[-1]) != nf:
        print(f'   ! jumlah frame {hit[-1]}, seharusnya {nf}: periksa sebelum dikirim')
    tp = ukur(out, ffmpeg, 'ebur128=peak=true')[1] if has_audio else None
    print('beres ->', out, f'({hit[-1] if hit else "?"} frame' + (f', puncak sejati {tp:+.1f} dBTP)' if tp is not None else ')'))


if __name__ == '__main__':
    main()
