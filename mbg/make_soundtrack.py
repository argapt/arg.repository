"""Mixes assets/audio/soundtrack.mp3: voice-over clips + music and effects synthesized here (numpy + ffmpeg)."""
import numpy as np, subprocess, json, os
H=os.path.dirname(os.path.abspath(__file__)); V=json.load(open(H+'/timing.json')); SR=44100
D=round(V[-1]['at']+V[-1]['dur']+2.1,1); N=int(SR*D); rng=np.random.default_rng(5)
mus=np.zeros((N,2)); fx=np.zeros((N,2)); vo=np.zeros(N)
f=lambda m:440*2**((m-69)/12); T=lambda d:np.arange(int(SR*d))/SR
def add(bus,x,at,v=1,pan=0):
    i=int(max(at,0)*SR); x=x[:max(0,N-i)]*v; bus[i:i+len(x),0]+=x*np.sqrt((1-pan)/2); bus[i:i+len(x),1]+=x*np.sqrt((1+pan)/2)
def W(c,w,n=0): return [x[1] for x in V[c-1]['words'] if x[0].lower().startswith(w.lower())][n]
def noise(d,fc,lo=40):
    n=int(SR*d); X=np.fft.rfft(rng.standard_normal(n)); q=np.fft.rfftfreq(n,1/SR); x=np.fft.irfft(X/(1+(q/fc)**4)*(q>lo),n); return x/np.abs(x).max()
# --- music: a warm, hopeful pluck-and-pad loop in C major, 100 BPM; minor for the hungry-child and challenge parts
B=.6; bar=4*B
prog=[(48,(60,64,67)),(43,(59,62,67)),(45,(60,64,69)),(41,(60,65,69))]; tense=[(45,(60,64,69)),(41,(60,65,69)),(38,(62,65,69)),(40,(59,64,68))]
tn=[(W(1,'tetapi'),W(2,'Dan')),(W(3,'Tetapi'),W(4,'Kita')),(W(8,'Tentu'),W(9,'Karena'))]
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
    for s in (0,2): add(mus,np.sin(2*np.pi*np.cumsum(48+80*np.exp(-28*t))/SR)*np.exp(-9*t),t0+s*B,.18 if t0>2 else 0)
    for s in (1,3): add(mus,noise(.16,6000,900)*np.exp(-26*T(.16)),t0+s*B,.05)
# --- effects
def whoosh(at,v=.32): x=noise(.6,2600,200); u=np.linspace(0,1,len(x)); add(fx,x*np.sin(np.pi*u)**2,at-.12,v)
def boom(at,v=.6):
    t=T(1.6); add(fx,np.sin(2*np.pi*np.cumsum(32+90*np.exp(-7*t))/SR)*np.exp(-2.6*t),at,v); x=noise(1.2,1200); add(fx,x*np.exp(-6*T(1.2)[:len(x)]),at,v*.5)
def popp(at,v=.2,hi=1): t=T(.13); add(fx,np.sin(2*np.pi*np.cumsum((380+520*t/.13)*hi)/SR)*np.sin(np.pi*t/.13),at,v)
def ding(at,m=86,v=.12):
    t=T(1.1); add(fx,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-6*t))*np.exp(-4*t),at,v)
def zap(at,v=.13): t=T(.4); add(fx,np.sign(np.sin(2*np.pi*np.cumsum(90+60*rng.standard_normal(len(t)).cumsum()/60)/SR))*noise(.4,5000,300)[:len(t)]*np.exp(-8*t),at,v)
for a in [W(1,'Bagaimana'),W(1,'tetapi'),W(2,'Dan'),W(2,'Inilah'),W(3,'Kita'),W(3,'Tetapi'),W(3,'anak',1),W(4,'Masalah'),W(4,'Artinya'),W(5,'Di'),W(5,'Pertama'),W(6,'Kedua'),W(7,'Ketiga'),W(7,'Ketika'),W(7,'manfaatnya'),W(8,'Tentu'),W(8,'Kualitas'),W(8,'Kebersihan'),W(8,'Distribusi'),W(8,'Anggaran'),W(9,'Karena'),W(10,'Pada'),W(10,'Ini'),W(11,'Kita'),W(11,'Tetapi'),W(12,'Karena'),W(12,'Masa',2-1),W(13,'Anak')]: whoosh(a-.15,.22)
[popp(.35+i*.12,.2,1+.12*i) for i in range(5)]; ding(.8,84)
popp(W(1,'bukan')); popp(W(1,'pintar')+.2,.2,.5); [popp(W(2,'makan')-.35+i*.17,.16,1+.12*i) for i in range(5)]
[ding(W(2,'investasi')+.1+i*.16,m,.08) for i,m in enumerate((72,76,79,84,88))]
[popp(W(2,w,n)-.08,.24,h) for w,n,h in (('Makan',1,.9),('Bergizi',0,1.1),('Gratis',0,1.3))]; ding(W(2,'MBG'),84,.15); boom(W(2,'MBG'),.3)
[popp(W(3,w)-.1,.2,h) for w,h in (('pendidikan',1),('kecerdasan',1.15),('daya',1.3))]; boom(W(3,'mendasar'),.25)
t=T(.7); add(fx,np.sin(2*np.pi*np.cumsum(420-300*t)/SR)*np.sin(np.pi*t/.7),W(3,'lapar'),.12)
popp(W(4,'gizi')); popp(W(4,'gizi')+.2,.2,.6); [popp(W(4,'kognitif')+.1+i*.12,.18,.7-.1*i) for i in range(3)]
popp(W(4,'cukup'),.2,.5); boom(W(4,'kondisi')+.2,.3); ding(W(4,'mendukung'),84)
t=T(.18); [add(fx,sum(np.sign(np.sin(2*np.pi*q*t)) for q in (392,494))*np.sin(np.pi*t/.18),W(5,'MBG')+d,.035) for d in (0,.26)]
[ding(W(c,w)-.05,m,.13) for c,w,m in ((5,'Pertama',79),(6,'Kedua',81),(7,'Ketiga',83))]
[popp(W(5,'memenuhi')-.2+i*.09,.13,1+.07*i) for i in range(8)]; t=T(.6); add(fx,np.sin(2*np.pi*np.cumsum(260+600*t)/SR)*np.sin(np.pi*t/.6),W(5,'pertumbuhan'),.1); ding(W(5,'otak'),88)
ding(W(6,'setara'),84); popp(W(6,'berhak')); [popp(W(6,'asupan')+i*.08,.18,1.2) for i in range(2)]
[ding(W(7,'ekonomi')+i*.13,88+i%3*3,.06) for i in range(6)]; [popp(W(7,w)-.12,.24,1+.12*i) for i,w in enumerate(('petani','peternak','nelayan','UMKM'))]
[ding(W(7,'masyarakat',1)+i*.14,84+i*2,.06) for i in range(5)]
[boom(W(8,'sebesar')+.35+i*.4,.22) for i in range(4)]; [popp(W(8,'tantangan')-.1+i*.13,.2,1.5) for i in range(3)]
[ding(W(8,w),84+2*i,.13) for i,w in enumerate(('dijaga','diawasi','sasaran','transparan'))]; boom(W(8,'ditindak'),.6); popp(W(8,'ditindak'),.3,.5)
popp(W(9,'tujuan')-.2); popp(W(9,'dijalankan')-.2,.2,1.2); ding(W(9,'benar'),88,.15); boom(W(9,'dipertanggung')+.12,.5)
[popp(W(10,w)+.05,.24,1+.15*i) for i,w in enumerate(('nasi','lauk','sayuran'))]; [ding(W(10,w),79+4*i,.11) for i,w in enumerate(('tumbuh','belajar','membangun'))]
[ding(W(11,'Kita',i)+1.2,84+2*i,.1) for i in range(3)]; ding(W(11,'tujuan'),88,.15); [popp(W(11,'investasi')-.3+i*.18,.18,1+.15*i) for i in range(4)]
[popp(W(12,'dibangun',1)-.25+i*.1,.18,1+.12*i) for i in range(5)]
[(popp(W(13,w)-.05,.26,1+.15*i),ding(W(13,w),84+4*i,.12)) for i,w in enumerate(('Anak','generasi','Indonesia'))]; boom(W(13,'Indonesia'),.45)
[ding(W(13,'hebat')+.5+i*.1,m,.08) for i,m in enumerate((72,76,79,84,88,91))]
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
