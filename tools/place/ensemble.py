"""La Grand-Place entière : les façades à leur vraie place (plan OpenStreetMap, © les contributeurs d'OpenStreetMap), le sol, les rues voisines et le mobilier. Est = x, nord = -z."""
import sys, time
from facade import *
import maisons_ne as NE, maisons_no as NO, maisons_s as SU, gothique as GO
LOTS=[]; NOMS=[]; OBST=[]                                                                     # (nom, Maille) : chaque lot est dessiné ou écarté d'un bloc
def lot(nom): m=Maille(); LOTS.append((nom,m)); return m
def rangee(m,rang,pts):
    """pose des maisons côte à côte entre des points du plan (largeur ajustée)"""
    for (nom,f,a,b),(A,B) in zip(rang,pts):
        A,B=np.array(A,float),np.array(B,float); NOMS.append((nom,A,B)); L=np.linalg.norm(B-A); k=L/(b-a); e=np.eye(4); e[0,0]=k
        with m.facade(A,B):
            with Rep(m,e): f(m)
class Rep:
    def __init__(s,m,e): s.m,s.e=m,e
    def __enter__(s): s.m.pile.append(s.m.r); s.m.r=s.m.r@s.e
    def __exit__(s,*a): s.m.r=s.m.pile.pop()
def suite(pts,larg):
    """partage une ligne brisée selon les largeurs voulues"""
    P=np.array(pts,float); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; w=np.r_[0,np.cumsum(larg)]/sum(larg)*L[-1]; Q=[np.array([np.interp(t,L,P[:,0]),np.interp(t,L,P[:,1])]) for t in w]; return list(zip(Q[:-1],Q[1:]))
# ---------- maisons ordinaires des rues ----------
TEI=[(ENDUIT,'#d8cdb6'),(ENDUIT,'#cfc4ae'),(BRIQUE,'#9c5a45'),(PIERRE,'#c4b498'),(ENDUIT,'#ddd6c6'),(BRIQUE,'#8a4f3e'),(ENDUIT,'#c9b790'),(PIERRE,'#b9ab92')]
def ordinaire(m,W,g,pig=None,loin=False):
    al=random.Random(g); mat,T=al.choice(TEI); et=al.choice((3,3,4)); f=Facade(m,None,T,mat,graine=g); n=max(1,int(W/1.75)); w=W/n; h=3.4; H=3.6+h*et-.5*(et-3); boiserie=al.choice(['#e8e4da','#5d3a26','#dcd8cc','#3a3a38'])
    f.vitrine(.3,W-.3 if W<4 else W*.62,.25,3.0,bois=al.choice(['#3b2a20','#2f3f36','#4a2a22','#33363a']),alle=.4,imp=.5); (f.porte(W*.70,W*.70+.95,.1,2.9,imposte=.6,bois='#4a3224') if W>=4 else None); f.corniche(3.25,0,W,band(.26,.18),col='#a9a294',mat=BLEUE)
    for e in range(et):
        y=3.95+h*e*(1-.05*e)
        for i in range(n): f.fen(w*(i+.5)-.5,w*(i+.5)+.5,y,y+2.05-.18*e,.66 if not loin else 0,1 if not loin else 0,2 if e<3 else 1,(1,3),bois=boiserie,col='#a9a89f',cham=.08 if mat!=ENDUIT and not loin else 0)
        if e: f.corniche(y-.42,0,W,band(.12,.07))
    top=3.95+h*et*(1-.05*(et-1))+.15; pig=al.random()<.55 if pig is None else pig
    if pig:
        c=W/2; k=5; P=[(0,top)]; P+=[q for i in range(k) for q in ((c*(i)/k*.86,top+(i+1)*.62),(c*(i+1)/k*.86,top+(i+1)*.62))]; Q=np.array(P); f.sil=union(rect(0,W,0,top+.01),poly(np.r_[Q,miroir(Q,c),[(W,top),(0,top)]])); f.fen(c-.42,c+.42,top+.55,top+1.9,0,0,2,3,bois=boiserie); f.fini(1.6); toitN(m,W,top,top+3.2,-9)
    else: f.sil=rect(0,W,0,top); f.fini(1.6); f.corniche(top-.05,0,W,corn(.42,.42),col='#cfc8b8',mat=PIERRE); m.quad((0,top+.35,.1),(W,top+.35,.1),(W,top+3.6,-3.8),(0,top+3.6,-3.8),*al.choice([(TUILE,'#8a4a38'),(ARDOISE,'#4d5056')]),grain=2)
    [m.quad(*(((0,0,-8),(0,0,0),(0,top,0),(0,top,-8)) if q else ((W,0,0),(W,0,-8),(W,top,-8),(W,top,0))),mat,T,grain=2.5) for q in (0,1)]   # murs mitoyens
    return top
def toitN(m,W,ye,yr,z): c=W/2; m.quad((0,ye,-.3),(0,ye,z),(c,yr,z),(c,yr,-.3),TUILE,'#8a4a38',grain=2.5); m.quad((W,ye,z),(W,ye,-.3),(c,yr,-.3),(c,yr,z),TUILE,'#8a4a38',grain=2.5)
def rue(m,A,d,L,g,gauche):
    """rangée de maisons le long d'une rue : A = départ, d = direction ; gauche : le côté gauche en s'éloignant de la place"""
    al=random.Random(g); d=np.array(d,float); d/=np.linalg.norm(d); A=np.array(A,float); s=0; i=0
    while s<L-1.5:
        w=min(al.uniform(4.6,7.4),L-s); w=L-s if L-s-w<2.5 else w; P,Q=A+d*s,A+d*(s+w)
        with (m.facade(Q,P) if not gauche else m.facade(P,Q)): ordinaire(m,w,g*31+i,loin=s>12)
        s+=w; i+=1
def cote(m,A,B,H,mat,col,g,x0=1.6,pas=3.1):
    """mur de côté d'une maison d'angle, le long d'une rue : quelques fenêtres, un soubassement"""
    A,B=np.array(A,float),np.array(B,float); d=(B-A)/np.linalg.norm(B-A); n=np.array([d[1],-d[0]])*.40; L=np.linalg.norm(B-A)
    with m.facade(A+n,B+n):
        f=Facade(m,rect(0,L,0,H),col,mat,graine=g); f.corniche(.75,0,L,band(.12,.05),mat=BLEUE,col='#8f8f8b'); y=1.7; e=0
        while y+2.3<H:
            for i in range(int((L-x0-.6)/pas)+1): f.fen(x0+pas*i-.5,x0+pas*i+.5,y,y+1.95-.12*e,.66,1,2,(1,3),bois='#dcd8cc' if g%2 else '#5d3a26',col='#a9a89f',cham=.08)
            y+=3.75 if e==0 else 3.3; e+=1
        f.fini(1.4); m.box(0,L,0,H,-.42,0,mat,col,'lrh',grain=1.4); f.corniche(H-.3,0,L,corn(.3,.25),col='#bdb6a6',mat=PIERRE)
        for x in (.12,L-.12): m.tour([(.055,.3),(.055,H-.3)],x=x,z=.09,n=8,mat=PLOMB,col='#6d7276')
def fond(m,A,B,g):
    A,B=np.array(A,float),np.array(B,float); L=np.linalg.norm(B-A); n=max(1,int(L/6)); 
    for i in range(n):
        with m.facade(A+(B-A)*i/n,A+(B-A)*(i+1)/n): ordinaire(m,L/n,g+i,False,True)
def construit():
    del LOTS[:],NOMS[:],OBST[:]
    m=lot('nord_est'); rangee(m,NE.RANG,suite([(32.9,10.1),(36.5,5.8),(42.0,-.3),(48.1,-6.6),(51.9,-10.6),(56.9,-16.1),(59.3,-18.8)],[b-a for _,_,a,b in NE.RANG]))
    P=suite([(-58.3,16.7),(-51.8,21.0),(-46.3,24.7),(-40.7,30.3),(-35.4,35.5),(-30.2,40.8),(-20.5,51.8)],[b-a for _,_,a,b in NO.RANG]); m=lot('nord_ouest_a'); rangee(m,NO.RANG[:3],P[:3]); m=lot('nord_ouest_b'); rangee(m,NO.RANG[3:],P[3:])
    R=SU.RANG; m=lot('sud'); rangee(m,R[:5],[((19.9,-58.0),(15.3,-55.7)),((15.3,-55.7),(9.4,-52.7)),((9.4,-52.7),(1.4,-49.1)),((1.4,-49.1),(-3.8,-42.6)),((-3.8,-42.6),(-6.6,-38.9))])
    with m.facade((-3.8,-42.6),(-6.6,-38.9)): m.box(-1.5,4.7,0,5.2,-13.4,-13.0,ENDUIT,'#b9ab92','a'); m.box(1.2,3.2,0,2.9,-13.0,-12.9,BOIS,'#4a3224','alrh'); m.box(-.2,0,0,5,-13,-.5,ENDUIT,'#c2b69e','r')
    m=lot('nord'); rangee(m,R[5:11],suite([(-19.4,60.7),(-15.4,57.0),(-9.4,51.1),(-4.8,46.3),(-1.3,42.6),(4.2,37.3)],[b-a for _,_,a,b in R[5:11]]))
    m=lot('ducs'); rangee(m,[R[11]],[((63.1,-24.8),(27.1,-57.3))]); m=lot('roi'); rangee(m,[GO.RANG[0]],[((5.9,32.1),(28.2,11.4))]); m=lot('hotel'); rangee(m,[GO.RANG[1]],[((-10.4,-34.6),(-47.3,11.0))])
    # les sept rues
    m=lot('rues'); 
    rue(m,(66.0,-13.9),(.80,.60),40,1,True); rue(m,(63.4,-24.6),(.80,.60),44,2,False); fond(m,(93.0,8.5),(99.5,-.5),3)           # rue de la Colline
    rue(m,(17.0,-67.2),(-.30,-.95),34,4,False); rue(m,(27.4,-57.8),(-.30,-.95),44,5,True); fond(m,(17.5,-101.5),(7.0,-99.0),6)     # rue des Chapeliers
    rue(m,(-17.6,-46.6),(-.82,-.572),36,7,True); rue(m,(-22.1,-44.1),(-.82,-.572),32,8,False); fond(m,(-46.5,-68.0),(-51.5,-60.5),9)                # rue Charles Buls
    rue(m,(-58.9,16.2),(-.86,-.506),38,10,False); rue(m,(-59.0,1.5),(-.86,-.506),37,11,True); fond(m,(-89.0,-18.5),(-95.0,-2.0),12)                  # rue de la Tête d'Or
    rue(m,(-30.6,60.4),(-.766,.643),34,13,True); rue(m,(-19.8,61.0),(-.735,.678),44,14,False); fond(m,(-57.8,83.2),(-52.0,91.5),15)                      # rue au Beurre
    rue(m,(11.6,48.4),(.56,.83),34,16,True); rue(m,(15.5,42.4),(.56,.83),36,17,False); fond(m,(27.5,78.5),(36.5,72.5),18)                          # rue Chair et Pain
    rue(m,(41.5,18.2),(.70,.714),34,19,False); rue(m,(38.2,21.6),(.70,.714),36,20,True); fond(m,(60.5,49.5),(68.0,42.5),21)                          # rue des Harengs
    cote(m,(4.2,37.3),(11.6,48.4),13.4,ENDUIT,'#cbbfa6',1); cote(m,(41.5,18.2),(32.9,10.1),16.6,BRIQUE,'#9a5b46',2); cote(m,(59.3,-18.8),(66.0,-13.9),14.0,ENDUIT,'#d3c9b4',3); cote(m,(17.0,-67.2),(19.9,-58.0),12.4,BRIQUE,'#94543f',4); cote(m,(-20.5,51.8),(-30.6,60.4),17.6,PIERRE,'#c9bb9d',5)
    sol(lot('sol')); mobilier(lot('mobilier')); return LOTS
# ---------- le sol ----------
CONT=[(-58.3,16.7),(-51.8,21.0),(-46.3,24.7),(-40.7,30.3),(-35.4,35.5),(-30.2,40.8),(-20.5,51.8),(-19.4,60.7),(-15.4,57.0),(-9.4,51.1),(-4.8,46.3),(4.2,37.3),(5.9,32.1),(28.2,11.4),(32.9,10.1),(36.5,5.8),(42.0,-.3),(48.1,-6.6),(56.9,-16.1),(59.3,-18.8),(63.1,-24.8),(27.1,-57.3),(19.9,-58.0),(15.3,-55.7),(9.4,-52.7),(1.4,-49.1),(-3.8,-42.6),(-6.6,-38.9),(-10.4,-34.6),(-47.3,11.0)]
def sol(m):
    """pavés de porphyre bombés vers le milieu, trottoirs de pierre bleue le long des maisons"""
    Z=sg.Polygon(CONT).buffer(0); large=Z.buffer(9).union(sg.Polygon(CONT).convex_hull.buffer(4)); rues=[((61.5,-21.6),(.80,.60),46,9),((23.4,-58),(-.30,-.95),50,9),((-9,-37),(-.82,-.572),60,8),((-53,14),(-.86,-.506),52,11),((-20.2,56),(-.75,.66),54,11),((5,34.5),(.56,.83),56,8),((30.6,11.8),(.70,.714),56,7)]; T=large
    for a,d,l,w in rues: T=T.union(sg.LineString([(a[0]-d[0]*3,a[1]-d[1]*3),(a[0]+d[0]*l,a[1]+d[1]*l)]).buffer(w/2+1.5,cap_style=2))
    tro=[]
    for a,b,w in ((0,6,3.4),(7,11,3.6),(12,13,2.6),(14,19,4.2),(20,21,4.6),(22,27,3.0)): tro.append(sg.LineString(CONT[a:b+1]).buffer(w,cap_style=2,join_style=2).intersection(large))
    tro=unary_union(tro); hv=sg.LineString([CONT[28],CONT[29]]).buffer(1.1,cap_style=2); tro=tro.union(hv); ro=T.difference(tro); global TRO; TRO=tro
    haut=lambda x,y: .0+.10*np.clip(1-((x-3)/52)**2-((y+4)/46)**2,0,1)-.06
    def pose_(P,g,mat,col,dz,bombe):
        for p in polys(P):
            x0,y0,x1,y1=p.bounds; nx,ny=max(1,int((x1-x0)/g)),max(1,int((y1-y0)/g)); X,Y=np.linspace(x0,x1,nx+1),np.linspace(y0,y1,ny+1); B=np.array([sg.box(X[i],Y[j],X[i+1],Y[j+1]) for i in range(nx) for j in range(ny)]); import shapely as sh
            for q in [k for r_ in sh.intersection(B,p) for k in polys(r_)]:
                t=m._tri(q)
                if t is None: continue
                v,tt=t; h=(haut(v[:,0],v[:,1]) if bombe else 0)+dz; V=np.c_[v[:,0],np.broadcast_to(h,(len(v),)),-v[:,1]]; m.add(V,np.broadcast_to((0,1.,0),V.shape),tt,mat,col,np.c_[v[:,0],v[:,1]])
    pose_(ro,1.0,PAVE,'#8b8883',0,True); pose_(tro,1.2,DALLE,'#86888a',.10,False)
    for p in polys(tro):     # bordure
        for r_ in [p.exterior]+list(p.interiors):
            c=np.array(r_.coords)[:-1]; c=c if r_.is_ccw==(r_ is p.exterior or True) else c[::-1]; d=np.roll(c,-1,0)
            for a,b in zip(c,d):
                if np.linalg.norm(b-a)>.05: q=((a[0],-.08,-a[1]),(b[0],-.08,-b[1]),(b[0],.10,-b[1]),(a[0],.10,-a[1])); m.quad(*q,DALLE,'#7c7f82',grain=2)
# ---------- où l'on peut marcher ----------
def marche():
    """la place, l'entrée des rues, la galerie de l'hôtel de ville ; moins le mobilier"""
    Z=sg.Polygon(CONT).buffer(0)
    for a,d,l,w in (((61.5,-21.6),(.80,.60),9,6.4),((23.4,-58),(-.30,-.95),9,6.4),((-9,-37),(-.82,-.572),12,4.6),((-53,14),(-.86,-.506),9,7.4),((-20.2,56),(-.75,.66),9,7.4),((5,34.5),(.56,.83),10,4.4),((30.6,11.8),(.70,.714),10,3.6)): Z=Z.union(sg.LineString([(a[0]-d[0]*8,a[1]-d[1]*8),(a[0]+d[0]*l,a[1]+d[1]*l)]).buffer(w/2,cap_style=2))
    A,B=np.array((-10.4,-34.6)),np.array((-47.3,11.0)); L=np.linalg.norm(B-A); d=(B-A)/L; n=np.array([d[1],-d[0]]); k=L/58.6; at=lambda x,z: tuple(A+d*x*k+n*z); R=lambda a,b,c,e: sg.Polygon([at(a,c),at(b,c),at(b,e),at(a,e)])
    AG=[4.32,6.93,9.55,12.15,14.72,17.32,19.92,22.5,25.08,27.62]; AD=[39.15,42.42,45.72,49.05,52.32,55.55]; global GALERIE; GALERIE=R(-1,59.6,-5,-.3); Z=Z.difference(R(-1,59.6,-9,.30)).union(R(3.0,28.6,-4.15,-.62)).union(R(37.8,56.9,-4.15,-.62))
    for q,l in ((AG,.98),(AD,1.24)): Z=Z.union(unary_union([R(x-l,x+l,-.8,.6) for x in q]))
    A,B=np.array((5.9,32.1)),np.array((28.2,11.4)); d=(B-A)/np.linalg.norm(B-A); n=np.array([d[1],-d[0]]); Z=Z.difference(sg.Polygon([tuple(A-d*.6-n*12),tuple(B+d*.6-n*12),tuple(B+d*.6+n*.55),tuple(A-d*.6+n*.55)])); Z=Z.difference(sg.Point(*(A+d*15.2+n*.4)).buffer(1.9)); return Z.difference(unary_union(OBST))
# ---------- mobilier ----------
def mobilier(m):
    al=random.Random(3); I=lambda n,x,y,ry=0,s=1.,h=.08,col=None: m.inst(n,x,h,-y,ry=ry,s_=s,col=col)
    for x,y in ((-50.2,17.2),(-37.2,28.9),(-24.5,42.9),(-6.5,45.0),(31.0,5.0),(39.5,-4.2),(47.3,-12.2),(57.2,-23.6),(49.5,-31.9),(40.6,-39.6),(32.3,-47.0),(14.0,-52.0),(4.6,-47.0),(-3.0,-38.6),(11.2,24.2),(21.0,15.4),(-16.6,-24.0),(-27.6,-10.8),(-38.8,2.6)): OBST.append(sg.Point(x,y).buffer(.36)); I('reverbere',x,y,al.uniform(0,6),1.05); I('corbeille',x,y,al.uniform(0,6),1.15,2.55)
    # terrasses : parasols, tables, chaises, bacs à fleurs
    def terrasse(A,B,p,q,seed,toile='#7d2a26'):
        r=random.Random(seed); A,B=np.array(A,float),np.array(B,float); L=np.linalg.norm(B-A); d=(B-A)/L; n=np.array([d[1],-d[0]]); an=np.arctan2(-d[1]*0+d[0]*0+n[0],-n[1]); at=lambda u,v: A+d*u+n*v; ry=np.arctan2(n[0],-n[1])
        a0,b0,c0,d0=at(-.2,p-.1),at(L+.2,p-.1),at(L+.2,p+.55+2.6*q),at(-.2,p+.55+2.6*q); OBST.append(sg.Polygon([a0,b0,c0,d0]))
        for i in range(int(L/2.9)):
            for j in range(q):
                x,y=at(1.45+2.9*i,p+1.3+2.6*j); I('parasol',x,y,ry,1.,.06,toile if isinstance(toile,str) else toile[(i+j)%2]); I('table',x+.55*d[0],y+.55*d[1],0,1.,.06)
                for k in range(4): a=k*pi/2+.3; cx,cy=x+.55*d[0]+.62*np.sin(a),y+.55*d[1]+.62*np.cos(a); I('chaise',cx,cy,pi-a+r.uniform(-.3,.3) if 0 else np.arctan2(-(cx-x-.55*d[0]),(cy-y-.55*d[1]))+pi*0+r.uniform(-.25,.25),1.,.06)
        for i in range(int(L/1.5)): x,y=at(.75+1.5*i,p+.2+2.6*q); I('barriere',x,y,ry,1.,.06); I('bac',x+n[0]*.25,y+n[1]*.25,ry,(1.2,1.,1.),.06) if i%2 else None
    terrasse((-44.5,26.6),(-21.8,49.4),3.8,2,1,('#1f4a38','#8c2b28')); terrasse((37.2,5.2),(46.8,-5.0),4.6,2,2,('#8c2b28','#1f4a38')); terrasse((-12.5,53.9),(2.2,39.2),4.0,1,3,'#d9cfb8'); terrasse((40.0,-45.6),(29.6,-55.0),5.0,1,4,'#1f4a38'); terrasse((13.5,-54.7),(6.0,-51.2),3.4,1,5,'#7d2a26')
    for x,y in ((-41,21),(-14,45.5),(33,1),(52,-20),(37,-44),(1,-43.5),(-20,-21)): I('poubelle',x,y,0,1.05); OBST.append(sg.Point(x,y).buffer(.3))
    for k in range(9): I('borne',-51.5+.86*k-1.2,14.2+.5*k*1.1,0,1.); OBST.append(sg.Point(-51.5+.86*k-1.2,14.2+.55*k).buffer(.1))
    # drapeaux de l'hôtel de ville
    with m.facade((-10.4,-34.6),(-47.3,11.0)):
        for x,y,z,n in ((31.65,23.6,.15,'drapeau_b'),(34.55,23.6,.15,'drapeau_v'),(.9,6.6,.5,'drapeau_v'),(57.6,6.6,.5,'drapeau_v')): m.inst(n,x,y,z,ry=-pi/2,rz=-.62)
    with m.facade((5.9,32.1),(28.2,11.4)): m.inst('drapeau_b',15.2,7.9,.35,ry=-pi/2,rz=-.7)
if __name__=='__main__':
    t=time.time(); construit(); print(round(time.time()-t,1),'s'); tot=0
    import ornements; O=ornements.tout(sorted({i[0] for _,m in LOTS for i in m.I})); tt=ti=0
    for n,m in LOTS: a=sum(len(x) for x in m.T); b=sum(sum(len(p[1]) for p in O[i[0]]) for i in m.I); print(f'{n:14s} {m.n:8d} points {a:8d} triangles {len(m.I):6d} exemplaires {b:8d} triangles'); tot+=m.n; tt+=a; ti+=b
    print('total',tot,'points',tt,'+',ti,'triangles')
