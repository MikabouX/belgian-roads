"""Les voitures de la circulation, l'auto du pépé, la voiture de police, le break et la Roadstar."""
from auto import *
def ber(nom,l,w,belt,top,corps,cab,wz,wr=.34,sill=.30,ar='tall',jante='#c9ced6',style='etoile',nb=5,av=.10,arr=.06,k=.09,rentre=.24,barres=False,portes=2,n=2300,chapeau=None,gens=((-.36,'#b98d70','#2a2220'),),phare='amande',c='#ffffff',fic=None,cache=.055,custode=True,pli=.62,toit=None,jupe=None,rampe=True,aile=.050,benne=None,coffre=True):
    """une auto : corps et cabine en profils [distance depuis l'arrière, hauteur]"""
    f=fic or Auto(nom); lg=lambda z,y: tournee(w,l,av,arr,0,belt,.05,.5,3.)(z,y)-.026*np.exp(-((y-pli)/.085)**2)+.010*np.exp(-((y-pli-.17)/.05)**2); z0,z1,z2,z3=[c_[0] for c_ in cab]; hw=w/2-.075
    cb=coque([(z0,belt-.16),(z0,belt),(z1,top-.03),((z1*.7+z2*.3),top),((z1*.3+z2*.7),top),(z2,top-.03),(z3,belt),(z3,belt-.16)],lambda z,y: hw-rentre*np.maximum(0,y-belt)-.05*np.clip((z-(z2+z3)/2),0,1)-.03*np.clip((.5-z),0,1),.10,2)
    t=un(coque(corps,lg,k,2),cb,k=.035)
    for q in (-1,1): t=un(t,*[inter(tor((q*(w/2-.050),wr,-z),wr+.050,aile,rot(0,0,np.pi/2)),plan((0,-1,0),-.28),k=.02) for z in wz],k=.035)
    if benne: t=moins(t,box((0,belt+.25,-(benne[0]+benne[1])/2),(w/2-.10,.55,(benne[1]-benne[0])/2),.03),k=.02)
    t=moins(t,box((0,sill+.03,.12),(w,.012,.2),.004),k=.02); b=f.tole(t,n,passages=[(z,w/2-.11) for z in wz],wr=wr,l=l,h=.021)
    hy=lambda y,a,b_: a+(b_-a)*(y-belt)/(top-belt); yb,yt=belt+.035,top-.115; zp=(z1+z2)/2+.10; Z=lambda i,j,y: hy(y,i,j)
    for q in (-1,1):
        A_=[(Z(z0,z1,yb)+.20,yb),(zp-.035,yb),(zp-.035,yt),(Z(z0,z1,yt)+.13,yt)]
        if portes==4 or z1<.35 and custode and l>4: f.vitre(A_,'x',q,.05)
        else: f.vitre(A_,'x',q,.07)
        f.vitre([(zp+.035,yb),(Z(z3,z2,yb)-.30,yb),(Z(z3,z2,yt)-.13,yt),(zp+.035,yt)],'x',q,.05)
        f.trait([(zp,yb-.03),(zp,.52),(zp+.03,sill+.10)],'x',q,'#20242b',.011); f.trait([(zp+.03,sill+.10),(wz[1]-wr-.17,sill+.10),(Z(z3,z2,yb)-.16,.62),(Z(z3,z2,yb)-.14,yb-.04)],'x',q,'#20242b',.011)
        if portes==4: f.trait([(zp,sill+.10),(wz[0]+wr+.20,sill+.10),(wz[0]+wr*.75,.74),(max(z0+.25,wz[0]+.12),yb-.03)],'x',q,'#20242b',.011)
        for z in ((zp+.16,zp-.62) if portes==4 else (zp+.16,)): p=touche(b,[(z,belt-.10)],'x',q)[0]; f.part(box(tuple(p+A((q*.010,0,0))),(.016,.016,.075),.012),CH,METAL,36,B=.3,centre=tuple(p))
        f.trait([(wz[0]+wr+.10,sill+.045),(wz[1]-wr-.10,sill+.045)],'x',q,NO,.075,.008)
        p=touche(b,[(Z(z3,z2,yb)-.22,yb+.03)],'x',q)[0]; f.part(un(ell(tuple(p+A((q*.10,.035,.0))),(.085,.062,.050)),cap(tuple(p),tuple(p+A((q*.07,.02,0))),.02,.02),k=.02),c,PAINT,90,B=.4,centre=tuple(p)); f.brut(pose2(ell(tuple(p+A((q*.10,.035,.0))),(.085,.062,.050)),cercle(p[0]+q*.10,p[1]+.035,.06,10,.042),'z',1,.004,1),VI,GLASS)
    wb,wt=hw-rentre*(yb-belt)-.13,hw-rentre*(yt-belt)-.10; f.vitre([(-wb,yb+.02),(wb,yb+.02),(wt,yt+.02),(-wt,yt+.02)],'z',1,.07); f.vitre([(-wb-.02,yb+.02),(wb+.02,yb+.02),(wt+.02,yt+.02),(-wt-.02,yt+.02)],'z',-1,.07)
    for x,pe,ch in gens: devant(f,x,(yb+yt)/2-.03,pe,ch,chapeau,x==gens[0][0])
    for x,pe,ch in gens: ombre_tete(f,x,(yb+yt)/2-.02,.95,pe,ch,chapeau=chapeau)
    if not gens or len(gens)<2: ombre_a(f,.36,(yb+yt)/2-.04)
    # hayon ou coffre, pare-chocs, plaque
    yh=yb-.02 if ar=='tall' else belt-.34
    f.trait([(-w/2+.26,yh),(-w/2+.27,sill+.32),(-w/2+.36,sill+.24),(w/2-.36,sill+.24),(w/2-.27,sill+.32),(w/2-.26,yh)],'z',1,'#20242b',.011)
    f.peau(rond([(-w/2+.10,sill+.02),(w/2-.10,sill+.02),(w/2-.08,sill+.19),(-w/2+.08,sill+.19)],.05),'z',1,NO,MATTE,.014,3); f.peau(rond([(-w/2+.12,sill+.02),(w/2-.12,sill+.02),(w/2-.12,sill+.17),(-w/2+.12,sill+.17)],.05),'z',-1,NO,MATTE,.014,3)
    f.plaque(sill+.33 if ar!='line' else sill+.28); yl=belt-.23
    for q in (-1,1):
        F_=lambda c_,col=RO,m=GLOW,e=.012: (f.trait(c_,'z',1,NO,.026,.008,ferme=True),f.peau(c_,'z',1,'#8e0f0c' if col==RO else '#a85a08',GLASS,e,2),f.peau(c_.mean(0)+(c_-c_.mean(0))*.74,'z',1,col,m,e+.004,2))
        if ar=='tall': x=q*(w/2-.165); F_(rect(x,yl+.03,.13,.40,.045)); f.peau(rect(x,yl+.03,.10,.075,.02),'z',1,'#fff3e2',GLOW,.018,1); f.peau(rect(x,yl-.07,.10,.075,.02),'z',1,OR,GLOW,.018,1)
        elif ar=='bar': x=q*(w/2-.30); F_(rect(x,yl,.40,.135,.04)); f.peau(rect(x-q*.12,yl,.09,.10,.02),'z',1,'#fff3e2',GLOW,.018,1); f.peau(rect(x+q*.13,yl,.08,.10,.02),'z',1,OR,GLOW,.018,1)
        elif ar=='round':
            for i,(x,col) in enumerate(((q*(w/2-.20),RO),(q*(w/2-.40),OR))): F_(cercle(x,yl,.085,14),col); f.trait(cercle(x,yl,.095,14),'z',1,CH,.022,.020,METAL,ferme=True)
        elif ar=='line' and q>0: F_(rond([(-w/2+.13,yl+.03),(w/2-.13,yl+.03),(w/2-.12,yl+.12),(-w/2+.12,yl+.12)],.03)); [f.peau(rect(s*(w/2-.24),yl+.075,.16,.05,.02),'z',1,OR,GLOW,.019,1) for s in (-1,1)]
        yp=belt-.30 if phare!='bas' else belt-.27
        if phare=='rond': c_=cercle(q*(w/2-.26),yp+.02,.125,16); f.trait(c_,'z',-1,CH,.038,.014,METAL,ferme=True); f.peau(c_,'z',-1,'#c9d6e2',GLASS,.012,2); f.peau(cercle(q*(w/2-.26),yp+.02,.075,12),'z',-1,BL,GLOW,.018,1)
        else:
            c_=rond([(q*(w/2-.52),yp-.05),(q*(w/2-.13),yp-.050),(q*(w/2-.09),yp+.095),(q*(w/2-.47),yp+.045)],.04); f.trait(c_,'z',-1,NO,.026,.008,ferme=True); f.peau(c_,'z',-1,'#5b6673',GLASS,.012,2)
            for k,rr in ((.24,.050),(.38,.040)): f.peau(cercle(q*(w/2-k),yp+.012,rr,10),'z',-1,BL,GLOW,.018,1)
            f.trait([(q*(w/2-.50),yp-.035),(q*(w/2-.15),yp-.036)],'z',-1,'#ffffff',.018,.018,GLOW)
        f.peau(rect(q*(w/2-.24),sill+.10,.15,.055,.025),'z',-1,'#c9d6e2',GLASS,.022,1); f.peau(rect(q*(w/2-.20),sill+.10,.17,.035,.012,1),'z',1,'#c2201a',GLASS,.018,1)
    f.peau(rond([(-.34,belt-.36),(.34,belt-.36),(.37,belt-.25),(-.37,belt-.25)],.03),'z',-1,NO,MATTE,.010,2)
    for i in range(2): f.trait([(-.33,belt-.325+.045*i),(.33,belt-.325+.045*i)],'z',-1,CH,.012,.014,METAL)
    f.trait([(-w*.33,z3+.12),(-w*.27,l-.42)],'y',1,'#20242b',.009); f.trait([(w*.33,z3+.12),(w*.27,l-.42)],'y',1,'#20242b',.009)
    if barres:
        for q in (-1,1): f.brut(tube([(q*(hw-.20),top-.02,-z1-.12),(q*(hw-.20),top+.055,-z1-.22),(q*(hw-.20),top+.055,-z2+.12),(q*(hw-.20),top-.02,-z2+.02)],.020,5,lisse=1),CH,METAL)
    finitions(f,b,w,l,belt,top,sill,yb,yt,wb,wt,ar,wz,wr,z0,z1,z2,jupe,rampe)
    f.brut(tube([(w*.28,sill-.02,-.3),(w*.28,sill-.02,.05)],.030,7),'#8d949e',METAL); f.roues(wz,w/2-.115,wr,w=.21,jante=jante,style=style,n=nb,seg=16); f.larg=w; return f
def devant(f,x,y,pe,ch,chapeau=None,volant=False):
    so=lambda h,k=.50: '#%02x%02x%02x'%tuple(int(255*min(1,v*k+b)) for v,b in zip(rgb(h),(.02,.05,.08)))      # assombri par la vitre
    pe,ch=so(pe,.58),so(ch); chapeau=chapeau and so(chapeau)
    P=lambda c_,co,e: f.peau(c_,'z',-1,co,GLASS,e,1)
    P(rond([(x-.24,y-.20),(x+.24,y-.20),(x+.20,y-.10),(x-.20,y-.10)],.05,2),'#4a3b46',.010); P(cercle(x,y+.045,.105,14,.125),ch,.0115); P(cercle(x,y+.020,.090,14,.108),pe,.013)
    for q in (-1,1): P(cercle(x+q*.035,y+.035,.013,6,.019),'#1a1310',.015)
    P(rect(x,y-.035,.07,.018,.008,1),'#7a2f28',.015)
    if chapeau: P(rect(x,y+.115,.30,.035,.015,1),chapeau,.0165); P(rect(x,y+.165,.18,.09,.03,1),chapeau,.0165)
    if volant: f.trait(cercle(x,y-.16,.125,14,.075),'z',-1,'#0f1216',.026,.017,GLASS,ferme=True)
def finitions(f,b,w,l,belt,top,sill,yb,yt,wb,wt,ar,wz,wr,z0,z1,z2,jupe,rampe):
    """essuie-glace, troisième feu, becquet, antenne, logo rond sans marque, bas de caisse"""
    if ar in ('tall','line') and l<4.45 and z1<1.:
        f.trait([(.02,yb+.02),(.10,yb+.06),(.34,yb+.10)],'z',1,'#15171b',.020,.016); f.peau(cercle(.02,yb+.015,.030,8),'z',1,'#15171b',MATTE,.020,1)
        if rampe: f.part(box((0,top-.050,-(z1-.045)),(w*.31,.020,.11),.018,rot(.16)),'#ffffff',PAINT,110,h=.016,B=1.,centre=(0,top-.05,-z1)); f.peau(rect(0,yt+.045,.30,.022,.008,1),'z',1,RO,GLOW,.016,1)
    else: f.peau(rect(0,yt+.005,.26,.022,.008,1),'z',1,RO,GLOW,.016,1)
    f.part(ell((0,top+.012,-(z1+.34)),(.017,.050,.080),rot(-.35)),'#15171b',MATTE,36,h=.012,B=.3,centre=(0,top+.03,-z1-.34))
    f.peau(cercle(0,belt-.115,.040,12),'z',1,CH,METAL,.014,1)
    if jupe:
        for q in (-1,1):
            f.trait([(wz[0]+wr+.12,sill+.085),(wz[1]-wr-.12,sill+.085)],'x',q,jupe,.13,.012)
            for z in wz: a=np.linspace(.12,np.pi-.12,12); f.trait([(z+np.cos(x)*(wr+.115),wr+np.sin(x)*(wr+.115)) for x in a],'x',q,jupe,.085,.012,pas=1.)
def ombre_a(f,x,y): f.peau(rond([(x-.16,y-.14),(x+.16,y-.14),(x+.14,y+.0),(x-.14,y+.0)],.05,2),'z',1,'#38475a',MATTE,.010,1); f.peau(rect(x,y+.055,.17,.10,.03,2),'z',1,'#38475a',MATTE,.011,1)
C0=[(.02,.30),(0,.55),(.03,.90),(.16,.95),(2.65,.95),(3.3,.82),(3.58,.60),(3.60,.40),(3.54,.30)]
C1=[(.02,.30),(0,.58),(.05,.86),(.2,.94),(1.0,.94),(3.2,.92),(4.0,.78),(4.33,.58),(4.35,.40),(4.28,.30)]
C2=[(.02,.30),(0,.55),(.03,.90),(.16,.95),(3.2,.95),(3.95,.80),(4.28,.60),(4.30,.40),(4.22,.30)]
C3=[(.02,.42),(0,.70),(.04,1.06),(.18,1.12),(3.0,1.12),(3.8,.98),(4.08,.76),(4.10,.50),(4.02,.42)]
CS=[(.02,.24),(0,.50),(.05,.78),(.2,.84),(1.0,.84),(3.2,.80),(4.1,.66),(4.48,.48),(4.50,.32),(4.44,.24)]
CP=[(.02,.32),(0,.60),(.06,.90),(.2,.96),(2.4,.96),(3.2,.90),(3.44,.78),(3.50,.45),(3.44,.32)]
fini=lambda f: (f.bilan(),f.cuire(force=.9))[1]
def car0(): return fini(ber('car0',3.6,1.78,.95,1.50,C0,((.06,0),(.32,0),(1.95,0),(2.74,0)),(.72,2.82),ar='tall',nb=5,phare='rond',av=.16,arr=.09,k=.13))
def car1(): return fini(ber('car1',4.35,1.86,.92,1.42,C1,((.72,0),(1.26,0),(2.48,0),(3.34,0)),(.82,3.5),ar='bar',portes=4,nb=6,gens=((-.36,'#b98d70','#6b4326'),(.36,'#b98d70','#c9a45a'))))
def car2(f=None): return ber('car2',4.3,1.86,.95,1.48,C2,((.05,0),(.27,0),(2.45,0),(3.22,0)),(.8,3.45),ar='tall',portes=4,barres=True,nb=5,style='etoile',fic=f)
def car3(): return fini(ber('car3',4.1,1.94,1.12,1.72,C3,((.10,0),(.40,0),(2.3,0),(3.04,0)),(.8,3.28),wr=.40,sill=.42,ar='line',portes=4,barres=True,nb=5,jupe='#22252b',gens=((-.38,'#b98d70','#3a2a20'),(.36,'#b98d70','#a5642c'))))
def flot(f,x,y,z,h,col,mat=MATTE,n=120,r=.03,M=None): f.part(box((x,y,z),h,r,M),col,mat,n,h=.02,B=max(h)*1.6+.2,centre=(x,y,z))
C4=[(.02,.32),(0,.60),(.03,.98),(.16,1.03),(3.2,1.03),(3.95,.86),(4.33,.62),(4.35,.42),(4.27,.32)]
C5=[(.02,.30),(0,.55),(.03,.88),(.16,.93),(2.35,.93),(3.0,.82),(3.28,.62),(3.30,.40),(3.24,.30)]
C7=[(.02,.40),(0,.66),(.03,.96),(.12,1.0),(3.1,1.0),(3.95,.88),(4.27,.68),(4.30,.46),(4.22,.40)]
def car4():
    """le monospace des départs en vacances : coffre de toit, enfants derrière"""
    f=ber('car4',4.35,1.90,1.03,1.70,C4,((.06,0),(.24,0),(2.75,0),(3.62,0)),(.78,3.45),wr=.35,ar='tall',portes=4,barres=True,nb=6,style='fin',gens=((-.40,'#b98d70','#3a2a20'),(.40,'#b98d70','#8a4a26')),pli=.66)
    for x,ch in ((-.13,'#c9a45a'),(.15,'#5a3422')): ombre_tete(f,x,1.24,.66,'#c79a7c',ch)
    co=box((-.05,1.93,-1.55),(.40,.135,.92),.12); co=moins(co,box((-.05,1.905,-1.55),(.6,.006,1.1),.004),k=.02); f.part(co,'#363d49',METAL,420,h=.02,B=1.2,centre=(-.05,1.93,-1.55)); f.peau(rect(-.05,1.96,.30,.05,.02,1),'z',1,'#c9ced6',METAL,.01,1,f=co)
    for z in (-.95,-2.15): f.brut(tube([(-.72,1.775,z),(.72,1.775,z)],.020,5),CH,METAL)
    return fini(f)
def car5():
    """la petite ronde, toit blanc et bandes"""
    f=ber('car5',3.30,1.64,.93,1.45,C5,((.10,0),(.34,0),(1.75,0),(2.25,0)),(.62,2.58),wr=.32,ar='round',phare='rond',jante='#eceff2',nb=8,style='fin',av=.14,arr=.10,k=.12,rentre=.20,gens=((-.31,'#b98d70','#a5642c'),),pli=.60,rampe=False)
    f.peau(rond([(-.47,.42),(.47,.42),(.48,1.66),(-.48,1.66)],.12),'y',1,'#f3f0e6',METAL,.010,4)
    for q in (-1,1): f.trait([(q*.24,2.35),(q*.21,3.08)],'y',1,'#f3f0e6',.12,.010,METAL); f.trait([(q*.22,.03),(q*.22,.32)],'y',1,'#f3f0e6',.0,.0) if 0 else None
    f.trait([(.10,.875),(3.05,.80)],'x',-1,CH,.020,.012,METAL); f.trait([(.10,.875),(3.05,.80)],'x',1,CH,.020,.012,METAL); return fini(f)
def car6():
    """le cabriolet : deux têtes au vent"""
    f=Auto('car6'); g=roadstar(True); greffe(f,g,S=1.10); f.f=lambda P: g.f(P/F(1.10))*F(1.10)
    for x,pe,ch,co,ha in ((-.34,'#e0ad86','#3a2a20','court','#2f6fb0'),(.34,'#eab78f','#b5562a','long','#d8432f')):
        f.part(un(ell((x,.93,-1.24),(.215,.24,.15)),ell((x,1.05,-1.24),(.24,.085,.13)),k=.05),ha,MATTE,190,h=.03,B=.7,centre=(x,.95,-1.24)); f.part(cap((x,1.10,-1.24),(x,1.24,-1.25),.055,.055),pe,MATTE,40,h=.025,B=.4,centre=(x,1.2,-1.25)); f.tete(x,1.335,-1.27,pe,.135,ch,n=.8,coiffure=co)
    # l'écharpe qui flotte
    f.brut(nappe(lambda u,v: (.34+.05*np.sin(u*7)+(v-.5)*.10,1.17+.10*u+.05*np.sin(u*8+1),-1.12+.62*u),9,3,.012),'#ffd23f',MATTE); f.brut(anneau((.34,1.175,-1.245),.075,.028,rot(.15),seg=12,s2=6),'#ffd23f',MATTE); return fini(f)
def car7():
    """la camionnette à plateau du maraîcher : cageots de poireaux et de chicons, échelle"""
    f=ber('car7',4.30,1.86,1.0,1.60,C7,((2.02,0),(2.16,0),(2.85,0),(3.42,0)),(.86,3.46),wr=.37,sill=.40,ar='line',portes=2,nb=6,style='tole',jante='#dfe4ea',gens=((-.38,'#a5785c','#5a5048'),),chapeau='#3c5a7a',benne=(.10,1.92),jupe='#22252b',rampe=False,pli=.70)
    R=np.random.default_rng(3)
    for x,z,c in ((-.42,-.45,'p'),(.42,-.45,'c'),(-.42,-1.15,'t'),(.42,-1.15,'p')):
        for y in (.80,.93): 
            for q in (-1,1): flot(f,x,y,z+q*.29,(.36,.045,.012),'#c99a5b',n=24,r=.008); flot(f,x+q*.36,y,z,(.012,.045,.29),'#b5854a',n=24,r=.008)
        flot(f,x,.86,z,(.33,.07,.26),'#5a4028',n=30,r=.02)
        for i in range(9 if c!='t' else 14):
            a,b=R.random()*.52-.26,R.random()*.40-.20
            if c=='p': f.brut(tube([(x+a,.95,z-.24),(x+a,1.0+.03*(i%3),z+.02)],.030,6),'#f2f3e4',MATTE); f.brut(tube([(x+a,1.0+.03*(i%3),z+.02),(x+a+.03,1.08+.03*(i%3),z+.22),(x+a+.05,1.06+.05*(i%2),z+.40)],[.032,.045,.012],5),'#4f9a45' if i%2 else '#3c7f3d',MATTE)
            elif c=='c': f.brut(bouge(tour([(0,-.10),(.035,-.08),(.046,.0),(.030,.08),(0,.12)],8,M=rot(1.2,R.random()*3)),(x+a,1.0+.02*(i%3),z+b)),'#f6efc4',MATTE)
            else: f.part(sph((x+a,1.0+.03*(i%3),z+b),.058),'#e2402c',MATTE,24,h=.03,B=.2,centre=(x+a,1.0,z+b))
    for z in (-.12,-1.86): f.brut(tube([(-.84,1.0,z),(-.84,1.68,z),(.84,1.68,z),(.84,1.0,z)],.024,5),'#23262c',METAL)
    for x in (.46,.74): f.brut(tube([(x,1.73,.12),(x,1.73,-3.15)],.022,5),'#d9dde2',METAL)
    for i in range(10): f.brut(tube([(.46,1.73,-.02-i*.33),(.74,1.73,-.02-i*.33)],.014,4),'#d9dde2',METAL)
    return fini(f)
def speeder():
    f=ber('speeder',4.5,1.94,.82,1.24,CS,((.56,0),(1.32,0),(2.3,0),(3.34,0)),(.86,3.62),wr=.36,sill=.24,ar='line',jante='#7d8590',nb=7,style='fin',phare='bas',k=.08,rentre=.34,av=.14)
    f.part(un(box((0,1.045,-.20),(.86,.020,.15),.018,rot(-.10)),*[box((q*.60,.94,-.24),(.022,.12,.07),.015) for q in (-1,1)],*[box((q*.86,1.03,-.19),(.016,.055,.16),.014) for q in (-1,1)],k=.02),'#17191e',MATTE,420,h=.014,B=1.1,centre=(0,1,-.2))
    for q in (-1,1): f.brut(tour([(.030,-.08),(.055,-.08),(.062,.06),(.046,.062),(.042,.0),(.0,.0)],12,c=(q*.52,.33,.03),M=vers((0,0,1))),CH,METAL)
    f.trait([(-.30,3.3),(-.18,2.6)],'y',1,NO,.03,.006); f.trait([(.30,3.3),(.18,2.6)],'y',1,NO,.03,.006); return fini(f)
def pepe():
    f=ber('pepe',3.5,1.62,.96,1.52,CP,((.16,0),(.40,0),(1.9,0),(2.42,0)),(.72,2.72),sill=.32,ar='round',jante='#e6e2d6',style='flanc',phare='rond',av=.12,k=.11,gens=((-.30,'#c79a7c','#8b857c'),),chapeau='#6b5338',rentre=.18)
    f.p=[(v,t,n,(rgb('#cdbb93') if m==PAINT and tuple(np.round(c,2))==(1,1,1) else c),m,te) for v,t,n,c,m,te in f.p]
    f.trait([(.12,.70),(3.36,.72)],'x',-1,CH,.028,.014,METAL); f.trait([(.12,.70),(3.36,.72)],'x',1,CH,.028,.014,METAL)
    for z,s in ((.05,1),(-3.54,-1)): f.brut(tube([(-.78,.43,z-s*.22),(-.72,.43,z-s*.05),(-.5,.43,z),(.5,.43,z),(.72,.43,z-s*.05),(.78,.43,z-s*.22)],.045,7,lisse=1),CH,METAL)
    # le plaid et le chapeau sur la plage arrière, l'autocollant
    f.peau(rond([(-.12,1.015),(.50,1.015),(.48,1.085),(-.10,1.085)],.02,2),'z',1,'#a5342f',MATTE,.016,1); [f.peau(rect(x,1.05,.03,.066,.004,1),'z',1,'#e9c46a',MATTE,.018,1) for x in (-.02,.14,.30,.44)]
    return fini(f)
def police():
    f=car2(Auto('police')); B_='#2458c8'
    for q in (-1,1):
        for i in range(11):
            for k in range(2): f.peau([(.62+i*.27,.56+k*.105),(.89+i*.27,.56+k*.105),(.89+i*.27,.665+k*.105),(.62+i*.27,.665+k*.105)],'x',q,B_ if (i+k)%2 else '#ffffff',MATTE,.010,1) if not (i in (0,) or i>9) else None
        f.trait([(1.2,.535),(3.05,.535)],'x',q,'#e9f03a',.03,.012,GLOW)
        f.part(box((q*.34,1.585,-1.55),(.27,.060,.13),.05),'#2b6cff',GLOW,90,B=.6,centre=(q*.34,1.58,-1.55))
    f.part(box((0,1.545,-1.55),(.60,.035,.10),.02),'#20242c',MATTE,70,B=.8,centre=(0,1.54,-1.55)); f.peau(rect(0,.80,.92,.14,.03),'z',1,B_,MATTE,.012,2); mot(f,'POLICE',0,.755,.095,'z',1,'#ffffff',e=.018); return fini(f)
def break_():
    f=Auto('p_break'); g=ber('p_break',4.3,1.86,.95,1.48,C2,((.05,0),(.27,0),(2.45,0),(3.22,0)),(.8,3.45),ar='tall',portes=4,barres=True,nb=5,n=4200,gens=((.42,'#b98d70','#8a4a26'),(.42,'#b98d70','#8a4a26')))
    # le chien à la vitre arrière
    y=1.235; g.peau(cercle(.02,y+.02,.105,12,.10),'z',1,'#d9a066',MATTE,.016,1)
    for q in (-1,1): g.peau(cercle(.02+q*.10,y+.0,.038,10,.085),'z',1,'#8c5a2f',MATTE,.019,1); g.peau(cercle(.02+q*.042,y+.045,.015,8),'z',1,'#17130f',MATTE,.021,1)
    g.peau(cercle(.02,y-.025,.055,10,.045),'z',1,'#f0d2a8',MATTE,.020,1); g.peau(cercle(.02,y-.008,.022,8,.016),'z',1,'#17130f',MATTE,.024,1); g.peau(cercle(.02,y-.065,.018,8,.026),'z',1,'#e86a6a',MATTE,.024,1)
    greffe(f,g,S=.86)
    for z in (-.62,-1.72): f.brut(tube([(-.66,1.335,z),(.66,1.335,z)],.022,6),CH,METAL)
    co=un(box((-.20,1.50,-1.28),(.40,.135,.82),.11),k=0); co=moins(co,box((-.2,1.475,-1.28),(.5,.006,1.),.004),k=.02); f.part(co,'#2b3040',METAL,620,h=.016,B=1.1,centre=(-.2,1.5,-1.2)); 
    for z in (-.8,-1.7): f.part(box((-.61,1.475,z),(.012,.03,.045),.01),CH,METAL,40,B=.3,centre=(-.61,1.47,z))
    f.part(box((.43,1.475,-.86),(.20,.125,.30),.04),'#b5763d',MATTE,150,B=.7,centre=(.43,1.47,-.86)); [f.part(box((.43,1.475,z),(.206,.131,.018),.008),'#5f3b20',MATTE,60,B=.7,centre=(.43,1.47,z)) for z in (-.70,-1.02)]
    f.part(un(cap((.28,1.45,-1.44),(.58,1.45,-1.44),.105,.105),k=0),'#e9b13a',MATTE,150,B=.7,centre=(.43,1.45,-1.44)); [f.brut(anneau((x,1.45,-1.44),.108,.010,rot(0,0,np.pi/2),seg=12,s2=4),'#7a5530',MATTE) for x in (.35,.51)]
    # la bouée canard : c'est les vacances
    f.brut(anneau((-.2,1.70,-.86),.20,.075,rot(-.05),seg=20,s2=8),'#ffd23f',MATTE,sdf=vue(tor((0,0,0),.20,.075),(-.2,1.70,-.86),rot(-.05))); f.part(un(cap((-.2,1.72,-1.08),(-.2,1.90,-1.10),.062,.055),sph((-.2,1.955,-1.11),.088),k=.05),'#ffd23f',MATTE,240,B=.5,centre=(-.2,1.85,-1.1)); f.part(ell((-.2,1.945,-1.215),(.045,.022,.055)),'#ff7a1a',MATTE,60,B=.3,centre=(-.2,1.94,-1.2)); [f.part(sph((-.2+q*.055,1.98,-1.175),.016),'#17130f',MATTE,24,h=.007,B=.2,centre=(-.2,1.98,-1.17)) for q in (-1,1)]
    return fini(f)
def roadstar(brut=False):
    f=Auto('p_roadstar'); L=3.48; w=1.74; wz=(.66,2.72); wr=.34; lg=tournee(w,L,.20,.08,0,.8,.06,.45,2.6)
    t=coque([(.05,.27),(0,.48),(.06,.74),(.36,.84),(.80,.88),(2.0,.82),(2.9,.70),(3.36,.52),(3.48,.38),(3.40,.27)],lg,.13,3)
    for q in (-1,1): t=un(t,ell((q*.62,.56,-.68),(.26,.36,.60)),ell((q*.60,.50,-2.70),(.25,.34,.58)),ell((q*.36,.86,-.46),(.17,.16,.42)),k=.09)
    t=inter(t,plan((0,-1,0),-.25),k=.03); t=moins(t,un(box((0,.93,-1.42),(.60,.40,.52),.12),k=0),k=.03); b=f.tole(t,4600,passages=[(z,w/2-.11) for z in wz],wr=wr,l=L,h=.017); te0=f.p[-1][5]
    f.p[-1]=f.p[-1][:5]+(lambda v,n,c: np.where(((np.abs(v[:,0])<.595)&(v[:,2]<-.915)&(v[:,2]>-1.925)&(v[:,1]<.80))[:,None],np.array([.20,.12,.10],F),te0(v,n,c)),)
    for q in (-1,1):
        x=q*.31; f.part(un(box((x,.86,-1.03),(.20,.24,.055),.05,rot(-.16)),box((x,.62,-1.30),(.20,.06,.25),.05),box((x,1.12,-.985),(.10,.055,.04),.035,rot(-.16)),k=.04),'#b5763d',MATTE,420,B=.9,centre=(x,.85,-1.1))
        if brut: f.brut(tour([(.030,-.08),(.055,-.08),(.062,.06),(.046,.062),(.042,.0),(.0,.0)],10,c=(q*.40,.36,.02),M=vers((0,0,1))),CH,METAL)
        else: f.brut(tour([(.05,-.26),(.150,-.26),(.185,-.10),(.180,.10),(.140,.24),(.118,.245),(.095,.12),(.0,.05)],20,c=(q*.40,.46,-.02),M=vers((0,0,1))),CH,METAL,sdf=cyl((q*.4,.46,0),.24,.17,.02,vers((0,0,1)))); f.brut(tour([(.112,.20),(.08,.17),(.0,.16)],16,c=(q*.40,.46,-.02),M=vers((0,0,1))),OR,GLOW); f.brut(tour([(.187,-.03),(.196,-.03),(.196,.03),(.187,.03)],20,c=(q*.40,.46,-.02),M=vers((0,0,1))),'#d8a13a',METAL)
        c_=rond([(q*.60,.64),(q*.80,.64),(q*.79,.73),(q*.60,.76)],.03); f.trait(c_,'z',1,NO,.02,.006,ferme=True); f.peau(c_,'z',1,RO,GLOW,.012,1)
        c_=rond([(q*.40,.50),(q*.68,.52),(q*.66,.60),(q*.42,.57)],.03); f.trait(c_,'z',-1,NO,.02,.006,ferme=True); f.peau(c_,'z',-1,BL,GLOW,.012,2)
        f.trait([(1.02,.80),(1.05,.45),(1.20,.38),(1.95,.38),(2.02,.55),(1.96,.79)],'x',q,'#3a1210',.011); f.peau(rond([(2.06,.44),(2.28,.44),(2.22,.60),(2.10,.60)],.03),'x',q,NO,MATTE,.006,1)
        f.trait([(.10,.34),(3.36,.34)],'x',q,NO,.05,.008); p=touche(b,[(1.96,.74)],'x',q)[0]; f.part(un(ell(tuple(p+A((q*.10,.13,0))),(.075,.05,.045)),cap(tuple(p),tuple(p+A((q*.07,.11,0))),.015,.015),k=.02),'#ffffff',PAINT,90,B=.4,centre=tuple(p+A((q*.08,.1,0))))
        f.brut(tube([(q*.60,.80,-1.98),(q*.55,1.18,-1.74)],.020,5),'#ffffff',PAINT)
    f.brut(nappe(lambda u,v: ((u-.5)*(1.18-.12*v),.80+.36*v,-1.98-.16*np.cos((u-.5)*2.6)+.10+.25*v),9,4,.014),'#2a3a4a',GLASS); f.brut(tube([(-.55,1.17,-1.745),(-.3,1.18,-1.80),(.3,1.18,-1.80),(.55,1.17,-1.745)],.019,5,lisse=1),'#ffffff',PAINT)
    # bandes de course, plaque, grille
    for x in (-.10,.10): f.trait([(x,2.05),(x,3.30)],'y',1,'#ffffff',.11,.005,PAINT if 0 else MATTE); f.trait([(x,.10),(x,.84)],'y',1,'#ffffff',.11,.005,MATTE)
    f.peau(rond([(-.30,.36),(.30,.36),(.36,.47),(-.36,.47)],.04),'z',-1,NO,MATTE,.010,2); f.plaque(.60,w=.42)
    # le volant (au volant : le baraki, voir equipage.py)
    X=-.31
    f.brut(anneau((X,.92,-1.60),.15,.018,rot(1.05),seg=18,s2=5),NO,MATTE)
    f.roues(wz,w/2-.115,wr,w=.24,jante='#dfe4ea',n=5,seg=20 if not brut else 14); return f if brut else fini(f)
FAB=dict(car0=car0,car1=car1,car2=lambda: fini(car2()),car3=car3,car4=car4,car5=car5,car6=car6,car7=car7,speeder=speeder,pepe=pepe,police=police,p_break=break_,p_roadstar=roadstar)
