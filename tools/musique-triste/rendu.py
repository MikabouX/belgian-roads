# Le prisme, version triste : rend la partition MIDI avec de vrais instruments échantillonnés.
import mido,glob,re,os,sys,numpy as np,soundfile as sf
from scipy.signal import fftconvolve,butter,sosfilt,sosfiltfilt
from scipy.ndimage import uniform_filter1d
SR=48000;rng=np.random.default_rng(7)
MID=glob.glob('pr/*triste.mid')[0];SSO='sso/Sonatina Symphonic Orchestra/Samples/';VS='vsco/Strings/'
NN={n:i for i,n in enumerate(['c','c#','d','d#','e','f','f#','g','g#','a','a#','b'])}
# ---------- partition
m=mido.MidiFile(MID);tpb=m.ticks_per_beat;tm=[]
T=0
for e in m.tracks[0]:
    T+=e.time
    if e.type=='set_tempo':tm.append((T,e.tempo))
def sec(t):
    s=0;last=0;tp=500000
    for a,b in tm:
        if a>=t:break
        s+=(a-last)*tp/tpb/1e6;last=a;tp=b
    return s+(t-last)*tp/tpb/1e6
TR={}
for t in m.tracks:
    T=0;on={};ns=[]
    for e in t:
        T+=e.time
        if e.type=='note_on' and e.velocity:on.setdefault(e.note,[]).append((T,e.velocity))      # une note peut être rejouée pendant qu'elle sonne encore : toutes comptent
        elif e.type in('note_off','note_on') and on.get(e.note):
            a,v=on[e.note].pop(0);ns.append([sec(a),sec(T),e.note,v,a/tpb])
    u={}
    for q in ns:      # même note écrite deux fois au même instant : une seule, la plus forte
        k=(round(q[4],3),q[2]);u[k]=[q[0],max(q[1],u[k][1]),q[2],max(q[3],u[k][3]),q[4]] if k in u else q
    ns=sorted(u.values())
    for i,q in enumerate(ns):      # rejouée : la précédente s'arrête au moment de la nouvelle frappe
        r=next((w for w in ns[i+1:] if w[2]==q[2] and w[0]>q[0]+.01),None)
        if r and r[0]<q[1]:q[1]=r[0]+.02
    if ns:TR[t.name]=[tuple(q) for q in ns]
END=max(n[1] for x in TR.values() for n in x);L=int((END+9)*SR)
# ---------- outils
def rd(f):
    x,sr=sf.read(f,always_2d=True,dtype='float32')
    if x.shape[1]==1:x=np.repeat(x,2,1)
    return x,sr
def interp(x,p):
    """lecture à position fractionnaire, cubique"""
    p=np.clip(p,1,len(x)-3);i=p.astype(np.int64);f=(p-i)[:,None];a,b,c,d=x[i-1],x[i],x[i+1],x[i+2]
    return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
def f0(x,sr,guess):
    """hauteur mesurée autour d'une note supposée (à l'octave près)"""
    y=x[int(.25*len(x)):int(.7*len(x))].mean(1);n=1<<18;S=np.abs(np.fft.rfft(y*np.hanning(len(y)),n if len(y)<n else None));fr=np.fft.rfftfreq(max(n,len(y)),1/sr);best=None
    for o in(-12,0,12,24):
        c=np.arange(-70,71,2);sc=[]
        for k in c:
            f=440*2**((guess+o+k/100-69)/12);sc.append(sum(np.log(S[max(0,np.searchsorted(fr,h*f*.9985)):np.searchsorted(fr,h*f*1.0015)+1].max()+1e-6*S.max()) for h in range(1,7) if h*f<sr*.45)/max(1,sum(h*f<sr*.45 for h in range(1,7))))
        j=int(np.argmax(sc));
        if best is None or sc[j]>best[0]+.25:best=(sc[j],guess+o+c[j]/100)
    return best[1]
class Cordes:
    """cordes tenues : enveloppe d'origine aplanie (le vibrato reste), prolongée par segments fondus, pour pouvoir dessiner les nuances"""
    cache={}
    def __init__(s,files,octv=None):
        s.z=[]
        for f in files:
            g=re.findall(r'[_-]([A-Ga-g]#?)(-?\d)',os.path.basename(f))[0];n=NN[g[0].lower()]+12*(int(g[1])+1);s.z.append([n,f,None])
        s.off=octv
    def get(s,z):
        if z[2] is None:
            x,sr=rd(z[1]);p=f0(x,sr,z[0]) if s.off is None else min((f0(x,sr,z[0]+s.off+d) for d in(0,)),key=lambda q:abs(q-z[0]-s.off))
            w=int(.45*sr);e=np.sqrt(uniform_filter1d((x**2).mean(1),w));pk=np.percentile(e,90);a=int(np.argmax(np.sqrt(uniform_filter1d((x**2).mean(1),int(.03*sr)))>pk*.22));b=len(e)-int(np.argmax(e[::-1]>pk*.6))-int(.25*sr)
            ga=np.clip(pk/np.maximum(e,1e-6),.3,4.5);x=x*(ga/pk*.1)[:,None]
            x=sosfiltfilt(butter(2,35,'high',fs=sr,output='sos'),x,axis=0);z[2]=(x.astype('f4'),sr,p,a,max(b,a+int(.9*sr)))
        return z[2]
    def near(s,n):
        k=(lambda z:abs(z[0]+(s.off or 0)-n));return min(s.z,key=k)
    def note(s,n,dur,start=0.,glide=None,det=0.):
        """n : note midi ; glide=(demi-tons, durée)"""
        x,sr,p,a,b=s.get(s.near(n));N=int(dur*SR);r=2**((n+det/100-p)/12)*sr/SR;rate=np.full(N,r)
        if glide:
            t=np.arange(N)/SR;rate*=2**(glide[0]*.5*(1+np.cos(np.pi*np.clip(t/glide[1],0,1)))/12)
        pos=np.cumsum(rate);out=np.zeros((N,2));xf=int(.38*SR);at=0;p0=a+start*sr;first=True
        while at<N:
            room=int((b-p0)/r)
            if room<2*xf:p0=max(a,b-3*xf*r);room=int((b-p0)/r)
            k=min(N-at,room);q=p0+pos[at:at+k]-pos[at];seg=interp(x,q);w=np.ones(k)
            if not first:u=min(xf,k);w[:u]=np.sin(np.linspace(0,np.pi/2,xf)[:u])
            if at+k<N:w[-xf:]*=np.cos(np.linspace(0,np.pi/2,xf))
            out[at:at+k]+=seg*w[:,None]
            if at+k>=N:break
            at+=k-xf;first=False;lo=a+.9*sr if b-a>3.2*sr else a+.35*(b-a);p0=lo+rng.random()*max(0,(b-lo)*.35)
        return out
G=lambda p:sorted(glob.glob(glob.escape(SSO)+p))
V=lambda p:sorted(glob.glob(VS+p))
B={'v1S':Cordes(G('1st Violins/*sus*'),0),'v2S':Cordes(G('2nd Violins/*sus*'),0),'vaS':Cordes(G('Violas/*sus*'),0),'vcS':Cordes(G('Celli/*sus*'),0),'cbS':Cordes(G('Basses/*sus*'),0),
 'hrm':Cordes(G('1st Violins/*hrm*'),0),'vlP':Cordes(V('Violin Section/susVib/*v1*')),'vlF':Cordes(V('Violin Section/susVib/*v2*')),'vaP':Cordes(V('Viola Section/susvib/*v1*')),'vaF':Cordes(V('Viola Section/susvib/*v2*')),
 'vcP':Cordes(V('Cello Section/susvib/*v1_1*')),'vcF':Cordes(V('Cello Section/susvib/*v3_1*')),'cbP':Cordes(V('Solo Contrabass/SusVib/*v1*')),'cbF':Cordes(V('Solo Contrabass/SusVib/*v3*')),
 'vnP':Cordes(V('Solo Violin/Arco Vib/*_p*')),'vnF':Cordes(V('Solo Violin/Arco Vib/*_f*')),'vc1':Cordes([f for f in G('Cello/cello-[a-g]*') if 'piz' not in f],0)}
for z in B['hrm'].z:   # une harmonique artificielle sonne deux octaves au-dessus de son nom
    x,sr,p,a,e=B['hrm'].get(z);z[2]=(x,sr,p+12*round((z[0]+24-p)/12),a,e)
B['hrm'].off=24
for k in B:   # les noms de VSCO sont décalés d'une octave selon l'instrument : on mesure puis on recale
    b=B[k]
    hz=b.off==0
    if hz:
        for z in b.z:
            x,sr,p,a,e=b.get(z);z[2]=(x,sr,p-12*round((p-z[0])/12),a,e)
    if b.off is None:
        d=[round((b.get(z)[2]-z[0])/12)*12 for z in b.z];b.off=int(np.median(d))
        for z in b.z:
            x,sr,p,a,e=z[2];p+=-12*round((p-z[0]-b.off)/12);z[2]=(x,sr,p,a,e)
def tilt(x,bright):
    """archet doux = moins d'harmoniques ; bright 0..1"""
    lp=sosfilt(butter(1,1500,fs=SR,output='sos'),x,axis=0);return lp+(x-lp)*bright[:,None]
def expr(ns,i,t,lo=-22,hi=0,pw=1.,solo=False):
    """nuance continue : suit les vélocités écrites, respire à l'intérieur des notes longues"""
    a,b,n,v,bt=ns[i];D=b-a;nv=ns[i+1][3] if i+1<len(ns) and ns[i+1][0]-b<.3 else v*(.82 if solo else .9)
    u=np.clip(t/max(D,.1),0,1);vel=v+(nv-v)*u**1.6
    if D>1.6:vel=vel+(5 if solo else 2.5)*np.sin(np.pi*u)**1.3
    return lo+(hi-lo)*np.clip((vel-22)/100,0,1.05)**pw,np.clip((vel-25)/90,0,1)
def pan(x,p,wid=1.):
    M=x.mean(1);S=(x[:,0]-x[:,1])/2*wid;th=(p+1)*np.pi/4;return np.stack([(M+S)*np.cos(th),(M-S)*np.sin(th)],1)*1.414
def legato(ns,i):
    a,b,n,v,bt=ns[i];prev=[q for q in ns[:i] if abs(q[1]-a)<.16];nxt=[q for q in ns[i+1:] if abs(q[0]-b)<.16];return prev,nxt
def joue(ns,layers,solo=False,lo=-22,pw=1.,late=.03):
    """layers : (banque, rôle 'p'/'f'/'x', gain dB, désaccord, retard)"""
    out=np.zeros((L,2))
    for i,(a,b,n,v,bt) in enumerate(ns):
        prev,nxt=legato(ns,i);pr=min(prev,key=lambda q:abs(q[2]-n)) if prev else None;short=b-a<1.1
        at=(.075 if solo else .13) if pr else (.16 if solo else .42 if b-a>2.5 else .2)
        if short and not solo:at=min(at,.11)
        rel=(.11 if solo else .2) if nxt else (.45 if solo else .75)
        dur=b-a+rel;N=int(dur*SR);t=np.arange(N)/SR;db,br=expr(ns,i,t,lo=lo,pw=pw,solo=solo);g=10**(db/20)
        env=np.sin(np.clip(t/at,0,1)*np.pi/2)**(1 if pr else 1.5);env*=np.cos(np.clip((t-(b-a))/rel,0,1)*np.pi/2)**(1 if nxt else 1.6)
        if solo and pr and pr[2]==n:env*=1-.35*np.exp(-((t-.03)/.05)**2)       # même note : changement d'archet
        gl=None
        if solo and pr and pr[2]!=n:gl=(np.clip(pr[2]-n,-5,5)*(.5 if abs(pr[2]-n)>2 else .35),.09 if short else .13)
        acc=np.zeros((N,2))
        for bk,role,gd,det,dl in layers:
            w=np.cos(br*np.pi/2*.95) if role=='p' else np.sin(np.clip(br,.08,1)*np.pi/2) if role=='f' else 1.
            st=(.10 if solo else .22)+(rng.random()*.08) if pr or short else .03+rng.random()*.05
            acc+=B[bk].note(n,dur,st,gl,det+rng.normal(0,1.5))*(w*10**(gd/20)*np.ones(N))[:,None]
        acc=tilt(acc,.42+.75*br)*(env*g)[:,None];s=int(max(0,a-late*(1 if pr else 1.3)+rng.normal(0,.004))*SR);e=min(L,s+N);out[s:e]+=acc[:e-s]
    return out
# ---------- piano
RT=re.findall(r'\$TUNE(\d+) (-?\d+)',open('sal/Data/tune_ret.txt').read());OFF={}
for k in range(1,17):OFF[k]={int(a):int(b) for a,b in re.findall(r'\$OFF(\d+) (\d+)',open('sal/Data/vel_%02d.txt'%k).read())}
CEN=[20,30,35.5,40,45,48.5,53.5,60.5,68.5,76.5,84.5,92.5,100.5,108.5,116.5,124];TUN={int(a):int(b) for a,b in RT};pc={}
nm=lambda n:['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n%12]+str(n//12-1)
def ps(z,k):
    if(z,k)not in pc:
        x,sr=rd('sal/Samples/%sv%d.flac'%(nm(21+3*z),k));o=max(0,OFF[k].get(z+1,600)-60);x=x[o:int(o+17*sr)];pc[(z,k)]=(x,sr,20*np.log10(np.sqrt((x[:int(.6*sr)]**2).mean())+1e-9))
    return pc[(z,k)]
LAT=.012
def piano(ns):
    out=np.zeros((L,2));bruit=np.zeros((L,2))
    for a,b,n,v,bt in ns:
        z=int(round((n-21)/3));z=min(z,29);vv=v+rng.normal(0,.8);k=int(np.argmin(np.abs(np.array(CEN)-(vv+6))))+1
        # volume voulu : courbe régulière ; timbre : la couche enregistrée à cette force
        ref=np.polyfit(CEN[2:12],[ps(z,j)[2] for j in range(3,13)],1);x,sr,lv=ps(z,k);want=np.polyval(ref,vv)+(vv-50)*.06
        g=10**((want-lv)/20);rel=.55 if n<50 else .38 if n<72 else .6;dur=b-a+rel*2.5;N=int(dur*SR);r=2**((n-21-3*z+TUN.get(z+1,0)/100)/12)*sr/SR;q=np.arange(N)*r
        N=min(N,int((len(x)-4)/r));t=np.arange(N)/SR;y=interp(x,q[:N])*g;y*=np.where(t>b-a,np.exp(-(t-(b-a))/(rel*.42)),1)[:,None];y[-400:]*=np.linspace(1,0,400)[:,None]
        s=int(max(0,a-LAT+rng.normal(0,.003))*SR);e=min(L,s+N);out[s:e]+=y[:e-s]
        h='sal/Samples/rel%d.flac'%(n-20)
        if os.path.exists(h):
            hx,_=rd(h);s=int(b*SR);e=min(L,s+len(hx));bruit[s:e]+=hx[:e-s]*10**(-36/20)*(v/50)
    return out+bruit
# ---------- salle : premières réflexions + traîne dont les aigus meurent plus vite
def salle(t60=(3.0,2.6,2.1,1.3,.7),n=3.6):
    N=int(n*SR);t=np.arange(N)/SR;ir=np.zeros((N,2));ed=[30,250,1000,3000,7000,15000]
    for j,r in enumerate(t60):
        w=sosfiltfilt(butter(2,[ed[j],ed[j+1]],'band',fs=SR,output='sos'),rng.standard_normal((N,2)),axis=0);ir+=w*(10**(-3*t/r)*(1-np.exp(-t/.035)))[:,None]*(1.15,1,.9,.7,.45)[j]
    ir/=np.sqrt((ir**2).sum(0));er=np.zeros((N,2))
    for c in(0,1):
        for _ in range(14):d=rng.uniform(.011,.085);er[int(d*SR),c]+=rng.choice([-1,1])*.16*np.exp(-d/.04)
    er=sosfilt(butter(1,5500,fs=SR,output='sos'),er,axis=0);pre=int(.024*SR);return er,np.vstack([np.zeros((pre,2)),ir])[:N]
ER,IR=salle();cv=lambda x,h:np.stack([fftconvolve(x[:,c],h[:,c])[:L] for c in(0,1)],1)
hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x,axis=0)
def shelf(x,f,db):lo=sosfilt(butter(1,f,fs=SR,output='sos'),x,axis=0);return lo+(x-lo)*10**(db/20)
