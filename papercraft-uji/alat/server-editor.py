#!/usr/bin/env python3
"""Server lokal untuk editor karakter kertas.

Menyajikan folder papercraft-uji/ dan menerima POST /simpan?nama=<nama>.json dari tombol "Simpan ke proyek",
lalu menulis file itu ke papercraft-uji/karakter/. Hanya mendengar di 127.0.0.1.

    python3 alat/server-editor.py            # lalu buka http://127.0.0.1:8000/editor/
    python3 alat/server-editor.py 8123       # port lain
"""
import http.server, json, os, re, sys, urllib.parse
from functools import partial

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KARAKTER = os.path.join(AKAR, 'karakter')
NAMA_SAH = re.compile(r'^[a-z0-9][a-z0-9_-]{0,60}\.json$')


class Penangan(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')   # editor selalu membaca versi terbaru
        super().end_headers()

    def balas(self, kode, teks):
        data = teks.encode('utf-8')
        self.send_response(kode)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        url = urllib.parse.urlparse(self.path)
        if url.path != '/simpan':
            return self.balas(404, 'tidak ada')
        nama = urllib.parse.parse_qs(url.query).get('nama', [''])[0]
        if not NAMA_SAH.match(nama):
            return self.balas(400, 'nama file tidak sah (huruf kecil, angka, - atau _, diakhiri .json)')
        panjang = int(self.headers.get('Content-Length') or 0)
        if panjang <= 0 or panjang > 2_000_000:
            return self.balas(400, 'isi kosong atau terlalu besar')
        try:
            data = json.loads(self.rfile.read(panjang).decode('utf-8'))
            if not isinstance(data, dict) or not isinstance(data.get('bagian'), list) or 'palet' not in data or 'rangka' not in data:
                raise ValueError('bukan data karakter')
        except Exception as e:
            return self.balas(400, f'JSON tidak sah: {e}')
        os.makedirs(KARAKTER, exist_ok=True)
        tujuan = os.path.join(KARAKTER, nama)
        with open(tujuan + '.tmp', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write('\n')
        os.replace(tujuan + '.tmp', tujuan)
        print(f'tersimpan: karakter/{nama}')
        self.balas(200, f'karakter/{nama}')


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), partial(Penangan, directory=AKAR))
    print(f'Editor karakter: http://127.0.0.1:{port}/editor/   (Ctrl+C untuk berhenti)')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
