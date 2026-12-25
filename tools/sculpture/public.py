from sculpt import *
def un_(nom,peau,cheveux,coiffure,bas,extra,bouche='rire',taille=1.,g=1.,bras=0):
    f=Figure(nom); J=[((s*.09,.80,0),(s*.11,.45,.03),(s*.11,.08,0),(s*.2,0,1)) for s in (-1,1)]
    B=[[((s*.19,1.26,0),(s*.34,1.45,.06),(s*.40,1.74,.08)) for s in (-1,1)],[((-.19,1.26,0),(-.34,1.45,.06),(-.40,1.74,.08)),((.19,1.26,0),(.36,1.06,.10),(.22,1.08,.30))]][bras]
    perso(f,(0,.84,0),(0,1.20,0),(0,1.52,.02),.172,0,J,B,peau=peau,haut='#ffffff',bas=bas,soulier='#f4f1ea',cheveux=cheveux,coiffure=coiffure,manches='courtes',bouche=bouche,q=.34,g=g,ourlet=True)
    f.p=[(v,t,n,c,PAINT if tuple(c)==(1,1,1) and m==MATTE else m,te) for v,t,n,c,m,te in f.p]          # maillot teinté par le jeu
    extra(f); f.echelle((0,0),(0,0,0),taille); return f.cuire(force=.85)
def casquette(f): C=(0,1.52,.02); f.part(vue(un(inter(ell((0,.055,-.01),(.190,.190,.190)),plan((0,-1,.1),-.062),k=.01),inter(ell((0,.072,.17),(.125,.020,.13)),plan((0,0,-1),-.05)),k=.02),C,np.eye(3,dtype=F)),'#e02b34',MATTE,150,h=.018,B=.6,centre=C)
def drapeau(f):
    tige(f,[(-.42,1.62,.12),(-.46,2.30,.12)],.012,'#c8955a',seg=4,l=0)
    for i,c in enumerate(('#1d1c22','#ffd21f','#e02b34')): f.brut(nappe(lambda u,v: (-.46-(i+u)*.13,2.28-.26*v-.02*np.sin((i+u)*2.2),.12+.03*np.sin((i+u)*2.2)),3,2,.006),c,MATTE)
def frites(f):
    p=A((.20,1.08,.40)); f.brut(tour([(.012,-.11),(.075,.07),(.062,.07)],9,c=tuple(p)),'#fffdf6',MATTE); f.brut(tour([(.058,.02),(.079,.07),(.07,.07)],9,c=tuple(p)),'#d8232f',MATTE)
    for i in range(7): a=i*2.4; r=.045*np.sqrt((i+.5)/7); f.part(box(tuple(p+A((np.cos(a)*r,.11+.012*(i%3),np.sin(a)*r))),(.011,.055,.011),.003,rot(np.sin(a)*.2,0,-np.cos(a)*.2)),'#ffd23f',MATTE,16,B=.3,centre=tuple(p),ombre=False)
    f.part(ell((0,1.462,.185),(.075,.026,.030)),'#8d8478',MATTE,40,h=.012,B=.3,centre=(0,1.46,.18))
def echarpe(f):
    for i in range(9): a=i/9*2*np.pi; f.brut(anneau((0,1.345,.01),.110,.036,seg=2,s2=5,arc=2*np.pi/9,a0=a),('#1d1c22','#ffd21f','#e02b34')[i%3],MATTE)
def toutes(): return {'fan':un_('fan','#f0bd96','#5a3a22','court','#2b3a55',casquette),'fan2':un_('fan2','#f3c5a0','#c98a3a','long','#7d5ba6',drapeau,g=.92),'fan3':un_('fan3','#8d5a3c','#1e1512','court','#3d4a5c',echarpe),'fan4':un_('fan4','#efb890','#b9b2a6',None,'#6a5a48',frites,bouche='sourire',g=1.25,bras=1)}
