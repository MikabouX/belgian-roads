"""La Grand-Place : outils de forme (murs percés, moulures, tournage, gravure) et rassemblement des maillages.
Repère d'une façade : x vers la droite quand on la regarde, y vers le haut, z vers le spectateur. Tout est en mètres."""
import numpy as np, shapely, shapely.geometry as sg, mapbox_earcut as earcut
from shapely.ops import unary_union
F=np.float32; pi=np.pi
# matières (la classe de dessin suit : voir export.py)
PIERRE,BLEUE,OR,VERRE,BOIS,ARDOISE,TUILE,BRIQUE,BRONZE,PLOMB,PAVE,ENDUIT,TOILE,FER,FEUILLE,DALLE=range(16)
def rgb(h):
    if not isinstance(h,str): return np.array(h,F)
    h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],F)
LISSE=np.cos(np.radians(38))
class Maille:
    """Reçoit les morceaux ; `r` est le repère courant (matrice 3x4)."""
    def __init__(s): s.V=[];s.N=[];s.T=[];s.C=[];s.K=[];s.U=[];s.n=0; s.I=[]; s.r=np.eye(4); s.pile=[]; s.grain=.9; s.teinte={}
    # ---------- repères ----------
    def pose(s,x=0,y=0,z=0,ry=0,rx=0,rz=0):
        c,n=np.cos,np.sin; X=np.array([[1,0,0],[0,c(rx),-n(rx)],[0,n(rx),c(rx)]]); Y=np.array([[c(ry),0,n(ry)],[0,1,0],[-n(ry),0,c(ry)]]); Z=np.array([[c(rz),-n(rz),0],[n(rz),c(rz),0],[0,0,1]])
        m=np.eye(4); m[:3,:3]=Y@X@Z; m[:3,3]=(x,y,z); return _Rep(s,m)
    def facade(s,A,B,y=0):
        """repère de la façade qui va du point A (à gauche) au point B (à droite), en mètres est/nord"""
        A,B=np.array(A,float),np.array(B,float); d=(B-A)/np.linalg.norm(B-A); ex=np.array([d[0],0,-d[1]]); ey=np.array([0,1.,0]); ez=np.cross(ex,ey); m=np.eye(4); m[:3,0]=ex; m[:3,1]=ey; m[:3,2]=ez; m[:3,3]=(A[0],y,-A[1]); return _Rep(s,m)
    # ---------- entrée brute ----------
    def add(s,V,N,T,mat,col,uv=None):
        V=np.asarray(V,float).reshape(-1,3); N=np.asarray(N,float).reshape(-1,3); T=np.asarray(T,np.int64).reshape(-1,3)
        if not len(T): return
        if uv is None:
            a=np.abs(N); m=a.argmax(1); uv=np.where((m==2)[:,None],V[:,[0,1]],np.where((m==0)[:,None],V[:,[2,1]],V[:,[0,2]]))
            if len(s.pile): uv=uv+s.duv
        c=np.broadcast_to(rgb(col),(len(V),3)); R=s.r[:3,:3]; det=np.linalg.det(R)
        s.V.append((V@R.T+s.r[:3,3]).astype(F)); n=N@np.linalg.inv(R); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; s.N.append(n.astype(F)); s.T.append((T if det>0 else T[:,::-1])+s.n); s.C.append(c.astype(F)); s.K.append(np.full(len(V),mat,np.uint8)); s.U.append(np.asarray(uv,F)); s.n+=len(V)
    duv=np.zeros(2)
    def inst(s,nom,x,y,z,ry=0,s_=1.,col=None,rz=0,rx=0):
        """exemplaire d'un modèle répété (statue, balustre, chapiteau…)"""
        e=np.broadcast_to(np.array(s_,float),(3,)); c,n=np.cos,np.sin; Y=np.array([[c(ry),0,n(ry)],[0,1,0],[-n(ry),0,c(ry)]]); Z=np.array([[c(rz),-n(rz),0],[n(rz),c(rz),0],[0,0,1]]); X=np.array([[1,0,0],[0,c(rx),-n(rx)],[0,n(rx),c(rx)]]); m=np.eye(4); m[:3,:3]=Y@X@Z*e[None]; m[:3,3]=(x,y,z); s.I.append((nom,s.r@m,None if col is None else rgb(col)))
    # ---------- plans ----------
    def quad(s,a,b,c,d,mat,col,uv=None,grain=None):
        """a b c d dans le sens inverse des aiguilles d'une montre, vu de devant ; découpé pour que la lumière soit fine"""
        a,b,c,d=[np.array(p,float) for p in (a,b,c,d)]; n=np.cross(b-a,d-a); l=np.linalg.norm(n)
        if l<1e-9: n=np.cross(c-b,d-b); l=np.linalg.norm(n)
        if l<1e-9: return
        n/=l; g=grain or s.grain; nu=max(1,int(np.ceil(max(np.linalg.norm(b-a),np.linalg.norm(c-d))/g))); nv=max(1,int(np.ceil(max(np.linalg.norm(d-a),np.linalg.norm(c-b))/g))); u=np.linspace(0,1,nu+1)[None,:,None]; v=np.linspace(0,1,nv+1)[:,None,None]
        P=((a*(1-u)+b*u)*(1-v)+(d*(1-u)+c*u)*v).reshape(-1,3); i=(np.arange(nv)[:,None]*(nu+1)+np.arange(nu)[None]).ravel(); T=np.concatenate([np.stack([i,i+1,i+nu+2],1),np.stack([i,i+nu+2,i+nu+1],1)])
        if uv is not None: q=[np.array(p,float) for p in uv]; uv=((q[0]*(1-u)+q[1]*u)*(1-v)+(q[3]*(1-u)+q[2]*u)*v).reshape(-1,2)
        s.add(P,np.broadcast_to(n,P.shape),T,mat,col,uv)
    def box(s,x0,x1,y0,y1,z0,z1,mat,col,faces='avlrhb',grain=None):
        """a devant, v derrière, l gauche, r droite, h haut, b bas"""
        q=lambda *p: s.quad(*p,mat,col,grain=grain)
        if 'a' in faces: q((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1))
        if 'v' in faces: q((x1,y0,z0),(x0,y0,z0),(x0,y1,z0),(x1,y1,z0))
        if 'l' in faces: q((x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0))
        if 'r' in faces: q((x1,y0,z1),(x1,y0,z0),(x1,y1,z0),(x1,y1,z1))
        if 'h' in faces: q((x0,y1,z1),(x1,y1,z1),(x1,y1,z0),(x0,y1,z0))
        if 'b' in faces: q((x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1))
    def _tri(s,p):
        if p.is_empty or p.area<1e-6: return None
        R=[np.array(p.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in p.interiors]; R=[r for r in R if len(r)>2]; P=np.concatenate(R); e=np.cumsum([len(r) for r in R]); T=earcut.triangulate_float64(P,e.astype(np.uint32)).reshape(-1,3).astype(int)
        a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; w=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(b[:,1]-a[:,1])*(c[:,0]-a[:,0]); T[w<0]=T[w<0][:,::-1]; return P,T[np.abs(w)>1e-9]
    def plaque(s,P,z,mat,col,grain=None,dos=False):
        """surface plane (polygone shapely) à la profondeur z, coupée en carreaux"""
        g=grain or s.grain*1.25
        for p in polys(P):
            x0,y0,x1,y1=p.bounds; cel=[p]
            if g<90 and max(x1-x0,y1-y0)>g*1.4:
                nx,ny=max(1,int(np.ceil((x1-x0)/g))),max(1,int(np.ceil((y1-y0)/g))); X,Y=np.linspace(x0-1e-4,x1+1e-4,nx+1),np.linspace(y0-1e-4,y1+1e-4,ny+1); B=[sg.box(X[i],Y[j],X[i+1],Y[j+1]) for i in range(nx) for j in range(ny)]; cel=[q for r in shapely.intersection(np.array(B),p) for q in polys(r)]
            for q in cel:
                t=s._tri(q)
                if t is None: continue
                v,T=t; n=(0,0,-1) if dos else (0,0,1); s.add(np.c_[v,np.full(len(v),z)],np.broadcast_to(n,(len(v),3)),T[:,::-1] if dos else T,mat,col)
    def flancs(s,P,z0,z1,mat,col,grain=None,trous=True,dehors=True,lisse=True):
        """les côtés d'un polygone extrudé de z0 à z1"""
        for p in polys(P):
            for k,r in enumerate(([p.exterior] if dehors else [])+(list(p.interiors) if trous else [])):
                c=np.array(r.coords)[:-1]; c=c if (r.is_ccw)==(r is p.exterior) else c[::-1]; s.ruban(c,z0,z1,mat,col,True,grain,lisse)
    def ruban(s,c,z0,z1,mat,col,ferme=False,grain=None,lisse=True):
        """bande perpendiculaire à la façade le long du contour c (la matière est à gauche du sens de marche)"""
        c=np.asarray(c,float); g=grain or s.grain; Q=[c[0]]; pts=np.concatenate([c,c[:1]]) if ferme else c
        for a,b in zip(pts[:-1],pts[1:]):
            m=max(1,int(np.ceil(np.linalg.norm(b-a)/g))); Q+=[a+(b-a)*(i+1)/m for i in range(m)]
        Q=np.array(Q); d=np.diff(Q,axis=0); l=np.linalg.norm(d,axis=1); ok=l>1e-7; Q=np.concatenate([Q[:1],Q[1:][ok]]); d=d[ok]/l[ok][:,None]; n=np.stack([d[:,1],-d[:,0]],1); m=len(d)
        if not m: return
        na,nb=n.copy(),n.copy()
        if lisse:
            for i in range(m):
                j=(i+1)%m
                if (ferme or j) and n[i]@n[j]>LISSE: h=n[i]+n[j]; h/=np.linalg.norm(h); nb[i]=h; na[j]=h
        A,B=Q[:-1],Q[1:]; o=np.ones(m); V=np.stack([np.c_[A,o*z1],np.c_[A,o*z0],np.c_[B,o*z0],np.c_[B,o*z1]],1).reshape(-1,3); N=np.stack([np.c_[na,o*0],np.c_[na,o*0],np.c_[nb,o*0],np.c_[nb,o*0]],1).reshape(-1,3); i=np.arange(m)*4; T=np.concatenate([np.stack([i,i+1,i+2],1),np.stack([i,i+2,i+3],1)]); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]
        uv=np.stack([np.c_[L[:-1],o*z1],np.c_[L[:-1],o*z0],np.c_[L[1:],o*z0],np.c_[L[1:],o*z1]],1).reshape(-1,2); s.add(V,N,T,mat,col,uv)
    def relief(s,P,z0,z1,mat,col,biseau=0.,grain=None,cote=None):
        """forme découpée en saillie, avec une arête abattue"""
        for p in polys(P):
            if p.area<1e-5: continue
            p=sg.polygon.orient(p,1.)
            if biseau>0:
                q=p.buffer(-biseau,join_style=2)
                if q.is_empty: biseau=0
            s.flancs(p,z0,z1-biseau,mat,cote or col,grain)
            if biseau>0:
                for ring in [p.exterior]+list(p.interiors):
                    c=np.array(ring.coords)[:-1]; m=len(c); d=np.roll(c,-1,0)-c; l=np.linalg.norm(d,axis=1,keepdims=True); ok=l[:,0]>1e-7; c=c[ok]; m=len(c)
                    if m<3: continue
                    d=np.roll(c,-1,0)-c; d/=np.linalg.norm(d,axis=1,keepdims=True); n=np.stack([-d[:,1],d[:,0]],1); np_=np.roll(n,1,0); h=n+np_; h/=np.maximum(1e-6,(h*h).sum(1,keepdims=True)/2); h*=np.minimum(1,2.5/np.maximum(1e-6,np.linalg.norm(h,axis=1,keepdims=True))); e=c+h*biseau
                    a,b=c,np.roll(c,-1,0); a2,b2=e,np.roll(e,-1,0); o=np.ones(m); V=np.stack([np.c_[a,o*(z1-biseau)],np.c_[b,o*(z1-biseau)],np.c_[b2,o*z1],np.c_[a2,o*z1]],1).reshape(-1,3); nn=np.c_[-n*.7071,o*.7071]; i=np.arange(m)*4; s.add(V,np.repeat(nn,4,0),np.concatenate([np.stack([i,i+1,i+2],1),np.stack([i,i+2,i+3],1)]),mat,col)
                s.plaque(q,z1,mat,col,grain)
            else: s.plaque(p,z1,mat,col,grain)
    # ---------- moulures ----------
    def moulure(s,prof,path,plan='xz',base=0.,mat=BLEUE,col='#999',ferme=False,cols=None,bouts=True,grain=None,sens=1):
        """promène le profil [(sortie, hauteur)…] le long d'un tracé. plan 'xz' : corniche (tracé en plan, x puis z) ; plan 'xy' : bandeau dans la façade (tracé x,y), hauteur = saillie en z.
        La sortie va vers la droite du sens de marche en 'xz' (dehors, si on va de gauche à droite), à gauche si sens=-1."""
        c=np.asarray(path,float); g=grain or s.grain*1.3
        if ferme and np.allclose(c[0],c[-1]): c=c[:-1]
        pts=np.concatenate([c,c[:1]]) if ferme else c; Q=[pts[0]]; dur=[]
        for a,b in zip(pts[:-1],pts[1:]):
            l=np.linalg.norm(b-a)
            if l<1e-6: continue
            m=max(1,int(np.ceil(l/g))); Q+=[a+(b-a)*(i+1)/m for i in range(m)]
        Q=np.array(Q); d=np.diff(Q,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); m=len(d); n=np.stack([-d[:,1],d[:,0]],1)*sens if plan=='xz' else np.stack([d[:,1],-d[:,0]],1)*sens
        if plan=='xz': n=-n if False else n
        # directions d'onglet
        H=np.zeros((m+1,2)); 
        for i in range(m+1):
            a=n[i-1] if i>0 else (n[-1] if ferme else n[0]); b=n[i] if i<m else (n[0] if ferme else n[-1]); h=a+b; k=(h@h)/2; H[i]=h/max(k,.18)
        P=np.asarray(prof,float); j=len(P); dp=np.diff(P,axis=0); lp=np.linalg.norm(dp,axis=1); keep=np.r_[True,lp>1e-7]; P=P[keep]; dp=np.diff(P,axis=0); dp/=np.linalg.norm(dp,axis=1,keepdims=True); j=len(P); pn=np.stack([dp[:,1],-dp[:,0]],1)      # normale du profil (sortie, hauteur)
        if (pn*(P[:-1]+P[1:])).sum()==0: pass
        # pn doit regarder dehors : le profil est donné du bas vers le haut, la matière côté mur
        pa,pb=pn.copy(),pn.copy()
        for i in range(j-2):
            if pn[i]@pn[i+1]>LISSE: h=pn[i]+pn[i+1]; h/=np.linalg.norm(h); pb[i]=h; pa[i+1]=h
        na,nb=n.copy(),n.copy()
        for i in range(m):
            k=(i+1)%m
            if (ferme or k) and n[i]@n[k]>LISSE: h=n[i]+n[k]; h/=np.linalg.norm(h); nb[i]=h; na[k]=h
        def p3(q,h): return (q[...,0],base+h,q[...,1]) if plan=='xz' else (q[...,0],q[...,1],base+h)
        O=Q[:,None]+H[:,None]*P[None,:,0:1]; hh=np.broadcast_to(P[None,:,1],O.shape[:2]); X=np.stack(p3(O,hh),-1)          # (m+1, j, 3)
        def n3(nn,pp): v=nn*pp[:,None,0:1] if False else None
        V=np.stack([X[:-1,:-1],X[1:,:-1],X[1:,1:],X[:-1,1:]],2); no=lambda nn,pp: np.stack(p3n(nn,pp,plan),-1)
        N=np.stack([no(na,pa),no(nb,pa),no(nb,pb),no(na,pb)],2); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]; W=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; a0,a1=np.broadcast_to(L[:-1,None],V.shape[:2]),np.broadcast_to(L[1:,None],V.shape[:2]); b0,b1=np.broadcast_to(W[None,:-1],V.shape[:2]),np.broadcast_to(W[None,1:],V.shape[:2]); U=np.stack([np.stack([a0,b0],-1),np.stack([a1,b0],-1),np.stack([a1,b1],-1),np.stack([a0,b1],-1)],2)
        # sens des triangles : vérifié sur la première normale
        q=V.reshape(-1,4,3); nn=N.reshape(-1,4,3); f=np.cross(q[:,1]-q[:,0],q[:,3]-q[:,0]); inv=(f*nn.sum(1)).sum(-1)<0
        kinds=[(mat,col,None)] if cols is None else None
        if cols is None: s._grille(q,nn,U.reshape(-1,4,2),inv,mat,col)
        else:
            idx=np.tile(np.arange(j-1),m)
            for k in range(j-1):
                mk,ck=cols[k] if k<len(cols) and cols[k] else (mat,col); w=idx==k; s._grille(q[w],nn[w],U.reshape(-1,4,2)[w],inv[w],mk,ck)
        if bouts and not ferme and j>2:
            for e,sg_ in ((0,-1),(m,1)):
                v=X[e]; ref=np.array(p3(Q[e][None],np.array([P[0,1]]))).T; ref2=np.array(p3(Q[e][None],np.array([P[-1,1]]))).T; ring=np.concatenate([ref,v,ref2]); dd=d[0] if e==0 else d[-1]; nd=np.array([dd[0],0,dd[1]]) if plan=='xz' else np.array([dd[0],dd[1],0]); nd=nd*sg_; T=[(0,i,i+1) for i in range(1,len(ring)-1)]; T=np.array(T); fn=np.cross(ring[T[:,1]]-ring[T[:,0]],ring[T[:,2]]-ring[T[:,0]]).sum(0); T=T if fn@nd>0 else T[:,::-1]; s.add(ring,np.broadcast_to(nd,ring.shape),T,mat,col)
    def _grille(s,q,n,u,inv,mat,col):
        m=len(q); i=np.arange(m)*4; A=np.stack([i,i+1,i+2],1); B=np.stack([i,i+2,i+3],1); A[inv]=A[inv][:,::-1]; B[inv]=B[inv][:,::-1]; s.add(q.reshape(-1,3),n.reshape(-1,3),np.concatenate([A,B]),mat,col,u.reshape(-1,2))
    # ---------- tournage ----------
    def tour(s,prof,x=0,y=0,z=0,n=12,a0=0,a1=2*pi,mat=BLEUE,col='#999',facettes=False,cols=None,grain=99,phase=0.):
        """révolution du profil [(rayon, hauteur)…] ; facettes=True : prisme à n côtés"""
        P=[np.array(prof[0],float)]
        for a,b in zip(prof[:-1],prof[1:]):
            a,b=np.array(a,float),np.array(b,float); k=max(1,int(np.ceil(abs(b[1]-a[1])/grain))); P+=[a+(b-a)*(i+1)/k for i in range(k)]
        src=np.array(P); d=np.diff(src,axis=0); l=np.linalg.norm(d,axis=1); ok=l>1e-7; P=np.concatenate([src[:1],src[1:][ok]]); d=d[ok]/l[ok][:,None]; pn=np.stack([d[:,1],-d[:,0]],1); m=len(d); pa,pb=pn.copy(),pn.copy()
        for i in range(m-1):
            if pn[i]@pn[i+1]>LISSE: h=pn[i]+pn[i+1]; h/=np.linalg.norm(h); pb[i]=h; pa[i+1]=h
        t=np.linspace(a0,a1,n+1)+phase; cs=np.stack([np.sin(t),np.cos(t)],1); X=np.stack([x+P[:,0][:,None]*cs[None,:,0],np.broadcast_to(y+P[:,1][:,None],(len(P),n+1)),z+P[:,0][:,None]*cs[None,:,1]],-1); V=np.stack([X[:-1,:-1],X[:-1,1:],X[1:,1:],X[1:,:-1]],2); tm=(t[:-1]+t[1:])/2; cm=np.stack([np.sin(tm),np.cos(tm)],1)
        ca,cb=(cm,cm) if facettes else (cs[:-1],cs[1:]); no=lambda pp,cc: np.stack([pp[:,None,0]*cc[None,:,0],np.broadcast_to(pp[:,None,1],(m,n)),pp[:,None,0]*cc[None,:,1]],-1); N=np.stack([no(pa,ca),no(pa,cb),no(pb,cb),no(pb,ca)],2); R=np.abs(P[:,0]).max(); W=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]
        u0,u1=np.broadcast_to(t[None,:-1]*R,(m,n)),np.broadcast_to(t[None,1:]*R,(m,n)); v0,v1=np.broadcast_to(P[:-1,1][:,None]+y,(m,n)),np.broadcast_to(P[1:,1][:,None]+y,(m,n)); U=np.stack([np.stack([u0,v0],-1),np.stack([u1,v0],-1),np.stack([u1,v1],-1),np.stack([u0,v1],-1)],2); q=V.reshape(-1,4,3); nn=N.reshape(-1,4,3); f=np.cross(q[:,1]-q[:,0],q[:,3]-q[:,0])+np.cross(q[:,2]-q[:,1],q[:,0]-q[:,1])*0+np.cross(q[:,3]-q[:,2],q[:,1]-q[:,2]); inv=(f*nn.sum(1)).sum(-1)<0; bon=np.linalg.norm(f,axis=1)>1e-10
        if cols is None: s._grille(q[bon],nn[bon],U.reshape(-1,4,2)[bon],inv[bon],mat,col)
        else:
            # une couleur par tronçon du profil donné
            src=np.array(prof,float); hm=(P[:-1]+P[1:])/2; seg=[]; k=0
            for i in range(m):
                best=min(range(len(src)-1),key=lambda j_: _dseg(hm[i],src[j_],src[j_+1])); seg.append(best)
            idx=np.repeat(seg,n)
            for k in range(len(src)-1):
                w=(idx==k)&bon; mk,ck=cols[k] if k<len(cols) and cols[k] else (mat,col)
                if w.any(): s._grille(q[w],nn[w],U.reshape(-1,4,2)[w],inv[w],mk,ck)
    # ---------- sortie ----------
    def tout(s):
        if not s.V: return None
        return dict(V=np.concatenate(s.V),N=np.concatenate(s.N),T=np.concatenate(s.T),C=np.concatenate(s.C),K=np.concatenate(s.K),U=np.concatenate(s.U))
def _dseg(p,a,b): ab=b-a; t=np.clip((p-a)@ab/max(1e-12,ab@ab),0,1); return np.linalg.norm(a+ab*t-p)
def p3n(nn,pp,plan):
    o=pp[None,:,0]; h=pp[None,:,1]; a,b=nn[:,None,0],nn[:,None,1]; hh=np.broadcast_to(h,(len(nn),pp.shape[0])); return (a*o,hh,b*o) if plan=='xz' else (a*o,b*o,hh)
class _Rep:
    def __init__(s,m,mat): s.m,s.mat=m,mat
    def __enter__(s): s.m.pile.append(s.m.r); s.m.r=s.m.r@s.mat; return s.m
    def __exit__(s,*a): s.m.r=s.m.pile.pop()
# ---------- formes planes ----------
def polys(P):
    if P is None or P.is_empty: return []
    if P.geom_type=='Polygon': return [P]
    return [g for g in P.geoms if g.geom_type=='Polygon'] if hasattr(P,'geoms') else []
rect=lambda x0,x1,y0,y1: sg.box(x0,y0,x1,y1)
poly=lambda p: sg.Polygon(p).buffer(0)
def arc(cx,cy,r,a0,a1,n=12): t=np.radians(np.linspace(a0,a1,n+1)); return np.c_[cx+r*np.cos(t),cy+r*np.sin(t)]
def ellipse(cx,cy,rx,ry,n=24,a0=0,a1=360): t=np.radians(np.linspace(a0,a1,n+1)); return np.c_[cx+rx*np.cos(t),cy+ry*np.sin(t)]
def disque(cx,cy,r,n=24): return sg.Polygon(arc(cx,cy,r,0,360,n)[:-1])
def ogive(x0,x1,ys,ap=1.,n=9):
    """arc brisé de (x0,ys) à (x1,ys) ; ap = hauteur / demi-largeur (1 : plein cintre)"""
    w=(x1-x0)/2; c=(x0+x1)/2; h=ap*w
    if ap<=1.001: return np.c_[c-w*np.cos(np.linspace(0,pi,2*n+1)),ys+h*np.sin(np.linspace(0,pi,2*n+1))]
    R=(w*w+h*h)/(2*w); t=np.linspace(0,np.arcsin(min(1,h/R)),n+1); g=np.c_[x0+R-R*np.cos(t),ys+R*np.sin(t)]; d=g[::-1].copy(); d[:,0]=2*c-d[:,0]; return np.concatenate([g,d[1:]])
def surbaisse(x0,x1,ys,h,n=8):
    w=(x1-x0)/2; R=(w*w+h*h)/(2*h); c=(x0+x1)/2; a=np.arcsin(w/R); t=np.linspace(-a,a,n+1); return np.c_[c+R*np.sin(t),ys+h-R+R*np.cos(t)]
def baie(x0,x1,y0,ys,arcp): return poly(np.concatenate([[[x1,y0],[x1,ys]][::-1][:0] or np.zeros((0,2)),[[x0,y0]],arcp,[[x1,y0]]]))
def courbe(P,n=8):
    """tracé : points, ou ('a',cx,cy,r,a0,a1) arc, ou ('b',p1,p2,p3) courbe de Bézier depuis le point précédent"""
    R=[]
    for p in P:
        if isinstance(p[0],str):
            if p[0]=='a': R+=list(map(tuple,arc(*p[1:6],n=max(3,int(abs(p[5]-p[4])/90*n)))))
            elif p[0]=='b':
                a=np.array(R[-1]); b,c,d=[np.array(q,float) for q in p[1:4]]; t=np.linspace(0,1,n+1)[1:,None]; R+=list(map(tuple,a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3))
        else: R.append(tuple(p))
    Q=[R[0]]
    for p in R[1:]:
        if np.hypot(p[0]-Q[-1][0],p[1]-Q[-1][1])>1e-5: Q.append(p)
    return np.array(Q,float)
def miroir(P,c): Q=np.array(P,float)[::-1].copy(); Q[:,0]=2*c-Q[:,0]; return Q
ligne=lambda p,e,cap=2,join=1: sg.LineString(p).buffer(e/2,cap_style=cap,join_style=join)
union=lambda *a: unary_union([x for y in a for x in (y if isinstance(y,(list,tuple)) else [y])])
