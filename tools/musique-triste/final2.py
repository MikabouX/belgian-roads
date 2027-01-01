exec(open('rendu.py').read())
import pyloudnorm as pl,subprocess
#      gain pan largeur envoi passe-haut aigus(f,dB)
P={'piano':(3.0,0,.8,.30,30,(3500,-1)),'violon':(6.3,-.22,.5,.42,180,(3500,-3)),'cello':(9.3,.16,.5,.38,60,(3000,-1)),'v1':(1.5,-.42,.7,.5,170,(3500,-3)),'v2':(2.5,-.18,.8,.52,170,(3500,-3)),
 'va':(1.5,.2,.8,.52,110,(3500,-2)),'vc':(3,.38,.7,.48,55,(3000,-1)),'cb':(5.5,.3,.4,.34,32,(2000,-2)),'tapis':(10.5,-.15,1,.6,150,(3000,-2))}
M=pl.Meter(SR);SEC=[('note seule',0,12),('theme1 piano',12,52),('th2 cello',52,64),('deux voix',64,96),('montee',96,124),('deux themes',124,144),('silence',144,152),('voix manque',152,187)]
bt=lambda b:sec(b*tpb);o,sr0=sf.read(glob.glob('pr/*triste.mp3')[0]);print('original LUFS %.1f'%pl.Meter(sr0).integrated_loudness(o),sr0)
def lu(x,a,b,sr=SR):
    y=x[int(a*sr):int(b*sr)];return M.integrated_loudness(y) if sr==SR else pl.Meter(sr).integrated_loudness(y)
def auto(k):
    t=np.arange(L)/SR;e=END
    if k=='piano':p=[(0,3),(bt(12),3.6),(bt(20),3),(bt(44),3),(bt(54),-1.3),(bt(78),-1),(bt(95),-.5),(bt(100),-1.4),(bt(146),-1.4),(bt(151),2.5),(bt(176),3),(bt(184),5),(e,5)]
    else:return np.ones(L)
    return 10**(np.interp(t,*zip(*p))/20)
dry=np.zeros((L,2));send=np.zeros((L,2));tab={}
for k,(g,p,w,s,h,(f,d)) in P.items():
    x=np.load('st/%s.npy'%k).astype('f8')[:L]*10**(g/20);x=x*auto(k)[:,None];x=shelf(pan(hp(x,h),p,w),f,d);dry+=x;send+=x*s;tab[k]=[lu(x,bt(a),bt(b)) for _,a,b in SEC]
wet=cv(send,IR)*.95+cv(send,ER)*1.0;wet=hp(wet,90);mixd=dry+wet;mixd=shelf(mixd,2200,3.2);mixd=mixd+sosfilt(butter(1,75,fs=SR,output='sos'),mixd,axis=0)*.5
# léger lissage des sommets (2:1, lent) puis niveau de l'original
e=np.sqrt(uniform_filter1d((mixd**2).mean(1),int(.4*SR)).clip(0));th=np.percentile(e,88);mixd*=np.where(e>th,(th/np.maximum(e,1e-9))**.38,1)[:,None]
tgt=pl.Meter(sr0).integrated_loudness(o);mixd*=10**((tgt-M.integrated_loudness(mixd))/20)
pk=np.abs(mixd).max();print('crete',20*np.log10(pk))
c=10**(-1.5/20)
if pk>c:   # limiteur doux
    from scipy.ndimage import maximum_filter1d
    en=maximum_filter1d(np.abs(mixd).max(1),int(.01*SR));gr=np.minimum(1,c/np.maximum(en,1e-9));mixd*=uniform_filter1d(gr,int(.01*SR))[:,None]
n=int((END+7.5)*SR);mixd=mixd[:n];mixd[-int(3*SR):]*=np.linspace(1,0,int(3*SR))[:,None]
sf.write('triste.wav',mixd,SR,subtype='PCM_24')
print('%-8s'%'',*['%12s'%s[0][:12] for s in SEC])
for k,v in tab.items():print('%-8s'%k,*['%12.1f'%q for q in v])
for nme,x,s in(('NOUVEAU',mixd,SR),('ORIGINAL',o,sr0)):print('%-8s'%nme,*['%12.1f'%lu(x,bt(a),bt(b),s) for _,a,b in SEC])
def bands(x,s):
    X=np.abs(np.fft.rfft(x.mean(1)))**2;f=np.fft.rfftfreq(len(x),1/s);return [round(10*np.log10(X[(f>=a)&(f<b)].sum()/X.sum()),1) for a,b in((20,80),(80,200),(200,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,16000))]
print(bands(mixd,SR));print(bands(o,sr0))
