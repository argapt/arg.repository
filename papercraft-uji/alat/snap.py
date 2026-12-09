# snap.py PROJECT OUTDIR WxH t1,t2,... [query]  -> stills at film times (fixed clock, 24 fps steps)
import sys, time, subprocess, os
from playwright.sync_api import sync_playwright
proj, out, size, times = sys.argv[1], sys.argv[2], sys.argv[3], [float(x) for x in sys.argv[4].split(',')]
W, H = map(int, size.split('x')); os.makedirs(out, exist_ok=True)
srv = subprocess.Popen(['python3','-m','http.server','8767','-d',proj], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width':W,'height':H})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type=='error' and errs.append(m.text))
    t0=time.time(); pg.goto(f'http://127.0.0.1:8767/index.html?capture&size={W}x{H}'+('&'+sys.argv[5] if len(sys.argv)>5 else ''))
    pg.wait_for_function('window.__papercraft && window.__papercraft.ready || window.__perr', timeout=180000)
    pg.wait_for_function('window.__bonekaSiap !== false', timeout=60000)
    print('ready', round(time.time()-t0,1), errs[:5])
    pg.evaluate('__papercraft.restart()'); cur=0.0
    for t in times:
        n = round((t-cur)*24)
        for i in range(n): pg.evaluate('__papercraft.step(1/24)')
        cur = t
        pg.screenshot(path=f'{out}/t{t:05.2f}.png'); print('shot', t, round(time.time()-t0,1))
    print('errors', errs[:5]); b.close()
srv.kill()
