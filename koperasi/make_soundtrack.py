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
# --- music: a warm, hopeful pluck-and-pad loop in C major, 100 BPM; minor for the problem parts
B=.6; bar=4*B
prog=[(48,(60,64,67)),(43,(59,62,67)),(45,(60,64,69)),(41,(60,65,69))]; tense=[(45,(60,64,69)),(41,(60,65,69)),(38,(62,65,69)),(40,(59,64,68))]
tn=[(W(1,'Bahkan'),W(2,'Kalau')),(W(7,'Namun'),W(8,'Di')),(W(13,'Tetapi'),W(14,'Jadi')),(W(15,'Ada'),W(16,'Kedua')),(W(16,'bukan'),W(17,'Ketiga')),(W(19,'Namun'),W(20,'Ukuran'))]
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
popp(W(1,'sawah')-.4,.24); low(W(1,'jauh')); popp(W(2,'bukankah')-.1); boom(W(2,'mudah')+.1,.3); ding(W(2,'dijangkau'),84)
row(3,'apa',0,3); popp(W(3,'toko')-.15,.24); row(3,'besar',0,8,.05,.12); ding(W(3,'lihat'),88)
popp(W(4,'Desa')); popp(W(4,'Kelurahan'),.2,1.2); row(4,'program',0,12,.13,.12); boom(W(4,'memperkuat'),.3); arp(W(4,'paling'))
ding(W(5,'satu'),86); boom(W(5,'pemerintah'),.55); popp(W(5,'pemerintah'),.25,.5); row(5,'dimiliki',0,5); ding(W(5,'dikelola'),81); arp(W(5,'anggotanya'))
row(6,'pusat',0,6,.08); row(6,'memenuhi',0,4,.2,.13); row(6,'mengembangkan',0,6); coins(6,'bersama')
[popp(W(7,w)-.1,.24,1+.15*i) for i,w in enumerate(('petani','peternak','UMKM'))]; [popp(W(7,w)-.12,.22,1+.12*i) for i,w in enumerate(('beras','sayuran','telur','daging'))]
[(popp(W(7,w)-.1),popp(W(7,w)+.25,.24,.45)) for w in ('pasar','penyimpanan','distribusi')]
boom(W(8,'koperasi')+.15,.7); ding(W(8,'mengambil'),84,.14); row(8,'mengumpulkan',0,3,.3); row(8,'menyediakan',0,15,.055,.11); coins(8,'membeli',0,5); row(8,'pasar',0,4)
[(popp(W(9,w)-.1),ding(W(9,w),79+2*i,.1)) for i,w in enumerate(('toko','apotek','layanan','pergudangan','logistik'))]
coins(10,'berbelanja',0,3); coins(10,'mendapatkan',0,8); low(W(10,'mengalir')); arp(W(10,'berputar')); coins(10,'berputar',0,8)
low(W(11,'kembali'),.09); row(11,'Kenapa',0,3); popp(W(11,'jauh')); row(12,'berfungsi',0,3,.18); ding(W(12,'toko'),88)
popp(W(12,'gudang')-.2); popp(W(12,'distribusi')-.3,.2,.8); popp(W(12,'lokasi')+.3,.2,1.3); arp(W(12,'keuntungan'))
popp(W(13,'persoalan')-.1,.26,.6); boom(W(13,'persoalan'),.4); low(W(13,'belum')); boom(W(13,'jalannya'),.3); row(13,'fasilitas',0,3,.1); low(W(13,'menopang'))
boom(W(14,'lokasi')+.3,.35); row(14,'berdasarkan',0,4,.13); popp(W(14,'lahan')-.1,.28,.5)
[boom(W(15,'tantangan')+.05+i*.2,.35) for i in range(3)]; row(15,'berdasarkan',0,3,.25); [boom(W(15,'dipaksa')+.15+i*.16,.3) for i in range(3)]; popp(W(15,'sama')-.1,.28,.5)
[ding(W(c,w)-.05,q,.13) for c,w,q in ((15,'Pertama',79),(16,'Kedua',81),(17,'Ketiga',83))]
row(16,'masyarakat',0,8,.1); arp(W(16,'dilibatkan')); ding(W(16,'milik'),86); low(W(16,'bukan')); popp(W(17,'profesional')-.2); arp(W(17,'transparan'))
[popp(W(17,w)-.15,.24,h) for w,h in (('perhitungan',1),('pengawasan',1.15),('orang',1.3))]
[popp(W(18,'bangunan')+i*.22,.12,.6) for i in range(8)]; [ding(W(18,w),q,.12) for w,q in (('waktu',81),('kepercayaan',84),('kegiatan',88))]
arp(W(19,'potensi')); row(19,'jumlah',0,14,.075,.09); [popp(W(19,'seberapa')+i*.2,.12,1.6) for i in range(7)]; popp(W(19,'selesai')-.1,.28,.5)
coins(20,'menjual',0,6); row(20,'berkembang',0,3); arp(W(20,'membaik'),.1); row(21,'bagaimana',0,8,.1,.12); ding(W(21,'strategis'),84); popp(W(21,'dibutuhkan'))
row(21,'diperbaiki',0,3); [popp(W(21,'diperbaiki')+.4+i*.63,.12,.5) for i in range(5)]; arp(W(21,'manfaat'))
[popp(231.3+i*.36,.2,1+.1*i) for i in range(5)]; ding(W(22,'solusi'),88,.16); boom(W(22,'solusi'),.35); arp(W(22,'dampaknya')+.3)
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
