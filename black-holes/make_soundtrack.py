"""Synthesizes assets/audio/soundtrack.mp3 from scratch, timed to index.html (needs numpy + ffmpeg)."""
import numpy as np, subprocess, wave, os
SR=44100; D=24.5; N=int(SR*D); L=np.zeros(N); R=np.zeros(N); rng=np.random.default_rng(7)
f=lambda m:440*2**((m-69)/12)
def add(x,at,pan=0,v=1):
    i=int(at*SR); x=x[:max(0,N-i)]*v; L[i:i+len(x)]+=x*np.sqrt((1-pan)/2); R[i:i+len(x)]+=x*np.sqrt((1+pan)/2)
T=lambda d:np.arange(int(SR*d))/SR
def pad(ms,at,d,v=.05):
    t=T(d+1.2); e=np.minimum(1,t/.9)*np.clip((d+1.2-t)/1.2,0,1)
    for j,m in enumerate(ms):
        for q,p in((-.004,-.7),(.004,.7)):
            add(sum(np.sin(2*np.pi*f(m)*(1+q)*h*t+j)/h**1.9 for h in(1,2,3,4))*e,at,p,v)
def bell(m,at,v=.09,pan=0):
    t=T(1.4); x=(np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*2*t)*np.exp(-5*t)+.15*np.sin(2*np.pi*f(m)*5.4*t)*np.exp(-14*t))*np.exp(-3.6*t)*np.minimum(1,t/.004)
    for e in range(3): add(x,at+e*.375,pan*(-1)**e,v*.42**e)
def sweep(f0,f1,d,at,v,pw=1,pan=0,dec=None):
    t=T(d); fr=f0*(f1/f0)**((t/d)**pw); e=np.minimum(1,t/.01)*(np.exp(-dec*t) if dec else np.clip((d-t)/.06,0,1)); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*e,at,pan,v)
def noise(d,at,v,fc,shape):
    n=int(SR*d); X=np.fft.rfft(rng.standard_normal(n)); q=np.fft.rfftfreq(n,1/SR); X*=1/(1+(q/fc)**4)*(q>40); x=np.fft.irfft(X,n); x/=np.abs(x).max(); add(x*shape(np.linspace(0,1,n)),at,0,v)
# calm, worried, awe, falling
pad([48,55,64,71],0,2.8);pad([45,52,60,67],2.8,2.7);pad([41,48,56,63],5.5,2.3);pad([43,50,56,62],7.8,1.9,.055)
pad([36,43,51,58,62],10.6,3.6,.055);pad([32,44,51,60,67],14.2,3.2,.055);pad([41,48,56,63],17.6,2.6);pad([43,50,59,65],20.2,2.2);pad([48,55,64,71,74],22.7,1.6,.05)
for i in range(29): bell([72,79,76,83,84,79,76,71][i%8],.2+i*.1875,.05,.5*(-1)**i)
for i in range(11): bell([68,72,75,72][i%4],5.7+i*.34,.05,.4*(-1)**i)
for i in range(15): bell([75,79,82,86,84,79][i%6],11.9+i*.375,.055,.5*(-1)**i)
for i in range(15): bell([80,77,75,72,68][i%5]-(i//5)*2,18.2+i*.25,.045,.5*(-1)**i)
for a in(1.8,3.4): sweep(260,620,.16,a,.12)
noise(1.6,8.35,.22,3000,lambda u:u**3); sweep(110,900,.7,9.1,.10,2)           # strain, collapse
sweep(120,28,2.6,10,.75,.5,0,1.5); noise(2.6,10,.55,1400,lambda u:np.exp(-5*u)); noise(1,10,.16,9000,lambda u:np.exp(-9*u)) # supernova
sweep(33,31,6,11.4,.16); [sweep(1500+200*i,300,.8,14.4+i*.08,.03,1,(-.6,.6)[i%2]) for i in range(5)]
noise(1.2,16.65,.35,1800,lambda u:np.sin(np.pi*u)**2*u); sweep(200,38,1.2,16.8,.3)
sweep(880,330,1.3,18.2,.05)
t=T(1.8); fr=300*(3.2)**(t/1.8)*(1+.05*np.sin(2*np.pi*7*t)); add(np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/1.8)**.6,20.2,0,.075) # stretch
sweep(500,1700,.4,21.95,.10,2); sweep(260,90,.22,22.38,.35,1,0,8)               # slurp, plop
bell(84,23.0,.12,-.3);bell(91,23.12,.12,.3)                                      # eyes open
x=np.stack([L,R],1); x[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]; x=np.tanh(x*1.25); x*=.89/np.abs(x).max()
here=os.path.dirname(os.path.abspath(__file__)); w=os.path.join(here,'_tmp.wav')
with wave.open(w,'wb') as o: o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((x*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-i',w,'-b:a','192k',os.path.join(here,'assets/audio/soundtrack.mp3')],check=True); os.remove(w)
