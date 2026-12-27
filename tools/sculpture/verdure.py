"""Arbres, haies et buissons : un cœur sombre sculpté, et par-dessus des centaines de petites touffes de feuilles, éclairées comme une boule.
Les touffes sont rangées à la fin du modèle (« f » : premier triangle de feuille) : lointain.mjs en garde une partie au loin."""
from objets import *
from sculpt import TEINTE, tube, orient
PI=np.pi
def nz(v): v=np.asarray(v,float); return v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-9)
class Verdure(Figure):
    """figure dont les feuilles sont toujours rangées après le bois"""
    def __init__(s,nom): super().__init__(nom); s.fe=[]
    def finit(s,force=.62,portee=2.):
        bois=len(s.p); s.p+=s.fe; s.cuire(force=force,portee=portee); s.f0=sum(len(o[1]) for o in s.out[:bois]); return s
    def exporte(s): d=super().exporte(); d['f']=s.f0; return d
def touffes(f,V,T,N,C): f.fe.append((np.array(V,F),np.array(T),nz(N).astype(F),rgb('#ffffff'),TEINTE,(lambda v,n,c,C=np.clip(np.array(C,F),0,1): C)))
def feuillu(f,boules,n,taille,bas,haut,seed=1,coeur=.88,nc=150,monte=0.,etal=.8,fleurs=None,h=.13,B=3.):
    """boules : [(centre, rayon)…] ; n touffes de `taille` mètres ; monte : les feuilles pointent vers le haut (peuplier) ; fleurs : (couleur, proportion)"""
    n=int(n*1.55); taille*=.80; R=np.random.default_rng(seed); bo=[(np.array(c,float),float(r)) for c,r in boules]; y0=min(c[1]-r for c,r in bo); y1=max(c[1]+r for c,r in bo); b0,h0=rgb(bas).astype(float),rgb(haut).astype(float)
    f.part(feuillage([(tuple(c),r*coeur) for c,r in bo],seed,.05),bas,TEINTE,nc,h=h,B=B,centre=(float(np.mean([c[0] for c,_ in bo])),(y0+y1)/2,float(np.mean([c[2] for c,_ in bo]))),teinte=lambda v,nn,c: cl(b0*.95+(h0-b0)*np.clip((v[:,1:2]-y0)/(y1-y0)*.45+.25*nn[:,1:2],0,1)))
    w=np.array([r*r for _,r in bo]); w/=w.sum(); V,T,N,C=[],[],[],[]; k=0; essais=0
    while k<n and essais<n*30:
        essais+=1; j=R.choice(len(bo),p=w); c,r=bo[j]; d=nz(R.normal(size=3))
        if d[1]<-.35 and R.random()<.75: continue
        p=c+d*r*(.93+.12*R.random())
        if any(i!=j and np.linalg.norm(p-q)<e*.90 for i,(q,e) in enumerate(bo)): continue
        t=nz(np.cross(d,nz(R.normal(size=3)))); a=nz(d*(.30+.35*R.random())+t*etal+np.array([0,monte+.10,0])); l=nz(np.cross(a,d)); L=taille*(.75+.55*R.random()); fl=bool(fleurs) and R.random()<fleurs[1]*(.4+max(0,d[1])); L*=.55 if fl else 1.; W=L*(.40+.14*R.random()); b=len(V)
        P=[p-a*L*.42, p+l*W-d*L*.10, p+a*L*.62, p-l*W-d*L*.10]; V+=P; face=nz(np.cross(P[1]-P[0],P[2]-P[0])); T+=[[b,b+1,b+2],[b,b+2,b+3]] if face@d>0 else [[b,b+2,b+1],[b,b+3,b+2]]; m=d*.85+np.array([0,.28,0]); N+=[m-a*.12,m+l*.30,m+a*.18,m-l*.30]
        g=np.clip((p[1]-y0)/(y1-y0)*.55+.32*d[1]+.12+.26*R.random(),0,1); q=b0+(h0-b0)*g; q=q*(.92+.16*R.random())*np.array([1+.10*(R.random()-.5),1,1+.10*(R.random()-.5)])
        if fl: q=rgb(fleurs[0])*(.9+.1*R.random())
        C+=[q*.82,q*.96,q*1.12,q*.96]; k+=1
    touffes(f,V,T,N,C)
def branche(a,b,r1,r2): return cap(a,b,r1,r2)
def tree():
    f=Verdure('tree'); f.part(un(cap((0,-.05,0),(.05,1.5,0),.21,.13),cap((.05,1.3,0),(-.75,2.5,.15),.11,.05),cap((.05,1.3,0),(.78,2.5,.1),.10,.05),cap((.05,1.4,0),(.05,2.9,0),.11,.06),*[cap((np.cos(a)*.10,.12,np.sin(a)*.10),(np.cos(a)*.36,-.06,np.sin(a)*.36),.10,.04) for a in (0,2.1,4.2)],k=.08),'#6e4f35',MATTE,130,h=.05,B=2.,centre=(0,1.2,0))
    feuillu(f,[((0,3.15,0),1.22),((-1.05,2.65,.25),.86),((1.10,2.75,.2),.90),((.15,2.55,1.0),.80),((-.1,2.70,-.95),.82),((.10,4.15,-.1),.92),((-.65,3.75,.35),.72),((.72,3.65,-.30),.62)],310,.52,'#37772f','#98d463',3,nc=190,h=.17); return f.finit()
def tree2():
    """hêtre ou tilleul : plus haut, en œuf, feuillage plus clair"""
    f=Verdure('tree2'); f.part(un(cap((0,-.05,0),(0,1.9,0),.19,.13),cap((0,1.6,0),(-.45,2.9,.1),.10,.05),cap((0,1.7,0),(.45,3.0,-.1),.10,.05),k=.07),'#8a7a68',MATTE,90,h=.05,B=2.,centre=(0,1.2,0))
    feuillu(f,[((0,2.55,0),1.05),((.42,3.35,.25),.98),((-.45,3.55,-.2),.98),((.05,4.45,.05),1.0),((.18,5.35,-.05),.74),((-.12,5.95,.05),.44),((.0,3.1,-.62),.78),((-.1,2.9,.66),.76)],300,.50,'#3a7a30','#b2dc6a',5,nc=190,h=.17,B=3.5,monte=.25); return f.finit()
def poplar():
    f=Verdure('poplar'); f.part(cap((0,-.05,0),(0,1.9,0),.17,.10),'#77604a',MATTE,40,h=.05,B=2.,centre=(0,.8,0))
    feuillu(f,[((.07*np.sin(i*2.3),1.7+i*.50,.07*np.cos(i*1.9)),(.44+.30*np.sin(min(1.,(i+.6)/5.)*PI/2))*(1-(max(0,i-4)/9)**1.7)+.10) for i in range(12)],270,.54,'#37702d','#a3cf62',7,coeur=.80,nc=130,h=.17,B=4.6,monte=1.5,etal=.45); return f.finit(force=.8)
def bush():
    f=Verdure('bush'); feuillu(f,[((0,.40,0),.56),((.62,.32,.1),.42),((-.55,.30,.15),.40),((.15,.28,.42),.36),((-.15,.34,-.42),.38)],170,.24,'#33702f','#9bd263',9,nc=70,h=.12,B=1.6); return f.finit(portee=1.5)
def bouleau():
    f=Verdure('bouleau'); f.part(un(cap((0,0,0),(.05,4.6,0),.125,.06),cap((.02,2.9,0),(-.5,3.9,.25),.05,.025),cap((.03,3.1,0),(.55,3.9,-.1),.05,.025),k=.05),'#f1efe8',MATTE,110,h=.045,B=2.8,centre=(0,2.3,0)); [f.brut(ruban(cap((0,0,0),(.05,4.6,0),.127,.062),[(-.05+.02*i%.04,.4+i*.42),(.05,.42+i*.42)],'z',s,.055,.004),'#33373d',MATTE) for i in range(7) for s in (-1,1)]
    feuillu(f,[((0,4.6,0),.84),((-.60,3.85,.3),.60),((.66,3.80,-.1),.64),((.1,5.55,.1),.60),((.2,3.2,.5),.45),((-.1,3.4,-.5),.48),((.05,6.2,0),.34)],210,.42,'#7a8f36','#e2d652',11,coeur=.72,nc=110,h=.15); return f.finit(force=.8)
def arbreville():
    f=Verdure('arbreville'); f.part(box((0,.03,0),(.56,.03,.56),.02),'#6b5038',MATTE,40,B=1.,centre=(0,.03,0)); f.brut(anneau((0,.07,0),.60,.025,rot(0,PI/4),seg=4,s2=4),'#3a3f49',METAL); f.part(un(cap((0,0,0),(0,2.8,0),.115,.08),cap((0,2.3,0),(-.35,3.2,.1),.06,.03),cap((0,2.4,0),(.4,3.3,.1),.06,.03),k=.05),'#6b4a30',MATTE,80,h=.05,B=2.,centre=(0,1.5,0))
    feuillu(f,[((0,3.50,0),.90),((.48,4.10,.2),.70),((-.45,4.05,-.28),.68),((-.5,3.4,.38),.58),((.5,3.35,-.38),.60),((.0,4.55,.0),.55)],200,.46,'#33702f','#9ad364',13,nc=140,h=.14,B=2.2); return f.finit()
def fir():
    """épicéa : des étages de branches qui retombent"""
    f=Verdure('fir'); f.part(cap((0,-.05,0),(0,1.0,0),.20,.15),'#5a3f2a',MATTE,30,h=.05,B=2.,centre=(0,.5,0)); R=np.random.default_rng(4); b0,h0=rgb('#17402b').astype(float),rgb('#5fa86a').astype(float)
    f.part(lambda P: ((np.hypot(P[:,0],P[:,2])-np.maximum(.0,(6.3-P[:,1]))*.205*np.where(P[:,1]>.75,1,0)-.02)*.75).astype(F),'#17402b',TEINTE,110,h=.14,B=3.6,centre=(0,3.2,0),teinte=lambda v,n,c: cl(np.tile(b0*.95,(len(v),1))))
    V,T,N,C=[],[],[],[]; et=11
    for i in range(et):
        u=i/(et-1); y=.95+4.95*u**.93; r=1.62*(1-u)**.80+.13; m=int(round(13-8*u))
        for j in range(m):
            a=(j+.5*(i%2)+.30*R.random())*2*PI/m; d=np.array([np.cos(a),0,np.sin(a)]); s=np.array([-np.sin(a),0,np.cos(a)]); q=r*(.86+.26*R.random()); w=q*(.30+.10*(1-u))+.07; p0=np.array([0,y+.30*q+.10,0])+d*.04*q; p1=np.array([0,y+.02,0])+d*q*.62; p2=np.array([0,y-.24*q-.02,0])+d*q; b=len(V)
            V+=[p0,p1+s*w-np.array([0,.10*q,0]),p2,p1-s*w-np.array([0,.10*q,0]),p1+np.array([0,.05*q,0])]; T+=[[b,b+1,b+4],[b+1,b+2,b+4],[b+2,b+3,b+4],[b+3,b,b+4]]; up=np.array([0,.75,0]); N+=[d*.3+up,d*.5+s*.55+up*.8,d*.9+up*.5,d*.5-s*.55+up*.8,d*.45+up]; k=.85+.30*R.random(); x=lambda t: (b0+(h0-b0)*t)*k; C+=[x(.10),x(.52),x(.95),x(.52),x(.42)]
    y=6.05; b=len(V); V+=[np.array([0,y+.62,0])]+[np.array([np.cos(a)*.17,y-.12,np.sin(a)*.17]) for a in (0,2.09,4.19)]; T+=[[b,b+2,b+1],[b,b+3,b+2],[b,b+1,b+3]]; N+=[(0,1,0)]+[(np.cos(a),.5,np.sin(a)) for a in (0,2.09,4.19)]; C+=[h0]*4
    P,T,N=np.array(V),np.array(T),nz(N); g=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); m=(g*N[T].mean(1)).sum(1)<0; T[m]=T[m][:,::-1]; touffes(f,P,T,N,C); return f.finit(force=.5)
def haie():
    """un bout de haie de 7 m, le long de la route (axe z) : aubépine, cornouiller, noisetier"""
    f=Verdure('haie'); bo=[((.10,.62,-3.0),.72),((-.15,.95,-2.1),.98),((.20,.75,-1.1),.80),((-.05,1.15,-.15),1.12),((.25,.70,.85),.78),((-.18,1.00,1.75),1.00),((.10,.66,2.75),.76),((.0,1.75,-1.9),.60),((.05,2.05,.0),.62),((-.1,1.70,1.9),.62)]
    feuillu(f,bo,470,.38,'#2f6430','#90c75a',15,coeur=.86,nc=230,h=.17,B=4.2,fleurs=('#f3efe2',.22)); return f.finit(portee=1.8)
def lisiere():
    """un bout de lisière de 9 m : trois arbres serrés et leur sous-bois"""
    f=Verdure('lisiere'); f.part(un(*[cap((x,-.05,z),(x*.9,2.6,z),.15,.09) for x,z in ((.3,-3.1),(-.3,.1),(.4,3.1))],k=.02),'#6b5038',MATTE,60,h=.06,B=4.6,centre=(0,1.2,0))
    bo=[((.6,.7,-2.7),.85),((.5,.75,1.1),.85),((.6,.7,3.0),.80),((.2,3.5,-3.1),1.45),((.0,5.0,-3.0),1.10),((-.3,3.9,.0),1.60),((-.1,5.7,.15),1.20),((-.2,6.8,.1),.70),((.3,3.4,3.1),1.45),((.2,4.8,3.2),1.05),((.5,1.0,-3.7),.95),((.7,.85,-1.7),.90),((.5,1.05,.2),.98),((.7,.9,2.0),.92),((.4,1.0,3.8),.92)]
    feuillu(f,bo,560,.62,'#34702f','#93cd5f',17,coeur=.88,nc=330,h=.24,B=5.6); return f.finit(portee=2.4)
def falaise():
    """le rocher de la Meuse, 11 m de long, face à l'eau (+x) : bancs de calcaire, fissures, buissons sur les corniches"""
    f=Verdure('falaise'); bl=[(-2.,9.,-3.6,5.2,10.5,2.9,.10),(-1.2,11.5,.4,5.4,12.8,2.7,-.08),(-2.2,8.2,4.0,5.0,9.8,2.7,.14),(1.6,4.2,-1.8,3.4,5.6,2.4,.3),(2.3,3.0,2.6,3.0,4.4,2.2,-.35),(-3.2,18.5,-1.2,3.8,5.0,3.4,.2),(-3.4,16.6,3.4,3.4,4.6,2.6,-.2)]
    def g(P):
        y=P[:,1]; w=.55*np.sin(P[:,0]*.7+P[:,2]*.9)+.35*np.sin(P[:,2]*1.7); b=y*.95+w; ba=np.abs(((b/3.1)%1)-.5)*2; d=np.full(len(P),1e9,F)
        for x,cy,z,a,h,c,ry in bl:
            m=rot(0,ry); q=(P-A((x,cy,z)))@m; k=1-.18*np.clip((q[:,1]+h)/(2*h),0,1); e=np.maximum(np.maximum(np.abs(q[:,0])/k-a*.86,np.abs(q[:,2])/k-c*.92),np.abs(q[:,1])-h); r=np.sqrt(np.maximum(np.abs(q[:,0])/k-a*.86+.8,0)**2+np.maximum(np.abs(q[:,2])/k-c*.92+.8,0)**2)-.8; d=np.minimum(d,np.maximum(np.maximum(e,r),np.abs(q[:,1])-h))
        fi=np.abs(np.sin(P[:,2]*.95+.6*np.sin(y*.28)+P[:,0]*.25)); return ((d+.42*(1-ba)**4+.40*np.maximum(0,.22-fi)/.22)*.62).astype(F)
    def te(v,n,c):
        y=v[:,1:2]; w=.55*np.sin(v[:,0:1]*.7+v[:,2:3]*.9)+.35*np.sin(v[:,2:3]*1.7); b=((y*.95+w)/1.03); s_=np.sin(np.floor(b)*2.7)*.5+.5; k=rgb('#bdb29c')*(1-s_)+rgb('#ded6c4')*s_; k=k*(.90+.10*np.sin(v[:,2:3]*3.1+y*2.2)); k=k*(1-.28*np.clip((.16-np.abs(np.sin(v[:,2:3]*.95+.6*np.sin(y*.28)+v[:,0:1]*.25)))/.16,0,1)); m=np.clip((n[:,1:2]-.45)*3.2,0,1); return cl(k*(1-m)+rgb('#6f9a4c')*m)
    f.part(g,'#cfc6b2',MATTE,1300,h=.42,B=24,centre=(-1.5,11,0),teinte=te,agg=8)
    feuillu(f,[((3.6,8.9,-1.6),1.0),((4.0,6.9,2.7),.9),((3.4,19.6,.6),1.2),((1.6,23.4,-2.4),1.5),((.6,24.6,.3),1.8),((1.0,21.6,3.4),1.5),((4.3,.9,-3.6),1.2),((5.0,.8,.6),1.0),((4.8,.9,4.0),1.2),((3.2,14.2,3.0),.8),((3.4,12.6,-4.2),.8),((-1.2,23.8,-3.6),1.6),((-1.4,21.8,4.6),1.6)],230,1.05,'#3a7032','#98cc62',21,coeur=.9,nc=260,h=.4,B=24); return f.finit(force=.45,portee=5.)
FAB=dict(falaise=falaise,tree=tree,tree2=tree2,poplar=poplar,bush=bush,bouleau=bouleau,arbreville=arbreville,fir=fir,haie=haie,lisiere=lisiere)
