src=open('mix3.py').read();exec(src[:src.index("for z in B['vc1'].z:")])
B['vn2']=Cordes([f for f in G('Violin/violin-[a-g]*.wav')],0)
for z in B['vn2'].z:
    B['vn2'].get(z);x,sr,p,a,e=z[2];z[2]=(x,sr,p-12*round((p-z[0])/12),a,e)
    if 70<=z[0]<=88:print(z[0],'%+.0f'%(100*(z[2][2]-z[0])),'vibrato %.0f -> %.0f'%calme(z,.45))
s=open('rendu.py').read();i=s.index('def joue(');j=s.index('# ---------- piano')
exec(s[i:j].replace("if solo and pr and pr[2]!=n:gl=","if False:gl=").replace(".42+.75*br",".22+.35*br").replace("at=(.075 if solo","at=(.14 if solo").replace("(.11 if solo else .2) if nxt","(.2 if solo else .22) if nxt"))
ns=[(a,b,n,min(v,78),bt) for a,b,n,v,bt in TR['Violon solo']]      # jamais forcé, même au sommet
x=joue(ns,[('vlP','x',0,0,0),('v2S','x',-5,0,0)])+joue(ns,[('vn2','x',-5,0,0)],True,lo=-22)
def cloche(x,f,db,q):b=sosfiltfilt(butter(1,[f/2**(q/2),f*2**(q/2)],'band',fs=SR,output='sos'),x,axis=0);return x+b*(10**(db/20)-1)
x=cloche(x,3000,-6,1.6);x=sosfilt(butter(2,5000,fs=SR,output='sos'),x,axis=0)
old=np.load('st/violon.npy');np.save('st/violon_v1.npy',old) if not os.path.exists('st/violon_v1.npy') else None;old=np.load('st/violon_v1.npy')
def b(y):
    y=y[int(75*SR):int(112*SR)].mean(1);X=np.abs(np.fft.rfft(y))**2;f=np.fft.rfftfreq(len(y),1/SR);return [round(10*np.log10(X[(f>=u)&(f<v)].sum()/X.sum()),1) for u,v in((400,1200),(1200,2500),(2500,5000),(5000,10000))]
print('timbre ancien',b(old),'nouveau',b(x));r=lambda y:np.sqrt((y[int(75*SR):int(112*SR)]**2).mean());x*=r(old)/r(x);np.save('st/violon.npy',x.astype('f4'))
