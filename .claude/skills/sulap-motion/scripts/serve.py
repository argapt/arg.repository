"""Server file statis yang menolak cache.

Server http.server bawaan Python membiarkan browser menyimpan modul JS secara heuristik,
akibatnya perubahan timeline/scene terkadang tidak muncul meski halaman di-reload.
Header Cache-Control: no-store memaksa browser selalu mengambil file terbaru.

Cara pakai:  python tools/serve.py   (port 5178)
"""
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5178

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *args):
        pass  # dibuat hening; log tiap request tidak diperlukan

if __name__ == '__main__':
    print(f'serving on http://127.0.0.1:{PORT} (no-store)')
    ThreadingHTTPServer(('127.0.0.1', PORT), NoCacheHandler).serve_forever()
