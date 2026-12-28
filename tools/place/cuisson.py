"""La lumière de la Grand-Place, calculée une fois pour toutes : ce qui se voit de la place, le ciel reçu, le soleil renvoyé par les façades d'en face.
Sort /tmp/gp/cuit.pkl (repris par export.py). Usage : python3 cuisson.py [brouillon]"""
import sys, time, pickle, os, multiprocessing as mp
from apercu import *
import ensemble, shapely as sh
Q='brouillon' in sys.argv; T0=time.time(); dit=lambda *a: print(*a,round(time.time()-T0,1),'s',flush=True)
AZ,EL=np.radians(103),np.radians(37); SOL=np.array([np.sin(AZ)*np.cos(EL),np.sin(EL),-np.cos(AZ)*np.cos(EL)]); SOLEIL=np.array([1.,.87,.68])*3.1
def ciel(d):
    y=np.clip(d[:,1:2],0,1); a=np.clip((d@SOL)[:,None],0,1); return np.array([1.45,1.55,1.70])*(1-y**.5)+np.array([.72,.92,1.35])*y**.5+np.array([1.,.86,.62])*(.9*a**12+.25*a**3)
# ---------- assemblage ----------
def soude(g,cle):
    """un seul point pour les coins identiques"""
    a=np.concatenate([np.round(g['V']*2000).astype(np.int64),np.round(g['N']*200).astype(np.int64),np.round(g['C']*255).astype(np.int64),g['K'][:,None].astype(np.int64)]+([np.round(g['U']*1000).astype(np.int64)*(g['K']==VERRE)[:,None]] if cle else []),1); b=np.ascontiguousarray(a).view(np.dtype((np.void,a.dtype.itemsize*a.shape[1]))).ravel(); _,i,j=np.unique(b,return_index=True,return_inverse=True); o=np.argsort(i); r=np.empty(len(i),int); r[o]=np.arange(len(i)); i=i[o]; T=r[j.ravel()][g['T']]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; return {k:g[k][i] for k in g if k!='T'}|{'T':T}
def compacte(g):
    u=np.unique(g['T']); r=np.full(len(g['V']),-1); r[u]=np.arange(len(u)); return {k:g[k][u] for k in g if k!='T'}|{'T':r[g['T']]}
ZONE=sg.Polygon(ensemble.CONT).buffer(0).buffer(-1.2)
for a,d,l,w in (((61.5,-21.6),(.80,.60),12,5),((23.4,-58),(-.30,-.95),12,5),((-9,-37),(-.82,-.572),14,4),((-53,14),(-.86,-.506),12,6),((-20.2,56),(-.75,.66),12,6),((5,34.5),(.56,.83),12,4),((30.6,11.8),(.70,.714),12,3)): ZONE=ZONE.union(sg.LineString([(a[0]-d[0]*8,a[1]-d[1]*8),(a[0]+d[0]*l,a[1]+d[1]*l)]).buffer(w/2,cap_style=2))
def tire(P,n,rng):
    x0,y0,x1,y1=P.bounds; R=[]; k=0
    while k<n: p=rng.random((n*3,2))*(x1-x0,y1-y0)+(x0,y0); p=p[sh.contains_xy(P,p[:,0],p[:,1])]; R.append(p); k+=len(p)
    return np.concatenate(R)[:n]
GALE=None
def regards(n,rng):
    p=tire(ZONE,n,rng); k=n//7
    if GALE is not None and k: p[rng.permutation(n)[:k]]=tire(GALE,k,rng)      # sous les arcades aussi
    h=rng.uniform(1.0,2.3,n); m=rng.random(n)<.12; h[m]=rng.uniform(2.3,13,m.sum()); return np.c_[p[:,0],h,-p[:,1]]
SC=None; GG=None; NS=0
def _vu(a):
    i0,i1,graine=a; g=GG; rng=np.random.default_rng(graine); t=g['T'][i0:i1]; A,B,C=[g['V'][t[:,k]].astype(float) for k in range(3)]; G=np.cross(B-A,C-A); G/=np.linalg.norm(G,axis=1,keepdims=True)+1e-12; dev=np.zeros(len(t),bool); der=np.zeros(len(t),bool); reste=np.arange(len(t))
    for tour in range(4 if Q else 10):
        for _ in range(6):
            i=reste; u,v=rng.random((2,len(i),1)); s=u+v>1; u=np.where(s,1-u,u); v=np.where(s,1-v,v); u=.03+.94*u; P=A[i]*(1-u-v)+B[i]*u+C[i]*v; E=regards(len(i),rng); d=E-P; L=np.linalg.norm(d,axis=1,keepdims=True); d/=L; c=(d*G[i]).sum(1); h=SC.ombre(P+d*.006+G[i]*np.sign(c)[:,None]*.003,d,L[:,0]-.02)
            # ombre() rend -1 quand la voie est libre
            lib=h<0; dev[i[lib&(c>.004)]]=True; der[i[lib&(c<-.004)]]=True
        reste=np.flatnonzero(~dev)
        if not len(reste): break
    return dev,der
def _regarde(a):
    """l'autre sens : ce que touchent des regards lancés de partout"""
    n,graine=a; rng=np.random.default_rng(graine); g=GG; ns=NS; dev=np.zeros(ns,bool); der=np.zeros(ns,bool)
    for x,y in tranches(n,500000): P=regards(y-x,rng); az=rng.uniform(0,2*pi,y-x); el=np.radians(np.where(rng.random(y-x)<.75,rng.uniform(-25,38,y-x),rng.uniform(38,88,y-x))); d=np.stack([np.cos(az)*np.cos(el),np.sin(el),np.sin(az)*np.cos(el)],1); k=SC.touche(P,d)['primID']; m=(k>=0)&(k<ns); k,d=k[m],d[m]; t=g['T'][k]; G=np.cross(g['V'][t[:,1]]-g['V'][t[:,0]],g['V'][t[:,2]]-g['V'][t[:,0]]); s=(G*d).sum(1)<0; dev[k[s]]=True; der[k[~s]]=True
    return dev,der
def _lum(a):
    """clarté reçue (ciel + façades éclairées) en des points P tournés vers N"""
    P,N,n,graine=a; rng=np.random.default_rng(graine); S=np.zeros((len(P),3)); 
    for _ in range(n): d=lobe(N,rng); S+=recu(P,d)
    return S/n
def recu(P,d):
    R=SC.touche(P,d); k=R['primID']; o=ciel(d); o[d[:,1]<0]*=.25; h=k>=0; o[h]=GG['R'][k[h]]; return o
def _sh(a):
    P,n,graine=a; rng=np.random.default_rng(graine); S=np.zeros((len(P),4,3))
    for _ in range(n): z=rng.uniform(-1,1,len(P)); f=rng.uniform(0,2*pi,len(P)); r=np.sqrt(1-z*z); d=np.c_[r*np.cos(f),z,r*np.sin(f)]; L=recu(P,d); S[:,0]+=L; S[:,1:]+=L[:,None,:]*d[:,:,None]*2
    return S/n         # clarté pour une normale N : S0 + S1·N
def par(f,taches): 
    with mp.get_context('fork').Pool(2) as p: return p.map(f,taches,chunksize=1)
def tranches(n,k): return [(i,min(n,i+k)) for i in range(0,n,k)]
def ombre_soleil(P,N): return (SC.ombre(P+N*.012,np.broadcast_to(SOL,P.shape))<0)*np.clip(N@SOL,0,1)
def main():
    global SC,GG,NS,ZONE,GALE
    LOTS=ensemble.construit(); Z=ensemble.marche(); ZONE=ZONE.union(Z.buffer(-.33)); GALE=Z.intersection(ensemble.GALERIE).buffer(-.33); dit('formes'); ORN=ornements.tout(sorted({i[0] for _,m in LOTS for i in m.I})); G=[]; inst=[]; lots=[n for n,_ in LOTS]
    for k,(n,m) in enumerate(LOTS):
        if m.n: g=m.tout(); g=soude({c:g[c] for c in 'VNTCKU'},True); g['L']=np.full(len(g['V']),k); G.append(g)
        for nom,M,col in m.I: inst.append((k,nom,M,col))
    S={}; n=0
    for g in G: g['T']=g['T']+n; n+=len(g['V'])
    for c in 'VNTCKUL': S[c]=np.concatenate([g[c] for g in G])
    dit('soudé',len(S['V']),'points',len(S['T']),'triangles')
    # la scène complète pour les rayons : le bâti puis les exemplaires
    f=Maille(); f.I=[(b,c,d) for _,b,c,d in inst]; X=deplie(f,ORN); nx=len(X['T']); BORNE=[]; q=0
    for _,nom,_,_ in inst: k=sum(len(p[1]) for p in ORN[nom]); BORNE.append((q,q+k)); q+=k
    GG={c:np.concatenate([S[c],X[c]]) for c in 'VNCK'}; GG['T']=np.concatenate([S['T'],X['T']+len(S['V'])]); SC=Scene(GG); ns=NS=len(S['T']); dit('scène',len(GG['T']),'triangles')
    # ce qui se voit de la place ; ce qui ne se voit que de dos est retourné
    r=par(_vu,[(a,b,k) for k,(a,b) in enumerate(tranches(ns,60000))]); dev=np.concatenate([x[0] for x in r]); der=np.concatenate([x[1] for x in r]); vv=par(_regarde,[(400000 if Q else 1500000,k+300) for k in range(24)]); dev|=np.any([x[0] for x in vv],0); der|=np.any([x[1] for x in vv],0); dit('vus',dev.sum(),'de dos',(der&~dev).sum(),'des deux côtés',(der&dev).sum())
    vi=[]; rng=np.random.default_rng(5); t=GG['T'][ns:]; cen=GG['V'][t].mean(1); 
    vu=np.zeros(len(inst),bool); B=np.array(BORNE)
    for _ in range(60):
        i=np.flatnonzero(~vu); 
        if not len(i): break
        for _ in range(4): j=(B[i,0]+rng.random(len(i))*(B[i,1]-B[i,0])).astype(int); tj=t[j]; P=cen[j].astype(float); Gn=np.cross(GG['V'][tj[:,1]]-GG['V'][tj[:,0]],GG['V'][tj[:,2]]-GG['V'][tj[:,0]]); Gn/=np.linalg.norm(Gn,axis=1,keepdims=True)+1e-12; E=regards(len(i),rng); d=E-P; l=np.linalg.norm(d,axis=1,keepdims=True); d/=l; c=np.sign((d*Gn).sum(1))[:,None]; vu[i[SC.ombre(P+d*.004+Gn*c*.003,d,l[:,0]-.02)<0]]=True
    dit('exemplaires vus',vu.sum(),'sur',len(inst))
    seul=der&~dev; deux=der&dev; T=S['T'].copy(); mv=der   # les faces retournées reçoivent leurs propres points
    ga={c:S[c] for c in 'VNCKUL'}; tf=np.flatnonzero(der); vf=T[tf][:,::-1]; u,j=np.unique(vf,return_inverse=True); ga={c:np.concatenate([S[c],(-S[c][u] if c=='N' else S[c][u])]) for c in 'VNCKUL'}; ga['T']=np.concatenate([T[dev],j.reshape(-1,3)+len(S['V'])]); A=compacte(ga); dit('gardé',len(A['V']),'points',len(A['T']),'triangles')
    u_,v_=np.cross(SOL,(0,1,0)),None; u_/=np.linalg.norm(u_); v_=np.cross(u_,SOL); PV=S['V']@np.stack([u_,v_]).T; Z=[(-66,68),(0,45),(-66,68)]; co=np.array([(x,y,z) for x in Z[0] for y in Z[1] for z in Z[2]])@np.stack([u_,v_]).T; (ax,ay),(bx,by)=co.min(0),co.max(0); touche=np.zeros(ns,bool)
    for _ in range(4):
        gx,gy=np.meshgrid(np.arange(ax,bx,.12)+rng.random()*.12,np.arange(ay,by,.12)+rng.random()*.12); o=gx.ravel()[:,None]*u_+gy.ravel()[:,None]*v_+SOL*260
        for a,b in tranches(len(o),500000): k=SC.touche(o[a:b],np.broadcast_to(-SOL,(b-a,3)))['primID']; k=k[(k>=0)&(k<ns)]; touche[k]=True
    q=touche&~dev&~der; OMB=S['T'][q]; u,j=np.unique(OMB,return_inverse=True); OMBRE=dict(V=S['V'][u],T=j.reshape(-1,3)); dit('faces gardées pour l\'ombre seule',len(OMB))
    # lumière renvoyée par chaque triangle : soleil direct d'abord, puis le ciel moyen
    TT=GG['T']; C0=GG['V'][TT].mean(1).astype(float); Nt=np.cross(GG['V'][TT[:,1]]-GG['V'][TT[:,0]],GG['V'][TT[:,2]]-GG['V'][TT[:,0]]).astype(float); Nt/=np.linalg.norm(Nt,axis=1,keepdims=True)+1e-12; alb=(GG['C'][TT].mean(1).astype(float)**2.2)*.86; K=GG['K'][TT[:,0]]; alb[K==VERRE]=.03; alb[(K==PAVE)]*=.75
    dos=(Nt@SOL)<0; Ns=np.where(dos[:,None],-Nt,Nt); E=np.zeros(len(TT))
    for a,b in tranches(len(TT),400000): E[a:b]=ombre_soleil(C0[a:b],Ns[a:b])
    amb=np.array([.42,.46,.52]); GG['R']=alb*(SOLEIL*E[:,None]+amb); dit('soleil direct')
    nr=24 if Q else 128
    def points(g):   # un peu rentré dans la face, pour ne pas partir de l'intérieur d'un mur voisin
        s=np.zeros((len(g['V']),3)); w=np.zeros(len(g['V'])); c=g['V'][g['T']].mean(1)
        for k in range(3): np.add.at(s,g['T'][:,k],c); np.add.at(w,g['T'][:,k],1)
        d=s/np.maximum(w,1)[:,None]-g['V']; l=np.linalg.norm(d,axis=1,keepdims=True)+1e-9; return g['V']+d*np.minimum(.45,.09/l)+g['N']*.018
    P=points(A).astype(float); N=A['N'].astype(float); r=par(_lum,[(P[a:b],N[a:b],nr//2 if not Q else nr,k) for k,(a,b) in enumerate(tranches(len(P),40000))]); L=np.concatenate(r); dit('clarté, premier passage')
    # deuxième rebond : la clarté trouvée remplace la moyenne (moyenne par cellule de 3 m et par orientation)
    if not Q:
        cle=lambda p,n: np.round(p/3).astype(np.int64)@np.array([1,1000,1000000])*8+np.abs(n).argmax(1)*2+(np.take_along_axis(n,np.abs(n).argmax(1)[:,None],1)[:,0]>0); k=cle(A['V'],N); u,j=np.unique(k,return_inverse=True); M=np.stack([np.bincount(j,L[:,c])/np.bincount(j) for c in range(3)],1); k2=cle(C0,Nt); i=np.clip(np.searchsorted(u,k2),0,len(u)-1); ok=u[i]==k2; am=np.where(ok[:,None],M[i],np.array([.22,.23,.25])); GG['R']=alb*(SOLEIL*E[:,None]+am); r=par(_lum,[(P[a:b],N[a:b],nr,k+1000) for k,(a,b) in enumerate(tranches(len(P),40000))]); L=np.concatenate(r); dit('clarté, second passage')
    A['E']=L.astype(F)
    # les exemplaires : clarté dans toutes les directions, juste devant eux
    I=[(i,)+x for i,(x,v) in enumerate(zip(inst,vu)) if v]; Pi=[]
    for _,k,nom,M,col in I: b=np.concatenate([p[0] for p in ORN[nom]]); lo,hi=b.min(0),b.max(0); c=(lo+hi)/2; c[2]=hi[2]+.12; Pi.append(M[:3,:3]@c+M[:3,3])
    Pi=np.array(Pi); r=par(_sh,[(Pi[a:b],64 if Q else 400,k+77) for k,(a,b) in enumerate(tranches(len(Pi),1500))]); SHI=np.concatenate(r); dit('exemplaires')
    # les creux de chaque ornement
    AO={}
    for nom,ps in ORN.items():
        o=Maille(); o.I=[(nom,np.eye(4),None)]; g=deplie(o,ORN); s=Scene(g); rng=np.random.default_rng(2); ech=np.ptp(g['V'],axis=0).max(); c=np.zeros(len(g['V'])); NN=g['N'].astype(float); PP=g['V']+NN*.006*ech
        for _ in range(48 if not Q else 16): d=lobe(NN,rng); c+=s.ombre(PP,d,.55*ech)<0
        AO[nom]=(c/(48 if not Q else 16)).astype(F)
    dit('creux')
    # le sol : une image de clarté (0,125 m par point)
    X0,X1,Y0,Y1=-64.,68.,-66.,66.; n=512 if Q else 1056; xs=X0+(np.arange(n)+.5)*(X1-X0)/n; ys=Y1-(np.arange(n)+.5)*(Y1-Y0)/n; gx,gy=np.meshgrid(xs,ys); gx,gy=gx.ravel(),gy.ravel(); z=sg.Polygon(ensemble.CONT).buffer(9); m=sh.contains_xy(z,gx,gy); Pg=np.c_[gx[m],np.full(m.sum(),.16),-gy[m]]; r=par(_lum,[(Pg[a:b],np.broadcast_to((0,1.,0),(b-a,3)).copy(),nr,k+5000) for k,(a,b) in enumerate(tranches(len(Pg),40000))]); SO=np.zeros((n*n,3),F); SO[m]=np.concatenate(r); dit('sol')
    pickle.dump(dict(A=A,lots=lots,I=I,SH=SHI.astype(F),ORN=ORN,AO=AO,SOL=SO.reshape(n,n,3),MSOL=m.reshape(n,n),cadre=(X0,X1,Y0,Y1),ombre=OMBRE,soleil=SOL,coul=SOLEIL),open('/tmp/gp/cuit.pkl','wb')); pickle.dump(dict(GG=GG),open('/tmp/gp/scene.pkl','wb'),4); dit('fini')
if __name__=='__main__': main()
