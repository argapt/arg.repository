"""Mixes assets/audio/soundtrack.mp3: voice-over clips + music and effects synthesized here (numpy + ffmpeg)."""
import numpy as np, subprocess, json, os
H=os.path.dirname(os.path.abspath(__file__)); V=json.load(open(H+'/timing.json')); SR=44100
D=round(V[-1]['at']+V[-1]['dur']+1.4,1); N=int(SR*D); rng=np.random.default_rng(5)
mus=np.zeros((N,2)); fx=np.zeros((N,2)); vo=np.zeros(N)
f=lambda m:440*2**((m-69)/12); T=lambda d:np.arange(int(SR*d))/SR
def add(bus,x,at,v=1,pan=0):
    i=int(max(at,0)*SR); x=x[:max(0,N-i)]*v; bus[i:i+len(x),0]+=x*np.sqrt((1-pan)/2); bus[i:i+len(x),1]+=x*np.sqrt((1+pan)/2)
def W(c,w,n=0): return [x[1] for x in V[c-1]['words'] if x[0].lower().startswith(w.lower())][n]
def noise(d,fc,lo=40):
    n=int(SR*d); X=np.fft.rfft(rng.standard_normal(n)); q=np.fft.rfftfreq(n,1/SR); x=np.fft.irfft(X/(1+(q/fc)**4)*(q>lo),n); return x/np.abs(x).max()
# --- music: a dark, driving ostinato in D minor, 100 BPM
B=.6; bar=4*B
prog=[(38,(62,65,69)),(34,(58,62,65)),(41,(60,65,69)),(36,(60,64,67))]; tense=[(38,(62,65,69)),(39,(63,67,70)),(38,(62,65,68)),(33,(61,64,69))]
tn=[(W(1,'sekarang'),W(1,'Dan')),(W(6,'Menurutnya'),W(7,'Nah')),(W(9,'Mereka'),W(11,'Oh')),(W(13,'Tapi'),D)]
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
    for s in ((0,2) if not ten else (0,1,2,3)): add(mus,np.sin(2*np.pi*np.cumsum(45+90*np.exp(-28*t))/SR)*np.exp(-9*t),t0+s*B,.26)
    for s in (1,3): add(mus,noise(.16,6000,900)*np.exp(-26*T(.16)),t0+s*B,.07)
# --- effects
def whoosh(at,v=.32): x=noise(.6,2600,200); u=np.linspace(0,1,len(x)); add(fx,x*np.sin(np.pi*u)**2,at-.12,v)
def boom(at,v=.6):
    t=T(1.6); add(fx,np.sin(2*np.pi*np.cumsum(32+90*np.exp(-7*t))/SR)*np.exp(-2.6*t),at,v); x=noise(1.2,1200); add(fx,x*np.exp(-6*T(1.2)[:len(x)]),at,v*.5)
def popp(at,v=.2,hi=1): t=T(.13); add(fx,np.sin(2*np.pi*np.cumsum((380+520*t/.13)*hi)/SR)*np.sin(np.pi*t/.13),at,v)
def ding(at,m=86,v=.12):
    t=T(1.1); add(fx,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-6*t))*np.exp(-4*t),at,v)
def zap(at,v=.13): t=T(.4); add(fx,np.sign(np.sin(2*np.pi*np.cumsum(90+60*rng.standard_normal(len(t)).cumsum()/60)/SR))*noise(.4,5000,300)[:len(t)]*np.exp(-8*t),at,v)
for a in [W(1,'Bay'),W(1,'Dan'),W(2,'Yup'),W(3,'Nama'),W(4,'Yang'),W(5,'Dia'),W(6,'Tapi'),W(7,'Nah'),W(8,'Kita'),W(9,'Mereka'),W(10,'Dan'),W(11,'Oh'),W(12,'Apakah'),W(13,'Tapi')]: whoosh(a-.15)
boom(.05,.5); popp(.75); x=noise(1,5000,800); add(fx,x*np.exp(-3.5*T(1)),W(1,'Thanos')+.35,.16)
boom(W(1,'seseorang'),.42); ding(W(1,'Iron')); boom(W(2,'Doctor'),.62); zap(W(2,'Doctor')); 
for i in range(6): popp(W(2,'Tapi')+i*.22,.10,1+.08*i)
popp(W(3,'Victor')); [popp(W(3,'ilmuwan')+i*.12,.12,1+.1*i) for i in range(5)]; ding(W(3,'penguasa'),81); popp(W(3,'Latveria')-.1,.24,.7)
popp(W(4,'teknologi'),.2,1.4); ding(W(4,'ilmu'),88); popp(W(4,'Iron'),.22,.5); ding(W(4,'Kemampuannya'),79,.14)
zap(W(5,'rival')); boom(W(5,'rival'),.34); popp(W(5,'Reed')); t=T(.6); add(fx,np.sin(2*np.pi*np.cumsum(220+500*t+40*np.sin(40*t))/SR)*np.sin(np.pi*t/.6),W(5,'Mister'),.10)
ding(W(6,'penjahat')-.3,91); boom(W(6,'berada'),.45); [zap(W(7,'ancaman')+i*.25) for i in range(3)]
[(popp(W(8,w)-.12,.24,.8+.2*i),boom(W(8,w)-.1,.26)) for i,w in enumerate(('Avengers','Fantastic','X-Men'))]
boom(W(9,'Incursion'),.36); r=noise(1.2,2500); add(fx,r*np.linspace(0,1,len(r))**2.5,W(9,'bertabrakan')-.95,.32); boom(W(9,'bertabrakan')+.25,.6); zap(W(9,'bertabrakan')+.3,.16); boom(W(9,'hancur'),.8)
[popp(W(10,'paling')+i*.12,.14,1.6) for i in range(4)]; popp(W(11,'menarik')+.13,.34,.45); ding(W(11,'Robert'),84); ding(W(11,'Tony'),88)
popp(W(12,'mengejutkan'),.24,.8); ding(W(12,'mengejutkan'),86); boom(W(12,'Kita'),.35)
boom(W(13,'Thanos'),.45); boom(W(13,'kalah'),.4); boom(W(13,'Doctor'),.8); zap(W(13,'Doctor')); boom(D-1,.5)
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
