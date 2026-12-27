from auto import *
def figure():
    f=Auto('p_titine'); L=3.38; C='#f6efdc'
    larg=lambda z,y: tournee(1.34,L,.30,.10,.30,.98,.05,.5,2.2)(z,y)
    caisse=coque([(.04,.34),(.0,.60),(.06,.86),(.34,1.00),(1.2,1.03),(2.35,1.01),(2.86,.90),(3.22,.74),(3.36,.52),(3.30,.34)],larg,.16,3)
    cab=coque([(.10,.80),(.30,1.26),(.62,1.60),(1.05,1.73),(1.50,1.72),(1.98,1.52),(2.46,.95),(2.40,.80)],lambda z,y: .635-.26*np.maximum(0,y-.95)**1.25-.03*np.clip((z-1.6),0,1),.14,3)
    ailes=[]
    for q in (-1,1):
        for z,r,x in ((.62,.47,.62),(2.70,.48,.60)): ailes.append(ell((q*x,.44,-z),(.225,r*.93,r*1.10)))
    tout=un(un(caisse,cab,k=.05),*ailes,k=.07); tout=inter(tout,plan((0,-1,0),-.30),k=.04)
    # le toit ouvrant : une découpe dans le pavillon, d'où sort la tête du conducteur
    trou=box((0,1.80,-1.42),(.40,.22,.36),.08); vide=box((0,1.36,-1.42),(.42,.42,.40),.10); tout=moins(moins(tout,trou,k=.02),vide,k=.02)
    b=f.tole(tout,5200,passages=((.62,.62),(2.70,.62)),wr=.32,l=L,h=.017)
    f.p[-1]=f.p[-1][:5]+((lambda te: lambda v,n,c: np.where(((np.abs(v[:,0])<.44)&(v[:,1]<1.70)&(v[:,1]>.9)&(v[:,2]<-.98)&(v[:,2]>-1.86)&(((v[:,1]<1.62)&(n_(v-A((0,1.36,-1.42)))<.58))))[:,None],np.array([.22,.14,.11],F),te(v,n,c)))(f.p[-1][5]),)
    # capote crème roulée derrière l'ouverture, et bande crème du pavillon
    f.brut(tube([(-.40,1.765,-.98),(-.2,1.80,-.95),(.2,1.80,-.95),(.40,1.765,-.98)],[.060,.075,.075,.060],10,lisse=1),C,MATTE,sdf=chain([(-.4,1.76,-.98),(.4,1.76,-.98)],[.07,.07]))
    for x in (-.26,.26): f.brut(anneau((x,1.79,-.955),.079,.011,rot(0,0,np.pi/2),seg=12,s2=4),'#8a5a34',MATTE)
    f.trait(rond([(-.44,.96),(.44,.96),(.44,1.84),(-.44,1.84)],.10,3),'y',1,C,.055,.012,MATTE,ferme=True)
    # vitres
    for q in (-1,1):
        f.vitre([(.50,1.09),(1.17,1.09),(1.17,1.53),(.86,1.54),(.64,1.40)],'x',q,.09); f.vitre([(1.26,1.09),(2.20,1.09),(1.88,1.44),(1.62,1.54),(1.26,1.54)],'x',q,.08)
        f.trait([(1.215,1.56),(1.215,.98),(1.20,.52),(1.24,.44)],'x',q,'#2d3540',.012); f.trait([(1.24,.44),(2.08,.44),(2.20,.60),(2.27,.98),(2.24,1.06)],'x',q,'#2d3540',.012)
        f.trait([(.52,.99),(2.36,.985)],'x',q,CH,.022,.010,METAL)
        f.part(box((q*.66,.92,-1.42),(.022,.018,.075),.012),CH,METAL,40,B=.3,centre=(q*.66,.92,-1.42))
        for z in (.62,2.70): f.brut(tube([tuple(touche(b,[(z-.375*np.cos(a)*1.02,.32+.375*np.sin(a)*1.02)],'x',q)[0]+A((q*.004,0,0))) for a in np.linspace(.12,np.pi-.12,11)],.013,5),'#ffffff',PAINT)
    f.vitre([(-.42,1.13),(.42,1.13),(.33,1.46),(-.33,1.46)],'z',1,.08); f.vitre([(-.49,1.10),(.49,1.10),(.39,1.50),(-.39,1.50)],'z',-1,.08)
    for x in (-.20,.16): f.brut(tube([tuple(touche(b,[(x,1.07)],'z',-1)[0]+A((0,.0,-.02))),tuple(touche(b,[(x+.16,1.30)],'z',-1)[0]+A((0,0,-.018)))],.008,4),NO,MATTE)
    # capot : nervures, grille moustache, feux
    f.trait([(-.42,2.42),(-.26,3.0),(-.16,3.24)],'y',1,'#2d3540',.010); f.trait([(.42,2.42),(.26,3.0),(.16,3.24)],'y',1,'#2d3540',.010); f.trait([(0,2.44),(0,3.24)],'y',1,CH,.022,.010,METAL)
    f.trait([(-.36,.80),(-.18,.735),(0,.75),(.18,.735),(.36,.80)],'z',-1,CH,.030,.014,METAL)
    for i in range(3): f.trait([(-.20+.02*i,.645-.055*i),(.20-.02*i,.645-.055*i)],'z',-1,NO,.022,.006)
    for q in (-1,1):
        c=A((q*.47,.80,-3.10)); M=vers((q*.05,.06,-1)); f.brut(tour([(.0,-.17),(.085,-.13),(.140,-.03),(.152,.035),(.140,.055),(.122,.050)],18,c=c,M=M),'#ffffff',PAINT,sdf=sph(tuple(c),.13)); f.brut(tour([(.146,.030),(.157,.045),(.146,.062),(.124,.055)],18,c=c,M=M),CH,METAL); f.brut(tour([(.126,.045),(.09,.075),(.0,.092)],16,c=c,M=M),BL,GLOW)
        p=touche(b,[(q*.60,2.86)],'y',1)[0]; print('clignotant',p); f.part(ell(tuple(p+A((0,.012,0))),(.028,.024,.045)),OR,GLOW,40,B=.3,centre=tuple(p))
        c=A((q*.585,.70,-.10)); M=vers((q*.25,.10,1)); f.brut(tour([(.0,-.06),(.070,-.02),(.076,.028),(.064,.036)],14,c=c,M=M),CH,METAL); f.brut(tour([(.064,.032),(.045,.056),(.0,.066)],14,c=c,M=M),RO,GLOW); c=c+A((0,-.135,.012)); f.brut(tour([(.0,-.05),(.048,-.02),(.052,.022),(.044,.028)],12,c=c,M=M),CH,METAL); f.brut(tour([(.044,.026),(.03,.042),(.0,.048)],12,c=c,M=M),OR,GLOW)
        z=2.12; p=touche(b,[(z,1.10)],'x',q)[0]; f.brut(tube([tuple(p),tuple(p+A((q*.07,.05,-.02)))],.010,4),CH,METAL); f.brut(tour([(.0,-.035),(.055,-.025),(.074,.0),(.070,.012),(.0,.014)],14,c=p+A((q*.10,.075,-.02)),M=vers((q*.15,0,1))),CH,METAL)
    # pare-chocs tubulaires chromés, plaque, échappement
    for z,s,y in ((.075,1,.44),(-3.44,-1,.44)):
        f.brut(tube([(-.70,y,z-s*.20),(-.64,y,z-s*.05),(-.40,y,z),(.40,y,z),(.64,y,z-s*.05),(.70,y,z-s*.20)],.036,8,lisse=1),CH,METAL,sdf=chain([(-.66,y,z-s*.06),(-.4,y,z),(.4,y,z),(.66,y,z-s*.06)],[.04]*4))
        for x in (-.30,.30): f.brut(tube([(x,y-.085,z+s*.006),(x,y+.10,z+s*.006)],.022,6),CH,METAL)
    f.plaque(.60,w=.44); f.trait([(-.17,.70),(.17,.70)],'z',1,CH,.030,.030,METAL); f.brut(tube([(.30,.31,-.3),(.30,.31,.10)],.028,8),'#8d949e',METAL)
    f.trait([(-.44,.96),(-.38,.70),(-.33,.52),(.33,.52),(.38,.70),(.44,.96)],'z',1,'#2d3540',.010); p=touche(b,[(0,.80)],'z',1)[0]; print('logo',p); f.part(ell(tuple(p+A((0,0,.006))),(.055,.020,.022)),CH,METAL,40,B=.3,centre=tuple(p))
    # galerie et valises à l'arrière du toit
    # posée sur la pente du toit : on touche la tôle devant et derrière la valise pour connaître la pente
    ya,yb=[float(touche(b,[(0,z)],'y',1)[0][1]) for z in (.86,.56)]; te=np.arctan2(ya-yb,.30); M=rot(te); n=A((0,np.cos(te),np.sin(te))); base=A((0,(ya+yb)/2,-.71)); c=base+n*.108; v=lambda x,h,d: tuple(c+n*h+A((x,0,0))+A((0,-np.sin(te),np.cos(te)))*d); print('valise',ya,yb,te)
    f.part(box(tuple(c),(.33,.105,.17),.035,M),'#a9683a',MATTE,260,B=.8,centre=tuple(c))
    for x in (-.17,.17): f.part(box(v(x,0,0),(.022,.112,.178),.01,M),'#5f3b20',MATTE,70,B=.8,centre=tuple(c))
    f.brut(tube([v(-.06,.10,0),v(-.05,.145,0),v(.05,.145,0),v(.06,.10,0)],.011,5,lisse=1),'#5f3b20',MATTE)
    # sièges et volant, vus par l'ouverture
    for x in (-.24,.24): f.part(box((x,1.28,-1.10),(.17,.22,.05),.05,rot(-.15)),'#b5763d',MATTE,120,B=.7,centre=(x,1.28,-1.1))
    f.roues((.62,2.70),.655,.32,w=.19,jante=CH,style='flanc')
    f.bilan(); return f.cuire(force=.95)
