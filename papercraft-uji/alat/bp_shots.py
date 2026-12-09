import time, subprocess, math, json, sys
from playwright.sync_api import sync_playwright
W,H = map(int, sys.argv[1].split('x')); shots = json.loads(sys.argv[2])
srv = subprocess.Popen(['python3','-m','http.server','8773','-d','bp'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width':W,'height':H}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:8773/index.html?capture&size={W}x{H}')
    pg.wait_for_function('window.__papercraft && window.__papercraft.ready', timeout=120000)
    pg.evaluate('__papercraft.restart()')
    for i in range(72): pg.evaluate('__papercraft.step(1/24)')
    fov = pg.evaluate('__papercraft.camera.fov'); aspect=W/H
    for name, (x, ty, z, yaw, pitch, span) in shots.items():
        vf = span if aspect<=1 else span   # span = visible height
        d = span/2/math.tan(math.radians(fov)/2)
        pr = math.radians(pitch)
        ov={'pos':[x+math.sin(yaw)*math.cos(pr)*d, ty+math.sin(pr)*d, z+math.cos(yaw)*math.cos(pr)*d], 'look':[x,ty,z]}
        pg.evaluate(f'window.__camOverride={json.dumps(ov)}'); pg.evaluate('__papercraft.step(1/24)')
        pg.screenshot(path=f'banding/{name}.png'); print('shot', name, flush=True)
    print('errors', errs[:5]); b.close()
srv.kill()
