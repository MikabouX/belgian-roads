from sculpt import *
def figure():
    f=Figure('gilles'); BR='#d9a548'; RG='#d8232f'; JN='#ffc928'; NR='#1e1b1e'; BL='#fffdf6'; OR='#eebb45'
    J=[((s*.10,.80,0),(s*.13,.46,.03),(s*.13,.10,.0),(s*.35,0,1)) for s in (-1,1)]
    perso(f,(0,.86,0),(0,1.26,-.01),(0,1.60,.03),.165,0,J,[((-.22,1.28,0),(-.40,1.08,.04),(-.33,.93,.24)),((.22,1.28,0),(.44,1.14,.10),(.46,1.28,.33))],haut=BR,bas=BR,soulier='#d8ae62',coiffure=None,bouche='sourire',q=1.1)
    ve=un(ell((0,1.07,.05),(.295,.29,.27)),ell((0,1.18,-.13),(.24,.22,.20)),k=.10); f.part(ve,BR,MATTE,900,B=1.,centre=(0,1.1,0))
    fr=lambda x0,x1: reg(lambda x,y,z: np.maximum(np.maximum(np.maximum(np.abs(x)-x1,x0-np.abs(x)),-z),np.maximum(y-1.33,.86-y)))
    f.part(peint(ve,fr(-1,.150),.007),NR,MATTE,300,h=.012,B=.9,centre=(0,1.1,.2))
    for x0,x1,c in ((.050,.066,JN),(.071,.095,RG),(.100,.116,JN),(.121,.143,RG)): f.part(peint(ve,fr(x0,x1),.013),c,MATTE,360,h=.009,B=.9,centre=(0,1.1,.2))
    for y in (1.02,1.10,1.18): f.part(sph((0,y,pose(ve,0,y,b=0)+.012),.019),OR,METAL,40,B=.4,centre=(0,y,.3))
    for s in (-1,1):                                                        # lions et couronnes de feutrine
        for x,y,r in ((.205,1.17,.036),(.225,1.09,.048),(.215,1.00,.040)): f.part(peint(ve,lambda P,q=A((s*x,y,pose(ve,s*x,y,b=-.3))),r=r: n_(P-q)-r,.010),RG if y<1.15 else JN,MATTE,60,h=.010,B=.4,centre=(s*x,y,.18))
        for y,z,c in ((.62,.085,RG),(.50,.085,JN),(.36,.075,RG)): f.part(ell((s*.135,y,z+.012),(.040,.045,.014)),c,MATTE,50,B=.4,centre=(s*.13,y,z))
        f.brut(tour([(.07,.14),(.105,.15),(.118,.19),(.112,.225),(.06,.235)],14,c=(s*.13,0,.0)),BL,MATTE); noeud(f,(s*.145,.115,.10),BL,.75)
    for i in range(18):                                                     # l'apertintaille : laine rouge et jaune, grelots
        a=i/18*2*np.pi; p=(np.cos(a)*.275,.845,np.sin(a)*.262+.03); f.part(sph(p,.050),RG if i%2 else JN,MATTE,40,B=.4,centre=p)
        if i%3==0: f.brut(tour([(.030,0),(.022,.03),(.008,.055)],7,c=(p[0]*1.06,.745,p[2]*1.06)),OR,METAL)
    co=[(.10,1.445),(.20,1.42),(.305,1.355),(.345,1.30),(.335,1.292),(.10,1.35)][::-1]; f.brut(tour(co,28,c=(0,0,.005)),BL,MATTE,lambda v,n,c: c*(.93+.07*np.sin(np.arctan2(v[:,0:1],v[:,2:3])*28)),sdf=cone((0,1.37,0),.05,.33,.12)); f.brut(tour([(.330,1.245),(.338,1.30),(.315,1.305)],28),OR,MATTE)
    for w,e in (((-.33,.93,.24),(-.40,1.08,.04)),((.46,1.28,.33),(.44,1.14,.10))): d=A(w)-A(e); f.brut(tour([(.045,-.05),(.085,-.045),(.092,.0),(.05,.012)],12,c=w,M=vers(d)),BL,MATTE)
    C=(0,1.60,.03); ba=moins(ell((0,1.60,.015),(.192,.205,.19)),ell((0,1.585,.19),(.128,.155,.16)),k=.02); f.part(ba,BL,MATTE,420,h=.013,B=.7,centre=C)
    noeud(f,(0,1.405,.215),BL,1.25); f.part(sph((0,1.315,.315),.034),OR,METAL,80,B=.4,centre=(0,1.31,.3))
    # le chapeau et ses plumes d'autruche
    f.brut(tour([(.185,1.70),(.172,1.80),(.176,2.10),(.0,2.12)],22,c=(0,0,.01)),BL,MATTE,sdf=cyl((0,1.9,0),.2,.17,.02)); f.part(inter(ell((0,1.72,.10),(.235,.115,.13)),plan((0,-1,0),-1.695),k=.01),BL,MATTE,160,B=.7,centre=(0,1.75,.1)); tige(f,[(np.cos(a)*.232,1.70+.115*np.sin(a),.135+.05*np.sin(a)) for a in np.linspace(.15,2.99,9)],.012,OR,METAL)
    for i in range(7): a=(i-3)*.27; f.part(ell((np.sin(a)*.07,1.90+.055*np.cos(a),.19),(.020,.055,.016),rot(0,0,-a)),OR,METAL,40,B=.4,centre=(0,1.9,.19))
    rnd=np.random.default_rng(4); pl=[ell((0,2.40,0),(.26,.27,.24))]
    for i in range(11):
        a=i/11*2*np.pi; k=1+.12*(i%2); d=A((np.cos(a),0,np.sin(a)))
        for r,y,q in ((.16,2.50+.06*(i%2),.155),(.31*k,2.56+.05*(i%2),.150),(.43*k,2.44,.135),(.48*k,2.28,.105),(.47*k,2.16,.070)): pl.append(sph(tuple(d*r+A((0,y,0))),q))
    pl.append(sph((0,2.66,0),.17)); f.part(onde(un(*pl,k=.05),lambda x,y,z: .016*np.sin(x*31+y*9)*np.sin(y*27)*np.sin(z*31+1)),'#ffffff',MATTE,2600,h=.020,B=1.6,centre=(0,2.4,0),teinte=lambda v,n,c: c*(.93+.07*np.clip(n[:,1:2]+.6,0,1)))
    # l'orange et le panier
    f.part(sph((.468,1.375,.415),.062),'#ff8a1f',PAINT,110,B=.4,centre=(.46,1.37,.41)); p=(-.40,.70,.27); f.brut(tour([(.0,-.13),(.105,-.13),(.15,.08),(.162,.085),(.160,.105),(.135,.10),(.12,.05),(.0,.045)],16,c=p),'#b5773b',MATTE,lambda v,n,c: c*(.85+.15*np.sign(np.sin(v[:,1:2]*110))),sdf=cyl(p,.12,.14,.02)); f.brut(anneau((p[0],p[1]+.09,p[2]),.145,.013,rot(np.pi/2),seg=12,s2=5,arc=np.pi),'#8f5a2a',MATTE)
    for x,z in ((-.05,-.04),(.06,-.02),(0,.06),(.01,-.0)): f.part(sph((p[0]+x,p[1]+.085+(.04 if x==.01 else 0),p[2]+z),.052),'#ff8a1f',PAINT,60,B=.4,centre=p)
    f.echelle((0,0),(0,0,0),1.24); f.bilan(); return f.cuire(force=.9)
