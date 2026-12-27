"""Atelier de sculpture : formes par champs de distance (fondues les unes dans les autres), maillage, ombres douces cuites, export compact pour le jeu.
Repère du jeu : y vers le haut, les figures regardent vers +z, les véhicules vers -z."""
import numpy as np, base64, json, time
from skimage.measure import marching_cubes
import fast_simplification
F=np.float32
PAINT,GLASS,GLOW,METAL,MATTE,TEINTE,BRIQUE,TISSU=0,1,2,3,4,5,6,7      # TEINTE : mat, et prend la couleur de l'exemplaire (feuillages) ; BRIQUE : pareil, avec un motif de briques ; TISSU : les vêtements, mats et teints (render.js)
def rgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],F)
def rot(rx=0,ry=0,rz=0):
    c,s=np.cos,np.sin; X=np.array([[1,0,0],[0,c(rx),-s(rx)],[0,s(rx),c(rx)]]); Y=np.array([[c(ry),0,s(ry)],[0,1,0],[-s(ry),0,c(ry)]]); Z=np.array([[c(rz),-s(rz),0],[s(rz),c(rz),0],[0,0,1]]); return (X@Y@Z).astype(F)
def vers(d):
    """rotation qui amène l'axe y sur la direction d"""
    d=np.array(d,float); d/=np.linalg.norm(d); a=np.array([0,0,1.]) if abs(d[2])<.9 else np.array([1.,0,0]); x=np.cross(d,a); x/=np.linalg.norm(x); z=np.cross(x,d); return np.stack([x,d,z],1).astype(F)
A=lambda v: np.array(v,F)
n_=lambda q: np.sqrt((q*q).sum(-1))
def loc(P,c,M): q=P-A(c); return q if M is None else q@M
# ---------- formes ----------
def sph(c,r): return lambda P: n_(P-A(c))-F(r)
def ell(c,r,M=None):
    r=A(r)
    def f(P): q=loc(P,c,M); k0=n_(q/r); k1=n_(q/(r*r))+1e-9; return k0*(k0-1)/k1
    return f
def cap(a,b,r1,r2=None):
    """fuseau arrondi de a vers b"""
    r2=r1 if r2 is None else r2; a,b=A(a),A(b); ba=b-a; l2=float(ba@ba); rr=r1-r2; a2=l2-rr*rr; il=1/l2
    if a2<=0: return sph(a if r1>r2 else b,max(r1,r2))
    def f(P):
        pa=P-a; y=pa@ba; z=y-l2; q=pa*l2-ba*y[...,None]; x2=(q*q).sum(-1); y2=y*y*l2; z2=z*z*l2; k=np.sign(rr)*rr*rr*x2
        d=(np.sqrt(np.maximum(0,x2*a2*il))+y*rr)*il-r1; d=np.where(np.sign(y)*a2*y2<k,np.sqrt(x2+y2)*il-r1,d); return np.where(np.sign(z)*a2*z2>k,np.sqrt(x2+z2)*il-r2,d).astype(F)
    return f
def chain(pts,rs,k=.02): return un(*[cap(pts[i],pts[i+1],rs[i],rs[i+1]) for i in range(len(pts)-1)],k=k)
def box(c,h,r=.02,M=None):
    h=A(h)
    def f(P): q=np.abs(loc(P,c,M))-(h-r); return n_(np.maximum(q,0))+np.minimum(q.max(-1),0)-F(r)
    return f
def cyl(c,h,R,r=.02,M=None):
    """cylindre d'axe y, demi-hauteur h"""
    def f(P): q=loc(P,c,M); a=np.hypot(q[...,0],q[...,2])-R+r; b=np.abs(q[...,1])-h+r; return np.minimum(np.maximum(a,b),0)+np.hypot(np.maximum(a,0),np.maximum(b,0))-F(r)
    return f
def cone(c,h,r1,r2,r=.02,M=None):
    """tronc de cône d'axe y : r1 en bas, r2 en haut"""
    r1,r2,h=r1-r,r2-r,h-r
    def f(P):
        q=loc(P,c,M); x=np.hypot(q[...,0],q[...,2]); y=q[...,1]; k1=(r2,h); k2=(r2-r1,2*h); cax=x-np.minimum(x,np.where(y<0,r1,r2)); cay=np.abs(y)-h; t=np.clip(((k1[0]-x)*k2[0]+(k1[1]-y)*k2[1])/(k2[0]**2+k2[1]**2),0,1); cbx=x-k1[0]+k2[0]*t; cby=y-k1[1]+k2[1]*t; s=np.where((cbx<0)&(cay<0),-1.,1.); return (s*np.sqrt(np.minimum(cax**2+cay**2,cbx**2+cby**2))-r).astype(F)
    return f
def tor(c,R,r,M=None):
    def f(P): q=loc(P,c,M); return np.hypot(np.hypot(q[...,0],q[...,2])-R,q[...,1])-F(r)
    return f
def plan(n,d): n=A(n)/np.linalg.norm(n); return lambda P: P@n-F(d)
def reg(g): return lambda P: g(P[...,0],P[...,1],P[...,2]).astype(F)              # région libre : négatif dedans
# ---------- assemblages ----------
def un(*fs,k=0.):
    def f(P):
        d=fs[0](P)
        for g in fs[1:]:
            e=g(P)
            if k>0: h=np.clip(.5+.5*(e-d)/k,0,1); d=e*(1-h)+d*h-k*h*(1-h)
            else: d=np.minimum(d,e)
        return d
    return f
def moins(a,b,k=.0):
    def f(P):
        d,e=a(P),b(P)
        if k<=0: return np.maximum(d,-e)
        h=np.clip(.5-.5*(d+e)/k,0,1); return d*(1-h)-e*h+k*h*(1-h)
    return f
def inter(a,b,k=.0):
    def f(P):
        d,e=a(P),b(P)
        if k<=0: return np.maximum(d,e)
        h=np.clip(.5-.5*(e-d)/k,0,1); return e*(1-h)+d*h+k*h*(1-h)
    return f
def off(a,t): return lambda P: a(P)-F(t)
def peint(base,region,t=.012): return inter(off(base,t),region,k=.006)            # une fine pellicule posée sur une forme : œil, galon, rayure
def onde(a,g): return lambda P: a(P)+g(P[...,0],P[...,1],P[...,2]).astype(F)
def pose(f,x,y,axe=2,a=2.,b=-2.):
    """profondeur z où la forme f est touchée en (x, y), en venant de l'avant"""
    z=np.linspace(a,b,4000,dtype=F); P=np.stack([np.full_like(z,x),np.full_like(z,y),z],1) if axe==2 else np.stack([z,np.full_like(z,x),np.full_like(z,y)],1); d=f(P); i=np.argmax(d<0); return float(z[i])
# ---------- maillage ----------
def grad(f,v,e=.004):
    g=np.zeros_like(v)
    for i in range(3): d=np.zeros(3,F); d[i]=e; g[:,i]=(f(v+d)-f(v-d))/(2*e)
    return g
def mailler(f,n,h=None,B=8.,centre=(0,1.5,0),agg=4):
    c=A(centre); m=56; ax=np.linspace(-B,B,m,dtype=F); G=np.stack(np.meshgrid(ax,ax,ax,indexing='ij'),-1).reshape(-1,3)+c; d=f(G); st=2*B/(m-1); ok=G[d<st*1.05]
    lo,hi=ok.min(0)-st*.6,ok.max(0)+st*.6
    for _ in range(3):                                                  # on resserre la boîte
        s=(hi-lo)/40; ax=[np.linspace(lo[i],hi[i],41,dtype=F) for i in range(3)]; G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3); q=G[f(G)<n_(s[None])[0]*.62]
        if len(q)==0: break
        lo,hi=np.maximum(lo,q.min(0)-s),np.minimum(hi,q.max(0)+s)
    D=hi-lo; h=h or max(.006,float((D.prod()/9e5)**(1/3))); N=np.ceil(D/h).astype(int)+3; lo=lo-h
    ax=[lo[i]+h*np.arange(N[i],dtype=F) for i in range(3)]; V=np.empty(N,F)
    YZ=np.stack(np.meshgrid(ax[1],ax[2],indexing='ij'),-1).reshape(-1,2)
    for i0 in range(0,N[0],16):
        xs=ax[0][i0:i0+16]; P=np.concatenate([np.repeat(xs,len(YZ))[:,None],np.tile(YZ,(len(xs),1))],1).astype(F); V[i0:i0+16]=f(P).reshape(len(xs),N[1],N[2])
    v,t,_,_=marching_cubes(V,0.); v=(v*h+lo).astype(F); t=t.astype(np.int64)
    if len(t)>n: v,t=fast_simplification.simplify(v,t.astype(np.int32),target_count=int(n),agg=agg); v=v.astype(F); t=t.astype(np.int64)
    for _ in range(2): g=grad(f,v); g2=(g*g).sum(1)+1e-6; v=v-(f(v)/g2)[:,None]*g
    g=grad(f,v); nrm=g/(n_(g)[:,None]+1e-9); fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    if (fn*nrm[t[:,0]]).sum()<0: t=t[:,::-1]
    return v,t,nrm
def tube(pts,r,seg=8,lisse=0,bouts=True):
    p=np.array(pts,float); rs=np.full(len(p),r,float) if np.isscalar(r) else np.array(r,float)
    for _ in range(lisse): q=[p[0]]; w=[rs[0]]; [ (q.extend([.75*p[i]+.25*p[i+1],.25*p[i]+.75*p[i+1]]),w.extend([.75*rs[i]+.25*rs[i+1],.25*rs[i]+.75*rs[i+1]])) for i in range(len(p)-1)]; q.append(p[-1]); w.append(rs[-1]); p,rs=np.array(q),np.array(w)
    T=np.gradient(p,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]; u=np.cross(T[0],[0,1,0] if abs(T[0][1])<.9 else [1,0,0]); u/=np.linalg.norm(u); V=[];N=[];I=[]
    for i in range(len(p)):
        u=u-T[i]*(u@T[i]); u/=np.linalg.norm(u); w=np.cross(T[i],u); a=np.arange(seg)/seg*2*np.pi; d=np.cos(a)[:,None]*u+np.sin(a)[:,None]*w; V.append(p[i]+d*rs[i]); N.append(d)
    for i in range(len(p)-1):
        for j in range(seg): a,b=i*seg+j,i*seg+(j+1)%seg; I+=[[a,b,a+seg],[b,b+seg,a+seg]]
    V,N=np.concatenate(V),np.concatenate(N)
    if bouts:
        for i,s in ((0,-1),(len(p)-1,1)):
            k=len(V); V=np.concatenate([V,p[i:i+1],V[i*seg:(i+1)*seg]]); N=np.concatenate([N,np.tile(T[i]*s,(seg+1,1))])
            for j in range(seg): I.append([k,k+1+(j+1)%seg,k+1+j] if s<0 else [k,k+1+j,k+1+(j+1)%seg])
    return orient(V.astype(F),np.array(I),N.astype(F))
def orient(v,t,n):
    fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(fn*(n[t[:,0]]+n[t[:,1]]+n[t[:,2]])).sum(1)<0; t=t.copy(); t[bad]=t[bad][:,::-1]; return v,t,n
def anneau(c,R,r,M=None,seg=24,s2=8,arc=2*np.pi,a0=0.):
    m=seg+(0 if arc>6.28 else 1); a=a0+np.arange(m)/seg*arc; b=np.arange(s2)/s2*2*np.pi; V=[];N=[];I=[]
    for x in a:
        d=np.array([np.cos(x),0,np.sin(x)]); q=np.cos(b)[:,None]*d+np.sin(b)[:,None]*np.array([0,1,0]); V.append(d*R+q*r); N.append(q)
    for i in range(seg):
        for j in range(s2): i2=(i+1)%m; p,q=i*s2+j,i*s2+(j+1)%s2; u,w=i2*s2+j,i2*s2+(j+1)%s2; I+=[[p,q,u],[q,w,u]]
    V,N=np.concatenate(V).astype(F),np.concatenate(N).astype(F)
    if M is not None: V,N=V@M.T,N@M.T
    return orient(V+A(c),np.array(I),N)
def tour(profil,seg=32,c=(0,0,0),M=None,vif=.5):
    """tournage : profil [(rayon, hauteur)…] de bas en haut ; arêtes vives au-delà de `vif` radian"""
    p=np.array(profil,float); d=np.diff(p,axis=0); nn=np.stack([d[:,1],-d[:,0]],1); nn/=np.linalg.norm(nn,axis=1)[:,None]+1e-9; a=np.arange(seg)/seg*2*np.pi; V=[];N=[];I=[]
    nv=[]
    for i in range(len(d)):
        n0=nn[i]; n1=nn[i]
        if i>0 and np.arccos(np.clip(nn[i-1]@nn[i],-1,1))<vif: n0=nn[i-1]+nn[i]; n0/=np.linalg.norm(n0)
        if i<len(d)-1 and np.arccos(np.clip(nn[i+1]@nn[i],-1,1))<vif: n1=nn[i+1]+nn[i]; n1/=np.linalg.norm(n1)
        k=len(V)*seg
        for (r,y),m in ((p[i],n0),(p[i+1],n1)): V.append(np.stack([r*np.cos(a),np.full(seg,y),r*np.sin(a)],1)); N.append(np.stack([m[0]*np.cos(a),np.full(seg,m[1]),m[0]*np.sin(a)],1))
        for j in range(seg): u,w=k+j,k+(j+1)%seg; I+=[[u,w,u+seg],[w,w+seg,u+seg]]
    V,N=np.concatenate(V).astype(F),np.concatenate(N).astype(F)
    if M is not None: V,N=V@M.T,N@M.T
    I=np.array(I); ar=n_(np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]])); return orient(V+A(c),I[ar>1e-9],N)
def nappe(g,nu,nv,ep=.0):
    """surface libre g(u, v), deux faces, avec épaisseur"""
    U,V_=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv),indexing='ij'); X=np.array([[g(U[i,j],V_[i,j]) for j in range(nv)] for i in range(nu)],float); du=np.gradient(X,axis=0); dv=np.gradient(X,axis=1); N=np.cross(du,dv); N/=np.linalg.norm(N,axis=2)[...,None]+1e-9; I=[]
    for i in range(nu-1):
        for j in range(nv-1): a,b,c,d=i*nv+j,i*nv+j+1,(i+1)*nv+j,(i+1)*nv+j+1; I+=[[a,b,c],[b,d,c]]
    I=np.array(I); X,N=X.reshape(-1,3),N.reshape(-1,3); v1,t1,n1=orient((X+N*ep/2).astype(F),I,N.astype(F)); v2,t2,n2=orient((X-N*ep/2).astype(F),I,-N.astype(F)); return np.concatenate([v1,v2]),np.concatenate([t1,t2+len(v1)]),np.concatenate([n1,n2])
def fond(*ms):
    V=[];T=[];N=[];k=0
    for v,t,n in ms: V.append(v);T.append(t+k);N.append(n);k+=len(v)
    return np.concatenate(V),np.concatenate(T),np.concatenate(N)
def bouge(m,c=(0,0,0),M=None,s=1.):
    v,t,n=m; v=v*s
    if M is not None: v,n=v@M.T,n@M.T
    return (v+A(c)).astype(F),t,n.astype(F)
# ---------- la figure ----------
class Figure:
    def __init__(s,nom): s.nom=nom; s.p=[]; s.sdf=[]; s.m=0; s.mem=[]; s.t0=time.time()
    def membre(s):
        """retient à quel membre appartient la pièce : 1-2 jambes, 3-4 bras, 5 tête, 8 et plus : une personne d'un groupe (voir vif dans render.js) ; un nombre ou une fonction des points"""
        s.mem+=[0]*(len(s.p)-1-len(s.mem)); s.mem.append(s.m)
    def part(s,f,col,mat=MATTE,n=400,h=None,teinte=None,ombre=True,B=None,centre=None,agg=4):
        """pièce sculptée"""
        v,t,nn=mailler(f,n,h,B or 8.,centre or (0,1.5,0),agg); s.p.append((v,t,nn,rgb(col),mat,teinte)); s.membre()
        if ombre: s.sdf.append((f,v.min(0)-.6,v.max(0)+.6))
        return f
    def brut(s,m,col,mat=MATTE,teinte=None,sdf=None):
        """pièce tournée, tube, nappe"""
        v,t,nn=m; s.p.append((v,t,nn,rgb(col),mat,teinte)); s.membre()
        if sdf: s.sdf.append((sdf,v.min(0)-.6,v.max(0)+.6))
    def U(s,P):
        d=np.full(len(P),9.,F)
        for f,lo,hi in s.sdf:
            i=np.all((P>lo)&(P<hi),1)
            if i.any(): d[i]=np.minimum(d[i],f(P[i]))
        return d
    def cuire(s,force=1.15,portee=1.,sol=None):
        """ombres de contact : cinq sondes le long de la normale"""
        out=[]
        for v,t,nn,c,mat,te in s.p:
            occ=np.zeros(len(v),F); w=1.; tot=0
            for h in (.03,.075,.15,.27,.42):
                h*=portee; q=v+nn*h; d=s.U(q)
                if sol is not None: d=np.minimum(d,q[:,1]-sol)
                occ+=w*np.clip(h-d,0,h)/h; tot+=w; w*=.78
            a=np.clip(1-force*np.maximum(0,occ/tot-.06),.22,1)[:,None]; col=np.tile(c,(len(v),1))
            if te is not None: col=te(v,nn,col)
            if mat==GLOW: a=np.ones_like(a)
            if mat==GLASS: a=np.maximum(a,.75)
            lin=np.clip(col,0,1)**2.2*np.concatenate([a**.88,a**1.0,a**.94],1); out.append((v,t,nn,np.clip(lin,0,1)**(1/2.2),mat))
        s.out=out; return s
    def bilan(s): L=sorted(((len(o[1]),k) for k,o in enumerate(s.p)),reverse=True); print(len(L),'pièces ; les plus lourdes :',L[:10])
    def echelle(s,i0,c,S):
        """agrandit autour de c les pièces ajoutées depuis i0 (pièces, ombres)"""
        i,j=i0; c=A(c); s.p[i:]=[((v-c)*S+c,t,n,o,m,te) for v,t,n,o,m,te in s.p[i:]]; s.sdf[j:]=[((lambda P,g=g: g((P-c)/S+c)*S),(lo-c)*S+c,(hi-c)*S+c) for g,lo,hi in s.sdf[j:]]
    def ici(s): return len(s.p),len(s.sdf)
    def exporte(s):
        V=np.concatenate([o[0] for o in s.out]); N=np.concatenate([o[2] for o in s.out]); C=np.concatenate([o[3] for o in s.out]); s.mem+=[0]*(len(s.out)-len(s.mem)); Mt=np.concatenate([(np.full(len(o[0]),o[4])+8*np.asarray(e(o[0]) if callable(e) else np.full(len(o[0]),e))).astype(np.uint8) for o,e in zip(s.out,s.mem)]); k=0; T=[]
        for o in s.out: T.append(o[1]+k); k+=len(o[0])
        T=np.concatenate(T); assert len(V)<65536,len(V); lo=V.min(0); K=float((V.max(0)-lo).max()/65535)
        b=np.round((V-lo)/K).astype('<u2').tobytes()+np.round(np.clip(N,-1,1)*127).astype(np.int8).tobytes()+np.concatenate([np.round(np.clip(C,0,1)*255).astype(np.uint8),Mt[:,None]],1).tobytes()+T.astype('<u2').tobytes()
        print('%s : %d triangles, %d points, %d Ko, %.0f s'%(s.nom,len(T),len(V),len(b)//1024,time.time()-s.t0)); return dict(n=len(V),t=len(T),lo=[round(float(x),5) for x in lo],k=K,d=base64.b64encode(b).decode())

# ---------- petits personnages ----------
def vue(f_local,c,M): return lambda P: f_local((P-A(c))@M)
def arc_bouche(R,larg=.40,haut=.15,y=-.34,n=9):
    L=[]
    for t in np.linspace(-1,1,n): x=larg*R*t; yy=y*R-haut*R*(1-t*t); L.append((x,yy,np.sqrt(max(0,1-(x/R)**2-(yy/(1.06*R))**2))*R*.985+.004))
    return L
def lado(v): return np.full(len(v),3 if v[:,0].mean()<0 else 4)
def perso(f,hanche,torse,tete,R,ry,jambes,bras,peau='#f0bd96',haut='#ffffff',bas='#ffffff',soulier='#2a2a30',cheveux='#5a3a22',coiffure='court',q=1.,manches='longues',bouche='sourire',rx=0.,rz=0.,g=1.,yeux='#22160f',ourlet=False,gb=1.,fixe=()):
    """un petit bonhomme articulé : hanche et torse (points), tête (centre, rayon, orientation), jambes [(hanche, genou, cheville, direction du pied)], bras [(épaule, coude, poignet)]"""
    M=rot(0,ry)@rot(rx)@rot(0,0,rz); H,T=A(hanche),A(torse); c=tuple((H+T)/2); N=lambda n: max(24,int(n*q))
    tr=un(cap(hanche,torse,.135*g,.155*g),ell(tuple(T+A((0,.02,0))),(.185*g,.10*g,.125*g),rot(0,ry)),k=.07)
    if ourlet: tr=inter(un(tr,cap(tuple(H-A((0,.10,0))),torse,.185*g,.165*g),k=.03),plan((0,-1,0),-(H[1]-.02)),k=.01)
    f.part(tr,haut,MATTE,N(260),B=.9,centre=c)
    m0=f.m; f.m=m0 or (lambda v,H=H: np.where(v[:,1]<H[1]-.03,np.where(v[:,0]<H[0],1,2),0))
    f.part(un(ell(tuple(H-A((0,.03,0))),(.165*g,.115*g,.145*g),rot(0,ry)),*[cap(j[0],j[1],.092*g,.074*g) for j in jambes],*[cap(j[1],j[2],.074*g,.055*g) for j in jambes],k=.035),bas,MATTE,N(460),B=1.3,centre=tuple(H-A((0,.35,0))))
    for j in jambes:
        d=A(j[3]); d/=np.linalg.norm(d); a=A(j[2]); f.part(un(sph(tuple(a+d*.0-A((0,.02,0))),.062),ell(tuple(a+d*.075-A((0,.030,0))),(.056,.048,.105),rot(0,np.arctan2(d[0],d[2]))@rot(-np.arcsin(np.clip(d[1],-1,1)))),k=.04),soulier,PAINT if soulier=='#2a2a30' else MATTE,N(110),B=.5,centre=j[2])
    for ib,(s,e,w) in enumerate(bras):
        f.m=m0 or (0 if ib in fixe else lado)
        d=A(w)-A(e); d/=np.linalg.norm(d); m=tuple(A(w)+d*.045); lg=manches=='longues'
        f.part(un(cap(s,e,.064*gb,.054*gb),cap(e,w,.054*gb,.046*gb),k=.03) if lg else cap(s,tuple(A(s)*.35+A(e)*.65),.066,.066),haut,MATTE,N(150),B=.8,centre=e)
        f.part(un(ell(m,(.054*gb,.064*gb,.048*gb),vers(d)),cap(tuple(A(w)+d*.02),tuple(A(w)+d*.055+(vers(d)@A((0,0,1)))*.052*gb),.022*gb,.018*gb),*([] if lg else [cap(s,e,.050,.044),cap(e,w,.044,.038)]),k=.02),peau,MATTE,N(110 if lg else 210),B=.8,centre=e)
    f.m=m0; f.part(cap(torse,tete,.062,.062),peau,MATTE,N(60),B=.7,centre=tete); f.m=m0 or 5; z=visage(f,tete,R,M,peau,cheveux,coiffure,bouche,q,yeux); f.m=m0; return z
def visage(f,tete,R,M,peau='#f0bd96',cheveux='#5a3a22',coiffure='court',bouche='sourire',q=1.,yeux='#22160f',nez=1.,levres='#9c3b30'):
    C=A(tete); L=lambda g: vue(g,tete,M); N=lambda n: max(24,int(n*q))
    cr=un(ell((0,0,0),(R,R*1.06,R*.98)),ell((0,-.45*R,.22*R),(.62*R,.48*R,.62*R)),k=.12*R); cr=un(cr,ell((0,-.10*R,1.02*R),(.17*R*nez,.15*R*nez,.17*R*nez)),ell((1.0*R,-.05*R,0),(.13*R,.23*R,.17*R)),ell((-1.0*R,-.05*R,0),(.13*R,.23*R,.17*R)),k=.06*R)
    f.part(L(cr),peau,MATTE,N(560),h=R*.055,B=R*2,centre=tete,teinte=lambda v,n,c,C=C,M=M: joue(v,c,(v-C)@M,R))
    for s in (-1,1):
        if q>=.2:
            f.part(L(ell((s*.345*R,.145*R,.845*R),(.185*R,.225*R,.135*R))),'#fcfcf9',MATTE,N(90),h=R*.035,B=R*2,centre=tete); f.part(L(ell((s*.315*R,.125*R,.955*R),(.098*R,.135*R,.048*R))),yeux,MATTE,N(56),h=R*.025,B=R*2,centre=tete,ombre=False)
            f.part(L(sph((s*.315*R+.040*R,.185*R,.995*R),.034*R)),'#ffffff',GLOW,24,h=R*.014,B=R*2,centre=tete,ombre=False)
        else: f.part(L(ell((s*.36*R,.13*R,.905*R),(.115*R,.175*R,.075*R))),yeux,MATTE,N(46),h=R*.03,B=R*2,centre=tete)
        f.brut(bouge(tube([(s*.57*R,.475*R,.765*R),(s*.37*R,.555*R,.835*R),(s*.17*R,.475*R,.915*R)],[.030*R,.055*R,.040*R],5,lisse=1 if q>=.4 else 0),tete,M),cheveux,MATTE)
    if bouche=='rire':
        for c_,y,z,rx_,ry_,rz_ in (('#6e1a18',-.41,.79,.33,.185,.20),('#fefefe',-.325,.835,.27,.055,.18))+((('#dd6660',-.53,.86,.16,.05,.10),) if q>=.4 else ()): f.part(L(ell((0,y*R,z*R),(rx_*R,ry_*R,rz_*R))),c_,MATTE,N(110) if q>=.4 else 50,h=R*.045,B=R*2,centre=tete,ombre=False)
    else: f.brut(bouge(tube(arc_bouche(R*1.0),.030*R,4),tete,M),levres,MATTE)
    if coiffure:
        k=1.10 if coiffure!='long' else 1.13; ch=ell((0,.05*R,-.05*R),(k*R,k*1.05*R,k*R)); vis=reg(lambda x,y,z: np.maximum(np.maximum(y-(.52*R+.10*R*np.cos(x/R*7)),-(z+.10*R)),-(y+3*R)))
        ch=moins(ch,vis,k=.05*R); ch=moins(ch,reg(lambda x,y,z: y+(.55 if coiffure!='long' else .95)*R),k=.05*R)
        if coiffure=='epis': ch=un(ch,*[ell((a*R,(.98-.25*a*a)*R,b*R),(.20*R,.30*R,.22*R),rot(-.5+c,0,-.7*a)) for a,b,c in ((-.42,.42,.0),(-.12,.55,-.2),(.22,.52,.1),(.50,.35,.0),(-.2,.05,-.3),(.25,.0,-.2),(.0,-.4,-.5))],k=.10*R)
        if coiffure=='long': ch=un(ch,ell((.72*R,-.62*R,-.25*R),(.42*R,.62*R,.46*R)),ell((-.72*R,-.62*R,-.25*R),(.42*R,.62*R,.46*R)),ell((0,-.55*R,-.65*R),(.75*R,.75*R,.45*R)),k=.15*R)
        f.part(L(ch),cheveux,MATTE,N(330),h=R*.06,B=R*2.5,centre=tete)
    return M,L
def joue(v,c,q,R):
    d=((np.abs(q[:,0:1])-.56*R)/(.26*R))**2+((q[:,1:2]+.24*R)/(.22*R))**2; return np.clip(c+np.array([.02,-.13,-.10],F)*np.exp(-d)*(q[:,2:3]>.1*R),0,1)

def quads(Q,cols):
    """facettes libres : Q (n,4,3), une couleur par facette"""
    V=np.array(Q,F).reshape(-1,3); n=len(Q); I=np.concatenate([[[4*i,4*i+1,4*i+2],[4*i,4*i+2,4*i+3]] for i in range(n)]); q=np.array(Q,F); N=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]); N/=n_(N)[:,None]+1e-9; C=np.repeat(np.array([rgb(c) for c in cols]),4,0); return (V,I,np.repeat(N,4,0).astype(F)),lambda v,n,c: C
def fut(f,a,b,r1,r2,seg,rangs,coul,mat=MATTE):
    """fût à motifs : coul(rang, secteur) donne la couleur de chaque carreau"""
    a,b=A(a),A(b); M=vers(b-a); Q=[];C=[]
    pt=lambda i,j: a+(b-a)*(i/rangs)+M@A((np.cos(j/seg*2*np.pi),0,np.sin(j/seg*2*np.pi)))*(r1+(r2-r1)*i/rangs)
    for i in range(rangs):
        for j in range(seg):
            q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]; m=sum(q)/4-(a+b)/2; ax=(b-a)/np.linalg.norm(b-a); m=m-ax*(m@ax); n=np.cross(q[1]-q[0],q[2]-q[0]); q=q if n@m>0 else q[::-1]; Q.append(q); C.append(coul(i,j))
    m,t=quads(Q,C); f.brut(m,'#ffffff',mat,t,sdf=cap(tuple(a),tuple(b),(r1+r2)/2))
def noeud(f,p,c,k=1.,M=None):
    p=A(p); M=M if M is not None else np.eye(3,dtype=F)
    for s in (-1,1): f.part(ell(tuple(p+M@A((.055*s*k,.008*k,0))),(.055*k,.036*k,.022*k),M@rot(0,0,.35*s)),c,MATTE,60,B=.5,centre=tuple(p)); f.brut(bouge(nappe(lambda u,v,s=s: (s*(.012+.05*u+(v-.5)*.045),-.03-.16*u,.012*np.sin(u*5)),5,2,.006),tuple(p),M,k),c,MATTE)
    f.part(sph(tuple(p),.022*k),c,MATTE,30,B=.4,centre=tuple(p))
def tige(f,L,r,c,mat=MATTE,seg=6,l=1): f.brut(tube(L,r,seg,lisse=l),c,mat)
