# render.py PROJECT WxH SECONDS FPS OUT.mp4 [AUDIO DELAY_S]   (env QUERY=boneka=gambar2 untuk parameter halaman)
import sys, time, subprocess, os, shutil
from playwright.sync_api import sync_playwright
proj, size, sec, fps, out = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
W, H = map(int, size.split('x')); fr = out + '.frames'; shutil.rmtree(fr, ignore_errors=True); os.makedirs(fr)
srv = subprocess.Popen(['python3','-m','http.server','8768','-d',proj], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
t0 = time.time()
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width':W,'height':H}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:8768/index.html?capture&size={W}x{H}' + ('&' + os.environ['QUERY'] if os.environ.get('QUERY') else ''))
    pg.wait_for_function('window.__papercraft && window.__papercraft.ready', timeout=180000)
    pg.wait_for_function('window.__bonekaSiap !== false', timeout=60000)
    pg.evaluate('__papercraft.restart()')
    N = round(sec * fps)
    for i in range(N):
        pg.evaluate(f'__papercraft.step(1/{fps})')
        pg.screenshot(path=f'{fr}/f{i:05d}.png')
        if i % 24 == 0: print(f'frame {i}/{N} {time.time()-t0:.0f}s', flush=True)
    print('errors', errs[:5]); b.close()
srv.kill()
cmd = ['ffmpeg','-loglevel','error','-y','-framerate',str(fps),'-i',f'{fr}/f%05d.png']
if len(sys.argv) > 6:
    d = int(float(sys.argv[7]) * 1000)
    cmd += ['-i', sys.argv[6], '-filter_complex', f'[1:a]adelay={d}|{d},apad[a]', '-map','0:v','-map','[a]','-shortest','-c:a','aac','-b:a','192k']
cmd += ['-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-movflags','+faststart', out]
subprocess.run(cmd, check=True); print('done', out, f'{time.time()-t0:.0f}s')
