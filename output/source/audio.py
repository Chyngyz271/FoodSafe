"""Оригинальная музыка и эффекты (чистый синтез) + сведение. python audio.py <voice.wav> <mix.wav>"""
import sys, json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR=48000; TL=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/'+os.environ.get('TIMELINE','timeline.json'))); N=int(TL['duration']*SR)
MU=TL.get('music',{}); R=np.random.default_rng(MU.get('seed',7))
bp=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
lp=lambda x,f:sosfilt(butter(2,f,fs=SR,output='sos'),x)
hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
ts=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def add(b,t,x,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0: return
    x=x[:N-i]; b[i:i+len(x),0]+=x*g*(1-pan)**.5; b[i:i+len(x),1]+=x*g*(1+pan)**.5
music=np.zeros((N,2)); drums=np.zeros((N,2)); fx=np.zeros((N,2))
beat=60/MU.get('bpm',104); bar=4*beat; CH=[[57,60,64,71],[53,57,60,67],[48,55,64,67],[55,59,62,69]]; BASS=[45,41,36,43]
CH=[[m+MU.get('transpose',0) for m in CH[i]] for i in MU.get('chords',range(4))]; BASS=[BASS[i]+MU.get('transpose',0) for i in MU.get('chords',range(4))]
nb=int(TL['duration']/bar)+1
for b in range(nb):
    ch=CH[b%4]; t0=b*bar; t=ts(bar+.5); env=np.minimum(1,t/.35)*np.minimum(1,(t[-1]-t)/.5)
    for k,m in enumerate(ch):
        for d in(-.06,.06): add(music,t0,lp(sum(np.sin(2*np.pi*f(m+d)*h*t+k)/h**1.6 for h in(1,2,3,4)),1800)*env,.045,d*9)
    for q,o in((0,0),(1.5,0),(2.5,12)):
        t=ts(beat*1.1); add(music,t0+q*beat,np.tanh(1.6*np.sin(2*np.pi*f(BASS[b%4]+o)*t))*np.exp(-t*2.2)*np.minimum(1,t/.008),.16)
    if b>=1:
        for q in range(8):
            m=ch[[0,2,1,3,2,1,3,2][q]]+12; t=ts(.6); x=(np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t)*np.exp(-t*9))*np.exp(-t*6.5)*np.minimum(1,t/.004)
            for e in range(3): add(music,t0+(q/2+e*.75)*beat,x,.085*.42**e,[.35,-.35][(q+e)%2])
    for q in range(4):
        t=ts(.3); add(drums,t0+q*beat,np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13),.34 if q%2==0 else .0)
        if q%2: add(drums,t0+q*beat,bp(R.normal(size=int(.2*SR)),900,5200)*np.exp(-ts(.2)*24),.10)
        for h in(0,.5): add(drums,t0+(q+h)*beat,hp(R.normal(size=int(.06*SR)),7500)*np.exp(-ts(.06)*70),.05 if h else .025,.2)
ir=R.normal(size=(int(1.6*SR),2))*np.exp(-ts(1.6)*3.4)[:,None]; ir/=np.sqrt((ir**2).sum(0))
music=music+.22*np.stack([fftconvolve(music[:,c],ir[:,c])[:N] for c in(0,1)],1)+drums
WP=np.array(TL.get('warp',[[0,0],[1e3,1e3]])); U=lambda t:float(np.interp(t,WP[:,1],WP[:,0]))  # шкала анимаций -> реальное время
def whoosh(t,d=.6,g=.32):
    t=U(t); n=int(d*SR); x=R.normal(size=n); e=np.sin(np.pi*np.linspace(0,1,n))**2; y=np.zeros(n)
    for i,(a,b) in enumerate([(300,900),(900,2500),(2500,7000)]): y+=bp(x,a,b)*np.exp(-((np.linspace(0,1,n)-(.3+.2*i))/.22)**2)
    add(fx,t-d/2,y*e,g)
def pop(t,m=76,g=.16):
    x=ts(.16); add(fx,U(t),np.sin(2*np.pi*(f(m)*x+18*(1-np.exp(-x*45))))*np.exp(-x*30),g)
def thunder(t,g=.5):
    x=ts(2.4); n=R.normal(size=len(x)); add(fx,U(t),hp(n,1500)*np.exp(-x*22)*.35+lp(n,170)*3.2*np.exp(-x*2.1)*(1+.5*np.sin(x*17)),g*.55)
def rise(t,d,g=.05):
    x=ts(d); add(fx,U(t),np.sin(2*np.pi*(380*x+260*x*x/d))*np.sin(np.pi*x/d)*.8,g)
SC=TL.get('refScenes',TL['scenes'])
whoosh(.12,.5,.36); x=ts(1.1); add(fx,.02,np.sin(2*np.pi*(42*x+10*(1-np.exp(-x*9))))*np.exp(-x*3.6),.5)
for s in SC[1:]: whoosh(s)
C=TL.get('cues')
if C:   # второй выпуск: события привязаны к словам
    exec(open(os.path.dirname(os.path.abspath(__file__))+'/'+os.environ['SFX']).read())
else:
  for t in(2.35,14.95,23.35,33.15,42.95): whoosh(t,.5,.16)
  for t in(SC[2]+.25,22.24): thunder(t)
  for t,m in[(3.85,72),(7.65,79),(16.6,72),(19.6,79),(22.95,84),(25.4,72),(27,79),(31.3,79),(34.7,74),(37.9,81),(44.8,74),(45.3,79),(49.5,84)]: pop(t,m)
  for i in range(5): pop(41.3+i*.23,60+i*3,.24); pop(41.85+i*.23,50,.2); pop(SC[5]+.25+i*.13,72+[0,2,4,7,9][i],.13)
  for t,d in[(3.95,1.0),(16.7,.8),(27.1,.9)]: rise(t,d)
v=sf.read(sys.argv[1])[0]; v=np.pad(v,(0,max(0,N-len(v))))[:N]; v=hp(v,75)
e=np.sqrt(lp(v**2,18).clip(1e-9)); ref=np.percentile(e[e>.01],80); g=np.where(e>ref*.5,(e/(ref*.5))**-.35,1); v=v*g
v+=.22*hp(v,3500); v*=.17/np.sqrt((v[e>.01]**2).mean())
act=(e>.012).astype(float); act=sosfiltfilt(butter(1,2.2,fs=SR,output='sos'),act).clip(0,1)
db=lambda x:10**(x/20); rms=lambda x:np.sqrt((x**2).mean())
music*=db(-15)*.17/rms(music)                      # музыка на 15 дБ тише голоса…
music*=(db(2)-(db(2)-db(-4))*act)[:,None]          # …в паузах чуть громче, под голосом ещё тише
fade=np.ones(N); fade[-int(1.0*SR):]=np.linspace(1,0,int(1.0*SR)); fade[:2400]=np.linspace(0,1,2400)
mix=v[:,None]+(music+fx*.55)*fade[:,None]
a=act>.8; bg=(music+fx*.55)[a]
print('голос/музыка, дБ: %.1f'%(20*np.log10(rms(v[a])/rms(music[a]))),' голос/фон с эффектами: %.1f'%(20*np.log10(rms(v[a])/rms(bg))))
sf.write(sys.argv[2],mix*.7/max(.7,abs(mix).max()),SR,subtype='FLOAT')
