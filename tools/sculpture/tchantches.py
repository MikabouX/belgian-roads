from sculpt import *
def figure():
    f=Figure('tchantches'); BO='#e9b184'; BU='#3c56ab'; RG='#d42231'; NR='#1c1c22'; I=np.eye(3,dtype=F)
    for s in (-1,1):
        fut(f,(s*.155,.12,0),(s*.150,.86,0),.128,.150,14,9,lambda i,j: ('#26355e','#f4f4f0','#8b97b5')[0 if i%2 and j%2 else 1 if not i%2 and not j%2 else 2])
        so=un(ell((s*.165,.075,.08),(.105,.080,.185)),ell((s*.165,.10,-.03),(.095,.09,.10)),cap((s*.165,.10,.20),(s*.165,.15,.27),.05,.025),k=.05); f.part(inter(so,plan((0,-1,0),-.002),k=.01),'#d9ad68',MATTE,240,B=.8,centre=(s*.16,.08,.05))
    sa=un(cone((0,1.10,0),.38,.40,.25,.05),ell((0,1.38,0),(.30,.16,.21)),k=.08); f.part(onde(sa,lambda x,y,z: .012*np.sin(np.arctan2(x,z)*9)*np.clip(1.3-y,0,.5)*2),BU,MATTE,900,h=.018,B=1.2,centre=(0,1.1,0)); f.brut(anneau((0,.735,0),.395,.014,seg=26,s2=5),'#2b3f85',MATTE)
    for s,e,w in ((-1,(-.50,1.12,.06),(-.36,.96,.30)),(1,(.52,1.22,.10),(.62,1.52,.28))):
        h=(s*.28,1.42,0); f.part(un(cap(h,e,.105,.100),cap(e,w,.100,.095),k=.04),BU,MATTE,320,B=1.,centre=e); d=A(w)-A(e); d/=np.linalg.norm(d); f.part(un(ell(tuple(A(w)+d*.08),(.075,.085,.055),vers(d)),cap(tuple(A(w)+d*.06),tuple(A(w)+d*.10+A((-s*.075,.02,.02))),.028,.022),k=.02),BO,MATTE,180,B=.6,centre=w)
    # foulard rouge à pois
    fo=tor((0,1.555,.01),.175,.075); po=un(fo,cap((.02,1.50,.21),(-.05,1.22,.30),.055,.012),cap((.06,1.50,.21),(.17,1.26,.27),.050,.012),k=.03); f.part(po,RG,MATTE,600,h=.014,B=.9,centre=(0,1.5,.1))
    for i in range(9): a=(i-4)*.42; p=A((np.sin(a)*.245,1.555+.02*(-1)**i,.01+np.cos(a)*.245)); f.part(ell(tuple(p),(.017,.017,.010),rot(0,a)),'#ffffff',MATTE,30,B=.3,centre=tuple(p))
    for x,y,z in ((-.005,1.40,.292),(-.03,1.30,.315),(.105,1.40,.275),(.14,1.32,.290)): f.part(sph((x,y,z),.015),'#ffffff',MATTE,24,B=.3,centre=(x,y,z))
    C=(0,1.93,.01); visage(f,C,.315,I,BO,'#3d2718','court','rire',1.1); f.part(ell((0,1.915,.375),(.088,.080,.095)),'#d8332f',PAINT,170,B=.5,centre=(0,1.9,.37))
    for s in (-1,1): f.part(ell((s*.185,1.845,.235),(.062,.050,.030),rot(0,s*.65)),'#ee7d66',MATTE,70,B=.4,centre=(s*.18,1.84,.23))
    f.brut(tour([(.285,2.09),(.325,2.10),(.315,2.15),(.300,2.42),(.312,2.45),(.0,2.455)],26,M=None),NR,MATTE,sdf=cyl((0,2.27,0),.18,.31,.02)); f.brut(tour([(.318,2.13),(.324,2.14),(.317,2.20),(.311,2.20)],26),'#4a4a55',MATTE)
    tige(f,[(0,2.42,0),(0,3.66,0),(.02,3.76,0),(.075,3.79,0),(.10,3.74,0),(.085,3.68,0)],.017,'#c9ced6',METAL); f.bilan(); return f.cuire(force=.9)
