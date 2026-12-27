from sculpt import *
def figure():
    # D'après la vraie fontaine (rue de l'Étuve) : bronze patiné, proportions d'un petit enfant, hanche en avant, boucles, visage calme, niche de pierre à coquille et bassin. En costume, comme les jours de fête.
    f=Figure('manneken'); y0=.86; Y=lambda x,y,z: (x,y0+y,z); BZ='#84683f'; BZ2='#665235'; ROUGE='#b01c2e'; OR='#e6b84a'; BLANC='#f7f2e6'; PI='#d3cab8'
    def bronze(v,n,c):                                                  # clair sur les reliefs, vert-de-gris dans les creux et vers le bas
        g=np.clip(-n[:,1:2],0,1)*.34+np.clip(.55-(v[:,1:2]-y0),0,1)*.28; return c*(.95+.24*np.clip(n[:,1:2],-1,1)+.16*np.clip(n[:,2:3],0,1))*(1-g)+np.array([.24,.40,.33],F)*g
    pierre=lambda v,n,c: c*(.93+.07*np.sin(v[:,0:1]*23+v[:,1:2]*41)*np.sin(v[:,2:3]*29+v[:,1:2]*7))*np.where(v[:,1:2]<.12,np.array([.84,.92,.80],F),1.)
    # ---- la niche : mur creusé, coquille, pilastres, fronton ----
    cav=un(cyl((0,1.76,-.20),1.1,.52,.01),sph((0,2.86,-.20),.52)); mur=moins(box((0,1.82,-.50),(.80,1.82,.26),.02),cav,k=.015); f.part(mur,PI,MATTE,900,B=2.,centre=(0,1.7,-.5),teinte=lambda v,n,c: pierre(v,n,c)*np.where((np.hypot(v[:,0:1],np.maximum(0,v[:,1:2]-2.86))<.51)&(v[:,2:3]<-.26),.80,1.))
    rayons=[tube([(np.cos(a)*r*.52,2.86+np.sin(a)*r*.51,-.20-np.sqrt(max(0,1-r*r))*.515) for r in np.linspace(.12,.97,7)],[.012+.030*r for r in np.linspace(.12,.97,7)],6) for a in np.linspace(.12,np.pi-.12,9)]
    for r in rayons: f.brut(r,'#e6dfce',MATTE)
    f.part(sph((0,2.90,-.68),.075),'#e6dfce',MATTE,60,B=.5,centre=(0,2.7,-.6)); f.brut(anneau((0,2.86,-.232),.535,.034,rot(np.pi/2),seg=22,s2=6,arc=np.pi,a0=np.pi),'#e6dfce',MATTE)
    for s in (-1,1):
        f.brut(tour([(0,0),(.150,0),(.150,.16),(.118,.21),(.105,.26),(.100,1.6),(.090,3.26),(.112,3.30),(.140,3.42),(.158,3.50),(.158,3.62),(0,3.62)],16,c=(.70*s,.0,-.20)),'#e6dfce',MATTE,pierre)
        f.brut(tour([(0,0),(.07,0),(.05,.05),(.032,.10),(.075,.14),(.100,.20),(.105,.25),(.085,.32),(.045,.36),(0,.37)],14,c=(.76*s,3.73,-.42)),'#e6dfce',MATTE)
        f.brut(tube([(.60*s,3.75,-.40),(.52*s,3.93,-.40),(.36*s,3.99,-.40),(.25*s,3.91,-.40),(.29*s,3.81,-.40),(.37*s,3.84,-.40)],.050,8,lisse=2),'#e6dfce',MATTE)
    for y,h,x,z in ((3.65,.045,.88,.36),(3.715,.030,.92,.40)): f.part(box((0,y,-.44),(x,h,z),.012),'#e6dfce',MATTE,60,B=2.,centre=(0,y,-.4),teinte=pierre)
    M=rot(np.pi/2); f.brut(tour([(.0,-.10),(.20,-.10),(.21,.0),(.185,.05),(.15,.06),(0,.06)],20,c=(0,3.93,-.42),M=M),'#e6dfce',MATTE); f.brut(tour([(.125,.03),(.12,.07),(.07,.10),(0,.11)],18,c=(0,3.93,-.42),M=M),OR,METAL)
    # ---- le piédestal et le bassin ----
    f.brut(tour([(0,0),(.46,0),(.46,.10),(.40,.15),(.33,.22),(.31,.32),(.31,.56),(.34,.63),(.43,.69),(.45,.75),(.45,.80),(.41,.86),(0,.86)],28),PI,MATTE,pierre,sdf=un(cyl((0,.42,0),.42,.33,.02),cyl((0,.76,0),.09,.44,.02)))
    f.brut(tour([(0,0),(.30,0),(.28,.05),(.22,.10),(.30,.18),(.46,.27),(.55,.38),(.57,.46),(.52,.48),(.48,.44),(.44,.40)],28,c=(0,0,.86)),PI,MATTE,pierre); f.brut(tour([(0,0),(.46,0)],24,c=(0,.415,.86)),'#8fd0ea',GLASS)
    I0=f.ici()
    # ---- jambes et pieds nus : tout le poids à droite, l'autre genou plié ----
    J=[]
    for hip,kn,an,q in (((-.110,.90,.060),(-.128,.505,.085),(-.118,.115,.010),-.12),((.135,.89,.075),(.190,.515,.165),(.205,.120,.055),.42)):
        hip,kn,an=A(Y(*hip)),A(Y(*kn)),A(Y(*an)); mo=(kn+an)/2+A((0,.055,-.025)); R=rot(0,q,0); d=R@A((0,0,1)); pi=an+A((0,-.062,0))+d*.055
        J+=[cap(tuple(hip),tuple(kn),.142,.092),cap(tuple(kn),tuple(an),.080,.056),ell(tuple(mo),(.082,.125,.084)),ell(tuple(kn+A((0,.0,.028))),(.070,.070,.062)),ell(tuple(pi),(.066,.050,.125),R),ell(tuple(an+A((0,-.045,-.03))),(.052,.052,.052))]+[sph(tuple(pi+R@A((x,-.014,.108-.018*abs(i-.6)))),.0215-.002*i) for i,x in enumerate((-.040,-.014,.011,.033))]
    f.part(inter(un(*J,k=.035),plan((0,-1,0),-(y0+.001))),BZ,METAL,1700,h=.0125,B=1.2,centre=(0,y0+.45,.05),teinte=bronze)
    # ---- corps cambré : ventre en avant, épaules en arrière ----
    torse=un(ell(Y(.012,.95,.055),(.225,.165,.175)),ell(Y(.005,1.08,.090),(.208,.190,.178)),ell(Y(-.005,1.30,.005),(.215,.200,.160)),k=.09)
    chem=un(off(torse,.016),cone(Y(.015,.80,.062),.115,.300,.225,.02),k=.05); chem=onde(chem,lambda x,y,z: .010*np.sin(np.arctan2(x,z-.06)*17)*np.clip((y0+.92-y)/.2,0,1)); f.part(inter(chem,plan((0,1,0),y0+1.47),k=.01),BLANC,MATTE,800,B=1.,centre=Y(0,1.05,.05))
    hab=un(off(torse,.045),cone(Y(.012,.845,.045),.135,.345,.262,.03),k=.06); L_=lambda y: np.where(y>y0+1.12,.055+(y-(y0+1.12))*.42,.055+(y0+1.12-y)*.36); ouv=reg(lambda x,y,z: np.maximum(np.abs(x-.008)-L_(y),-z+.03)); hab2=inter(moins(hab,ouv,k=.012),plan((0,1,0),y0+1.475),k=.012)
    f.part(hab2,ROUGE,MATTE,1300,B=1.2,centre=Y(0,1.05,.0),teinte=lambda v,n,c: c*(1+.14*np.clip(n[:,1:2],-1,1)))
    for q in (-1,1): f.brut(tube([(x,y,pose(hab,x,y,b=0)+.002) for y in np.linspace(y0+.725,y0+1.44,15) for x in (.008+q*(float(L_(y))+.004),)],.0145,6,lisse=1),OR,METAL)
    f.part(peint(hab2,reg(lambda x,y,z: np.abs(y-(y0+.745))-.017),.014),OR,METAL,420,h=.011,B=1.,centre=Y(0,.75,.05))
    f.part(onde(un(ell(Y(0,1.445,.105),(.105,.045,.062)),ell(Y(0,1.375,.150),(.072,.050,.042)),k=.02),lambda x,y,z: .007*np.sin(x*95+y*20)),'#ffffff',MATTE,360,h=.008,B=.6,centre=Y(0,1.4,.12))
    # ---- bras : manche au coude, avant-bras et mains de bronze ----
    for sh,el,wr,ha,dg in (((-.215,1.390,-.035),(-.395,1.165,-.115),(-.285,.985,.055),(-.262,.955,.105),(.55,-.75,.35)),((.215,1.390,-.035),(.350,1.150,.060),(.150,.945,.250),(.100,.905,.290),(-.50,-.55,.45))):
        sh,el,wr,ha=[A(Y(*p)) for p in (sh,el,wr,ha)]; mi=el+(sh-el)*.10; f.part(cap(tuple(sh),tuple(mi),.092,.088),ROUGE,MATTE,300,B=.8,centre=tuple(el)); d=mi-sh; d/=np.linalg.norm(d); f.brut(anneau(tuple(mi+d*.055),.080,.019,vers(d),seg=16,s2=6),OR,METAL)
        w=wr-el; w/=np.linalg.norm(w); g=A(dg); g/=np.linalg.norm(g); s=np.cross(g,w); s=s/np.linalg.norm(s) if np.linalg.norm(s)>.05 else A((1,0,0)); doi=[cap(tuple(ha+s*u*.8),tuple(ha+s*u+g*(.082-.012*abs(k_-1.4))),.0185,.0150) for k_,u in enumerate((-.040,-.013,.014,.039))]
        f.part(un(cap(tuple(el),tuple(wr),.074,.050),ell(tuple(ha),(.054,.050,.048)),*doi,k=.018),BZ,METAL,620,h=.0095,B=.8,centre=tuple(wr),teinte=bronze)
    # ---- tête penchée : front bombé, joues pleines, petit nez, sourire fermé ----
    T=rot(.10,.16,-.07); O=A(Y(.010,1.745,.0)); W=lambda x,y,z: tuple(O+T@A((x,y,z)))
    f.part(cap(Y(0,1.42,-.030),W(0,-.10,-.02),.088,.090),BZ,METAL,160,B=.6,centre=Y(0,1.5,0),teinte=bronze)
    e=lambda x,y,z,a,b,c: ell(W(x,y,z),(a,b,c),T)
    tete=un(e(0,.045,-.018,.225,.215,.232),e(0,-.070,.062,.182,.150,.155),k=.06); tete=un(tete,e(.108,-.082,.122,.084,.078,.076),e(-.108,-.082,.122,.084,.078,.076),e(0,-.176,.140,.066,.046,.054),k=.03)
    for s in (-1,1): tete=moins(tete,e(.082*s,.010,.235,.050,.034,.040),k=.030)                       # orbites
    tete=un(tete,cap(W(0,.020,.205),W(0,-.040,.232),.017,.023),e(0,-.048,.236,.026,.021,.024),e(.022,-.053,.220,.015,.013,.014),e(-.022,-.053,.220,.015,.013,.014),k=.014)
    tete=un(tete,*[chain([W(s*.140,.046,.168),W(s*.090,.074,.203),W(s*.036,.074,.212)],[.010,.014,.010],k=.01) for s in (-1,1)],k=.018)
    tete=un(tete,*[e(s*.228,-.010,-.015,.026,.048,.038) for s in (-1,1)],k=.02)
    tete=un(tete,e(0,-.113,.205,.044,.0135,.022),e(0,-.137,.198,.036,.0145,.022),k=.008); tete=moins(tete,chain([W(-.058,-.106,.198),W(-.028,-.124,.226),W(.028,-.124,.226),W(.058,-.106,.198)],[.0060,.0075,.0075,.0060],k=.004),k=.006)
    f.part(tete,BZ,METAL,5200,h=.0065,agg=4,B=.6,centre=tuple(O),teinte=bronze)
    for s in (-1,1):
        oe=e(.082*s,.010,.186,.040,.031,.031); f.part(oe,'#8f7c55',METAL,220,h=.006,B=.3,centre=W(.082*s,.01,.19),teinte=bronze)
        px=W(.078*s,.008,.2155); f.part(sph(px,.0110),'#2b2215',PAINT,40,h=.004,B=.2,centre=px); f.part(chain([W(.120*s,.012,.190),W(.082*s,.036,.212),W(.046*s,.014,.206)],[.007,.0095,.007],k=.006),BZ2,METAL,80,h=.005,B=.3,centre=W(.08*s,.03,.2),teinte=bronze)
    zz=lambda x,y: pose(tete,*W(x,y,.2)[:2],b=0)+.0015
    f.brut(tube([(W(x,y,.2)[0],W(x,y,.2)[1],zz(x,y)) for x,y in ((-.062,-.104),(-.046,-.117),(-.024,-.124),(0,-.126),(.024,-.124),(.046,-.117),(.062,-.104))],[.004,.006,.0075,.008,.0075,.006,.004],6,lisse=1),'#2f2a1c',MATTE)
    # ---- les boucles, serrées, en désordre ----
    rnd=np.random.default_rng(7); bo=[]; g=np.pi*(3-5**.5)
    for i in range(120):
        y=1-2*(i+.5)/120; r=np.sqrt(1-y*y); a=i*g; d=A((np.cos(a)*r,y,np.sin(a)*r))
        if d[1]<-.55 or (d[2]>.28 and d[1]<.52) or (abs(d[0])>.80 and d[2]>-.12 and d[1]<.14): continue
        q=.034+rnd.random()*.014; bo.append(e(*(A((0,.045,-.018))+d*A((.232,.222,.238))),q*1.15,q,q))
    for i in range(9): a=-1.15+2.3*i/8; bo.append(e(np.sin(a)*.215,.178-.075*np.sin(a)**2+.010*(-1)**i,np.cos(a)*.200-.012,.038,.034,.034))
    for s in (-1,1):
        for y,z in ((.055,.080),(.0,-.075),(-.070,-.070),(-.125,-.095)): bo.append(e(s*(.222-.06*max(0,-y*4)),y,z,.036,.038,.036))
    ch=onde(un(e(0,.055,-.030,.226,.216,.226),*bo,k=.012),lambda x,y,z: .0035*np.sin(x*120)*np.sin(y*115)*np.sin(z*120)); ch=moins(ch,e(0,-.075,.205,.150,.205,.150),k=.012); f.part(ch,BZ2,METAL,3600,h=.0085,agg=4,B=.7,centre=tuple(O),teinte=bronze)
    # ---- le filet d'eau, jusque dans le bassin ----
    P=[(.030+.02*t,y0+.860+.42*t-1.72*t*t,.335+.50*t) for t in np.linspace(0,.985,15)]; f.brut(tube(P,[.0125+.010*i/14 for i in range(15)],7),'#cdeeff',GLASS); q=P[-1]
    for dx,dy,dz,r in ((.05,.05,.03,.026),(-.06,.04,.02,.023),(.02,.10,.05,.017),(-.03,.02,.08,.024),(.10,.09,.0,.014),(-.10,.10,.04,.013),(0,.01,0,.040)): f.part(sph((q[0]+dx,q[1]+dy,q[2]+dz),r),'#e2f6ff',GLASS,40,B=.3,centre=(q[0]+dx,q[1]+dy,q[2]+dz),ombre=False)
    f.echelle(I0,(0,y0,0),1.16)
    return f.cuire(force=.85)
