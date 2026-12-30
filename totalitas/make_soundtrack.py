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
tn=[(W(2,'“Aduh'),W(3,'Di')),(W(4,'Sementara'),W(5,'Beda')),(W(8,'Jangan'),W(9,'Pak',1)),(W(11,'bukan'),W(11,'mengorbankan'))]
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
def tick(at,n,d=.5,v=.09): [popp(at+i*d,v,1.7 if i%2 else 1.4) for i in range(n)]
def typ(at,n,v=.05): [hiss(at+i*.085+.02*(i%3),.03,v) for i in range(n)]
def grr(at,n=5,v=.13): [low(at+i*.13,v) for i in range(n)]
[popp(.15+i*.12,.2,.8+.15*i) for i in range(4)]; typ(.5,14); ding(W(1,'karakter'),84,.12)
typ(W(1,'sibuk'),14); tick(W(1,'menunggu')-.2,4,.3); grr(W(1,'hobinya')); boom(W(1,'ngomel'),.25); row(1,'santainya',0,6,.12,.1); whoosh(W(1,'Tapi'),.3); [popp(W(1,'semuanya')+i*.2,.2,.7+.1*i) for i in range(4)]; row(1,'satu',0,3)
popp(W(2,'Budi')); typ(W(2,'pagi'),26); [popp(W(2,'pagi')+i*.13,.09,.8+.03*i) for i in range(16)]; grr(W(2,'ngomel')); [whoosh(W(2,'“Aduh')+i*.5,.16) for i in range(4)]; [popp(W(2,'nggak',1)+i*.09,.1,.8+.03*i) for i in range(14)]
tick(W(3,'melirik')-.1,5,.28); [popp(W(3,'merapikan')+.1+i*.17,.2,1+.12*i) for i in range(4)]; popp(W(3,'tas')+.4,.28,.6); tick(W(3,'“Ayo'),4,.25,.12); [ding(W(3,'lima')+i*.22,79,.15) for i in range(5)]; whoosh(W(3,'jangan'),.3)
grr(W(4,'memarahi')); boom(W(4,'memarahi'),.35); zap(W(4,'“Ini')-.1); boom(W(4,'“Ini'),.55); [boom(W(4,'Kok'),.35),popp(W(4,'salah')-.1,.3,.5)]
popp(W(5,'Beda')+.1,.26,1.2); popp(W(5,'Ditanya'),.24,.8); haha(W(5,'“Hehehe'),5); ding(W(5,'siap'),88); arp(W(5,'meyakinkan'),.1); low(W(5,'tapi'),.15); popp(W(5,'tapi')+.2); row(5,'misteri',0,3,.12)
arp(W(6,'Arman'),.13); boom(W(6,'Untungnya'),.25); row(6,'harus',0,4,.12); tick(W(6,'menjaga')+.1,8,.16,.08)
grr(W(7,'kewalahan'),4,.1); popp(W(7,'berkata')); popp(W(7,'kerja'),.24); ding(W(7,'bagus'),86); whoosh(W(7,'mengatur'),.25); [popp(W(7,'prioritas')-.3+i*.07,.12,1+.05*i) for i in range(9)]; ding(W(7,'prioritas')+.3,88)
[popp(64.2+i*.1,.09,.8+.03*i) for i in range(18)]; whoosh(W(7,'tapi',1)-.1,.3); [ding(W(7,'tapi',1)+.4+i*.45,79+3*i,.13) for i in range(4)]; arp(W(7,'diselesaikan'),.12)
whoosh(W(8,'“Pulang'),.2); ding(W(8,'masalah')-.1,86); popp(W(8,'Tapi')); [ding(W(8,'pastikan')+.05+i*.4,79+3*i,.12) for i in range(4)]; low(W(8,'hari'),.12); boom(W(8,'beban'),.5)
grr(W(9,'Rudi')); popp(W(9,'mengingatkan')); popp(W(9,'menunjukkan')-.1,.24,.7); boom(W(9,'kesalahan')-.15,.35); whoosh(W(9,'tapi')-.1,.25); row(9,'membantu',0,5,.18,.14); arp(W(9,'baik')-.1,.13)
popp(W(10,'“Andi')); ding(W(10,'senyumnya'),86); arp(W(10,'dipertahankan'),.09); popp(W(10,'Tapi')); typ(W(10,'progresnya'),14); ding(W(10,'lupa')+.3,91,.18)
[popp(96.8+i*.52,.13,.6 if i%2 else .75) for i in range(7)]; popp(W(11,'totalitas'),.26); boom(W(11,'totalitas'),.25); row(11,'lembur',0,4,.15); boom(W(11,'hari'),.4); arp(W(11,'kehidupan'),.11)
popp(W(11,'perusahaan')-.4,.24,.6); coins(11,'gaji',0,3); popp(W(11,'fasilitas')-.1); row(11,'kesempatan',0,3,.12); ding(W(11,'kepercayaan'),88); whoosh(W(11,'sepantasnya'),.25); boom(W(11,'terbaik'),.4); arp(W(11,'terbaik'),.14)
popp(W(12,'dua')-.1); popp(W(12,'dua')+.15,.22,1.3); [popp(W(12,'menghargai')-.1+i*.34,.17,1.1+.08*i) for i in range(5)]; [ding(W(12,'menghargai',1)-.1+i*.34,81+2*i,.11) for i in range(5)]
popp(W(13,'Nah'),.26,.7); [popp(W(13,'karakter')-.25+i*.14,.22,.8+.15*i) for i in range(4)]; tick(W(13,'paling'),6,.31); popp(128.5); arp(W(13,'diperbaiki')+.2,.12); [whoosh(W(13,'agar')+i*.6,.12) for i in range(3)]; row(13,'lebih',0,5,.06)
[popp(W(13,'Ceritakan')-.05+i*.2,.18,1+.1*i) for i in range(5)]; arp(W(13,'komentar')+.15,.1)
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
