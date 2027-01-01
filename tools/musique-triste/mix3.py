exec(open('rendu.py').read())
import librosa
def f0t(x,sr,p):
    y=librosa.resample(x.mean(1).astype('f4'),orig_sr=sr,target_sr=16000);f=librosa.yin(y,fmin=440*2**((p-3-69)/12),fmax=440*2**((p+3-69)/12),sr=16000,frame_length=2048,hop_length=80)
    c=1200*np.log2(f/np.median(f));return np.where(np.abs(c)>90,0,c)
def dep(c):return np.std(c[40:-60])*1.414
def calme(z,keep):
    """réduit le vibrato : relit l'échantillon à vitesse variable, inverse de l'ondulation mesurée"""
    x,sr,p,a,b=z[2];d0=dep(f0t(x,sr,p))
    c=uniform_filter1d(f0t(x,sr,p),3);t=np.arange(len(x))/sr;cc=np.interp(t,np.arange(len(c))*80/16000,c)*(1-keep)
    pos=np.cumsum(2**(-cc/1200));pos=pos[pos<len(x)-3];y=interp(x.astype('f8'),pos)
    w=int(.11*sr);e=np.sqrt(uniform_filter1d((y**2).mean(1),w).clip(1e-12));s=np.sqrt(uniform_filter1d(e**2,int(.5*sr)).clip(1e-12));y*=np.clip((s/e)**.6,.5,2)[:,None]   # le tremblement de volume aussi
    z[2]=(y.astype('f4'),sr,p,a,min(b,len(y)-int(.2*sr)));return d0,dep(f0t(y,sr,p))
for z in B['vc1'].z:
    B['vc1'].get(z)
    if 52<=z[0]<=73:print(z[0],'vibrato avant/apres (cents) %.0f %.0f'%calme(z,.3))
# glissés presque supprimés, notes plus égales
src=open('rendu.py').read();i=src.index('def joue(');j=src.index('# ---------- piano')
exec(src[i:j].replace("(.5 if abs(pr[2]-n)>2 else .35),.09 if short else .13)",".12,.06)").replace(".42+.75*br",".30+.55*br").replace("at=(.075 if solo","at=(.11 if solo").replace("(.11 if solo else .2) if nxt","(.16 if solo else .2) if nxt"))
c=joue(TR['Violoncelle solo'],[('vc1','x',0,0,0),('vcP','x',-7,0,0)],True,lo=-15)
def cloche(x,f,db,q=.9):   # adoucit la zone nasale
    b=sosfiltfilt(butter(1,[f/2**(q/2),f*2**(q/2)],'band',fs=SR,output='sos'),x,axis=0);return x+b*(10**(db/20)-1)
c=cloche(cloche(c,1500,-4,1.2),2800,-5,1.2);np.save('st/cello.npy',c.astype('f4'))
# la note tenue : plus d'harmonique sifflante ; un tapis de cordes à l'octave grave, qui respire puis s'efface
H=[(sec(0),sec(14*tpb),69,30,0),(sec(int(142.6*tpb)),sec(153*tpb),69,30,0),(sec(186*tpb),END,69,30,0)]
h=joue(H,[('vlP','x',0,0,0),('vaP','x',-2,0,0)]);t=np.arange(L)/SR;env=np.zeros(L)
for a,b,*_ in H:
    u=(t-a)/(b-a);env+=np.where((u>0)&(u<1.1),np.sin(np.pi*np.clip(u,0,1)**.7)**1.3,0)
h=sosfilt(butter(2,1400,fs=SR,output='sos'),h,axis=0)*env[:,None];np.save('st/tapis.npy',h.astype('f4'))
