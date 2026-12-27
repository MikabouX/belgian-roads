"""Carrosserie : caisses rondes, vitres et phares posés sur la tôle, roues, conducteurs. Les véhicules vont vers -z, l'arrière est à z = 0 ; les profils se donnent en [distance depuis l'arrière, hauteur]."""
from sculpt import *
VI='#1c2733'; NO='#17191e'; CH='#dfe4ea'; RO='#ff2a20'; OR='#ff9a1f'; BL='#fff2cc'; PQ='#f4f4f0'
def lisse2(p,n=2):
    p=np.array(p,float)
    for _ in range(n): q=np.roll(p,-1,0); p=np.stack([.8*p+.2*q,.2*p+.8*q],1).reshape(-1,2)
    return p
def rond(p,r=.05,n=3,ferme=True):
    """contour aux coins arrondis"""
    p=[np.array(a,float) for a in p]; m=len(p); L=[]
    for i,b in enumerate(p):
        if not ferme and i in (0,m-1): L.append(b); continue
        a,c=p[i-1],p[(i+1)%m]; u,v=a-b,c-b; lu,lv=np.linalg.norm(u),np.linalg.norm(v); k=min(r,lu*.45,lv*.45); A_,C_=b+u/lu*k,b+v/lv*k
        for t in np.linspace(0,1,n+1): L.append((1-t)**2*A_+2*t*(1-t)*b+t*t*C_)
    return np.array(L)
def poly(pts):
    """distance signée à un polygone (deux colonnes en entrée)"""
    p=np.array(pts,F); q=np.roll(p,-1,0)
    def f(a,b):
        d=np.full(a.shape,1e9,F); s=np.ones(a.shape,F)
        for (x0,y0),(x1,y1) in zip(p,q):
            ex,ey=x1-x0,y1-y0; wx,wy=a-x0,b-y0; t=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey+1e-12),0,1); d=np.minimum(d,(wx-ex*t)**2+(wy-ey*t)**2); c1,c2,c3=b>=y0,b<y1,ex*wy>ey*wx; s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s)
        return s*np.sqrt(d)
    return f
def coque(prof,larg,k=.10,lis=2):
    """volume : profil de côté lissé, largeur larg(z, y) = demi-largeur, arêtes fondues sur k"""
    g=poly(lisse2(prof,lis))
    def f(P):
        z,y=-P[:,2],P[:,1]; d=g(z,y); e=(np.abs(P[:,0])-larg(z,y))*.96; h=np.clip(.5-.5*(e-d)/k,0,1); return (e*(1-h)+d*h+k*h*(1-h)).astype(F)
    return f
def tournee(w,l,av=.10,ar=.06,haut=.0,y0=.9,bas=.05,yb=.45,p=3.):
    """demi-largeur : nez et cul resserrés, pavillon rentrant, bas de caisse rentré"""
    return lambda z,y: w/2*(1-av*np.clip((z/l-.5)*2,0,1.2)**p-ar*np.clip((.5-z/l)*2,0,1.2)**p)-haut*np.maximum(0,y-y0)-bas*np.clip((yb-y)/yb,0,1)**1.5
AXE={'x':(0,(2,1)),'z':(2,(0,1)),'y':(1,(0,2))}
def touche(f,pts,axe,sens,loin=6.):
    """projette des points du dessin sur la tôle, en venant du côté « sens »"""
    i,(a,b)=AXE[axe]; p=np.array(pts,F); P=np.zeros((len(p),3),F); P[:,a]=-p[:,0] if a==2 else p[:,0]; P[:,b]=-p[:,1] if b==2 else p[:,1]; P[:,i]=sens*loin+(-2.5 if axe=='z' else 0)
    B=P.copy(); m=np.full(len(P),1e9,F)
    for _ in range(70): d=f(P); k=d<m; B[k]=P[k]; m=np.minimum(m,d); P[:,i]-=sens*np.clip(d,-.5,.8)*.9
    r=m>.004                                                             # hors de la silhouette : on se rabat sur le bord
    if r.any():
        Q=B[r]
        for _ in range(4): g=grad(f,Q,.01); Q=Q-(f(Q)/((g*g).sum(1)+1e-6))[:,None]*g
        B[r]=Q; P[r]=Q
    return P
def pose2(f,c,axe,sens,e=.006,an=3):
    """peau posée sur la tôle : contour rempli par anneaux"""
    c=np.array(c,float); m=len(c); o=c.mean(0); t=np.linspace(1,0,an+1)[:-1]; Q=np.concatenate([o+(c-o)*k for k in t]+[o[None]]); V=touche(f,Q,axe,sens); N=grad(f,V,.01); N/=n_(N)[:,None]+1e-9; I=[]
    for r in range(an-1):
        for j in range(m): a,b=r*m+j,r*m+(j+1)%m; I+=[[a,b,a+m],[b,b+m,a+m]]
    r=(an-1)*m
    for j in range(m): I.append([r+j,r+(j+1)%m,an*m])
    return orient((V+N*e).astype(F),np.array(I),N.astype(F))
def ruban(f,pts,axe,sens,l=.012,e=.004,ferme=False):
    p=np.array(pts,float); q=np.concatenate([p[-1:],p,p[:1]]) if ferme else np.concatenate([p[:1]*2-p[1:2],p,p[-1:]*2-p[-2:-1]]); d=q[2:]-q[:-2]; d/=np.linalg.norm(d,axis=1)[:,None]+1e-9; n=np.stack([-d[:,1],d[:,0]],1); m=len(p); V=touche(f,np.concatenate([p+n*l/2,p-n*l/2]),axe,sens); N=grad(f,V,.01); N/=n_(N)[:,None]+1e-9; I=[]
    for j in range(m if ferme else m-1): a,b=j,(j+1)%m; I+=[[a,b,a+m],[b,b+m,a+m]]
    return orient((V+N*e).astype(F),np.array(I),N.astype(F))
def fin(p,pas=.18):
    """ajoute des points sur les longs segments, pour épouser les courbes"""
    p=np.array(p,float); L=[p[0]]
    for a,b in zip(p[:-1],p[1:]): k=max(1,int(np.ceil(np.linalg.norm(b-a)/pas))); L+=[a+(b-a)*(i+1)/k for i in range(k)]
    return np.array(L)
def cercle(x,y,r,n=14,ry=None): a=np.arange(n)/n*2*np.pi; return np.stack([x+r*np.cos(a),y+(ry or r)*np.sin(a)],1)
def rect(x,y,w,h,r=.02,n=2): return rond([(x-w/2,y-h/2),(x+w/2,y-h/2),(x+w/2,y+h/2),(x-w/2,y+h/2)],r,n)
class Auto(Figure):
    def tole(s,f,n,c='#ffffff',mat=PAINT,passages=(),wr=.34,l=3.6,h=None,sombre=True,cz=None,B=None):
        """la caisse, avec ses passages de roues"""
        s.w=passages
        if passages:
            for z,x in passages: 
                for q in (-1,1): f=moins(f,cyl((q*(x+.23),wr,-z),.38,wr+.055,.02,rot(0,0,np.pi/2)),k=.015)
        def te(v,nn,c):
            if not sombre: return c
            m=np.zeros(len(v),bool)
            for z,x in passages: m|=(np.hypot(v[:,1]-wr,v[:,2]+z)<wr+.062)&(np.abs(v[:,0])<x+.12)&(np.abs(nn[:,0])<.55)|(np.hypot(v[:,1]-wr,v[:,2]+z)<wr+.03)
            m|=(nn[:,1]<-.75)&(v[:,1]<.6); return np.where(m[:,None],np.array([.06,.06,.07],F),c)
        s.part(f,c,mat,n,h=h,B=B or max(1.6,l*.62),centre=(0,.9,-l/2 if cz is None else cz),teinte=te); s.f=f; return f
    def peau(s,c,axe,sens,col,mat=MATTE,e=.006,an=3,f=None): s.brut(pose2(f or s.f,c,axe,sens,e,an),col,mat)
    def trait(s,p,axe,sens,col=NO,l=.012,e=.004,mat=MATTE,ferme=False,f=None,pas=.18): s.brut(ruban(f or s.f,p if ferme else fin(p,pas),axe,sens,l,e,ferme),col,mat)
    def vitre(s,c,axe,sens,r=.05,joint=.022,f=None,an=3,pas=.3):
        """vitre et son joint noir, reflet compris"""
        c=rond(c,r); c=fin(np.concatenate([c,c[:1]]),pas)[:-1]; s.trait(c,axe,sens,NO,joint,.004,ferme=True,f=f); s.peau(c,axe,sens,VI,GLASS,.007,an,f)
    def deux(s,g): 
        for q in (-1,1): g(q)
    def roue(s,x,z,r=.34,w=.21,jante='#c9ced6',style='etoile',n=5,seg=18):
        """pneu à flancs bombés et vraie jante"""
        q=1 if x>0 else -1; M=rot(0,0,-np.pi/2*q); c=(x,r,-z); k=r*.66; h=w/2
        s.brut(tour([(k,-h*.9),(r*.93,-h),(r,-h*.62),(r,h*.62),(r*.93,h),(k,h*.9)],seg,c=c,M=M),'#1b1d22',MATTE,sdf=cyl(c,h,r*.98,.03,M))
        P=lambda pr,col,mat=METAL,sg=seg: s.brut(tour(pr,sg,c=c,M=M),col,mat)
        if style=='tole': P([(k*1.02,h*.88),(k*.93,h*.98),(k*.80,h*.70),(k*.52,h*.86),(k*.34,h*1.02),(0,h*1.12)],jante); return
        if style=='flanc': P([(r*.90,h*.985),(k*1.0,h*.985)],'#f3efe4',MATTE); P([(k*1.0,h*.95),(k*.86,h*.7),(k*.62,h*.92),(k*.30,h*1.18),(0,h*1.24)],jante); return
        P([(k*1.02,h*.88),(k*.90,h*1.0),(k*.84,h*.80),(k*.82,h*.35)],jante); P([(k*.86,h*.36),(0,h*.36)],'#23262c',MATTE); P([(k*.27,h*.4),(k*.25,h*.86),(k*.12,h*.95),(0,h*.95)],jante,sg=9)
        Q=[]
        for i in range(n):
            a=i*2*np.pi/n; u=A((np.cos(a),0,np.sin(a))); t=A((-np.sin(a),0,np.cos(a))); y=A((0,1,0)); i0,i1=u*k*.18,u*k*.90; a0,a1=t*k*.13,t*k*(.17 if style=='etoile' else .09); y0,y1=y*h*.90,y*h*.84; b=y*h*.4
            for w4 in ([i0-a0+y0,i1-a1+y1,i1+a1+y1,i0+a0+y0],[i0-a0+b,i1-a1+b,i1-a1+y1,i0-a0+y0],[i0+a0+y0,i1+a1+y1,i1+a1+b,i0+a0+b]): Q.append(w4)
        G=[]
        for w4,ref in zip(Q,([0,1,0],)*len(Q)):
            w4=[M@p+A(c) for p in w4]; nn=np.cross(w4[1]-w4[0],w4[2]-w4[0]); out=sum(w4)/4-A(c)-M@A((0,h*.4,0)); mid=(w4[0]+w4[1]+w4[2]+w4[3])/4; G.append(w4)
        m,t=quads(G,[jante]*len(G)); v,ti,no=m; m2=(v,ti[:,::-1],-no); s.brut(m,jante,METAL); s.brut(m2,jante,METAL)
    def roues(s,zs,x,r=.34,**o):
        for z in zs: s.roue(-x,z,r,**o); s.roue(x,z,r,**o)
    def plaque(s,y,z=None,f=None,w=.50):
        s.peau(rect(0,y,w,.125,.02),'z',1,PQ,MATTE,.016,1,f)
        for k,(x,l) in enumerate(((-.17,.035),(-.10,.045),(-.045,.03),(.02,.045),(.075,.045),(.13,.04),(.18,.03))): s.peau(rect(x*w/.5,y,l*w/.5,.062,.004,1),'z',1,'#a5342f',MATTE,.019,1,f)
    def tete(s,x,y,z,peau='#e9b98f',R=.13,cheveux='#4a2f1c',ry=np.pi,n=1.,**o): return visage(s,(x,y,z),R,rot(0,ry),peau,cheveux,q=.5*n,**o)
def ombre_tete(a,x,y,k=1.,peau='#8a6a55',ch='#2a2220',col='#38475a',f=None,chapeau=None,habit='#4a3b46'):
    """quelqu'un vu de dos à travers la vitre arrière : épaules, cou, oreilles, cheveux, appuie-tête ; en matière de vitre, pour que le ciel se reflète par-dessus"""
    P=lambda c_,co,e: a.peau(c_,'z',1,co,GLASS,e,1,f)
    P(rond([(x-.25*k,y-.17*k),(x+.25*k,y-.17*k),(x+.22*k,y-.085*k),(x+.08*k,y-.03*k),(x-.08*k,y-.03*k),(x-.22*k,y-.085*k)],.05,2),habit,.010); P(rect(x,y-.02*k,.085*k,.09*k,.02,1),peau,.0115)
    for q in (-1,1): P(cercle(x+q*.100*k,y+.075*k,.022*k,7,.034*k),peau,.012)
    P(cercle(x,y+.085*k,.100*k,16,.118*k),ch,.0135); P(cercle(x,y+.005*k,.062*k,10,.035*k),peau,.0145)
    P(rond([(x-.15*k,y-.17*k),(x+.15*k,y-.17*k),(x+.13*k,y-.05*k),(x-.13*k,y-.05*k)],.05,2),col,.016)
    if chapeau: P(rect(x,y+.120*k,.36*k,.040*k,.018,2),chapeau,.0165); P(rond([(x-.105*k,y+.125*k),(x+.105*k,y+.125*k),(x+.088*k,y+.225*k),(x-.088*k,y+.225*k)],.03,2),chapeau,.018)
def greffe(f,g,dz=0.,S=1.,dx=0.,dy=0.):
    """ajoute à f toutes les pièces de g, déplacées"""
    f.mem+=[0]*(len(f.p)-len(f.mem)); f.mem+=(g.mem+[0]*len(g.p))[:len(g.p)]; d=A((dx,dy,dz)); f.p+=[(v*F(S)+d,t,n,c,m,(None if te is None else (lambda V,N_,C,te=te: te((V-d)/F(S),N_,C)))) for v,t,n,c,m,te in g.p]; f.sdf+=[((lambda P,h=h: h((P-d)/F(S))*F(S)),lo*F(S)+d,hi*F(S)+d) for h,lo,hi in g.sdf]
TR={'B':[[(0,0),(0,1),(.65,1),(.88,.78),(.65,.53),(0,.53)],[(.65,.53),(.95,.27),(.68,0),(0,0)]],'U':[[(0,1),(0,.28),(.25,0),(.75,0),(1,.28),(1,1)]],'V':[[(0,1),(.5,0),(1,1)]],'P':[[(0,0),(0,1),(.7,1),(.95,.76),(.7,.48),(0,.48)]],'O':[[(.25,0),(.75,0),(1,.3),(1,.7),(.75,1),(.25,1),(0,.7),(0,.3),(.25,0)]],'L':[[(0,1),(0,0),(.9,0)]],'I':[[(.5,0),(.5,1)]],'C':[[(1,.85),(.75,1),(.25,1),(0,.7),(0,.3),(.25,0),(.75,0),(1,.15)]],'E':[[(.95,1),(0,1),(0,0),(.95,0)],[(0,.5),(.8,.5)]],'T':[[(0,1),(1,1)],[(.5,1),(.5,0)]],'A':[[(0,0),(.5,1),(1,0)],[(.22,.36),(.78,.36)]],'N':[[(0,0),(0,1),(1,0),(1,1)]],'^':[[(.2,1.2),(.5,1.42),(.8,1.2)]],'7':[[(0,1),(1,1),(.35,0)]],'1':[[(.15,.75),(.5,1),(.5,0)]],'2':[[(0,.8),(.25,1),(.75,1),(1,.75),(.9,.5),(0,0),(1,0)]],'F':[[(0,0),(0,1),(.95,1)],[(0,.52),(.75,.52)]],'R':[[(0,0),(0,1),(.7,1),(.95,.76),(.7,.48),(0,.48)],[(.5,.48),(.95,0)]],'S':[[(1,.85),(.75,1),(.25,1),(0,.76),(.2,.53),(.8,.45),(1,.24),(.75,0),(.25,0),(0,.15)]]}
def mot(f,txt,x,y,h,axe,sens,col,mat=MATTE,g=None,e=.012,gras=.17):
    """texte peint ; x = milieu du mot (distance depuis l'arrière sur un flanc)"""
    l=h*.62; pas=h*.86; N=len(txt.replace('^','')); i=-1; q=1 if (axe=='z' and sens>0) or (axe=='x' and sens>0) else -1
    for c in txt:
        if c!='^': i+=1
        X=(i-(N-1)/2)*pas-l/2
        for tr in TR[c]: f.trait([(x+q*(X+a*l),y+b*h) for a,b in tr],axe,sens,col,h*gras,e,mat,f=g,pas=1.)
