from sculpt import *
def figure():
    f=Figure('manneken'); y0=.86; BZ='#e2ae68'; BZ2='#9a6630'; ROUGE='#c41f30'; OR='#f2c14e'; BLANC='#fbf7ee'; hy=y0+1.42
    bronze=lambda v,n,c: c*(1+.16*np.clip(n[:,1:2],-1,1)+.10*np.clip(n[:,2:3],0,1))
    # ---- socle de pierre tourné, coquille et plaque ----
    pierre=lambda v,n,c: c*(.90+.10*np.clip((v[:,1:2])/.86,0,1))*(1+.05*np.sin(v[:,0:1]*31+v[:,1:2]*47)*np.sin(v[:,2:3]*37))*np.where((v[:,1:2]<.10),np.array([.86,.95,.80],F),1.)
    prof=[(0,0),(.80,0),(.80,.09),(.74,.13),(.72,.17),(.62,.20),(.565,.26),(.545,.34),(.545,.52),(.565,.60),(.60,.64),(.68,.67),(.70,.71),(.70,.78),(.665,.82),(.62,.86),(0,.86)]
    f.brut(tour(prof,36),'#d8d0bf',MATTE,pierre,sdf=un(cyl((0,.08,0),.08,.78,.02),cyl((0,.43,0),.43,.56,.02),cyl((0,.75,0),.11,.70,.03)))
    coq=ell((0,.42,.54),(.20,.17,.075)); f.part(onde(coq,lambda x,y,z: .014*np.sin(np.arctan2(x,y-.24)*20)*np.clip((np.hypot(x,y-.24)-.07)/.10,0,1)),'#e8e1d0',MATTE,700,h=.009,B=1.2,centre=(0,.42,.5))
    # ---- souliers, bas, culotte ----
    for s in (-1,1):
        so=un(ell((.165*s,y0+.075,.085),(.10,.082,.175)),ell((.165*s,y0+.085,-.03),(.085,.085,.09)),k=.05); so=inter(so,plan((0,-1,0),-(y0+.002)),k=.01); f.part(so,'#1c1a20',PAINT,320,B=1.,centre=(.165*s,y0,.05))
        f.part(box((.165*s,y0+.15,.135),(.055,.016,.042),.012,rot(.55)),OR,METAL,90,B=.6,centre=(.165*s,y0+.15,.13))
        f.part(cap((.165*s,y0+.11,-.005),(.160*s,y0+.37,.02),.072,.098),BLANC,MATTE,200,B=1.,centre=(.16*s,y0+.25,0))
        f.part(inter(cap((.160*s,y0+.375,.02),(.135*s,y0+.64,.0),.118,.17),plan((0,-1,0),-(y0+.372))),'#a01a2b',MATTE,220,B=1.,centre=(.15*s,y0+.5,0)); f.brut(anneau((.160*s,y0+.375,.02),.113,.018,seg=16,s2=6),OR,METAL)
    # ---- habit de velours rouge galonné ----
    torse=un(ell((0,y0+.87,.055),(.295,.30,.265)),ell((0,y0+1.08,-.03),(.265,.20,.21)),k=.12); jupe=cone((0,y0+.66,-.005),.155,.425,.285,.03); habit=un(torse,jupe,k=.07)
    bord_=lambda y: .085+np.where(y>y0+.86,(y-(y0+.86))*.30,np.clip(y0+.80-y,0,1)*.42)
    ouv=reg(lambda x,y,z: np.maximum(np.maximum(np.abs(x)-bord_(y),-z+.02),y-(y0+1.24))); habit2=moins(habit,ouv,k=.012)
    f.part(habit2,ROUGE,MATTE,1500,B=1.4,centre=(0,y0+.8,0),teinte=lambda v,n,c: c*(1+.12*np.clip(n[:,1:2],-1,1)))
    gil=reg(lambda x,y,z: np.maximum(np.maximum(np.abs(x)-bord_(y)-.03,-z),(y0+.655)-y-.10*np.abs(x))); f.part(inter(off(torse,-.012),gil,k=.01),'#f7ecd2',MATTE,420,B=1.2,centre=(0,y0+.9,.2))
    for q in (-1,1):
        L=[]
        for y in np.linspace(y0+.505,y0+1.165,15): x=q*(.085+((y-(y0+.86))*.30 if y>y0+.86 else max(0,y0+.80-y)*.42)); L.append((x,y,pose(habit,x,y,b=0)+.004))
        f.brut(tube(L,.0165,6,lisse=1),OR,METAL)
    bas=reg(lambda x,y,z: np.abs(y-(y0+.532))-.019); f.part(peint(habit2,bas,.017),OR,METAL,500,h=.011,B=1.2,centre=(0,y0+.55,0))
    for i in range(4): y=y0+.80+i*.085; f.part(sph((0,y,pose(torse,0,y,b=0)+.012),.022),OR,METAL,60,B=.4,centre=(0,y,.3))
    jab=un(ell((0,y0+1.165,.195),(.135,.055,.07)),ell((0,y0+1.085,.245),(.10,.055,.05)),ell((0,y0+1.005,.283),(.075,.055,.042)),k=.02); f.part(onde(jab,lambda x,y,z: .009*np.sin(x*85+y*18)),'#ffffff',MATTE,560,h=.0085,B=.8,centre=(0,y0+1.08,.2))
    # ---- bras : une main sur la hanche, l'autre devant ----
    for sh,el,wr,ha in (((-.235,y0+1.10,-.035),(-.475,y0+.90,-.10),(-.345,y0+.735,.055),(-.285,y0+.70,.10)),((.235,y0+1.10,-.035),(.43,y0+.88,.09),(.175,y0+.735,.275),(.095,y0+.70,.325))):
        f.part(un(cap(sh,el,.112,.10),cap(el,wr,.10,.088),k=.05),ROUGE,MATTE,480,B=1.,centre=el); d=A(wr)-A(el); d/=np.linalg.norm(d); M=vers(d)
        f.brut(tour([(.088,-.03),(.118,-.02),(.128,.045),(.10,.05)],16,c=wr,M=M),OR,METAL); den=cone(tuple(A(wr)+d*.068),.032,.10,.128,.012,M); f.part(den,'#ffffff',MATTE,200,B=.6,centre=wr)
        w=A(ha); f.part(un(ell(tuple(w+d*.035),(.066,.07,.06)),*[cap(tuple(w+d*.03+A((dx,0,0))),tuple(w+d*.105+A((dx*1.1,-.012,.012))),.022,.019) for dx in (-.042,-.014,.014,.042)],k=.018),BZ,METAL,420,B=.7,centre=ha,teinte=bronze)
    # ---- tête de bronze : joues rondes, nez en trompette, sourire de ket ----
    f.part(cap((0,y0+1.14,-.03),(0,hy-.2,-.0),.11,.125),BZ,METAL,160,B=.8,centre=(0,y0+1.2,0),teinte=bronze)
    crane=ell((0,hy,-.0),(.345,.345,.325)); tete=un(crane,ell((.175,hy-.115,.185),(.125,.11,.115)),ell((-.175,hy-.115,.185),(.125,.11,.115)),ell((0,hy-.245,.165),(.125,.085,.115)),k=.07)
    tete=un(tete,ell((0,hy-.045,.345),(.052,.046,.052)),ell((.350,hy-.03,.0),(.042,.078,.058)),ell((-.350,hy-.03,.0),(.042,.078,.058)),k=.025)
    bouche=reg(lambda x,y,z: np.maximum(np.maximum(np.hypot(x-.012,(y-(hy-.118))*1.0)-.112,(y-(hy-.135)-.10*x)),-z)); creux=moins(tete,inter(bouche,reg(lambda x,y,z: .285-z)),k=.012)
    f.part(tete,BZ,METAL,2600,h=.0135,B=.9,centre=(0,hy,0),teinte=lambda v,n,c: bronze(v,n,c)*(1+np.array([.16,.02,-.02],F)*np.exp(-(((np.abs(v[:,0:1])-.185)/.09)**2+((v[:,1:2]-(hy-.11))/.08)**2))*(v[:,2:3]>.1)))
    f.part(peint(tete,bouche,.007),'#4a1712',MATTE,260,h=.008,B=.6,centre=(0,hy-.15,.3)); dents=reg(lambda x,y,z: np.maximum(np.maximum(np.abs(x-.012)-.074,np.abs(y-(hy-.157)-.10*x)-.0165),-z)); f.part(peint(tete,dents,.009),'#fffaf0',MATTE,160,h=.007,B=.6,centre=(0,hy-.15,.3))
    for s in (-1,1):
        oe=ell((.128*s,hy+.022,.268),(.078,.092,.070)); f.part(oe,'#fffaf0',PAINT,260,B=.6,centre=(.128*s,hy,.27)); px,py=.128*s+.016,hy+.018
        f.part(peint(oe,reg(lambda x,y,z,a=px,b=py: np.maximum(np.hypot(x-a,(y-b)*.92)-.040,-z+.2)),.006),'#24140c',PAINT,150,h=.006,B=.4,centre=(px,py,.33)); f.part(sph((px+.016,py+.022,pose(oe,px+.016,py+.022,b=0)+.004),.0115),'#ffffff',GLOW,40,B=.3,centre=(px,py,.33))
        pa=peint(oe,reg(lambda x,y,z,s=s: (hy+.082)-y+.10*(x*s-.128)),.012); f.part(pa,BZ,METAL,160,h=.007,B=.4,centre=(.128*s,hy+.07,.3),teinte=bronze)
    for s,h_ in ((-1,.0),(1,.018)): f.part(chain([(.232*s,hy+.128+h_,.255),(.155*s,hy+.163+h_*1.5,.296),(.072*s,hy+.143+h_,.330)],[.016,.024,.018],k=.02),BZ2,METAL,130,h=.008,B=.5,centre=(.14*s,hy+.13,.3),teinte=bronze)
    lang=reg(lambda x,y,z: np.maximum(np.hypot(x-.012,(y-(hy-.262))*1.0)-.066,-z)); f.part(inter(peint(tete,lang,.010),off(bouche,-.008)),'#e2555c',MATTE,120,h=.007,B=.5,centre=(0,hy-.22,.3))
    # ---- boucles ----
    rnd=np.random.default_rng(5); bo=[]; g=np.pi*(3-5**.5)
    for i in range(46):
        y=1-2*(i+.5)/46; r=np.sqrt(1-y*y); a=i*g; d=A((np.cos(a)*r,y,np.sin(a)*r))
        if d[1]<-.45 or (d[2]>.30 and d[1]<.62) or (abs(d[0])>.80 and d[2]>-.05 and d[1]<.25): continue
        bo.append(ell(tuple(A((0,hy+.01,-.015))+d*A((.325,.315,.315))),(.086+rnd.random()*.02,)*3))
    for i in range(9):                                                  # frange et favoris en grosses boucles
        a=-1.28+2.56*i/8; bo.append(ell((np.sin(a)*.335,hy+.240-.095*abs(np.sin(a))**2+.012*(-1)**i,np.cos(a)*.300),(.074,.070,.066)))
    for s in (-1,1):
        for y,z,q in ((.075,.115,.070),(-.055,-.085,.080),(-.175,-.065,.078),(-.265,-.10,.070)): bo.append(sph((s*(.335-.10*max(0,-y-.1)),hy+y,z),q))
    f.part(un(*bo,k=.02),BZ2,METAL,2200,h=.013,B=.9,centre=(0,hy,0),teinte=bronze)
    # ---- tricorne noir, galon, plume et cocarde ----
    hb=hy+.222; T=rot(-.20,0,.08); C0=A((0,hb,-.045)); f.part(ell(tuple(C0+A((0,.10,0))),(.262,.185,.262)),'#20202c',MATTE,300,B=.8,centre=tuple(C0))
    def aile(u,v):
        a=v*2*np.pi; k=.5+.5*np.cos(3*(a-np.pi/2)); k=k**1.35; R_=.235+u*((.60*k+.375*(1-k))-.235); y=(.03+.29*(1-k)**1.1)*u**1.35-.012*k; p=np.array([np.cos(a)*R_,y,np.sin(a)*R_]); return T@p+C0
    f.brut(nappe(aile,7,73,.022),'#20202c',MATTE,sdf=ell(tuple(C0+A((0,.03,0))),(.45,.05,.45))); bord=[aile(1.,j/72) for j in range(73)]; f.brut(tube(bord,.0175,6,bouts=False),OR,METAL)
    a=np.pi/2+np.pi/3; p0=aile(.86,(a/(2*np.pi))%1); d=A((np.cos(a),.42,np.sin(a))); d/=np.linalg.norm(d); M=vers(d)
    for r,c,e in ((.082,'#1a1a1f',.012),(.056,'#ffd21f',.020),(.030,'#e0202c',.028)): f.brut(tour([(0,-.02),(r,-.02),(r,e*.6),(r*.8,e),(0,e)],16,c=tuple(p0+d*.012),M=M),c,PAINT)
    Q=[(.0,.03,.0),(-.03,.10,-.02),(-.06,.175,-.065),(-.08,.235,-.13),(-.09,.27,-.21),(-.09,.28,-.295),(-.08,.26,-.375),(-.065,.21,-.445),(-.05,.145,-.495),(-.04,.08,-.52)]; pl=[ell(tuple(p0+A(q)+A((.012*(-1)**i,.0,.0))),(.036+.030*np.sin(i/9*3.0+.1),.040+.040*np.sin(i/9*3.0+.1),.040+.040*np.sin(i/9*3.0+.1))) for i,q in enumerate(Q)]
    f.part(un(*pl,k=.022),'#ffffff',MATTE,760,h=.010,B=.9,centre=tuple(p0+A((0,.2,-.3))))
    # ---- le jet d'eau ----
    P=[(.035,y0+.655+.62*t-1.62*t*t,.37+1.02*t) for t in np.linspace(0,1.15,15)]; f.brut(tube(P,[.017+.013*i/14 for i in range(15)],7),'#bfe8ff',GLASS)
    for i,(dx,dy,dz,r) in enumerate(((.07,.06,.05,.034),(-.08,.05,.03,.030),(.02,.15,.07,.024),(-.03,.03,.12,.034),(.13,.12,.0,.022),(-.13,.14,.05,.019),(.0,.02,-.02,.050),(.05,.22,.02,.016),(-.05,.24,.0,.015))): f.part(sph((P[-1][0]+dx,P[-1][1]+dy,P[-1][2]+dz),r),'#d6f2ff',GLASS,50,B=.4,centre=(P[-1][0]+dx,P[-1][1]+dy,P[-1][2]+dz),ombre=False)
    return f.cuire(force=.92)
