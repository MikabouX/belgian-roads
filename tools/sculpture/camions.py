"""Camionnettes, camions, caravane, convoi, bus, combi, tracteurs, vélo."""
from auto import *
from voitures import ber,car2,ombre_a,fini,C2
import gens
RG='#d8402f'
def fourgon(f,l,w,h,zp,yb,capot,wz,wr,n=2000,c='#ffffff',mat=PAINT,k=.10,cote=(),arv=None,nb=6,hub='tole',porte=True):
    """caisse d'utilitaire : arrière droit, pare-brise couché ; zp = haut du pare-brise, yb = bas du pare-brise"""
    lg=lambda z,y: w/2-.035*np.maximum(0,y-1.1)-.05*np.clip((z/l-.75)*4,0,1)**2-.02*np.clip((.3-z),0,1); zb=capot[0][0]
    t=coque([(.03,.36),(0,.60),(.0,h-.22),(.07,h-.03),(.30,h),(zp-.35,h),(zp,h-.07)]+[(z,y) for z,y in capot]+[(l,.62),(l-.03,.36)],lg,k,2)
    for q in (-1,1): t=un(t,*[inter(tor((q*(w/2-.05),wr,-z),wr+.05,.040,rot(0,0,np.pi/2)),plan((0,-1,0),-.30),k=.02) for z in wz],k=.035)
    b=f.tole(t,n,c,mat,passages=[(z,w/2-.12) for z in wz],wr=wr,l=l,h=.028); hb=yb+.03; ht=h-.17
    f.vitre([(-w/2+.17,hb+.02),(w/2-.17,hb+.02),(w/2-.22,ht),(-w/2+.22,ht)],'z',-1,.08)
    for q in (-1,1):
        f.vitre([(zp-.42,hb+.02),(zb-.16,hb+.02),(zp+.02,ht-.02),(zp-.42,ht-.02)],'x',q,.06)
        for a,b_ in cote: f.vitre([(a,hb+.02),(b_,hb+.02),(b_,ht-.02),(a,ht-.02)],'x',q,.06)
        f.trait([(zp-.48,h-.12),(zp-.48,.46)],'x',q,'#20242b',.012); f.trait([(zp-.48,.46),(wz[1]-wr-.16,.46),(zb-.05,.8),(zb-.05,yb)],'x',q,'#20242b',.012); p=touche(b,[(zp-.34,yb-.16)],'x',q)[0]; f.part(box(tuple(p),(.018,.018,.08),.012),NO,MATTE,36,B=.3,centre=tuple(p))
        f.trait([(wz[0]+wr+.12,.44),(wz[1]-wr-.12,.44)],'x',q,NO,.09,.008)
        p=touche(b,[(zb-.24,yb+.10)],'x',q)[0]; f.part(un(box(tuple(p+A((q*.17,.10,-.02))),(.075,.15,.045),.035),cap(tuple(p),tuple(p+A((q*.14,.05,0))),.02,.02),k=.02),NO,MATTE,110,B=.6,centre=tuple(p)); f.peau(rect(p[0]+q*.17,p[1]+.10,.11,.22,.03,2),'z',1,VI,GLASS,.004,1,box(tuple(p+A((q*.17,.10,-.02))),(.075,.15,.045),.035))
        c_=rond([(q*(w/2-.42),yb-.44),(q*(w/2-.13),yb-.42),(q*(w/2-.12),yb-.22),(q*(w/2-.38),yb-.29)],.04); f.trait(c_,'z',-1,NO,.025,.008,ferme=True); f.peau(c_,'z',-1,BL,GLOW,.014,2)
    f.peau(rond([(-w/2+.10,.38),(w/2-.10,.38),(w/2-.10,.58),(-w/2+.10,.58)],.05),'z',-1,NO,MATTE,.014,3); f.peau(rond([(-w/2+.06,.37),(w/2-.06,.37),(w/2-.06,.54),(-w/2+.06,.54)],.05),'z',1,NO,MATTE,.014,3); f.peau(rond([(-.36,yb-.42),(.36,yb-.42),(.40,yb-.29),(-.40,yb-.29)],.03),'z',-1,NO,MATTE,.010,2)
    for x in (-.35,.25): f.trait([(x,hb+.05),(x+.34,hb+.17)],'z',-1,NO,.018,.018)
    if porte: f.trait([(0,.56),(0,h-.12)],'z',1,'#20242b',.014)
    f.roues(wz,w/2-.12,wr,w=.23,jante='#d3d8df',style=hub,n=nb,seg=16); f.lw=(l,w,h); return b
def feux(f,x,y,h=.42,l=.13): 
    for q in (-1,1): c=rect(q*x,y,l,h,.03); f.trait(c,'z',1,NO,.022,.008,ferme=True); f.peau(c,'z',1,RO,GLOW,.014,1); f.peau(rect(q*x,y-h*.05,l*.75,h*.18,.015),'z',1,'#fff3e2',GLOW,.018,1); f.peau(rect(q*x,y-h*.30,l*.75,h*.18,.015),'z',1,OR,GLOW,.018,1)
def bleus(f,L):
    for x,y,z,a,b_ in L: f.part(box((x,y,z),(a,.085,b_),.06),'#2b6cff',GLOW,80,B=.7,centre=(x,y,z)); f.part(box((x,y-.075,z),(a+.02,.03,b_+.02),.02),'#20242c',MATTE,44,B=.7,centre=(x,y,z))
def van():
    f=Auto('van'); fourgon(f,5.05,2.0,2.3,3.55,1.36,[(4.10,1.40),(4.82,1.20),(5.03,.95)],(.95,4.1),.37); feux(f,.87,.98)
    for q in (-1,1): f.vitre([(q*.10,1.40),(q*.76,1.40),(q*.74,1.98),(q*.10,1.98)],'z',1,.06); f.trait([(1.0,1.22),(2.95,1.22)],'x',q,'#20242b',.03,.006); f.trait([(.20,.66),(3.0,.66)],'x',q,'#20242b',.010)
    ombre_a(f,-.44,1.62); f.plaque(.68); f.part(box((.13,1.12,.02),(.02,.07,.02),.01),NO,MATTE,36,B=.3,centre=(.13,1.12,.02))
    for q in (-1,1):                                                      # l'échelle sur le toit
        f.brut(tube([(.35+q*.16,2.42,-.25),(.35+q*.16,2.42,-3.1)],.022,5),'#c9ced6',METAL)
    for i in range(9): f.brut(tube([(.19,2.42,-.4-i*.32),(.51,2.42,-.4-i*.32)],.014,4),'#c9ced6',METAL)
    for z in (-.7,-2.7): f.brut(tube([(-.8,2.28,z),(-.8,2.38,z),(.8,2.38,z),(.8,2.28,z)],.020,5),NO,MATTE)
    return fini(f)
def ambulance():
    f=Auto('ambulance'); fourgon(f,5.35,2.06,2.4,3.85,1.42,[(4.40,1.46),(5.1,1.24),(5.33,.95)],(1.0,4.4),.38,c='#ffe14a'); feux(f,.92,1.12,.40)
    for q in (-1,1):
        f.vitre([(q*.12,1.50),(q*.74,1.50),(q*.72,1.90),(q*.12,1.90)],'z',1,.05)
        for i in range(11):
            if i%2==0: f.peau([(.18+i*.325,.82),(.505+i*.325,.82),(.505+i*.325,1.08),(.18+i*.325,1.08)],'x',q,RG,MATTE,.010,1)
        f.trait([(.15,1.13),(3.75,1.13)],'x',q,'#ffffff',.03,.010,GLOW); x,y=2.0,1.62
        for a in (0,np.pi/3,2*np.pi/3): f.trait([(x-np.cos(a)*.27,y-np.sin(a)*.27),(x+np.cos(a)*.27,y+np.sin(a)*.27)],'x',q,'#2458c8',.13,.010+.002*a,pas=1.)       # croix à six branches, sans insigne
    for i in range(8):
        if i%2==0: f.peau([(-.90+i*.257,.62),(-.645+i*.257,.62),(-.645+i*.257,.86),(-.90+i*.257,.86)],'z',1,RG,MATTE,.018,1)
    f.peau(rect(0,2.12,1.0,.32,.05),'z',1,'#ffffff',MATTE,.012,2); mot(f,'112',0,2.02,.21,'z',1,RG,e=.018); f.plaque(1.0,w=.44)
    bleus(f,[(q*.55,2.47,z,.26,.15) for q in (-1,1) for z in (-.32,-3.45)]); return fini(f)
def combi():
    f=Auto('p_combi'); B_='#2458c8'; JF='#e9f03a'; fourgon(f,3.9,1.7,1.96,2.68,1.24,[(3.16,1.28),(3.70,1.12),(3.88,.88)],(.78,3.12),.34,n=3600,cote=((.78,1.42),(1.52,2.10)),hub='etoile',nb=5); feux(f,.745,1.20,.36,.11)
    for q in (-1,1):
        f.vitre([(q*.09,1.30),(q*.62,1.30),(q*.60,1.70),(q*.09,1.70)],'z',1,.05)
        for i in range(12):
            for k in range(2):
                if (i+k)%2: f.peau([(.12+i*.27,.94+k*.115),(.39+i*.27,.94+k*.115),(.39+i*.27,1.055+k*.115),(.12+i*.27,1.055+k*.115)],'x',q,B_,MATTE,.009,1)
        f.trait([(.12,.90),(3.55,.90)],'x',q,JF,.045,.010,GLOW); mot(f,'POLICE',1.88,.60,.20,'x',q,B_)
    for i in range(10): x=-.66+i*.147; f.peau([(x-.02,.62),(x+.127,.62),(x+.147,.84),(x,.84)],'z',1,'#ff5a1a' if i%2 else JF,GLOW if i%2==0 else MATTE,.016,1)
    ombre_a(f,.35,1.45); f.plaque(.98,w=.40); f.peau(rect(0,1.80,.80,.13,.03),'z',1,'#14171c',MATTE,.012,2); mot(f,'POLICE',0,1.757,.09,'z',1,'#7fb0ff',GLOW,e=.018)
    bleus(f,[(q*.36,2.04,-1.75,.24,.14) for q in (-1,1)]+[(q*.52,2.0,-.22,.14,.08) for q in (-1,1)]); f.part(box((0,2.02,-1.75),(.13,.055,.10),.03),'#e9ecef',MATTE,50,B=.5,centre=(0,2.02,-1.75)); return fini(f)
def cornet(f,c,h,r,n=16,k=1.,mat=MATTE,q=1.,M=None,rayures=3,nf=26):
    """le cornet de frites, pointe en bas ; c = la pointe"""
    M=np.eye(3,dtype=F) if M is None else M; C=A(c); P=lambda x,y,z: C+M@A((x,y,z)); seg=n
    f.brut(tour([(.16*r,0),(.20*r,.02*h),(r,h),(.95*r,h*1.01),(.86*r,h*.86)],seg,c=c,M=M),'#f7f3ea',mat,sdf=vue(cone((0,h/2,0),h/2,.18*r,r,.02),c,M))
    for i in range(rayures): a=.30+.62*i/rayures; b_=a+.10; g=lambda t: .18*r+(r-.18*r)*t; f.brut(tour([(g(a)+.012*k,a*h),(g(b_)+.012*k,b_*h)],seg,c=c,M=M),'#d9352b',mat)
    rnd=np.random.default_rng(3)
    for i in range(nf):
        a=i*2.39996; d=np.sqrt((i+.5)/nf)*r*.80; u=A((np.cos(a)*d*.45,.70*h,np.sin(a)*d*.45)); v=A((np.cos(a)*d*1.06+rnd.normal()*.03*r,h*1.0+r*(1.02-.42*(d/r)**2)+rnd.normal()*.13*r,np.sin(a)*d*1.06+rnd.normal()*.03*r)); w=vers(v-u); L_=float(np.linalg.norm(v-u)); e=r*.105
        Q=[]; p=lambda x,y,z: P(*(u+w@A((x*e,y*L_,z*e)))); cs=[(-1,-1),(1,-1),(1,1),(-1,1)]
        for j in range(4): (x0,z0),(x1,z1)=cs[j],cs[(j+1)%4]; Q.append([p(x0,0,z0),p(x0,1,z0),p(x1,1,z1),p(x1,0,z1)])
        Q.append([p(-1,1,-1),p(-1,1,1),p(1,1,1),p(1,1,-1)]); o=['#ffd34d','#f7c433','#ffdf6e'][i%3]; m,t=quads(Q,[o]*4+['#fff0b0']); mid=sum(A(q_[0]) for q_ in Q)/5
        vv,ii,nn=m; ctr=P(*(u+w@A((0,.5*L_,0)))); fl=((vv-ctr)*nn).sum(1)<0; nn=np.where(fl[:,None],-nn,nn); f.brut(orient(vv,ii,nn),'#ffffff',mat,t)
def store(f,x0,x1,y,z,prof=.62,pente=.30,n=7,c1='#d9352b',c2='#f7f3ea',q=1,axe='z'):
    """store rayé à festons ; q = côté où il avance"""
    w=(x1-x0)/n; P=(lambda x,yy,d: (x,yy,z+q*d)) if axe=='z' else (lambda x,yy,d: (z+q*d,yy,x))
    for i in range(n):
        a=x0+i*w; c=c1 if i%2==0 else c2; f.brut(nappe(lambda u,v: P(a+v*w,y-pente*u-.03*np.sin(u*3.14),prof*u),4,2,.016),c,MATTE); f.brut(nappe(lambda u,v: P(a+u*w,y-pente-v*(.07+.06*np.sin(np.pi*u)),prof+.01+.015*v),6,2,.012),c,MATTE)
def camion():
    """la friterie ambulante : petite camionnette ronde, comptoir ouvert à l'arrière"""
    f=Auto('p_camion'); L=3.6; W_=1.76; lg=lambda z,y: W_/2-.05*np.maximum(0,y-1.2)-.10*np.clip((z/L-.7)*3.3,0,1)**2
    t=coque([(.03,.36),(0,.6),(0,1.88),(.08,2.04),(.30,2.07),(2.3,2.07),(2.60,1.98),(3.06,1.28),(3.42,1.14),(3.58,.90),(3.60,.55),(3.55,.36)],lg,.15,2)
    for q in (-1,1): t=un(t,*[inter(tor((q*(W_/2-.05),.34,-z),.39,.045,rot(0,0,np.pi/2)),plan((0,-1,0),-.28),k=.02) for z in (.70,2.85)],k=.035)
    t=moins(t,box((0,1.36,.10),(.70,.36,.95),.05),k=.02); b=f.tole(t,5200,passages=[(.70,.76),(2.85,.76)],wr=.34,l=L,h=.018); te0=f.p[-1][5]
    f.p[-1]=f.p[-1][:5]+(lambda v,n,c: np.where(((np.abs(v[:,0])<.715)&(np.abs(v[:,1]-1.36)<.375)&(v[:,2]<-.03)&(v[:,2]>-.88))[:,None],np.array([1.,.86,.58],F),te0(v,n,c)),)
    f.peau(rond([(-.66,.40),(.66,.40),(.66,.56),(-.66,.56)],.05),'z',1,NO,MATTE,.014,3); f.vitre([(-.70,1.32),(.70,1.32),(.62,1.86),(-.62,1.86)],'z',-1,.10); f.peau(rond([(-.72,.38),(.72,.38),(.72,.54),(-.72,.54)],.05),'z',-1,'#f7f3ea',MATTE,.018,3); f.trait([(-.30,.74),(.30,.74)],'z',-1,CH,.05,.012,METAL); f.trait([(-.26,.84),(.26,.84)],'z',-1,CH,.03,.012,METAL)
    for q in (-1,1):
        f.vitre([(2.10,1.32),(2.90,1.32),(2.62,1.82),(2.10,1.82)],'x',q,.08); f.trait([(2.04,1.9),(2.04,.50),(2.40,.50),(2.60,.90),(2.96,1.24)],'x',q,'#5a1410',.012); f.trait([(.10,.98),(3.50,.98)],'x',q,'#f7f3ea',.07,.008); mot(f,'FRITES',1.12,1.30,.30,'x',q,'#ffd23f',gras=.20)
        c_=cercle(q*.60,.86,.125,16); f.trait(c_,'z',-1,CH,.04,.012,METAL,ferme=True); f.peau(c_,'z',-1,BL,GLOW,.016,2)
        c_=rect(q*.78,.74,.10,.30,.03); f.trait(c_,'z',1,NO,.02,.008,ferme=True); f.peau(c_,'z',1,RO,GLOW,.014,1); f.peau(rect(q*.78,.67,.08,.08,.02),'z',1,OR,GLOW,.018,1)
        p=touche(b,[(2.78,1.36)],'x',q)[0]; f.part(un(ell(tuple(p+A((q*.13,.10,0))),(.06,.11,.045)),cap(tuple(p),tuple(p+A((q*.1,.06,0))),.018,.018),k=.02),'#f7f3ea',MATTE,90,B=.4,centre=tuple(p))
    f.plaque(.66,w=.40)
    # comptoir, frituriste, friteuse, sauces
    f.part(box((0,.975,.10),(.80,.035,.20),.02),'#b07f45',MATTE,110,B=1.,centre=(0,.97,.1)); f.trait([(-.84,.985),(.84,.985)],'z',1,CH,.03,.012,METAL)
    # (au comptoir : le baraki, voir equipage.py)
    f.part(box((.38,1.08,-.38),(.24,.09,.20),.02),CH,METAL,80,B=.6,centre=(.38,1.08,-.38)); cornet(f,(.02,1.02,.09),.17,.075,8,rayures=2,nf=9)
    for i,c in enumerate(('#d9282e','#ffd23f','#f7f3ea')): x=.36+i*.14; f.brut(tour([(.0,1.01),(.045,1.01),(.047,1.14),(.030,1.18),(.012,1.20),(.008,1.25),(.0,1.25)],9,c=(x,0,.14)),c,MATTE)
    store(f,-.84,.84,1.98,.02,.42,.13)
    for q in (-1,1): f.brut(tube([(q*.80,1.55,.02),(q*.80,1.84,.42)],.014,5),CH,METAL)
    f.part(cyl((0,2.10,-1.3),.05,.30,.03),'#d9352b',MATTE,120,B=.6,centre=(0,2.1,-1.3)); cornet(f,(0,2.12,-1.3),.86,.40,20,nf=30)
    f.brut(tour([(.0,2.05),(.12,2.05),(.12,2.20),(.17,2.24),(.17,2.27),(.0,2.29)],12,c=(-.5,0,-2.0)),CH,METAL); f.roues((.70,2.85),.755,.34,w=.21,jante='#f3efe4',style='flanc'); return fini(f)
def cabine(f,z0,c,mat=METAL,S=1.):
    """tracteur de semi-remorque ; z0 = arrière de la cabine"""
    lg=lambda z,y: 1.20-.03*np.maximum(0,y-2)-.06*np.clip((z-z0-1.5)*1.4,0,1)**2; k=len(f.p); w0=getattr(f,'w',())
    t=coque([(z0,.62),(z0,3.05),(z0+.35,3.40),(z0+1.1,3.44),(z0+1.75,3.15),(z0+2.10,2.75),(z0+2.24,1.75),(z0+2.28,.9),(z0+2.24,.55),(z0+.1,.55)],lg,.13,2)
    f.part(moins(t,un(*[cyl((q*1.35,.5,-z0-1.6),.45,.60,.02,rot(0,0,np.pi/2)) for q in (-1,1)],k=0),k=.02),c,mat,1500,h=.04,B=2.4,centre=(0,1.9,-z0-1.1)); t0=t
    f.vitre([(-.98,1.85),(.98,1.85),(.94,2.78),(-.94,2.78)],'z',-1,.10,f=t0); f.peau(rond([(-1.0,.60),(1.0,.60),(1.02,.92),(-1.02,.92)],.08),'z',-1,NO,MATTE,.02,3,t0)
    for i in range(4): f.trait([(-.80,1.12+.15*i),(.80,1.12+.15*i)],'z',-1,NO,.07,.010,f=t0)
    f.part(un(box((0,2.93,-z0-2.12),(1.02,.05,.16),.04,rot(.2)),k=0),NO,MATTE,90,B=1.4,centre=(0,2.9,-z0-2.1))
    for q in (-1,1):
        f.vitre([(z0+.72,1.85),(z0+1.92,1.85),(z0+1.80,2.65),(z0+.72,2.65)],'x',q,.10,f=t0); f.trait([(z0+.62,2.85),(z0+.62,1.05)],'x',q,'#20242b',.018,f=t0); c_=rond([(q*.62,.98),(q*1.06,.98),(q*1.06,1.16),(q*.66,1.14)],.05); f.peau(c_,'z',-1,BL,GLOW,.02,2,t0)
        f.part(un(box((q*1.36,2.18,-z0-2.0),(.09,.30,.09),.05),cap((q*1.12,2.5,-z0-1.95),(q*1.34,2.45,-z0-2.0),.03,.03),k=.02),NO,MATTE,130,B=.9,centre=(q*1.3,2.2,-z0-2)); f.roue(q*.96,z0+1.6,.5,.34,'#d3d8df','tole',seg=16); f.part(box((q*1.02,.60,-z0-.62),(.16,.24,.34),.06),'#9aa3ae',METAL,60,B=.9,centre=(q,.6,-z0-.6))
def cul(f,large=1.18,zs=(1.3,2.45,3.6)):
    f.part(box((0,.94,-4.1),(large,.08,4.0),.03),NO,MATTE,60,h=.05,B=5.,centre=(0,.94,-4)); f.part(box((0,.55,-.06),(large-.03,.085,.06),.03),'#e9ecef',METAL,60,B=1.5,centre=(0,.55,0)); bar=box((0,.55,-.06),(large-.03,.085,.06),.03)
    for i in range(9): x=-1.02+i*.255; f.brut(pose2(bar,[(x-.05,.49),(x+.08,.49),(x+.13,.61),(x,.61)],'z',1,.008,1),'#f4f4f0' if i%2 else RG,MATTE)
    for q in (-1,1):
        g=box((q*.86,.76,-.06),(.27,.10,.05),.03); f.part(g,NO,MATTE,44,B=.8,centre=(q*.86,.76,-.06)); [f.brut(pose2(g,rect(q*.86+dx,.76,.14,.13,.03,2),'z',1,.008,1),c,GLOW) for dx,c in ((-.17,RO),(0,'#fff3e2'),(.17,OR))]
        for z in zs: f.roue(q*.95,z,.5,.34,'#d3d8df','tole',seg=14)
        f.part(box((q*.95,.42,-.62),(.19,.26,.012),.01),NO,MATTE,36,B=.6,centre=(q*.95,.42,-.62)); f.part(box((q*1.10,.66,-5.9),(.03,.20,1.35),.02),'#9aa3ae',METAL,40,h=.03,B=2.4,centre=(q*1.1,.66,-5.9))
def truck():
    f=Auto('truck'); c=box((0,2.30,-4.15),(1.21,1.25,4.10),.07); f.part(c,'#ffffff',PAINT,700,h=.045,B=5.,centre=(0,2.3,-4.15)); f.f=c
    for q in (-1,1):
        f.peau(rond([(q*.04,1.13),(q*1.14,1.13),(q*1.14,3.46),(q*.04,3.46)],.03),'z',1,'#e9ecef',MATTE,.008,2)
        for x in (.18,.88): f.brut(tube([(q*x,1.10,.03),(q*x,3.48,.03)],.022,5),CH,METAL); f.part(box((q*x,1.75,.05),(.09,.03,.015),.01),CH,METAL,36,B=.4,centre=(q*x,1.75,.05))
        for y in (1.10,3.50): f.trait([(.06,y),(8.2,y)],'x',q,CH,.07,.010,METAL,pas=9)
        for i in range(8): z=.55+i*1.03; f.trait([(z,1.16),(z,3.44)],'x',q,'#c4cbd6',.022,.006,PAINT,pas=9); f.peau(rect(z+.25,1.10,.12,.05,.01,1),'x',q,'#ffb02e',GLOW,.016,1)
        f.trait([(1.3,1.95),(4.4,2.75),(7.6,2.75)],'x',q,'#ffffff',.20,.008,MATTE,pas=9); f.trait([(1.3,1.62),(4.4,2.42),(7.6,2.42)],'x',q,'#ffffff',.08,.008,MATTE,pas=9)
    f.trait([(0,1.12),(0,3.48)],'z',1,NO,.03,.010); cul(f); cabine(f,8.45,'#eef1f4'); return fini(f)
def chou(f,c,r,n=300,col=('#9bdc5e','#5fa53a'),seed=0,det=True):
    """un vrai chou de Bruxelles : cœur serré, feuilles qui se chevauchent, nervures claires"""
    rnd=np.random.default_rng(seed); C=A(c); M=rot(rnd.uniform(-.5,.5) if seed else 0,rnd.uniform(0,6.28) if seed else 0,rnd.uniform(-.5,.5) if seed else 0)
    fe=[]                                                               # feuilles : du cœur vers l'extérieur
    for i,(e,b) in enumerate([(1.0,.3),(.75,2.4),(.55,4.5)]+[(.22,.9+k*2.09) for k in range(3)]+[(-.42,1.9+k*2.09) for k in range(3)]): fe.append((A((np.cos(b)*np.cos(e),np.sin(e),np.sin(b)*np.cos(e))),i))
    def champ(u):
        R=np.full(len(u),.78); n=np.zeros((len(u),3)); 
        for dd,i in fe:
            y=A((0,1,0)); ax=y-dd*(y@dd); ax/=np.linalg.norm(ax)+1e-6; sd=np.cross(dd,ax); k=u@dd; w=np.arctan2(u@sd,u@ax); bord=(.40,.50,.62)[(i>2)+(i>5)]+.035*np.sin(w*7+i)+.02*np.sin(w*13); t=np.clip((k-bord)/.035,0,1); r_=.80+.022*i+.035*np.clip((.62-k)/.3,0,1)*(k>bord); m=(t>0)&(r_>R); R=np.where(m,R+(r_-R)*t,R)
            ne=np.exp(-((u@sd)/.045)**2)*(k>bord); ra=.6*np.exp(-(np.abs(np.sin(np.arctan2(u@sd,u@ax+.9)*7))/.13)**2)*(k>bord+.05); n[m]=np.stack([np.clip(np.maximum(ne,ra),0,1),np.clip((k-bord)/.09,0,1),np.full(len(u),i/9.)],1)[m]
        return R,n
    def g(P):
        q=(P-C)@M/r; d=np.sqrt((q*q).sum(1)+1e-9); return ((d-champ(q/d[:,None])[0])*r*.6).astype(F)
    def te(v,nn,c0):
        q=(v-C)@M/r; d=np.linalg.norm(q,axis=1); u=q/(d[:,None]+1e-9); R,n=champ(u); b=rgb(col[0])*(1-n[:,2:3]*.16)+(rgb('#4f9433')-rgb(col[0]))*.0; b=b+(rgb('#dff2b4')-b)*(n[:,0:1]*.85); b=b+(rgb('#c9ea8e')-b)*((1-n[:,1:2])*.45); p_=np.clip((-u[:,1]-.90)*9,0,1)[:,None]; return np.clip(b*(1-p_)+rgb('#e6e4b8')*p_,0,1)
    f.part(g,col[0],PAINT if det else MATTE,n,h=r*(.05 if det else .11),B=r*2.4,centre=c,teinte=te,ombre=det)
def chouxtruck():
    f=Auto('chouxtruck'); cul(f); cabine(f,8.45,'#3f9a5d')
    for q in (-1,1):
        for j in range(4): f.part(box((q*1.17,1.16+j*.275,-4.1),(.04,.125,4.05),.02),['#8a6844','#7a5a3a'][j%2],MATTE,40,h=.03,B=5.,centre=(q*1.17,1.2,-4.1))
        for z in (-.12,-2.1,-4.1,-6.1,-8.05): f.part(box((q*1.225,1.58,z),(.025,.56,.05),.015),'#9aa3ae',METAL,36,B=1.,centre=(q*1.2,1.6,z))
    for j in range(3): f.part(box((0,1.16+j*.275,-.05),(1.14,.125,.04),.02),['#8a6844','#7a5a3a'][j%2],MATTE,40,h=.03,B=2.,centre=(0,1.3,0))
    for j in range(4): f.part(box((0,1.16+j*.275,-8.1),(1.14,.125,.04),.02),'#7a5a3a',MATTE,40,h=.03,B=2.,centre=(0,1.3,-8.1))
    f.part(box((0,1.75,-4.1),(1.10,.10,3.95),.02),'#3c6b2a',MATTE,40,h=.04,B=5.,centre=(0,1.7,-4)); rnd=np.random.default_rng(5); n=0
    for i in range(12):
        for j in range(3): z=-.48-i*.655+rnd.normal()*.05; chou(f,((j-1)*.70+rnd.normal()*.05,1.98+.20*(j==1)+rnd.uniform(-.04,.06),z-.3*(j==1)),.37+rnd.uniform(-.02,.05),150 if i<4 else 90,(('#8fd152','#5fa53a') if (i+j)%2 else ('#74b840','#5fa53a')),seed=i*3+j+1,det=False); n+=1
    return fini(f)
def caravane():
    f=Auto('caravan'); lg=lambda z,y: 1.08-.03*np.maximum(0,y-1.4)
    t=coque([(.10,.48),(.0,.9),(.0,1.5),(.18,2.25),(.55,2.55),(1.3,2.62),(3.0,2.60),(3.6,2.42),(3.92,1.9),(3.96,1.0),(3.84,.48)],lg,.20,3); b=f.tole(t,2000,'#f3efe4',METAL,passages=((2.1,.96),),wr=.34,l=3.95,h=.032)
    for q in (-1,1):
        f.trait([(.05,1.10),(3.88,1.10)],'x',q,'#e07b3a',.20,.008); f.trait([(.05,.92),(3.88,.92)],'x',q,'#8a4a26',.06,.008); f.vitre([(.62,1.42),(1.70,1.42),(1.70,2.02),(.62,2.02)],'x',q,.09); f.peau(rond([(.66,1.46),(.86,1.46),(.80,1.98),(.66,1.98)],.03),'x',q,'#e9785a',MATTE,.012,1); f.peau(rond([(1.66,1.46),(1.46,1.46),(1.52,1.98),(1.66,1.98)],.03),'x',q,'#e9785a',MATTE,.012,1)
        c_=rect(q*.86,.80,.17,.32,.05); f.trait(c_,'z',1,NO,.02,.008,ferme=True); f.peau(c_,'z',1,RO,GLOW,.014,1); f.peau(rect(q*.86,.72,.13,.09,.02),'z',1,OR,GLOW,.018,1); f.roue(q*.93,2.1,.34,.21,'#e6e2d6','flanc',seg=16)
    f.trait([(2.55,.62),(2.55,2.12),(3.20,2.12),(3.20,.62),(2.55,.62)],'x',1,'#8d8a80',.014); f.vitre([(2.66,1.45),(3.09,1.45),(3.09,1.98),(2.66,1.98)],'x',1,.06)
    f.vitre([(-.72,1.38),(.72,1.38),(.64,1.98),(-.64,1.98)],'z',1,.10); [f.peau(rond([(q*.68,1.42),(q*.40,1.42),(q*.52,1.94),(q*.61,1.94)],.03),'z',1,'#e9785a',MATTE,.012,1) for q in (-1,1)]; f.trait([(-1.0,1.14),(1.0,1.14)],'z',1,'#e07b3a',.18,.008)
    # le nain de jardin et le géranium à la fenêtre, la roue de secours, le lanterneau
    f.peau(cercle(.22,1.50,.075,10),'z',1,'#d9282e',MATTE,.016,1); f.peau(cercle(.12,1.52,.06,9),'z',1,'#e8505b',MATTE,.018,1); f.peau([(.08,1.40),(.28,1.40),(.25,1.47),(.11,1.47)],'z',1,'#b5653a',MATTE,.018,1); c=(0,.86,.05); f.brut(tour([(.0,-.05),(.29,-.05),(.31,.0),(.29,.07),(.18,.09),(.0,.10)],18,c=c,M=vers((0,0,1))),'#f7f5ee',MATTE,sdf=cyl(c,.06,.3,.03,vers((0,0,1)))); f.plaque(.52,w=.44)
    f.part(box((0,2.65,-1.9),(.30,.05,.26),.04),'#dfe4ea',METAL,60,B=.8,centre=(0,2.65,-1.9)); f.part(box((0,.46,-4.4),(.05,.05,.6),.02),NO,MATTE,36,B=1.,centre=(0,.46,-4.4)); f.part(ell((0,.72,-4.22),(.20,.20,.26)),'#3f7f9a',METAL,90,B=.6,centre=(0,.7,-4.2))
    g=car2(Auto('x')); greffe(f,g,dz=-4.9); return fini(f)
def convoi():
    f=Auto('convoi'); f.part(box((0,1.0,-5.9),(2.6,.15,5.7),.05),'#d9a514',PAINT,60,h=.06,B=7.,centre=(0,1,-5.9)); bar=box((0,.62,-.08),(2.58,.17,.07),.03); f.part(bar,'#f4f4f0',MATTE,60,h=.04,B=3.,centre=(0,.62,0))
    for i in range(10): x=-2.4+i*.54; f.brut(pose2(bar,[(x-.08,.50),(x+.16,.50),(x+.26,.74),(x+.02,.74)],'z',1,.01,1),RG,MATTE)
    for q in (-1,1):
        for i in range(6): f.roue(q*2.2,1.2+i*1.25,.46,.38,'#d3d8df','tole',seg=13)
        g=box((q*2.2,.98,-.02),(.32,.12,.06),.03); f.part(g,NO,MATTE,44,B=.8,centre=(q*2.2,.98,0)); [f.brut(pose2(g,rect(q*2.2+dx,.98,.16,.15,.03,2),'z',1,.01,1),c,GLOW) for dx,c in ((-.2,RO),(0,'#fff3e2'),(.2,OR))]; f.brut(tour([(.17,1.14),(.17,1.20),(.13,1.40),(.0,1.46)],12,c=(q*2.3,0,-.4)),OR,GLOW); f.brut(tour([(.20,1.12),(.20,1.19),(.0,1.19)],12,c=(q*2.3,0,-.4)),NO,MATTE)
        for z in (-3.9,-6.2,-8.4): f.part(box((q*1.25,1.45,z),(.10,.42,.20),.05,rot(0,0,q*.5)),'#8a5a30',MATTE,50,B=1.,centre=(q*1.2,1.4,z))
    pn=box((0,1.50,-.05),(1.5,.31,.04),.03); f.part(pn,'#ffd02e',MATTE,60,h=.03,B=2.,centre=(0,1.5,0)); mot(f,'CONVOI',0,1.34,.32,'z',1,NO,g=pn,e=.012); cornet(f,(0,2.60,-9.2),5.3,1.62,24,k=2.5,M=rot(np.pi/2),rayures=4,nf=38)
    for z in (-4.6,-7.2): f.brut(tube([(-1.7,1.15,z),(-1.55,2.6,z),(-1.0,3.75,z),(0,4.05,z),(1.0,3.75,z),(1.55,2.6,z),(1.7,1.15,z)] if z<-6 else [(-1.95,1.15,z),(-1.72,2.6,z),(-1.2,3.95,z),(0,4.28,z),(1.2,3.95,z),(1.72,2.6,z),(1.95,1.15,z)],.035,5,lisse=2),'#ff7a1a',MATTE)
    cabine(f,11.8,'#d9a514'); f.part(box((0,3.52,-12.7),(.62,.10,.12),.05),OR,GLOW,60,B=1.,centre=(0,3.5,-12.7)); return fini(f)
def tracteur(nom='tracteur',botte=False):
    f=Auto(nom); J='#e8c23a'
    def grosse(x,z,r,w,nl,seg):
        q=1 if x>0 else -1; M=rot(0,0,-np.pi/2*q); c=(x,r,-z); h=w/2; k=r*.60; r1=r*.93
        f.brut(tour([(k,-h*.8),(r1*.86,-h),(r1,-h*.8),(r1,h*.8),(r1*.86,h),(k,h*.8)],seg,c=c,M=M),'#1b1d22',MATTE,sdf=cyl(c,h,r1,.04,M)); f.brut(tour([(k*1.03,h*.78),(k*.92,h*.92),(k*.80,h*.45),(k*.45,h*.30),(k*.36,h*.62),(0,h*.66)],seg,c=c,M=M),J,METAL)
        for i in range(nl):                                               # crampons en chevron
            for s in (-1,1):
                a=(i+(.5 if s>0 else 0))/nl*2*np.pi; pt=lambda t,rr,da: A(c)+M@A((np.cos(a+da)*rr,s*h*t,np.sin(a+da)*rr)); dt=.30/nl*6; e=.09*6/nl
                a0,a1,b0,b1=pt(.02,r,dt),pt(.02,r,dt+e*2),pt(.98,r,0),pt(.98,r,e*2); l0,l1,m0,m1=pt(.02,r1*.97,dt),pt(.02,r1*.97,dt+e*2),pt(.98,r1*.90,0),pt(.98,r1*.90,e*2); m,_=quads([[a0,b0,b1,a1],[a0,l0,m0,b0],[a1,b1,m1,l1],[b0,m0,m1,b1]],['#26282e']*4); vv,ii,nn=m; cc=sum((a0,a1,b0,b1,l0,l1,m0,m1))/8; fl=((vv-cc)*nn).sum(1)<0; f.brut(orient(vv,ii,np.where(fl[:,None],-nn,nn)),'#26282e',MATTE)
        for i in range(6): a=i*np.pi/3; f.brut(tour([(.03*r/.86,h*.38),(.03*r/.86,h*.50),(0,h*.52)],6,c=tuple(A(c)+M@A((np.cos(a)*k*.62,0,np.sin(a)*k*.62))),M=M),'#8a7420',METAL)
    for q in (-1,1): grosse(q*.95,.95,.86,.46,11,22); grosse(q*.78,3.25,.48,.28,9,16)
    ca=coque([(1.75,.80),(1.75,1.66),(2.2,1.72),(3.3,1.62),(3.80,1.46),(3.92,1.20),(3.90,.84)],lambda z,y: .46-.10*np.maximum(0,y-1.35)-.05*np.clip((z-3.2)*1.4,0,1),.12,2); f.part(ca,'#ffffff',PAINT,1100,h=.022,B=1.8,centre=(0,1.2,-2.8)); f.f=ca
    f.peau(rond([(-.33,.92),(.33,.92),(.30,1.40),(-.30,1.40)],.06),'z',-1,NO,MATTE,.012,2); [f.trait([(-.27,1.0+.09*i),(.27,1.0+.09*i)],'z',-1,'#8d949e',.022,.016,METAL) for i in range(5)]
    for q in (-1,1):
        f.peau(cercle(q*.24,1.47,.065,12),'z',-1,BL,GLOW,.018,1); f.peau(rond([(2.35,1.0),(3.55,1.0),(3.50,1.34),(2.35,1.42)],.05),'x',q,NO,MATTE,.008,2); [f.trait([(2.42,1.07+.08*i),(3.46,1.07+.08*i)],'x',q,'#5a6069',.016,.012,METAL) for i in range(4)]
        # ailes rondes au-dessus des grandes roues
        f.brut(nappe(lambda u,v,q=q: (q*(.70+.52*v),.86+1.0*np.sin(.35+u*2.3),-.95+1.0*np.cos(.35+u*2.3)),14,2,.05),'#ffffff',PAINT,sdf=None); c_=box((q*.97,1.62,-.10),(.13,.085,.04),.03); f.part(c_,NO,MATTE,40,B=.4,centre=(q*.97,1.62,-.1)); f.brut(pose2(c_,rect(q*1.02,1.62,.11,.12,.02),'z',1,.006,1),RO,GLOW); f.brut(pose2(c_,rect(q*.90,1.62,.08,.12,.02),'z',1,.006,1),OR,GLOW)
        f.brut(tube([(0 if 0 else q*.20,.62,-3.25),(q*.66,.48,-3.25)],.06,6),NO,MATTE)
    f.part(box((0,.92,-1.15),(.42,.30,.85),.08),NO,MATTE,120,h=.03,B=1.5,centre=(0,.9,-1.1))
    # cabine : montants, toit, fermier à l'intérieur
    for q in (-1,1):
        for (z,y),(z2,y2) in (((.34,1.40),(.44,2.72)),((1.88,1.40),(1.72,2.72))): f.brut(tube([(q*.60,y,-z),(q*.56,y2,-z2)],.040,6),'#ffffff' if 0 else NO,MATTE)
        f.brut(tube([(q*.60,1.42,-.34),(q*.60,1.42,-1.88)],.040,6),NO,MATTE); f.brut(tube([(q*.62,2.35,-1.75),(q*.86,2.42,-1.86)],.014,4),NO,MATTE); f.part(box((q*.90,2.30,-1.88),(.07,.13,.025),.02),NO,MATTE,44,B=.4,centre=(q*.9,2.3,-1.88))
    f.part(box((0,2.80,-1.08),(.70,.075,.84),.07),'#ffffff',PAINT,320,h=.025,B=1.2,centre=(0,2.8,-1.08)); f.part(box((0,1.42,-1.1),(.60,.05,.78),.03),NO,MATTE,60,B=1.2,centre=(0,1.4,-1.1)); f.brut(tour([(.10,2.86),(.10,2.90),(.085,3.02),(.0,3.06)],12,c=(.35,0,-.55)),OR,GLOW)
    f.part(un(box((0,1.62,-.86),(.24,.06,.22),.05),box((0,1.88,-.62),(.24,.26,.05),.05,rot(-.12)),k=.04),'#3a3f49',MATTE,150,B=.8,centre=(0,1.8,-.8))
    if not botte: perso(f,(0,1.70,-.90),(0,2.08,-.86),(0,2.42,-.90),.155,np.pi,[((q*.09,1.70,-.92),(q*.14,1.74,-1.30),(q*.14,1.46,-1.45),(0,0,-1)) for q in (-1,1)],[((q*.20,2.12,-.88),(q*.30,1.94,-1.12),(q*.14,1.98,-1.38)) for q in (-1,1)],peau='#e9ac84',haut='#c9463c',bas='#2f5fa8',soulier='#2f6b3a',cheveux='#b98a4a',bouche='sourire',q=.6,g=1.05)
    if not botte: f.part(un(inter(ell((0,2.47,-.89),(.175,.155,.175)),plan((0,-1,0),-2.46),k=.01),ell((0,2.475,-1.04),(.11,.02,.13)),k=.02),'#3f8a4a',MATTE,150,B=.4,centre=(0,2.5,-.9))
    f.brut(anneau((0,1.98,-1.44),.17,.018,rot(.75),seg=14,s2=5),NO,MATTE); f.brut(tube([(0,1.45,-1.72),(0,1.96,-1.47)],.025,5),NO,MATTE)
    f.brut(tour([(.055,1.62),(.055,1.95),(.085,2.0),(.085,2.45),(.055,2.50),(.050,2.78),(.036,2.78),(.036,2.6)],12,c=(.28,0,-3.05)),'#8d949e',METAL,sdf=cap((.28,1.6,-3.05),(.28,2.8,-3.05),.07)); f.part(box((0,.66,-.12),(.09,.06,.16),.03),NO,MATTE,40,B=.4,centre=(0,.66,-.1)); tr=box((0,1.18,-.02),(.34,.11,.03),.02); f.part(tr,'#ff6a1a',MATTE,44,B=.6,centre=(0,1.18,0)); f.brut(pose2(tr,rect(0,1.18,.50,.13,.02,1),'z',1,.006,1),'#ffd02e',GLOW)
    if botte: return f
    return fini(f)
def p_tracteur():
    f=Auto('p_tracteur'); g=tracteur('x',True); greffe(f,g,S=.84); c=box((0,1.12,.16),(.46,.23,.25),.05); f.part(onde(c,lambda x,y,z: .012*np.sin(x*31+y*13)*np.sin(z*37+y*21)),'#d9b04a',MATTE,520,h=.018,B=.9,centre=(0,1.12,.16),teinte=lambda v,n,c: np.clip(c*(.86+.20*np.sin(v[:,0:1]*73+v[:,1:2]*41)*np.sin(v[:,2:3]*61)),0,1))
    for x in (-.22,.22): f.part(box((x,1.12,.16),(.016,.236,.256),.008),'#c0453a',MATTE,60,B=.7,centre=(x,1.12,.16))
    return fini(f)
def velo():
    f=Figure('velo'); 
    for z in (-.32,-1.42):
        f.brut(anneau((0,.35,z),.325,.030,rot(0,0,np.pi/2),seg=22,s2=6),NO,MATTE); f.brut(anneau((0,.35,z),.290,.010,rot(0,0,np.pi/2),seg=18,s2=4),CH,METAL); f.brut(tour([(.0,-.05),(.025,-.05),(.025,.05),(.0,.05)],6,c=(0,.35,z),M=rot(0,0,np.pi/2)),CH,METAL)
        for i in range(6): a=i*np.pi/6; d=A((0,np.cos(a),np.sin(a)))*.29; f.brut(tube([tuple(A((0,.35,z))-d),tuple(A((0,.35,z))+d)],.004,3,bouts=False),CH,METAL)
    T=lambda p,r=.022,c='#ffffff',m=PAINT: f.brut(tube(p,r,6),c,m)
    T([(0,.38,-.82),(0,.86,-.60)]); T([(0,.38,-.82),(0,.88,-1.24)],.026); T([(0,.84,-.62),(0,.90,-1.23)],.020); T([(0,.35,-.32),(0,.84,-.61)],.014); T([(0,.35,-.32),(0,.38,-.82)],.014); T([(0,.35,-1.42),(0,.55,-1.33),(0,1.02,-1.21)],.020,CH,METAL); f.part(un(ell((0,.905,-.60),(.075,.03,.13)),k=0),NO,MATTE,80,B=.4,centre=(0,.9,-.6))
    f.brut(tube([(-.22,1.0,-1.10),(-.21,1.03,-1.27),(0,1.05,-1.24),(.21,1.03,-1.27),(.22,1.0,-1.10)],.017,6,lisse=1),NO,MATTE); f.brut(tour([(.0,-.012),(.085,-.012),(.09,.012),(.0,.012)],12,c=(.05,.38,-.82),M=rot(0,0,np.pi/2)),CH,METAL)
    jb=[((.085,.93,-.64),(.115,.80,-1.00),(.115,.36,-.84),(0,0,-1)),((-.085,.93,-.64),(-.115,.66,-.94),(-.115,.55,-.66),(0,-.2,-1))]
    perso(f,(0,.99,-.62),(0,1.34,-.94),(0,1.60,-1.10),.150,np.pi,jb,[((q*.17,1.36,-.96),(q*.24,1.14,-1.02),(q*.20,1.05,-1.22)) for q in (-1,1)],peau='#e7b48f',haut='#ffffff',bas='#1f2735',soulier='#f4f4f0',cheveux='#4a3020',bouche='sourire',q=.8,g=.95,rx=0)
    C=(0,1.60,-1.10); M=rot(0,np.pi)
    # casque à aérations, sac à dos, feu, réflecteurs
    f.part(vue(moins(inter(ell((0,.05,-.02),(.180,.175,.205)),plan((0,-1,0),-.04),k=.01),un(*[box((x,.19,-.02),(.014,.06,.15),.008) for x in (-.09,-.03,.03,.09)],k=0),k=.008),C,M),'#f4f4f0',PAINT,420,h=.010,B=.5,centre=C)
    f.part(box((0,1.28,-.68),(.135,.19,.085),.06,rot(-.72)),'#f2b92e',MATTE,150,B=.6,centre=(0,1.28,-.68)); f.brut(nappe(lambda u,v: ((u-.5)*.22,1.24+.03*v,-.575-.02*v),2,2,.01),'#ffffff',GLOW); f.part(box((0,.80,-.47),(.04,.028,.022),.012),RO,GLOW,40,B=.3,centre=(0,.8,-.47)); f.bilan(); return f.cuire(force=.9)
VB='#22303d'
JB,GB='#d9333a','#8d939c'                       # le rouge et le gris des bandes en biais ; le jaune est la peinture du véhicule
def portebus(f,q,c,l=.36):
    """double porte vitrée, de bas en haut"""
    f.peau(rond([(c-l,.40),(c+l,.40),(c+l,2.20),(c-l,2.20)],.04),'x',q,NO,MATTE,.012,2)
    for a,b in ((c-l+.035,c-.02),(c+.02,c+l-.035)): f.peau(rond([(a,.50),(b,.50),(b,2.12),(a,2.12)],.04),'x',q,VI,GLASS,.020,2)
def biais(f,t,c,w,col,y0,y1,n,k=.62):
    """bande peinte en biais, des deux côtés, de y0 à y1 ; c et w : milieu et demi-largeur le long du bus, à mi-hauteur"""
    g=reg(lambda x,y,z: np.maximum(np.maximum(np.abs((-z-c)-k*(y-1.3))-w,y0-y),np.maximum(y-y1,.62-np.abs(x)))); d=inter(off(t,.007),g,k=.003); d=moins(d,un(*[cyl((q*1.0,.36,-z),.39,.42,.02,rot(0,0,np.pi/2)) for z in f.w for q in (-1,1)],k=0)) if f.w else d
    f.part(d,col,METAL,n,h=.026,B=1.35,centre=(0,1.3,-c))
def caissebus(f,za,zb,av,ar,wz,n):
    """une caisse du bus articulé, toute droite : avant plat (av), arrière plat (ar), ou ouverte sur un soufflet"""
    lg=lambda z,y: .930-.035*np.maximum(0,y-1.5)-(.035*np.clip((z-zb+.35)*3,0,1)**2 if av else 0)-(.03*np.clip((za+.3-z)*3,0,1)**2 if ar else 0); p=[(za,.30),(za,.32),(za,.36),(za,2.36),(za,2.46),(za,2.48),(za+.04,2.49)]
    if ar: p=[(za+.05,.30),(za+.01,.5),(za,1.2),(za+.03,2.25),(za+.12,2.46)]
    q_=[(zb-.04,2.49),(zb,2.48),(zb,2.46),(zb,2.36),(zb,.36),(zb,.32),(zb,.30),(zb-.04,.30)]
    if av: q_=[(zb-.22,2.49),(zb-.10,2.42),(zb-.05,2.2),(zb,1.05),(zb+.02,.62),(zb-.02,.30)]
    t=coque(([] if ar else [(za+.04,.30)])+p+[((za+zb)/2,2.49)]+q_,lg,.09,1); f.tole(t,n,passages=[(z,.80) for z in wz],wr=.36,l=zb,h=.026,cz=-(za+zb)/2,B=2.1); f.w=wz; f.f=off(t,.008); f.t=t
    if wz: f.roues(wz,.81,.36,w=.22,jante='#aeb4bd',style='tole',seg=18)
def toitbus(f,c,l): f.part(box((0,2.53,-c),(.60,.06,l),.05),'#d9dce1',MATTE,120,h=.03,B=1.,centre=(0,2.53,-c))
def p_bus():
    f=Auto('p_bus'); caissebus(f,1.0,4.18,True,False,(2.72,),3400); biais(f,f.t,1.95,.62,JB,1.02,2.6,900); biais(f,f.t,2.21,.50,GB,.32,1.0,560)
    for q in (-1,1):
        f.trait([(1.02,1.12),(4.02,1.12)],'x',q,NO,.018,.010)
        for a,b in (((1.10,1.72),(1.80,2.54),(2.62,3.36),(3.46,4.00)) if q<0 else ((1.80,2.46),(2.54,3.18))): f.vitre([(a,1.20),(b,1.20),(b,2.10),(a,2.10)],'x',q,.04)
        # rétroviseur, au bout d'un bras qui part du toit
        f.brut(tube([(q*.84,2.28,-4.05),(q*1.04,2.30,-4.28),(q*1.08,2.12,-4.32)],.022,5,lisse=1),NO,MATTE); g=box((q*1.08,1.92,-4.31),(.065,.21,.05),.04); f.part(g,NO,MATTE,70,B=.5,centre=(q*1.08,1.92,-4.31)); f.brut(pose2(g,rect(q*1.08,1.92,.09,.34,.03,2),'z',1,.004,1),VI,GLASS)
        # phares carrés et clignotants
        f.peau(rect(q*.60,.66,.42,.17,.03),'z',-1,'#2a2e36',MATTE,.010,2); f.peau(rect(q*.73,.66,.13,.12,.02),'z',-1,OR,GLOW,.018,2)
        for x in (.44,.58): f.peau(rect(q*x,.66,.12,.12,.02),'z',-1,BL,GLOW,.018,2)
    portebus(f,1,3.62); portebus(f,1,1.42,.32)
    # l'avant tout plat : un seul grand pare-brise, la destination derrière la vitre
    f.vitre([(-.80,1.02),(.80,1.02),(.77,2.36),(-.77,2.36)],'z',-1,.10); f.peau(rect(0,2.18,1.30,.20,.03),'z',-1,'#101318',MATTE,.016,2); mot(f,'71',-.44,2.12,.12,'z',-1,'#ffb02e',GLOW,e=.024); mot(f,'TANTO^T',.14,2.12,.105,'z',-1,'#ffb02e',GLOW,e=.024)
    f.trait([(-.80,.48),(.80,.48)],'z',-1,NO,.055,.014); [f.trait([(x,1.06),(x+.46,1.24)],'z',-1,NO,.024,.022) for x in (-.62,.06)]; f.peau(rect(0,.385,.46,.10,.02),'z',-1,PQ,MATTE,.016,2)
    f.peau(rect(2.70,2.29,.98,.17,.03),'x',1,'#101318',MATTE,.012,2); mot(f,'71',2.37,2.24,.105,'x',1,'#ffb02e',GLOW,e=.018); mot(f,'TANTO^T',2.84,2.24,.095,'x',1,'#ffb02e',GLOW,e=.018); mot(f,'BIENVENUE',3.62,2.26,.090,'x',1,NO,e=.012)
    mot(f,'TANTO^T',1.80,.58,.165,'x',-1,'#ffffff',e=.020)
    toitbus(f,2.6,.75); return fini(f)
def p_bussouf():
    """le soufflet gris : des plis carrés, au milieu de l'articulation"""
    f=Auto('p_bussouf'); N=5
    for i in range(N): f.part(box((0,1.38,(i-(N-1)/2)*.135),(.895,1.03,.030),.028),'#8a8f98',MATTE,150,h=.045,B=1.6,centre=(0,1.38,0))
    f.part(box((0,1.38,0),(.835,.985,.34),.05),'#4b4f58',MATTE,140,h=.05,B=1.6,centre=(0,1.38,0)); return fini(f)
def p_busmil():
    f=Auto('p_busmil'); caissebus(f,-1.50,-.28,False,False,(-1.02,),1500); biais(f,f.t,-.78,.34,JB,1.02,2.6,520); biais(f,f.t,-.62,.20,GB,.32,1.0,260)
    for q in (-1,1):
        f.trait([(-1.48,1.12),(-.30,1.12)],'x',q,NO,.018,.010)
        for a,b in ((-1.42,-.92),(-.84,-.36)): f.vitre([(a,1.20),(b,1.20),(b,2.10),(a,2.10)],'x',q,.04)
    toitbus(f,-.9,.34); return fini(f)
def p_busarr():
    f=Auto('p_busarr'); caissebus(f,-2.02,-.28,False,True,(-1.42,),2100); biais(f,f.t,-.98,.40,JB,1.02,2.6,620); biais(f,f.t,-.74,.22,GB,.32,1.0,280)
    for q in (-1,1):
        f.trait([(-1.92,1.12),(-.30,1.12)],'x',q,NO,.018,.010)
        for a,b in (((-1.88,-1.40),(-1.32,-.86),(-.78,-.36)) if q<0 else ((-1.88,-1.46),(-1.38,-1.02))): f.vitre([(a,1.20),(b,1.20),(b,2.10),(a,2.10)],'x',q,.04)
        c_=rect(q*.76,.80,.13,.40,.03); f.trait(c_,'z',1,NO,.018,.010,ferme=True); f.peau(c_,'z',1,RO,GLOW,.018,1); f.peau(rect(q*.76,1.12,.13,.12,.02),'z',1,OR,GLOW,.018,1); f.peau(rect(q*.76,.70,.09,.09,.02),'z',1,'#fff3e2',GLOW,.024,1)
    portebus(f,1,-.66,.28)
    f.vitre([(-.70,1.36),(.70,1.36),(.67,1.96),(-.67,1.96)],'z',1,.06); [ombre_tete(f,x,1.62,.72,'#b98d70',c) for x,c in ((-.38,'#3a2a20'),(.0,'#d8d4cc'),(.36,'#a5642c'))]
    f.peau(rect(0,2.18,1.06,.26,.03),'z',1,'#101318',MATTE,.010,2); mot(f,'71',-.18,2.09,.18,'z',1,'#ffb02e',GLOW,e=.02); f.peau(cercle(.24,2.18,.065,12),'z',1,'#ffb02e',GLOW,.02,1)
    f.peau(rond([(-.58,.62),(.58,.62),(.58,1.14),(-.58,1.14)],.04),'z',1,GB,METAL,.010,2); mot(f,'TANTO^T',0,.79,.19,'z',1,JB,e=.020); f.trait([(-.76,.40),(.76,.40)],'z',1,NO,.09,.016); f.plaque(.52,w=.40); return fini(f)
def chars():
    """le chou de Bruxelles qui traverse"""
    f=Figure('chou'); chou(f,(0,.48,-.5),.50,3000,col=('#8ed154','#5fa53a')); f.bilan(); return f.cuire(force=1.,portee=.5)
FAB=dict(van=van,ambulance=ambulance,p_combi=combi,p_camion=camion,truck=truck,chouxtruck=chouxtruck,caravan=caravane,convoi=convoi,tracteur=tracteur,p_tracteur=p_tracteur,velo=velo,p_bus=p_bus,p_busarr=p_busarr,p_busmil=p_busmil,p_bussouf=p_bussouf,chou=chars)
