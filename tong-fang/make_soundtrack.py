"""Mixes assets/audio/soundtrack.mp3: voice-over clips + music and effects synthesized here (numpy + ffmpeg)."""
import numpy as np, subprocess, json, os
H=os.path.dirname(os.path.abspath(__file__)); V=json.load(open(H+'/timing.json')); SR=44100
D=round(V[-1]['at']+V[-1]['dur']+.9,1); N=int(SR*D); rng=np.random.default_rng(5)
mus=np.zeros((N,2)); fx=np.zeros((N,2)); vo=np.zeros(N)
f=lambda m:440*2**((m-69)/12); T=lambda d:np.arange(int(SR*d))/SR
def add(bus,x,at,v=1,pan=0):
    i=int(max(at,0)*SR); x=x[:max(0,N-i)]*v; bus[i:i+len(x),0]+=x*np.sqrt((1-pan)/2); bus[i:i+len(x),1]+=x*np.sqrt((1+pan)/2)
def W(c,w,n=0): return [x[1] for x in V[c-1]['words'] if x[0].lower().startswith(w.lower())][n]
def noise(d,fc,lo=40):
    n=int(SR*d); X=np.fft.rfft(rng.standard_normal(n)); q=np.fft.rfftfreq(n,1/SR); x=np.fft.irfft(X/(1+(q/fc)**4)*(q>lo),n); return x/np.abs(x).max()
# --- music: a light, playful pluck-and-pad loop in C major, 100 BPM; minor for the problem parts
B=.6; bar=4*B
prog=[(48,(60,64,67)),(43,(59,62,67)),(45,(60,64,69)),(41,(60,65,69))]; tense=[(45,(60,64,69)),(41,(60,65,69)),(38,(62,65,69)),(40,(59,64,68))]
tn=[(0,W(1,'Tetapi')),(W(5,'Orang'),W(5,'mengaku')),(W(10,'Namun'),W(12,'Ini')),(W(12,'bukan'),W(12,'Terlebih'))]
def pluck(m,d=.32):
    t=T(d); return sum(np.sin(2*np.pi*f(m)*h*t)/h for h in(1,2,3,5))*np.exp(-9*t)*np.minimum(1,t/.004)
for b in range(int(D/bar)+1):
    t0=b*bar; ten=any(a<=t0+.6<e for a,e in tn); root,ch=(tense if ten else prog)[b%4]
    t=T(bar+.5); e=np.minimum(1,t/.25)*np.clip((bar+.5-t)/.5,0,1)
    for j,m in enumerate(ch):
        for q,p in((-.003,-.6),(.003,.6)): add(mus,sum(np.sin(2*np.pi*f(m-12*(j==0))*(1+q)*h*t+j)/h**1.7 for h in(1,2,3,4,5))*e,t0,.028,p)
    add(mus,(np.sin(2*np.pi*f(root)*t)+.4*np.sin(4*np.pi*f(root)*t))*e,t0,.10)
    for s in range(8):
        add(mus,pluck([root+24,ch[0],ch[1],ch[2],ch[1]+12,ch[2],ch[1],ch[0]][s]),t0+s*B/2,.055,(-1)**s*.45)
    t=T(.35)
    for s in (0,2): add(mus,np.sin(2*np.pi*np.cumsum(48+80*np.exp(-28*t))/SR)*np.exp(-9*t),t0+s*B,.18)
    for s in (1,3): add(mus,noise(.16,6000,900)*np.exp(-26*T(.16)),t0+s*B,.05)
# --- effects
def whoosh(at,v=.32): x=noise(.6,2600,200); u=np.linspace(0,1,len(x)); add(fx,x*np.sin(np.pi*u)**2,at-.12,v)
def boom(at,v=.6):
    t=T(1.6); add(fx,np.sin(2*np.pi*np.cumsum(32+90*np.exp(-7*t))/SR)*np.exp(-2.6*t),at,v); x=noise(1.2,1200); add(fx,x*np.exp(-6*T(1.2)[:len(x)]),at,v*.5)
def popp(at,v=.2,hi=1): t=T(.13); add(fx,np.sin(2*np.pi*np.cumsum((380+520*t/.13)*hi)/SR)*np.sin(np.pi*t/.13),at,v)
def ding(at,m=86,v=.12):
    t=T(1.1); add(fx,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-6*t))*np.exp(-4*t),at,v)
def zap(at,v=.13): t=T(.4); add(fx,np.sign(np.sin(2*np.pi*np.cumsum(90+60*rng.standard_normal(len(t)).cumsum()/60)/SR))*noise(.4,5000,300)[:len(t)]*np.exp(-8*t),at,v)
import re # every scene change in index.html gets a soft whoosh
for c,w,n in re.findall(r"^scene\(T\((\d+),'([^']+)'(?:,([\d+]+))?\)",open(H+'/index.html').read(),re.M): whoosh(W(int(c),w,sum(map(int,n.split('+'))) if n else 0)-.2,.22)
def row(c,w,n=0,k=5,d=.12,v=.17): [popp(W(c,w,n)-.1+i*d,v,1+.1*i) for i in range(k)]
def arp(at,v=.08): [ding(at+i*.11,m,v) for i,m in enumerate((72,76,79,84,88))]
def coins(c,w,n=0,k=5): [ding(W(c,w,n)+i*.14,88+i%3*3,.055) for i in range(k)]
def low(at,v=.12): t=T(.7); add(fx,np.sin(2*np.pi*np.cumsum(420-300*t)/SR)*np.sin(np.pi*t/.7),at,v)
def haha(at,n=4,v=.1): # a cartoon giggle: short falling chirps
    for i in range(n):
        t=T(.09); add(fx,np.sin(2*np.pi*np.cumsum((760-60*i)-1800*t)/SR)*np.sin(np.pi*t/.09),at+i*.12,v)
def hiss(at,d=.3,v=.07): x=noise(d,9000,1500); add(fx,x*np.sin(np.pi*np.linspace(0,1,len(x))),at,v)
hiss(0,.25); low(.2,.08); [popp(.95+i*.22,.18,.7) for i in range(3)]; whoosh(W(1,'Tetapi'),.25); arp(W(1,'Tetapi')+.15); ding(W(1,'berubah'),88); whoosh(W(1,'Terima')-.1,.28); arp(W(1,'Terima'),.1)
popp(8.05,.24); row(2,'legendaris',0,5,.07); [popp(10.4+i*.16,.1,1.6-.1*i) for i in range(9)]; hiss(11.3,.45); [(popp(12.1+i*.2 if i<2 else W(2,'sering')-.1+(i-2)*.2,.2,1+.08*i),) for i in range(6)]
row(2,'lelucon',0,10,.09,.1); haha(W(2,'lelucon')); haha(W(2,'nasional'),5); row(3,'apa',0,3); boom(W(3,'terkenal'),.4); arp(W(3,'terkenal'))
row(4,'pengobatan',0,4,.22); popp(W(4,'beroperasi')); whoosh(W(4,'Kelapa')-.25,.3); row(4,'Kelapa',0,6,.06); ding(W(4,'Jakarta'),84,.14)
popp(W(5,'testimoni')); [popp(32.75+i*.38,.2,.8+.1*i) for i in range(3)]; low(W(5,'masalah'),.08); [ding(W(5,'mengaku')+i*.3,79+4*i,.1) for i in range(3)]; popp(W(5,'menjalani'))
[popp(40.4+i*.28,.22,1+.15*i) for i in range(3)]; ding(W(6,'mudah'),86,.14); row(6,'ternyata',0,8,.12,.12); boom(W(6,'fenomena'),.35); haha(W(6,'fenomena')+.1,6)
popp(W(7,'parodi'),.26); haha(W(7,'parodi')+.2,5); popp(W(7,'kasih')-.6,.26); arp(W(7,'kasih')-.3); row(7,'digunakan',0,8,.08,.12); haha(W(7,'lelucon'),5)
ding(W(7,'percintaan'),88); popp(W(7,'pekerjaan')); popp(W(7,'politik'),.2,.7); popp(W(7,'sehari'),.2,1.3); haha(W(7,'sehari')+.3)
row(8,'menyebar',0,4,.15); [popp(W(8,'Twitter')+i*.13,.12,2) for i in range(3)]; [ding(W(8,'BlackBerry')+i*.3,91,.07) for i in range(6)]
[popp(W(8,'banyak')-.35+i*.075,.09,.8+.025*i) for i in range(36)]; haha(W(8,'lelucon'),6); arp(W(8,'terkenal'),.1)
popp(W(9,'mencari')-.2); whoosh(W(9,'justru'),.35); haha(W(9,'berubah'),5); arp(W(9,'hiburan'),.1); haha(W(9,'nasional'),5)
low(W(10,'popularitas'),.12); zap(W(10,'kontroversi')-.05); boom(W(10,'kontroversi'),.65); popp(W(10,'KPI')-.1,.22,.6); [popp(W(10,'teguran')+.05+i*.22,.22,.8) for i in range(3)]; hiss(W(10,'terkait')+.1,.5,.08); [boom(W(10,'iklan')+i*.12,.25) for i in range(3)]
popp(W(11,'persoalannya')-.2); popp(W(11,'testimoni')-.1,.2,1.2); popp(W(11,'promosi')-.2,.24); coins(11,'diskon',0,3); boom(W(11,'layanan'),.25)
ding(95.1,86); arp(W(12,'sembuh')); popp(W(12,'pengobatan')); row(12,'metode',0,4,.09); ding(W(12,'berhasil')-.1,88); [popp(W(12,'berhasil')+.12+i*.22,.24,.5) for i in range(3)]
ding(W(12,'informasi'),84); boom(W(12,'bertanggung'),.35); arp(W(12,'bertanggung')+.1); [popp(107.3+i*.2,.09,1.6) for i in range(15)]; popp(W(13,'nama')); ding(W(13,'mudah'),86); arp(W(13,'dikenali')); hiss(W(13,'generasi')-.2,.25,.05)
[(hiss(W(14,'iklan')-.1+i*.75,.12,.06),popp(W(14,'iklan')+i*.75,.2,1+.1*i)) for i in range(6)]; row(14,'ikonik',0,6,.06); [popp(121.5+i*.87,.16,1.2) for i in range(4)]; row(14,'mungkin',0,2); ding(W(14,'TikTok'),88)
[popp(125.2+i*.22,.18,1+.1*i) for i in range(5)]; arp(W(14,'komentar')+.1,.1)
# --- voice on top, everything else ducks under it
for i,c in enumerate(V,1):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{H}/assets/audio/vo{i}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32); a=int(c['at']*SR); vo[a:a+len(x)]+=x[:N-a]
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.01]**2))
vo*=.16/rms(vo); win=int(.25*SR); env=np.sqrt(np.convolve(vo**2,np.ones(win)/win,'same')); duck=1-.45*np.clip(env/.08,0,1)
mus*=.05/np.sqrt(np.mean(mus**2)); fade=np.clip((D-np.arange(N)/SR)/1.2,0,1)
bed=mus*duck[:,None]*fade[:,None]; fxd=fx*(1-.45*np.clip(env/.08,0,1))[:,None]*.6
print('VO vs bed while speaking: %.1f dB'%(20*np.log10(rms(vo)/np.sqrt(np.mean(((bed+fxd).mean(1)[env>.05])**2)))))
mix=np.tanh((bed+fxd+vo[:,None])*1.1); mix*=.89/np.abs(mix).max()
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-b:a','192k',H+'/assets/audio/soundtrack.mp3'],input=mix.astype(np.float32).tobytes(),check=True)
