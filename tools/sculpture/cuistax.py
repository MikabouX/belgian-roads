from sculpt import *
BARAKI=False                                                            # vrai pour le cuistax du joueur : la famille baraki, sans le père (il est dans equipage.py)
def figure():
    f=Figure('p_cuistax'); W='#ffffff'; CR='#f6f1e6'; NOIR='#1c1c21'; CH='#dfe4ea'
    T=lambda pts,r=.034,c=W,m=PAINT,seg=7,l=1,sdf=True: f.brut(tube(pts,r,seg,lisse=l),c,m,sdf=chain(pts,[r*1.1]*len(pts),k=0) if sdf else None)
    # ---- roues pleines et gros pneus, comme à la digue ----
    for s in (-1,1):
        for z in (-.55,-2.60):
            M=rot(0,0,-np.pi/2*s); c=(s*.72,.39,z)
            f.brut(tour([(.268,-.062),(.318,-.085),(.365,-.062),(.390,-.022),(.390,.022),(.365,.062),(.318,.085),(.268,.062)],26,c=c,M=M),NOIR,MATTE,sdf=cyl(c,.08,.385,.03,M))
            f.brut(tour([(.0,-.03),(.272,-.05),(.272,.058),(.235,.046),(.110,.018),(.085,.040),(.062,.082),(.0,.088)],24,c=c,M=M),CR,MATTE); f.brut(tour([(.048,.078),(.048,.112),(.034,.124),(.0,.126)],10,c=c,M=M),CH,METAL)
            for i in range(5): a=i*2*np.pi/5; f.brut(tour([(.014,.0),(.014,.030),(.0,.034)],6,c=tuple(A(c)+M@A((np.cos(a)*.15,.024,np.sin(a)*.15))),M=M),CH,METAL)
            if z<-1:                                                       # garde-boue blancs à l'avant
                f.brut(nappe(lambda u,v,s=s,z=z: (s*.72+(v-.5)*.17,.39+.455*np.sin(.30+u*2.0),z-.455*np.cos(.30+u*2.0)*1.0),12,3,.018),W,PAINT)
    # ---- châssis en tubes ----
    for s in (-1,1):
        T([(s*.44,.44,-.20),(s*.44,.37,-.62),(s*.44,.35,-1.30),(s*.44,.35,-2.10),(s*.42,.42,-2.62),(s*.38,.72,-2.96),(s*.34,.96,-2.90)],.036,l=2)
        T([(s*.44,.40,-.45),(s*.60,.46,-.12),(s*.61,.80,-.08),(s*.60,1.04,-.40),(s*.60,.98,-.86),(s*.52,.68,-1.12),(s*.44,.37,-1.16)],.040,l=2)
        T([(s*.40,.62,-2.90),(s*.55,.62,-2.90)],.026,l=0,sdf=False)
    for y,z,x in ((.44,-.20,.44),(.92,-.105,.60),(.35,-1.30,.44),(.36,-1.98,.44),(.96,-2.90,.34),(.62,-2.90,.40)): T([(-x,y,z),(x,y,z)],.030,l=0)
    T([(-.66,.39,-.55),(.66,.39,-.55)],.026,CH,METAL,l=0,sdf=False); T([(-.66,.39,-2.60),(.66,.39,-2.60)],.026,CH,METAL,l=0,sdf=False)
    f.part(box((0,.80,-2.945),(.29,.115,.014),.012,rot(-.18)),W,MATTE,90,B=.7,centre=(0,.8,-2.94)); f.part(box((0,.80,-2.965),(.25,.030,.012),.010,rot(-.18)),W,PAINT,60,B=.7,centre=(0,.8,-2.96),ombre=False)
    # ---- sièges : deux grands derrière, un petit devant ----
    for x,y,z,k in ((-.31,.70,-.72,1.),(.31,.70,-.72,1.),(0,.70,-2.06,.82)):
        f.part(un(box((x,y,z),(.215*k,.045,.215*k),.04,rot(.06)),k=0),NOIR,MATTE,150,B=.8,centre=(x,y,z)); f.part(ell((x,y+.30*k,z+.250*k),(.190*k,.275*k,.040),rot(.20)),NOIR,MATTE,160,B=.9,centre=(x,y+.4,z+.2)); f.part(ell((x,y+.31*k,z+.285*k),(.222*k,.310*k,.042),rot(.20)),W,PAINT,240,B=.9,centre=(x,y+.4,z+.2)); T([(x,y-.03,z),(x,.37,z-.05)],.028,l=0,sdf=False)
    # ---- volant, colonne, pédaliers ----
    T([(-.31,.37,-2.02),(-.31,.72,-1.72),(-.31,1.07,-1.42)],.030,l=0); Mv=rot(.86); cv=(-.31,1.09,-1.405); f.brut(anneau(cv,.180,.022,Mv,seg=20,s2=6),NOIR,PAINT); f.brut(tour([(.052,-.02),(.052,.012),(.0,.020)],10,c=cv,M=Mv),NOIR,PAINT)
    for a in (.5,2.6,4.7): d=Mv@A((np.cos(a)*.17,0,np.sin(a)*.17)); f.brut(tube([cv,tuple(A(cv)+d)],.012,4,bouts=False),CH,METAL)
    for x in (-.31,.31):
        f.brut(tour([(.0,-.012),(.105,-.012),(.115,.0),(.105,.012),(.0,.012)],16,c=(x,.50,-1.74),M=rot(0,0,np.pi/2)),CH,METAL); T([(x,.50,-1.74),(x,.36,-1.70)],.024,l=0,sdf=False)
        for s,yy,zz in ((-1,.60,-1.80),(1,.40,-1.68)): f.brut(tube([(x+s*.02,.50,-1.74),(x+s*.05,yy,zz)],.013,4),CH,METAL); f.part(box((x+s*.10,yy,zz),(.050,.014,.036),.010),NOIR,MATTE,44,B=.4,centre=(x+s*.1,yy,zz),ombre=False)
    # ---- toit rayé à festons ----
    X0,X1,Z0,Z1=-.88,.88,.04,-1.78; Y=lambda x,z: 2.00+.045*(1-(x/.88)**2)+.010*np.sin((z-Z0)/(Z1-Z0)*np.pi)-.05*(z-Z0)/(Z1-Z0); N=9; w=(X1-X0)/N
    toit=reg(lambda x,y,z: np.maximum(np.maximum(np.abs(x)-.88,np.abs(z+.87)-.91),np.abs(y-Y(np.clip(x,-.88,.88),np.clip(z,Z1,Z0)))-.003)); f.sdf.append((toit,A((-1.6,1.4,-2.5)),A((1.6,2.9,.75))))
    for i in range(N):
        a=X0+i*w; c,m=((W,PAINT) if i%2==0 else (CR,MATTE)); f.brut(nappe(lambda u,v: (a+v*w,Y(a+v*w,Z0+u*(Z1-Z0)),Z0+u*(Z1-Z0)),7,3,.018),c,m)
        for z,q in ((Z0,1),(Z1,-1)): f.brut(nappe(lambda u,v: (a+u*w,Y(a+u*w,z)-v*(.095+.075*np.sin(np.pi*u)),z+q*(.012+.030*v)),7,3,.012),c,m)
    n2=11; w2=(Z1-Z0)/n2
    for s in (-1,1):
        for i in range(n2): a=Z0+i*w2; c,m=((W,PAINT) if i%2==0 else (CR,MATTE)); f.brut(nappe(lambda u,v: (s*(.88+.012+.030*v),Y(.88,a+u*w2)-v*(.095+.075*np.sin(np.pi*u)),a+u*w2),7,3,.012),c,m)
        T([(s*.60,.82,-.10),(s*.60,1.45,-.13),(s*.60,1.98,-.16)],.028,CR,MATTE,l=0); T([(s*.60,1.50,-.13),(s*.60,1.82,-.42),(s*.60,1.99,-.98)],.022,CR,MATTE,l=1,sdf=False)
    # ---- la famille ----
    PI=np.pi
    def jambes(x,ph,l=.105): return [((x+s*.085,.82,-.76),(x+s*l,.93+.05*s*ph,-1.24),(x+s*l,.555+.10*s*ph,-1.64+.03*s),(0,-.25-.1*s*ph,-1)) for s in (-1,1)]
    if BARAKI: famille(f,jambes)
    else:
        x=-.31; perso(f,(x,.84,-.72),(x,1.21,-.58),(x,1.565,-.63),.170,PI+.12,jambes(x,1),[((x+s*.185,1.23,-.60),(x+s*.255,1.00,-.90),(x+s*.165,1.06,-1.27)) for s in (-1,1)],peau='#efbb94',haut='#2f74c4',bas='#e9dcc0',soulier='#f4f1ea',cheveux='#4a2f1c',manches='courtes',bouche='rire',q=1.0)
        Mt=rot(0,PI+.12); C=(x,1.565,-.63); f.part(vue(un(inter(ell((0,.055,-.01),(.187,.190,.187)),plan((0,-1,.10),-.062),k=.01),inter(ell((0,.072,.16),(.125,.022,.135)),plan((0,0,-1),-.05)),k=.02),C,Mt),'#d9333f',MATTE,320,h=.013,B=.6,centre=C)      # casquette
        x=.31; perso(f,(x,.84,-.72),(x,1.20,-.58),(x,1.545,-.63),.165,PI-.30,jambes(x,-1),[((x+.175,1.22,-.60),(x+.40,1.26,-.76),(x+.52,1.56,-.86)),((x-.175,1.22,-.60),(x-.20,.98,-.84),(x-.09,.95,-1.10))],peau='#f3c5a0',haut='#e8505b',bas='#7d5ba6',soulier='#d9333f',cheveux='#c98a3a',coiffure='long',manches='courtes',bouche='rire',q=1.0)
        Mt=rot(0,PI-.30)@rot(-.16); C=(x,1.545,-.63); paille=lambda v,n,c: c*(.93+.07*np.sin(n_((v-A(C))@Mt*A((1,0,1)))*150)[:,None])
        f.brut(tour([(.0,.060),(.300,.072),(.308,.082),(.300,.092),(.178,.098),(.172,.150),(.150,.205),(.095,.232),(.0,.238)],26,c=C,M=Mt),'#ecd08a',MATTE,paille,sdf=vue(cyl((0,.08,0),.012,.30,.01),C,Mt)); f.brut(tour([(.182,.098),(.186,.104),(.180,.140),(.174,.142)],26,c=C,M=Mt),'#d9333f',MATTE)
        # l'enfant, assis devant, un moulinet à la main
        perso(f,(0,.80,-2.12),(0,1.065,-2.05),(0,1.375,-2.08),.158,PI,[((s*.07,.79,-2.12),(s*.085,.84,-2.44),(s*.085,.60,-2.72),(0,-.05,-1)) for s in (-1,1)],[((-.145,1.10,-2.00),(-.30,1.16,-2.10),(-.36,1.40,-2.18)),((.145,1.10,-2.00),(.27,1.00,-2.18),(.33,1.13,-2.38))],peau='#f6cba8',haut='#ffd23f',bas='#2a9d8f',soulier='#f4f1ea',cheveux='#8a5a2b',coiffure='epis',manches='courtes',bouche='rire',q=.9,g=.80)
    p=A((.335,1.175,-2.42)); h=p+A((.02,.40,-.02)); f.brut(tube([tuple(p-A((.01,.14,0))),tuple(h)],.011,5),CR,MATTE)
    for i,c in enumerate(('#e8505b','#ffd23f','#2f9be0','#3fae57')):
        a=i*PI/2+.3; u=A((np.cos(a),np.sin(a),0)); q=A((-np.sin(a),np.cos(a),0)); V=np.array([h+A((0,0,-.03)),h+u*.17+A((0,0,-.030)),h+u*.12+q*.095+A((0,0,-.075)),h+q*.035+A((0,0,-.055))],F); g=np.cross(V[1]-V[0],V[2]-V[0]); g/=np.linalg.norm(g); I=np.array([[0,1,2],[0,2,3]])
        for k in (1,-1): f.brut(orient(V,I,np.tile(g*k,(4,1)).astype(F)),c,MATTE)
    f.part(sph(tuple(h+A((0,0,-.055))),.024),'#ffffff',MATTE,40,h=.008,B=.3,centre=tuple(h),ombre=False)
    # ---- seau, pelle, trompe et fanion ----
    c=(.33,.52,-.02); f.brut(tour([(.0,-.10),(.078,-.10),(.108,.095),(.118,.095),(.118,.112),(.100,.112),(.094,.07),(.0,.06)],16,c=c),'#e02b34',MATTE,sdf=cyl(c,.1,.1,.02)); f.brut(anneau(tuple(A(c)+A((0,.10,0))),.105,.008,rot(PI/2),seg=14,s2=4,arc=PI,a0=0),'#f6f1e6',MATTE)
    f.brut(tube([(.35,.50,-.02),(.42,.86,.02)],.014,5),'#2f8fe0',MATTE); f.part(box((.435,.93,.03),(.052,.078,.013),.012,rot(0,0,-.19)),'#2f8fe0',MATTE,90,B=.4,centre=(.43,.93,.03))
    M=vers((-.25,.10,-1)); f.brut(tour([(.012,-.02),(.016,.10),(.030,.17),(.070,.215),(.064,.216),(.0,.15)],12,c=(-.63,1.06,-.72),M=M),'#f2c14e',METAL); f.part(sph((-.625,1.055,-.66),.052),NOIR,PAINT,90,h=.012,B=.4,centre=(-.62,1.05,-.66))
    f.brut(tube([(-.56,.50,-.06),(-.575,1.4,.03),(-.60,2.55,.12)],[.010,.009,.006],5,lisse=1),CR,MATTE)
    for i,c in enumerate((NOIR,'#ffd21f','#e02b34')): f.brut(nappe(lambda u,v: (-.60+.02*np.sin((i+u)*2.1)*1.6,2.55-.24*v*(1-(i+u)*.12)-.05*(i+u)/3-.012*np.sin((i+u)*2.1),.12+(i+u)*.135),4,3,.008),c,MATTE)
    # ---- feux ----
    for s in (-1,1):
        f.brut(tour([(.0,-.03),(.074,-.03),(.080,.016),(.064,.022)],12,c=(s*.52,.56,-.075),M=vers((0,0,1))),CH,METAL); f.part(ell((s*.52,.56,-.055),(.063,.063,.028)),'#ff2a2a',GLOW,60,h=.011,B=.4,centre=(s*.52,.56,-.05),ombre=False)
        f.brut(tour([(.0,-.10),(.050,-.09),(.082,-.02),(.086,.016),(.070,.020)],14,c=(s*.55,.64,-2.95),M=vers((0,0,-1))),CH,METAL); f.part(ell((s*.55,.64,-2.965),(.070,.070,.026)),'#fff3c4',GLOW,70,h=.012,B=.4,centre=(s*.55,.64,-2.96),ombre=False)
    f.bilan(); return f.cuire(force=.95)
def famille(f,jambes):
    """madame, chignon blond et training rose, et le petit, bonnet et écharpe comme papa"""
    from gens import tricot, bout
    PI=np.pi; x=.31; ROSE='#ee5fa7'; C=(x,1.55,-.63); R=.168; M=rot(0,PI-.30); L=lambda g: vue(g,C,M); J=jambes(x,-1)
    perso(f,(x,.84,-.72),(x,1.20,-.58),C,R,PI-.30,J,[((x+.18,1.22,-.60),(x+.40,1.24,-.76),(x+.50,1.56,-.86)),((x-.175,1.22,-.60),(x-.20,.98,-.84),(x-.09,.95,-1.10))],peau='#e9a981',haut=ROSE,bas=ROSE,soulier='#f7f7f4',cheveux='#6b4326',coiffure=None,bouche='rire',q=1.,g=1.18,gb=1.2)
    f.part(L(moins(un(ell((0,.05*R,-.05*R),(1.12*R,1.14*R,1.10*R)),k=0),reg(lambda X,y,z: np.maximum(np.maximum(y-.60*R,-(z+.05*R)),-(y+3*R))),k=.05*R)),'#8a5a34',MATTE,300,h=R*.06,B=R*2.5,centre=C)
    f.part(L(onde(un(ell((0,1.20*R,-.10*R),(.62*R,.42*R,.62*R)),ell((0,1.72*R,-.16*R),(.56*R,.50*R,.56*R)),ell((.30*R,2.0*R,-.05*R),(.20*R,.26*R,.18*R)),ell((-.34*R,1.95*R,-.30*R),(.18*R,.26*R,.18*R)),k=.10*R),lambda X,y,z: .035*R*np.sin(np.arctan2(X,z)*9+y/R*7))),'#f3d468',MATTE,520,h=R*.06,B=R*3.4,centre=C); f.brut(bouge(anneau((0,1.40*R,-.14*R),.50*R,.10*R,None,seg=16,s2=6),C,M),'#e02b8a',MATTE)
    for s in (-1,1): f.brut(bouge(anneau((s*1.10*R,-.55*R,.05*R),.27*R,.045*R,rot(0,0,PI/2),seg=14,s2=5),C,M),'#f2c14e',METAL); f.part(L(ell((s*.37*R,.27*R,.90*R),(.17*R,.075*R,.08*R))),'#3fa7e0',MATTE,40,h=R*.03,B=R*2,centre=C)
    for a,b,c,_ in J: s=1 if b[0]>x else -1; f.brut(tube([(b[0]+s*.078,b[1]+.03,b[2]+.16),(b[0]+s*.082,b[1],b[2]),(c[0]+s*.064,c[1]+.06,c[2]+.02)],.013,4,lisse=1),'#ffffff',MATTE)
    f.part(un(ell((x+.02,1.10,-.745),(.055,.09,.035)),k=0),'#ffffff',MATTE,60,B=.4,centre=(x,1.1,-.74)); f.brut(tube([(x-.07,1.31,-.70),(x,1.24,-.755),(x+.08,1.31,-.71)],.010,5,lisse=1),'#f2c14e',METAL)
    C=(0,1.375,-2.08); R=.160; E=[((s*.07,.79,-2.12),(s*.085,.84,-2.44),(s*.085,.60,-2.72),(0,-.05,-1)) for s in (-1,1)]
    perso(f,(0,.80,-2.12),(0,1.065,-2.05),C,R,PI,E,[((-.145,1.10,-2.00),(-.30,1.16,-2.10),(-.36,1.40,-2.18)),((.145,1.10,-2.00),(.27,1.00,-2.18),(.33,1.13,-2.38))],peau='#efb48c',haut='#2e4f9a',bas='#2e4f9a',soulier='#e8413a',cheveux='#4a3020',coiffure='epis',bouche='rire',q=.95,g=.90,gb=.95)
    M=rot(0,PI); cot=lambda X,y,z: .014*R*np.cos(np.arctan2(X,z)*24); B=rot(-.22); G=lambda g: vue(vue(g,(0,.24*R,.0),B),C,M)
    f.part(G(onde(inter(ell((0,.36*R,-.02*R),(1.12*R,.98*R,1.12*R)),plan((0,-1,0),-.44*R),k=.04*R),cot)),'#54565e',MATTE,420,h=R*.06,B=R*2.6,centre=C); f.brut(bouge(anneau((0,(.24+.52)*R,-.10*R),1.10*R,.15*R,B,seg=24,s2=7),C,M),'#6a6d77',MATTE); f.part(sph((0,C[1]+1.62*R,C[2]+.42*R),.055),'#d9282e',MATTE,90,B=.3,centre=(0,1.65,-2.0))
    tricot(f,(0,1.165,-2.055),.095,.040,rot(-.08)); bout(f,lambda t: (.05+.05*t,1.17+.03*np.sin(t*6),-1.95+.32*t),.09,5,0,.02)
    for a,b,c,_ in E: s=1 if b[0]>0 else -1; f.brut(tube([(b[0]+s*.060,b[1]+.02,b[2]+.16),(b[0]+s*.064,b[1],b[2]),(c[0]+s*.050,c[1]+.06,c[2]+.02)],.011,4,lisse=1),'#ffffff',MATTE)
