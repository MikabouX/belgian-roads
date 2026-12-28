"""Range la Grand-Place cuite dans un fichier brut, que export.mjs allège et comprime en www/place.bin."""
import pickle, json, sys
from apercu import *
D=pickle.load(open('/tmp/gp/cuit.pkl','rb')); A=D['A']; ORN=D['ORN']; out=open('/tmp/gp/brut.bin','wb'); H=dict(lots=[],orn={},inst={}); pos=0; LMAX=4.0
def ecrit(a):
    global pos; b=np.ascontiguousarray(a).tobytes(); b+=b'\0'*(-len(b)%4); o=pos; out.write(b); pos+=len(b); return o
lum=lambda L: np.sqrt(np.clip(L/LMAX,0,1))
def bloc(g,verre=False):
    n=len(g['V']); d=dict(n=n,t=len(g['T']),V=ecrit(g['V'].astype(F)),N=ecrit(g['N'].astype(F)),C=ecrit(np.c_[g['C'],g['K'][:,None]/255.].astype(F)),E=ecrit(lum(g['E']).astype(F)),T=ecrit(g['T'].astype(np.uint32))); 
    if verre: d['U']=ecrit(g['U'].astype(F))
    return d
def part(g,m):
    T=g['T'][m]; u=np.unique(T); r=np.full(len(g['V']),-1); r[u]=np.arange(len(u)); return {k:g[k][u] for k in g if k!='T'}|{'T':r[T]}
tl=A['L'][A['T'][:,0]]; tk=A['K'][A['T'][:,0]]
for i,n in enumerate(D['lots']):
    l=dict(nom=n)
    for nom,m in (('p',(tk!=VERRE)&(tk!=PAVE)&(tk!=DALLE)),('v',tk==VERRE),('s',(tk==PAVE)|(tk==DALLE))):
        q=(tl==i)&m
        if q.any(): l[nom]=bloc(part(A,q),nom=='v'); print(n,nom,l[nom]['n'],l[nom]['t'])
    H['lots'].append(l)
noms=sorted({x[2] for x in D['I']})
for nom in noms:
    V,N,C,K,T=[],[],[],[],[]; n=0
    for v,t,nn,mat,c in ORN[nom]:
        c=rgb(c) if isinstance(c,str) else np.array(c,F); t_=c.min()>.995; V.append(v);N.append(nn);C.append(np.broadcast_to(c,(len(v),3)));K.append(np.full(len(v),mat+(16 if t_ and mat!=OR else 0)+(32 if t_ and mat==OR else 0),np.uint8));T.append(np.asarray(t)+n);n+=len(v)
    g=dict(V=np.concatenate(V).astype(F),N=np.concatenate(N).astype(F),C=np.concatenate(C).astype(F),K=np.concatenate(K),T=np.concatenate(T)); g['E']=np.repeat((D['AO'][nom]**2*LMAX)[:,None],3,1); H['orn'][nom]=bloc(g)
import ensemble, shapely as sh, cv2; ensemble.construit(); Z=ensemble.marche(); X0,X1,Y0,Y1=D['cadre']; n=528; pp=(X1-X0)/n; q=n*4; gx,gy=np.meshgrid(X0+(np.arange(q)+.5)*pp/4,Y1-(np.arange(q)+.5)*pp/4); m=sh.contains_xy(Z,gx.ravel(),gy.ravel()).reshape(q,q).astype(np.uint8); d=cv2.distanceTransform(m,cv2.DIST_L2,5)*pp/4; d=cv2.resize(d,(n,n),interpolation=cv2.INTER_AREA); H['pas']=dict(n=n,x=X0,z=-Y1,p=pp,o=ecrit(np.clip(d*40,0,255).astype(np.uint8))); TR=sh.contains_xy(ensemble.TRO,gx.ravel(),gy.ravel()).reshape(q,q); GAL=sh.contains_xy(Z.intersection(ensemble.GALERIE),gx.ravel(),gy.ravel()).reshape(q,q); hx=np.where(GAL,.16,np.where(TR,.10,.10*np.clip(1-((gx-3)/52)**2-((gy+4)/46)**2,0,1)-.06)); hx=cv2.resize(hx.astype(F),(n,n),interpolation=cv2.INTER_AREA); H['pas']['h']=ecrit(np.clip((hx+.1)*500,0,255).astype(np.uint8)); H['maisons']=[[a,*map(lambda v: round(float(v),2),(A[0],-A[1],B[0],-B[1]))] for a,A,B in ensemble.NOMS]; print('zone de promenade',round(Z.area),'m2',[x[0] for x in H['maisons']])
o=D['ombre']; H['ombre']=dict(n=len(o['V']),t=len(o['T']),V=ecrit(o['V'].astype(F)),T=ecrit(o['T'].astype(np.uint32))); I=D['I']; idx={n:i for i,n in enumerate(noms)}; o=np.array([(x[1],idx[x[2]]) for x in I]); od=np.lexsort((o[:,0],o[:,1])); I=[I[i] for i in od]; SH=D['SH'][od]
M=np.array([x[3][:3,:].T for x in I]).astype(F).reshape(-1,12); col=np.array([np.ones(3) if x[4] is None else x[4] for x in I]).astype(F); sans=np.array([x[4] is None for x in I],F)
H['inst']=dict(n=len(I),k=[idx[x[2]] for x in I],l=[x[1] for x in I],M=ecrit(M),C=ecrit(np.c_[col,sans].astype(F)),S=ecrit(SH.reshape(-1,12).astype(F))); H['noms']=noms; GE=pickle.load(open('/tmp/gp/passants.pkl','rb')); H['gens']={k:bloc(dict(V=g['V'].astype(F),N=g['N'],C=np.stack([g['Z']/255.,g['M']/255.,0*g['Z']],1).astype(F),K=np.full(len(g['V']),12),T=g['T'],E=np.repeat((g['O']**2*LMAX)[:,None],3,1))) for k,g in GE.items()}; H['LMAX']=LMAX; H['soleil']=list(map(float,D['soleil'])); H['coul']=list(map(float,D['coul'])); H['cadre']=D['cadre']
out.close(); json.dump(H,open('/tmp/gp/brut.json','w')); print(pos/1e6,'Mo bruts',len(I),'exemplaires')
