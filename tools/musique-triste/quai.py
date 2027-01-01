exec(open('rendu.py').read())
import pyloudnorm as pl,subprocess,librosa
from scipy.signal import resample_poly
f=open('final2.py').read();P=eval(f[f.index('P={')+2:f.index('\nM=pl')]);T0=sec(12*tpb);T1=sec(52*tpb);N=int(round(49.4*SR));print('boucle',T1-T0)
sel=lambda k:[q for q in TR[k] if 12<=q[4]<52]
for k in TR:print(k,len(sel(k)),end=' | ')
st={'piano':piano(sel('Piano'))*10**(3.8/20),'va':joue(sel('Altos'),[('vaP','p',0,0,0),('vaF','f',0,0,0),('vaS','x',-4,2,0)]),'vc':joue(sel('Violoncelles'),[('vcP','p',0,0,0),('vcF','f',0,0,0),('vcS','x',-5,-2,0)])}
dry=np.zeros((L,2));send=np.zeros((L,2))
for k,x in st.items():
    g,p,w,s,h,(q,d)=P[k];x=shelf(pan(hp(x*10**(g/20),h),p,w),q,d);dry+=x;send+=x*s
m_=dry+hp(cv(send,IR)*.95+cv(send,ER),90);m_=shelf(m_,2200,3.2);m_=m_+sosfilt(butter(1,75,fs=SR,output='sos'),m_,axis=0)*.5
i0=int(T0*SR);c=np.zeros((N,2));idx=(np.arange(L)-i0)%N
for ch in(0,1):c[:,ch]=np.bincount(idx,weights=m_[:,ch],minlength=N)      # la résonance de la fin déborde sur le début
c=np.tile(c,(3,1));c=resample_poly(c,147,160,axis=0);n=int(round(49.4*44100));p=int(.3*44100);y=c[n-p:2*n+p]
o,so=sf.read('quai_orig.mp3');a=pl.Meter(so).integrated_loudness(o);y*=10**((a-pl.Meter(44100).integrated_loudness(y))/20);print('\nLUFS',a,'crete',np.abs(y).max(),len(y)/44100)
pk=np.abs(y).max()
if pk>.95:
    from scipy.ndimage import maximum_filter1d
    g=uniform_filter1d(np.minimum(1,.93/np.maximum(maximum_filter1d(np.abs(y).max(1),882),1e-9)),882);y*=g[:,None]
sf.write('quai.wav',y,44100,subtype='PCM_24')
subprocess.run('ffmpeg -v error -y -i quai.wav -ar 44100 -b:a 160k -map_metadata -1 quai.mp3',shell=True,check=True)
z,s=sf.read('quai.mp3');print('mp3',len(z)/s,len(o)/so);j=int(.3*s);k=int(49.7*s);w=int(.25*s)
print('raccord: correlation',np.corrcoef(z[j-w:j+w].mean(1),z[k-w:k+w].mean(1))[0,1],'saut',np.abs(z[j]-z[k-1]).max(),'saut moyen voisin',np.abs(np.diff(z[j-50:j+50],axis=0)).max())
A=z.mean(1);Bo=o.mean(1);ea=librosa.onset.onset_strength(y=librosa.resample(A,orig_sr=s,target_sr=22050),sr=22050,hop_length=128);eb=librosa.onset.onset_strength(y=librosa.resample(Bo,orig_sr=so,target_sr=22050),sr=22050,hop_length=128);q=min(len(ea),len(eb));cc=np.correlate(ea[200:q-200]-ea.mean(),eb[:q]-eb.mean(),'valid') if 0 else [np.corrcoef(ea[200+d:q-200+d],eb[200:q-200])[0,1] for d in range(-40,41)];print('decalage avec l ancienne boucle (ms)',(int(np.argmax(cc))-40)*128/22.05)
