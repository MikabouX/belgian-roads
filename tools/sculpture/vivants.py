"""Les gens qui bougent : passants, baigneurs, public, ouvriers debout, badauds. Tous dans la même pose neutre, bras le long du corps : c'est le jeu qui les fait marcher, saluer, danser ou applaudir (« vif » dans render.js).
Épaules à 1,28 m, coudes à 1,04 m, hanches à 0,80 m, genoux à 0,45 m : à ne pas changer sans changer aussi render.js. Dessinés face à +z ; « demi » les retourne vers -z."""
from auto import *
from objets import fini,cl
PI=np.pi; W='#ffffff'; DO='#d9a531'; NO='#22252c'; PE=['#eab78f','#c98a62','#f3c5a0','#8d5a3b']; TRI=('#1d1c22','#ffd21f','#e02b34')
J0=[((s*.10,.80,0),(s*.115,.45,.015),(s*.120,.10,0),(s*.12,0,1)) for s in (-1,1)]
B0=[((s*.205,1.28,0),(s*.258,1.04,-.012),(s*.275,.83,.03)) for s in (-1,1)]
MAIN=lambda s: A((s*.283,.775,.035))
T=lambda f,p,r,c,m=MATTE,seg=6,l=0: f.brut(tube(p,r,seg,lisse=l),c,m)
R=.200; C=(0,1.615,.01)
def gars(f,bras=B0,g=1.10,gb=1.10,q=.62,**o): o={**dict(peau=PE[0],haut=W,bas='#2b3a55',soulier='#3a2a20',cheveux='#4a2f1c',manches='courtes',bouche='sourire',ourlet=True),**o}; perso(f,(0,.84,0),(0,1.25,0),C,R,0,J0,bras,g=g,gb=gb,q=q,**o); return f
class tenu:
    """tout ce qui est ajouté dans le bloc suit la main (s = côté), la tête (5) ou une jambe"""
    def __init__(s,f,m): s.f,s.m=f,m
    def __enter__(s): s.a=s.f.m; s.f.m=s.m
    def __exit__(s,*x): s.f.m=s.a
def main(f,s): return tenu(f,lado)                                       # serré dans la main : tourne avec l'avant-bras (le côté se lit à la fin, car « demi » échange la gauche et la droite)
def pendu(f,s): return tenu(f,lambda v: np.full(len(v),6 if v[:,0].mean()<0 else 7))   # sac, bâton, ballon : suit la main mais reste d'aplomb
TIENS=lambda s: [((s*.205,1.28,0),(s*.285,1.05,-.05),(s*.245,.90,.16)) if q==s else B0[(q+1)//2] for q in (-1,1)]      # un bras replié, qui serre quelque chose contre la hanche
def chapeau(f,g,c,mat=MATTE,n=260,**o):
    with tenu(f,5): f.part(vue(g,C,np.eye(3,dtype=F)),c,mat,n,h=R*.07,B=R*3.2,centre=C,**o)
bonnet=lambda k=1.13,y=.28,vis=True: un(inter(ell((0,.05*R,-.02*R),(k*R,k*1.03*R,k*R)),plan((0,-1,0),-y*R),k=.03*R),*([inter(ell((0,(y+.07)*R,.78*R),(.78*R,.10*R,.82*R)),plan((0,0,-1),0),k=.03*R)] if vis else []),k=.05*R)
def demi(f):
    """retourne tout vers -z"""
    M=rot(0,PI); f.p=[(v@M.T,t,n@M.T,c,m,(None if te is None else (lambda V,N,C_,te=te: te(V@M,N@M,C_)))) for v,t,n,c,m,te in f.p]; f.sdf=[((lambda P,h=h: h(P@M)),np.array([-hi[0],lo[1],-hi[2]],F),np.array([-lo[0],hi[1],-lo[2]],F)) for h,lo,hi in f.sdf]; return f
def peindre(f): f.p=[(v,t,n,c,(TISSU if m in (MATTE,PAINT) and tuple(c)==(1,1,1) and len(t)>50 else m),te) for v,t,n,c,m,te in f.p]; return f
def robe(f,y0,y1,r0,r1,c=W,plis=9,n=420,mat=PAINT):
    """jupe ou manteau de y1 (taille) à y0 (bas)"""
    f.part(lambda P: (np.maximum(np.hypot(P[:,0],P[:,2])-(r1+(r0-r1)*np.clip((y1-.04-P[:,1])/(y1-y0),0,1)+.014*np.sin(np.arctan2(P[:,0],P[:,2])*plis)*np.clip((y1-P[:,1])*2,0,1)),np.maximum(P[:,1]-y1,y0-P[:,1]))*.8).astype(F),c,mat,n,h=.022,B=.8,centre=(0,(y0+y1)/2,0))
def lunettes(f,c=DO,r=.050,mat=METAL,verre=None):
    with tenu(f,5):
        for s in (-1,1):
            p=(s*.069,1.640,.198); f.brut(anneau(p,r,.008,vers((0,0,1)),seg=12,s2=4),c,mat)
            if verre: f.part(ell(p,(r,r,.012)),verre,GLASS,40,h=.012,B=.2,centre=p)
        T(f,[(-.02,1.645,.206),(.02,1.645,.206)],.007,c,mat,4)
def moustache(f,c): 
    with tenu(f,5): f.part(un(*[ell((s*.045,1.548,.205),(.055,.022,.026),rot(0,0,-s*.25)) for s in (-1,1)],k=.02),c,MATTE,70,h=.012,B=.3,centre=(0,1.55,.2))
def chignon(f,c,x=0,y=1.80,z=-.08,r=.085):
    with tenu(f,5): f.part(sph((x,y,z),r),c,MATTE,80,h=.02,B=.4,centre=(x,y,z))
# ---------- les passants ----------
def pieton(i):
    f=Figure('pieton%d'%i); K=dict(q=.75)
    if i==0:                                                              # le touriste : chapeau de paille, bermuda, appareil photo
        gars(f,bas=PE[0],soulier='#f4f1ea',cheveux='#7a4a26',**K); f.part(un(ell((0,.80,0),(.200,.13,.175)),*[cap((s*.10,.76,0),(s*.118,.50,.008),.118,.112) for s in (-1,1)],k=.04),'#c9b58a',MATTE,300,h=.024,B=.7,centre=(0,.7,0))
        with tenu(f,5): f.brut(tour([(.0,.07),(.34,.055),(.365,.075),(.34,.090),(.212,.105),(.205,.17),(.175,.235),(.09,.258),(.0,.25)],20,c=C),'#f0dca4',MATTE,lambda v,n,c: cl(c*(.93+.08*np.sin(n_(v-A(C))*150)[:,None])),sdf=cyl((0,1.70,0),.012,.33,.01)); f.brut(tour([(.213,.11),(.217,.115),(.212,.155)],20,c=C),'#c8202b',MATTE)
        f.part(box((0,1.06,.235),(.085,.055,.045),.02),NO,METAL,90,B=.4,centre=(0,1.06,.235)); f.brut(tour([(.040,.0),(.040,.05),(.030,.055),(0,.045)],10,c=(0,1.06,.275),M=vers((0,0,1))),'#59636d',METAL); [T(f,[(s*.075,1.10,.235),(s*.13,1.30,.12),(s*.09,1.40,-.06)],.010,NO,MATTE,4,1) for s in (-1,1)]
    elif i==1:                                                            # la dame en robe d'été
        gars(f,bas=PE[0],soulier='#c8202b',cheveux='#e9c46a',coiffure='long',bouche='rire',g=1.02,**K); robe(f,.50,1.04,.37,.165); f.brut(anneau((0,1.035,0),.170,.018,seg=16,s2=4),'#c8202b',MATTE)
        with pendu(f,1): m=MAIN(1); f.part(box(tuple(m+A((.02,-.22,0))),(.045,.115,.145),.03),'#c8202b',MATTE,80,B=.4,centre=tuple(m-A((0,.2,0)))); T(f,[tuple(m+A((.02,-.11,-.09))),tuple(m+A((0,.02,0))),tuple(m+A((.02,-.11,.09)))],.010,'#c8202b',MATTE,4,1)
    elif i==2:                                                            # le randonneur
        gars(f,bas='#6b5a3a',soulier='#7a5530',cheveux='#3b2a20',manches='longues',**K); f.part(un(box((0,1.12,-.255),(.18,.25,.105),.08),box((0,1.0,-.36),(.115,.09,.04),.035),k=.02),'#3f7f55',MATTE,240,B=.7,centre=(0,1.1,-.27)); f.part(cap((-.16,1.42,-.24),(.16,1.42,-.24),.058,.058),'#d9a531',MATTE,90,B=.5,centre=(0,1.42,-.24)); [T(f,[(s*.125,1.36,-.14),(s*.135,1.40,.02),(s*.125,1.22,.165),(s*.135,1.0,.06)],.020,'#2f5f40',MATTE,4,1) for s in (-1,1)]; chapeau(f,bonnet(),'#d9282e')
        with pendu(f,-1): m=MAIN(-1); T(f,[tuple(m+A((-.01,.10,.02))),tuple(m+A((-.03,-.75,.05)))],.014,'#8a5a30',MATTE,5)
    elif i==3:                                                            # la mamie et son caddie à roulettes
        gars(f,bras=[((-.205,1.28,0),(-.34,1.06,-.06),(-.40,.96,-.20)),B0[1]],fixe=(0,),bas='#6b5a78',soulier='#5b4030',cheveux='#dfe3e8',manches='longues',**K); robe(f,.44,1.06,.29,.17); chignon(f,'#dfe3e8',0,1.835,-.06,.095); lunettes(f); f.brut(anneau((0,1.385,.0),.105,.030,rot(.1),seg=14,s2=6),'#8d5bd6',MATTE)
        f.part(box((-.48,.42,-.32),(.17,.27,.125),.05),'#7d3f86',MATTE,140,B=.6,centre=(-.48,.42,-.32)); [f.brut(tour([(.0,-.03),(.07,-.03),(.07,.03),(.0,.03)],12,c=(-.48+s*.15,.08,-.34),M=rot(0,0,PI/2)),NO,MATTE) for s in (-1,1)]; T(f,[(-.48,.66,-.36),(-.48,.92,-.32),(-.41,.96,-.22)],.014,'#dfe4ea',METAL,5,1); f.part(un(*[ell((-.54+i*.06,.74+.05*(i%2),-.32),(.03,.13,.03),rot(0,0,.2*(i-1))) for i in range(3)],k=.02),'#5fa94e',MATTE,80,B=.4,centre=(-.48,.75,-.32))
    elif i==4:                                                            # l'ado : casque audio, capuche, planche à roulettes
        gars(f,bas='#3a4358',soulier='#f4f1ea',cheveux='#2a1d14',coiffure='epis',manches='longues',peau=PE[1],g=1.16,bras=TIENS(1),fixe=(1,),**K); f.part(un(ell((0,1.36,-.10),(.17,.10,.11)),cap((-.11,1.36,-.02),(.11,1.36,-.02),.075,.075),k=.05),W,PAINT,130,h=.024,B=.5,centre=(0,1.36,-.05)); f.part(box((0,.98,.170),(.105,.065,.030),.03),W,PAINT,60,B=.4,centre=(0,.98,.17))
        with tenu(f,5): f.brut(anneau(C,.222,.018,rot(PI/2),seg=18,s2=5,arc=PI,a0=PI),NO,PAINT); [f.brut(tour([(0,-.03),(.070,-.03),(.080,.0),(.060,.035),(0,.035)],12,c=(s*.215,1.61,.01),M=vers((s,0,0))),'#e8413a',PAINT) for s in (-1,1)]
        with tenu(f,0): f.part(box((.40,.92,.02),(.022,.13,.40),.02,rot(0,0,.12)),'#d9a531',MATTE,90,B=.8,centre=(.4,.92,0)); [f.brut(tour([(0,-.02),(.035,-.02),(.035,.02),(0,.02)],8,c=(.455,.92+y,z),M=rot(PI/2)),'#f4f4f0',MATTE) for y in (-.07,.07) for z in (-.24,.28)]
    elif i==5:                                                            # la dame en manteau, porte-documents
        gars(f,bas='#2a2a33',soulier='#22252c',cheveux='#17120f',coiffure='court',manches='longues',peau=PE[3],bouche='rire',g=1.04,**K); robe(f,.38,1.10,.27,.172,plis=5); chignon(f,'#17120f',0,1.79,-.13,.10); f.brut(anneau((0,1.375,.01),.112,.040,rot(.12),seg=14,s2=6),'#ffd23f',MATTE); f.brut(nappe(lambda u,v: (.05+(v-.5)*.10,1.34-.34*u,.175+.05*np.sin(u*2.4)),6,2,.014),'#ffd23f',MATTE); [f.part(sph((0,y,.19+.05*(1.1-y)),.017),NO,PAINT,20,h=.01,B=.1,centre=(0,y,.2),ombre=False) for y in (1.02,.88,.74)]
        with pendu(f,-1): m=MAIN(-1); f.part(box(tuple(m+A((-.01,-.19,.0))),(.030,.12,.18),.02),'#7a4a26',MATTE,70,B=.5,centre=tuple(m-A((0,.18,0)))); T(f,[tuple(m+A((-.01,-.08,-.06))),tuple(m+A((-.01,.0,0))),tuple(m+A((-.01,-.08,.06)))],.012,'#5b3620',MATTE,4,1)
    elif i==6:                                                            # l'enfant au ballon (rapetissé par le jeu)
        gars(f,bas='#2f6fb0',soulier='#e8413a',cheveux='#c98a3a',coiffure='epis',peau=PE[2],bouche='rire',g=1.14,**K); f.part(box((0,1.04,.165),(.115,.115,.022),.02),'#2f6fb0',MATTE,60,B=.4,centre=(0,1.04,.16)); [T(f,[(s*.09,1.13,.17),(s*.11,1.34,.10),(s*.10,1.36,-.08),(s*.08,1.0,-.17)],.022,'#2f6fb0',MATTE,4,1) for s in (-1,1)]
        with pendu(f,-1): m=MAIN(-1); T(f,[tuple(m),(-.36,1.4,-.05),(-.33,2.15,-.10)],.006,'#f4f4f0',MATTE,4,1); f.part(un(ell((-.33,2.52,-.10),(.29,.35,.29)),cone((-.33,2.15,-.10),.03,.045,.015,.01),k=.03),W,PAINT,300,h=.04,B=.9,centre=(-.33,2.5,-.1))
    else:                                                                 # le monsieur au béret, sa baguette sous le bras
        gars(f,bas='#5f4a34',soulier='#2a1d14',cheveux='#6b6660',manches='longues',g=1.24,bras=TIENS(1),fixe=(1,),**K); moustache(f,'#6b6660'); chapeau(f,un(ell((.03,1.02*R,-.02),(.245,.075,.235)),cap((.03,1.02*R+.05,-.02),(.035,1.02*R+.115,-.02),.014,.010),k=.03),'#2b3a55',n=170)
        for y in (.95,1.03,1.11,1.19): f.brut(anneau((0,y,0),.168+.020*(y-.95)/.24,.013,seg=18,s2=4),'#2b3a55',MATTE)
        with tenu(f,0): f.part(un(cap((.34,.88,.42),(.34,.965,-.36),.045,.040),k=0),'#d99a4a',MATTE,90,h=.02,B=.7,centre=(.34,.92,0),teinte=lambda v,n,c: cl(c*(1+.28*np.sin(v[:,2:3]*42+v[:,0:1]*20)*(n[:,1:2]>0))))
    return fini(demi(peindre(f)))
# ---------- à la plage ----------
def baigneur(k=0):
    f=Figure(['baigneur','baigneuse','enfantplage'][k])
    if k==0: gars(f,haut=PE[2],bas=PE[2],soulier=PE[2],peau=PE[2],cheveux='#7a4a26',bouche='rire',g=1.14,ourlet=False,q=.7); f.part(un(ell((0,.80,0),(.200,.13,.175)),*[cap((s*.10,.76,0),(s*.116,.56,.005),.122,.122) for s in (-1,1)],k=.04),W,PAINT,300,h=.022,B=.6,centre=(0,.7,0)); f.brut(anneau((0,1.0,0),.245,.078,rot(.05),seg=20,s2=7),'#ffd23f',MATTE,lambda v,n,c: np.where((np.sin(np.arctan2(v[:,0:1],v[:,2:3])*4)>0),rgb('#ffffff'),rgb('#e8413a')))
    elif k==1:
        gars(f,haut=W,bas=PE[1],soulier=PE[1],peau=PE[1],cheveux='#2a1d14',coiffure='long',bouche='rire',g=1.0,ourlet=False,q=.7,bras=TIENS(1),fixe=(1,)); f.part(un(ell((0,.82,0),(.172,.12,.152)),k=0),W,PAINT,120,h=.024,B=.5,centre=(0,.8,0)); lunettes(f,NO,.052,PAINT,'#1c2733')
        with tenu(f,5): f.brut(tour([(.0,.10),(.40,.055),(.42,.075),(.40,.095),(.215,.125),(.20,.21),(.12,.265),(.0,.26)],20,c=C),'#f7efd8',MATTE); f.brut(tour([(.216,.13),(.222,.135),(.212,.175)],20,c=C),'#e8413a',MATTE)
        with tenu(f,0): f.part(sph((.42,.92,.06),.17),W,PAINT,180,h=.04,B=.6,centre=(.42,.92,.06),teinte=lambda v,n,c: np.where(np.sin(np.arctan2(v[:,0:1]-.42,v[:,2:3]-.06)*3)>0,rgb('#ffd23f'),rgb('#2f74c4')))
    else:
        gars(f,haut=PE[0],bas=PE[0],soulier=PE[0],cheveux='#e9c46a',coiffure='court',bouche='rire',g=1.12,ourlet=False,q=.7); f.part(un(ell((0,.80,0),(.20,.13,.175)),*[cap((s*.10,.76,0),(s*.114,.62,.005),.122,.122) for s in (-1,1)],k=.04),W,PAINT,240,h=.024,B=.6,centre=(0,.7,0)); chapeau(f,bonnet(1.14,.30),'#ffd23f')
        with pendu(f,-1): m=MAIN(-1); f.brut(tour([(0,-.30),(.075,-.30),(.105,-.12),(.112,-.11),(.09,-.12),(0,-.14)],12,c=tuple(m)),'#e8413a',MATTE); T(f,[tuple(m+A((-.10,-.12,0))),tuple(m+A((0,.0,0))),tuple(m+A((.10,-.12,0)))],.008,'#ffffff',MATTE,4,1)
        with main(f,1): m=MAIN(1); T(f,[tuple(m),tuple(m+A((.0,-.30,.03)))],.014,'#2f74c4',MATTE,5); f.part(ell(tuple(m+A((0,-.38,.04))),(.055,.09,.018)),'#2f74c4',MATTE,50,B=.3,centre=tuple(m-A((0,.38,0))))
    return fini(demi(peindre(f)))
# ---------- le public ----------
def tricolore(f,p,d,l=.42,h=.30,m=1.):
    """un drapeau belge au bout d'un bâton, dans le prolongement de l'avant-bras (tête en bas tant que le bras pend)"""
    p=A(p); d=A(d)/np.linalg.norm(d); T(f,[tuple(p-d*.12),tuple(p+d*.86)],.012,'#c8955a',MATTE,4); 
    for i,c in enumerate(TRI): f.brut(nappe(lambda u,v: tuple(p+d*(.84-h*v)+A((m*(i+u)*l/3,0,.035*np.sin((i+u)*2.2)))),3,2,.006),c,MATTE)
def fan(i):
    f=Figure(['fan','fan2','fan3','fan4','fan5','fan6'][i]); K=dict(q=.40,soulier='#f4f1ea')
    if i==0: gars(f,cheveux='#5a3a22',bouche='rire',**K); chapeau(f,bonnet(),'#e02b34',n=170); f.brut(anneau((0,1.37,.01),.112,.034,seg=12,s2=5),'#ffd21f',MATTE)
    elif i==1:
        gars(f,peau=PE[2],cheveux='#c98a3a',coiffure='long',bas='#7d5ba6',bouche='rire',g=1.0,**K)
        with main(f,-1): tricolore(f,MAIN(-1),(-.05,-1,.0),m=-1)
    elif i==2:
        gars(f,peau=PE[3],cheveux='#1e1512',bas='#3d4a5c',bouche='rire',**K)
        for k in range(9): f.brut(anneau((0,1.375,.01),.118,.040,seg=2,s2=5,arc=2*PI/9,a0=k/9*2*PI),TRI[k%3],MATTE)
        for k in range(4): f.brut(nappe(lambda u,v: (.06+(v-.5)*.11,1.33-(k+u)*.085,.165+.055*np.sin((k+u)*.7)),3,2,.012),TRI[k%3],MATTE)
    elif i==3:
        gars(f,bras=[B0[0],((.205,1.28,0),(.33,1.07,.08),(.21,1.09,.29))],fixe=(1,),peau='#efb890',cheveux='#b9b2a6',coiffure=None,bas='#6a5a48',g=1.28,**K); moustache(f,'#b9b2a6')
        p=A((.18,1.11,.39)); f.brut(tour([(.012,-.13),(.085,.08),(.070,.08)],9,c=tuple(p)),'#fffdf6',MATTE); f.brut(tour([(.066,.02),(.090,.08),(.08,.08)],9,c=tuple(p)),'#d8232f',MATTE)
        for k in range(8): a=k*2.4; r=.05*np.sqrt((k+.5)/8); f.part(box(tuple(p+A((np.cos(a)*r,.13+.012*(k%3),np.sin(a)*r))),(.012,.062,.012),.003,rot(np.sin(a)*.2,0,-np.cos(a)*.2)),'#ffd23f',MATTE,16,B=.3,centre=tuple(p),ombre=False)
    elif i==4:                                                            # le costaud torse nu, peint aux couleurs, perruque
        gars(f,peau=PE[2],haut=PE[2],bas='#2b3a55',cheveux='#5a3a22',coiffure=None,bouche='rire',g=1.34,ourlet=False,**K); v,t,n,c,m,te=f.p[0]; f.p[0]=(v,t,n,c,m,lambda V,N,C_: np.where((V[:,2:3]>.03)&(V[:,1:2]<1.24)&(V[:,1:2]>.86),np.array([rgb(x) for x in TRI],F)[np.clip(((V[:,0]+.20)/.40*3).astype(int),0,2)],C_))
        with tenu(f,5): [f.part(sph((np.cos(a)*.17*np.cos(e),1.68+.17*np.sin(e),-.03+np.sin(a)*.17*np.cos(e)),.092),TRI[(j)%3],MATTE,40,h=.034,B=.4,centre=(np.cos(a)*.17*np.cos(e),1.68+.17*np.sin(e),-.03+np.sin(a)*.17*np.cos(e))) for j,(a,e) in enumerate([(2*PI*k/7+.4,.15) for k in range(7) if not 1.0<2*PI*k/7+.4<2.2]+[(2*PI*k/5,.8) for k in range(5)]+[(0,1.57)])]
    else:                                                                 # la dame à la main géante
        gars(f,peau=PE[1],cheveux='#a5322a',coiffure='long',bas='#22252c',bouche='rire',g=1.02,**K)
        with main(f,1): m=MAIN(1); f.part(un(box(tuple(m+A((0,-.16,0))),(.13,.15,.045),.05),cap(tuple(m+A((.03,-.28,0))),tuple(m+A((.03,-.58,0))),.050,.044),cap(tuple(m+A((-.10,-.14,0))),tuple(m+A((-.20,-.26,0))),.040,.036),k=.03),'#ffd21f',MATTE,190,h=.026,B=.8,centre=tuple(m-A((0,.3,0)))); f.brut(anneau(tuple(m+A((0,-.02,0))),.10,.022,seg=10,s2=4),'#e02b34',MATTE)
    return fini(peindre(f))
# ---------- les ouvriers debout et l'automobiliste en panne ----------
def gilet(f,c='#f4ff5a',g=1.18):
    for y in (.98,1.15): f.brut(anneau((0,y,0),(.160+.022*(y>1.1))*g,.017,seg=18,s2=4),c,GLOW)
    for s in (-1,1): f.brut(tube([(s*.10,1.14,.205),(s*.12,1.31,.180),(s*.13,1.39,.03),(s*.12,1.31,-.15),(s*.10,1.14,-.205)],.019,4,lisse=1),c,GLOW)
def casque(f,c='#ffd02e'): 
    chapeau(f,un(inter(ell((0,.055,-.01),(.236,.250,.250)),plan((0,-1,0),-.082),k=.012),inter(ell((0,.095,.115),(.19,.020,.22)),plan((0,0,-1),0),k=.01),k=.02),c,PAINT,n=300)
    with tenu(f,5): f.brut(bouge(tube([(0,.19,.18),(0,.302,.06),(0,.312,-.06),(0,.20,-.21)],.019,5,lisse=1),C),c,PAINT)
def ouvrier():
    f=Figure('worker'); gars(f,bras=[((-.205,1.28,0),(-.37,1.10,.08),(-.44,1.18,.24)),B0[1]],fixe=(0,),peau='#e2a87f',haut='#ff6a1a',soulier='#7a5530',cheveux='#4a3020',manches='longues',bouche='rire',g=1.18,gb=1.2,q=1.1); gilet(f); casque(f); lunettes(f,'#59636d',.052,PAINT)
    f.brut(tube([(-.44,.12,.32),(-.44,1.30,.25)],.020,7),'#b07f45',MATTE,sdf=cap((-.44,.12,.32),(-.44,1.3,.25),.02)); f.brut(tube([(-.51,1.32,.25),(-.37,1.32,.25)],.021,7),'#8a5a30',MATTE); f.brut(nappe(lambda u,v: (-.44+(v-.5)*.22*(1-.35*max(0,u-.6)),.25-.25*u,.315+.03*np.cos((v-.5)*2.6)-.02),5,5,.014),'#9aa3ae',METAL); return fini(f)
def danseur():
    f=Figure('ch_danseur'); gars(f,peau=PE[1],haut='#ff6a1a',soulier='#7a5530',cheveux='#2a1d14',manches='longues',bouche='rire',g=1.18,gb=1.2,q=.9); gilet(f); casque(f); lunettes(f,NO,.056,PAINT,'#1c2733'); return fini(f)
def panne():
    f=Figure('panneman'); gars(f,haut='#e4ff2e',bas='#3a4358',soulier='#2a2a30',cheveux='#6b4326',manches='longues',bouche='rire',g=1.12,gb=1.15,q=1.1); gilet(f,W,1.12)
    with main(f,1): m=MAIN(1); f.part(box(tuple(m+A((0,-.075,.03))),(.042,.085,.012),.010),'#20242c',PAINT,60,B=.4,centre=tuple(m))
    return fini(f)
# ---------- la foule : six personnes d'un bloc, chacune saute à son rythme ----------
def foule():
    f=Figure('foule'); cs=['#d9423f','#f4f1e8','#2f74c4','#ffd02e','#3f9a5d','#7d3f86']; hs=['#5b3a22','#2b1d14','#e9c46a','#7a4a26','#d9dde3','#3b2a20']
    for i in range(6):
        z=-4.6+i*1.8; x=(i%2)*.5; f.m=8+i; Q=lambda a,b,c: (x-c,b,z+a); br=[[((-.2,1.3,0),(-.34,1.52,.06),(-.28,1.80,.08)),((.2,1.3,0),(.34,1.52,.06),(.28,1.80,.08))],[((-.2,1.3,0),(-.28,1.10,.12),(-.12,1.12,.24)),((.2,1.3,0),(.30,1.5,.12),(.24,1.74,.16))]][i%3==1]
        perso(f,Q(0,.86,0),Q(0,1.26,0),Q(0,1.60,.01),.198,-PI/2+.15*(-1)**i,[(Q(s*.1,.8,0),Q(s*.11,.45,.02),Q(s*.12,.1,0),(-1,0,0)) for s in (-1,1)],[(Q(*a),Q(*b),Q(*c)) for a,b,c in br],peau=[PE[0],PE[1],PE[2],PE[3]][i%4],haut=cs[i],bas=['#2b3a55','#4a3a30','#3a4358'][i%3],soulier='#2a2a30',cheveux=hs[i],coiffure=['court','long','epis'][i%3],bouche='rire' if i%2 else 'sourire',q=.15,g=1.15,gb=1.15)
        if i%3==1: [f.brut(nappe(lambda u,v,k=k: (x-.18+.02*np.sin(u*4),2.12-.30*v,z+.24+(k+u)*.13),3,2,.01),c,MATTE) for k,c in enumerate(TRI)]; T(f,[(x-.18,1.66,z+.24),(x-.18,2.14,z+.24)],.012,'#a5793f',MATTE,4)
    f.m=0
    for a in (-5,0,5): f.brut(tour([(.07,0),(.07,.95),(.10,1.0),(.0,1.06)],7,c=(-.62,0,a)),'#7a5530',MATTE)
    for a in (-5,0): T(f,[(-.62,.95,a),(-.62,.80,a+2.5),(-.62,.95,a+5)],.028,'#e8d28a',MATTE,5,1)
    return fini(f)
FAB=dict(**{'pieton%d'%i:(lambda i=i: pieton(i)) for i in range(8)},baigneur=baigneur,baigneuse=lambda: baigneur(1),enfantplage=lambda: baigneur(2),fan=lambda: fan(0),**{'fan%d'%(i+1):(lambda i=i: fan(i)) for i in range(1,6)},worker=ouvrier,ch_danseur=danseur,panneman=panne,foule=foule)
