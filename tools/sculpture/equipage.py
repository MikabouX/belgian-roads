"""Le baraki au volant de chaque véhicule. Un modèle à part (pil_<véhicule>), dans le repère du véhicule : le jeu le retire quand il descend. Regard vers -z."""
from auto import *
import sculpt, gens
fini=lambda f: (f.bilan(),f.cuire(force=.9))[1]
PI=np.pi; PEB='#e3a47c'; CUIR='#2b2e37'; JOG='#2e4f9a'; CLAQ='#e8413a'
def corps(f,*a,**o):
    """perso() sans sa tête"""
    v=sculpt.visage; sculpt.visage=lambda *x,**y: None
    try: perso(f,*a,**o)
    finally: sculpt.visage=v
def trogne(f,C,R,ry=PI,q=.42):
    """la tête du baraki ; tout en mat, pour que la couleur du véhicule ne déteigne pas sur ses yeux et ses dents"""
    n=len(f.p); gens.tete(f,C,R,rot(0,ry),q); f.p[n:]=[(v,t,m,c,(MATTE if k==PAINT else k),te) for v,t,m,c,k,te in f.p[n:]]
def foulard(f,C,R,ry=PI,vole=1.):
    """l'écharpe tricolore ; un pan flotte derrière, vers +z"""
    x,y,z=C; gens.tricot(f,(x,y-1.30*R,z+.10*R),.74*R,.34*R,rot(-.10))
    if vole: gens.bout(f,lambda t: (x+.10+.10*t,y-1.15*R+.10*t*vole+.045*np.sin(t*7),z+.75*R+.62*t*vole),.13,7); gens.bout(f,lambda t: (x-.04-.05*t,y-1.15*R+.02*t+.045*np.sin(t*7+1.5),z+.75*R+.44*t*vole),.12,5,1)
def ventre(f,H,T,av=-1,r=.135):
    """le marcel blanc et le petit ventre, entre les pans de la veste"""
    H,T=A(H),A(T); c=H*.55+T*.45+A((0,0,av*(.085+(r-.135)*.9))); f.part(ell(tuple(c),(r*.80,.17,r*.72)),'#f7f5ee',MATTE,130,B=.5,centre=tuple(c))
def assis(f,H,T,C,R,jambes,bras,ry=PI,g=1.08,vole=1.,q=.9,vr=.135): corps(f,H,T,C,R,ry,jambes,bras,peau=PEB,haut=CUIR,bas=JOG,soulier=CLAQ,q=q,g=g,gb=1.15); ventre(f,H,T,-1 if abs(ry)>1.6 else 1,vr); trogne(f,C,R,ry); foulard(f,C,R,ry,vole)
def tracteur():
    f=Auto('pil_tracteur'); g=Auto('x'); assis(g,(0,1.70,-.90),(0,2.08,-.86),(0,2.44,-.92),.190,[((q*.09,1.70,-.92),(q*.15,1.74,-1.30),(q*.15,1.46,-1.45),(0,0,-1)) for q in (-1,1)],[((q*.21,2.12,-.88),(q*.31,1.94,-1.12),(q*.14,1.98,-1.38)) for q in (-1,1)],g=1.15,vr=.19); greffe(f,g,S=.84); return fini(f)
def roadstar():
    f=Auto('pil_roadstar'); X=-.31; C=(X,1.315,-1.15); assis(f,(X,.74,-1.14),(X,1.02,-1.12),C,.180,[],[((X+q*.19,1.03,-1.13),(X+q*.25,.88,-1.32),(X+q*.13,.92,-1.55)) for q in (-1,1)],g=1.1); return fini(f)
def camion():
    f=Auto('pil_camion'); C=(-.22,1.435,-.42); assis(f,(-.22,.76,-.48),(-.22,1.12,-.47),C,.165,[],[((-.42,1.15,-.45),(-.52,1.07,-.28),(-.30,1.06,-.10)),((-.02,1.15,-.45),(.10,1.10,-.28),(.0,1.12,-.08))],ry=.12,g=1.05,vole=0); return fini(f)
def char():
    """dans le repère de la tourelle : le roi, debout dans sa couronne"""
    f=Auto('pil_char'); z=.12; C=(0,1.74,z-.02); assis(f,(0,.98,z),(0,1.36,z),C,.205,[],[((-.24,1.40,z),(-.44,1.22,z-.12),(-.36,1.18,z-.34)),((.24,1.40,z),(.50,1.46,z-.10),(.56,1.78,z-.22))],g=1.25); return fini(f)
def cuistax():
    f=Auto('pil_cuistax'); x=-.31; assis(f,(x,.84,-.72),(x,1.20,-.58),(x,1.545,-.64),.180,[((x+s*.085,.82,-.76),(x+s*.105,.93+.05*s,-1.24),(x+s*.105,.555+.10*s,-1.64+.03*s),(0,-.25-.1*s,-1)) for s in (-1,1)],[((x+s*.185,1.23,-.60),(x+s*.255,1.00,-.90),(x+s*.165,1.06,-1.27)) for s in (-1,1)],vole=.7); return fini(f)
def dos(f,x,y,k,axe='z',sens=1):
    """vu à travers une vitre : bonnet gris, nuque, écharpe tricolore"""
    P=lambda c,col,e: f.peau(c,axe,sens,col,MATTE,e,1); P(rond([(x-.17*k,y-.17*k),(x+.17*k,y-.17*k),(x+.15*k,y-.05*k),(x-.15*k,y-.05*k)],.05,2),'#23252c',.010)
    P(cercle(x,y+.06*k,.092*k,12,.105*k),'#b98d70',.012); P(rond([(x-.098*k,y+.085*k),(x+.098*k,y+.085*k),(x+.090*k,y+.185*k),(x+.04*k,y+.222*k),(x-.04*k,y+.222*k),(x-.090*k,y+.185*k)],.03,2),'#5a5d66',.016); P(rect(x,y+.088*k,.205*k,.045*k,.015,2),'#6f727c',.018)
    for i in range(6): P(rect(x+(i-2.5)*.042*k,y-.045*k,.043*k,.062*k,.004,1),('#1d2027','#ffd02e','#d9282e')[i%3],.019)
def break_():
    import voitures as V; f=Auto('pil_break'); g=V.ber('x',4.3,1.86,.95,1.48,V.C2,((.05,0),(.27,0),(2.45,0),(3.22,0)),(.8,3.45),ar='tall',portes=4,barres=True,nb=5,n=4200,gens=((-.40,'#b98d70','#2a2220'),(.42,'#b98d70','#8a4a26'))); g.p=[]; dos(g,-.40,1.155,.98); greffe(f,g,S=.86); return fini(f)
def combi():
    import camions as K; f=Auto('pil_combi'); K.fourgon(f,3.9,1.7,1.96,2.68,1.24,[(3.16,1.28),(3.70,1.12),(3.88,.88)],(.78,3.12),.34,n=3600,cote=((.78,1.42),(1.52,2.10)),hub='etoile',nb=5); f.p=[]; dos(f,-.35,1.46,.80); return fini(f)
def bus():
    import camions as K; f=Auto('pil_bus'); K.caissebus(f,1.0,4.18,True,False,(3.26,),3400); f.p=[]; f.f=f.t
    for q in (-1,1): dos(f,3.68,1.68,1.05,'x',q)
    return fini(f)
FAB=dict(pil_tracteur=tracteur,pil_roadstar=roadstar,pil_camion=camion,pil_char=char,pil_cuistax=cuistax,pil_break=break_,pil_combi=combi,pil_bus=bus)
