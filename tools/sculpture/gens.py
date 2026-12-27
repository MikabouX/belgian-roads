"""Le baraki (tête, corps assis, corps debout, au volant), l'ouvrier et l'automobiliste en panne. Face à +z."""
from sculpt import *
PE='#eab78f'; BLEU='#2e4f9a'; PI_=np.pi; BR=['#1d2027','#ffd02e','#d9282e']
CUIR='#23252c'; CHEV='#3a261a'
def tete(f,C,R,M=None,q=1.):
    """la tête de l'icône : visage long, mâchoire large, gros nez rose, yeux ronds noisette, grand rire à deux rangées de dents, barbe grise de trois jours, cheveux en bataille sous un bonnet côtelé"""
    M=np.eye(3,dtype=F) if M is None else M; L=lambda g: vue(g,C,M); N=lambda n: max(20,int(n*q)); E=lambda c,r,m=None: ell(tuple(R*x for x in c),tuple(R*x for x in r),m); K=lambda a,b,r1,r2: cap(tuple(R*x for x in a),tuple(R*x for x in b),R*r1,R*r2)
    P=lambda g,c,mat=MATTE,n=100,h=.05,**o: f.part(L(g),c,mat,N(n),h=R*h,B=R*2.6,centre=C,**o)
    cr=un(E((0,.26,-.06),(.80,.98,.88)),E((0,-.52,.10),(.68,.66,.70)),E((0,-.98,.26),(.40,.27,.36)),*[E((s*.46,-.20,.46),(.34,.30,.34)) for s in (-1,1)],k=.16*R)
    cr=un(cr,*[E((s*.33,.50,.66),(.27,.12,.16),rot(0,0,-s*.12)) for s in (-1,1)],k=.10*R)
    nez=un(K((0,.24,.76),(0,-.06,1.02),.12,.17),E((0,-.15,1.16),(.29,.265,.28)),*[E((s*.20,-.20,1.00),(.13,.12,.16)) for s in (-1,1)],k=.09*R); cr=un(cr,nez,k=.07*R)
    # la bouche : grande ouverte, les coins remontent
    haut=lambda x: -.46+.34*np.abs(x)**1.6; bo=lambda e=0.: reg(lambda x,y,z: np.maximum(np.maximum(np.hypot(x/(.50+e),(y/R*1.+.44*1.)/(.52+e)) if 0 else (np.hypot(x/R/(.52+e),(y/R+.42)/(.52+e))-1)*R*.5,(y/R-haut(x/R)-e)*R),(.30-z/R)*R))
    pe=moins(cr,bo(),k=.04*R)
    or_=un(*[moins(E((s*.88,-.03,-.04),(.13,.27,.18),rot(0,-s*.35)),E((s*.97,-.01,.03),(.07,.17,.10)),k=.03*R) for s in (-1,1)]); pe=un(pe,or_,k=.05*R)
    rnd=np.random.RandomState(4)
    def teinte(v,n,c):
        p=(v-A(C))@M/R; x,y,z=p.T; ax=np.abs(x); gr=lambda d,w: np.exp(-(d/w)**2)
        ba=np.clip((-.22-y+.42*ax*(ax>.25))/.20,0,1)*np.clip((z+.40)/.35,0,1)*(1-.75*gr(np.hypot(ax-.44,y+.20),.24)); ba=np.maximum(ba,np.clip((.50-np.abs(y+.32))/.2,0,1)*np.clip((ax-.60)/.12,0,1)*np.clip((z+.25)/.2,0,1)*np.clip((.35-z)/.15,0,1)*.9)
        gn=.80+.20*rnd.rand(len(v)); ba=np.clip(ba,0,1)*.80*gn; c=c*(1-ba[:,None])+rgb('#7b7673')*ba[:,None]
        nr=gr(np.sqrt((x/.32)**2+((y+.15)/.28)**2+((z-1.16)/.34)**2),1.0); c=c*(1-.62*nr[:,None])+rgb('#ee7a70')*.62*nr[:,None]
        jo=gr(np.hypot((ax-.50)/.26,(y+.12)/.20),1.)*(z>.2); c=c+np.array([.03,-.13,-.12])*jo[:,None]; c=c+np.array([.01,-.12,-.10])*(gr((ax-.90)/.16,1.)*gr((y+.02)/.3,1.))[:,None]
        # le pli du rire, du nez au coin de la bouche, les cernes et le front
        t=np.clip((-.08-y)/.46,0,1); pl=gr(ax-(.30+.36*t-.05*np.sin(t*3.1)),.045)*(y<-.06)*(y>-.56)*(z>.3); ce=gr(y-(-.045+.25*(ax-.34)**2),.035)*(ax>.12)*(ax<.60)*(z>.4); fr=sum(gr(y-(yy+.05*np.cos(x*4)),.026) for yy in (.80,.90))*(ax<.42)*(z>.3)
        o=np.clip(.55*pl+.42*ce+.35*fr,0,.6)[:,None]; c=c*(1-o)+rgb('#b36f51')*o
        lv=np.clip(1-np.abs(np.maximum(np.hypot(x/.52,(y+.42)/.52)-1,(y-haut(x))*2.))/.13,0,1)*(z>.3); c=c*(1-.55*lv[:,None])+rgb('#b4554a')*.55*lv[:,None]
        return np.clip(c,0,1)
    P(pe,'#e3a47c',n=3000,h=.036,teinte=teinte)
    P(inter(off(cr,-.15*R),bo(.03),k=.0),'#5a1414',n=170,ombre=False)                    # le fond de la gorge
    dent=lambda g,sx: onde(g,lambda x,y,z: .016*R*np.exp(-((((x/R)/sx+.5)%1-.5)/.10)**2))
    P(dent(inter(un(off(cr,-.03*R)),reg(lambda x,y,z: np.maximum(np.maximum((y/R-haut(x/R)-.01)*R,(haut(x/R)-.175-.03*np.cos(x/R*6)-y/R)*R),np.maximum((np.abs(x)-.44*R),(.34*R-z)))),k=.02*R),.155),'#fdfaf0',PAINT,520,.024,ombre=False)
    P(dent(inter(off(cr,-.075*R),reg(lambda x,y,z: np.maximum(np.maximum(y/R+.800-.22*(x/R)**2,-(y/R+.96))*R,np.maximum(np.abs(x)-.27*R,.45*R-z))),k=.02*R),.125),'#f6f1e2',PAINT,330,.026,ombre=False)
    P(moins(E((0,-.74,.36),(.26,.12,.32),rot(.18)),E((0,-.64,.48),(.03,.10,.4)),k=.05*R),'#d8605e',PAINT,150,.04,ombre=False)
    for s in (-1,1):
        O=(s*.315,.215,.665); r=.265; P(sph(tuple(R*x for x in O),r*R),'#ffffff',PAINT,300,.03)
        d=A((-s*.05,.02,1.)); d/=np.linalg.norm(d); D_=vers(tuple(d))
        for k_,(rr,co) in enumerate(((.150,'#5a3517'),(.118,'#a8692c'),(.066,'#0d0a08'))): O_=tuple(R*x for x in O); P(inter(sph(O_,(r+.010+.010*k_)*R),lambda Q,O_=O_,rr=rr,d=d: (n_(np.cross(Q-A(O_),d.astype(F)))-rr*R+(((Q-A(O_))@d.astype(F))<0)*9.).astype(F)),co,PAINT,110,.020,ombre=False)
        e=R*(A(O)+A((.052,.062,.0))+d*(r+.012)); P(sph(tuple(e),.030*R),'#ffffff',GLOW,24,.016,ombre=False)
        sph_=E(O,(r+.045,r+.045,r+.045)); P(inter(sph_,plan((0,-1.,.28),-(O[1]+.150)*R+.28*O[2]*R),k=.02*R),'#dc9c76',n=190,h=.034); P(inter(sph_,plan((0,1.,.18),(O[1]-.165)*R+.18*O[2]*R),k=.02*R),'#d99a78',n=150,h=.034)
        # sourcils épais, levés de surprise
        su=un(*[E((s*(.13+.115*i),.58+.12*np.sin((i+.6)/5.*PI_)+.012*(i%2),.87-.012*i-.022*i*i),(.095,.075-.007*i,.075),rot(0,0,s*(.60-.32*i))) for i in range(5)],k=.03*R); P(onde(su,lambda x,y,z: .010*R*np.sin(x/R*60+y/R*25)),CHEV,n=190,h=.028)
    # les cheveux qui dépassent
    for s in (-1,1):
        for i in range(11):
            a=-.28+i*.25; ca,sa=np.cos(a),np.sin(-a); y=.50-.04*(i%3); l=.26+.20*((i*7)%5)/4; b=A((s*ca*.82,y,sa*.86-.02)); o=A((s*ca,0,sa)); w=.10+.05*((i*3)%4); g_=.10*((-1)**i)
            pts=[b,b+o*.13+A((0,-l*.40,g_*.4)),b+o*(.17+w*.4)+A((0,-l*.85,g_)),b+o*(.24+w)+A((0,-l*1.02,g_*1.3)),b+o*(.32+w)+A((0,-l*.86,g_*1.2))]; f.brut(bouge(tube([tuple(R*p) for p in pts],[.11*R,.115*R,.085*R,.055*R,.012*R],6,lisse=2),C,M),[CHEV,'#4d3524','#2c1c13'][i%3],MATTE)
    # le bonnet gris foncé, côtelé, un peu en arrière
    B=rot(-.24); G=lambda g: vue(g,(0,.29*R,.03*R),B); cot=lambda k_,am: (lambda x,y,z: am*R*np.cos(np.arctan2(x,z)*k_))
    def gris(v,n,c): p=((v-A(C))@M-A((0,.29*R,.03*R)))@B; return np.clip(c*(1.+.20*np.cos(np.arctan2(p[:,0],p[:,2])*30))[:,None],0,1)
    P(onde(G(inter(un(E((0,.36,-.02),(.93,.80,.95)),E((0,.98,-.10),(.50,.22,.50)),k=.2*R),plan((0,-1,0),-.44*R),k=.04*R)),lambda x,y,z: .016*R*np.cos(np.arctan2(x,z)*30)),'#4a4c53',n=1100,h=.040,teinte=gris)
    P(onde(G(lambda Q: (np.maximum(np.abs(np.hypot(Q[:,0]/1.02,Q[:,2]/1.05)-(.925+.03*np.cos((Q[:,1]/R-.55)*5))*R)-.062*R,np.abs(Q[:,1]-.55*R)-.17*R)-.02*R).astype(F)),lambda x,y,z: .022*R*np.cos(np.arctan2(x,z)*30)),'#54565e',n=1300,h=.038,teinte=gris)
def tricot(f,c,R,r,M=None):
    """l'écharpe de l'icône : grosses mailles, larges bandes noir, jaune, rouge"""
    M=np.eye(3,dtype=F) if M is None else M; g=onde(lambda P: (np.hypot((np.hypot(P[:,0],P[:,2])-R),P[:,1]*.72)-r).astype(F),lambda x,y,z: .055*r*np.cos(np.arctan2(x,z)*46)+.05*r*np.cos(y/r*7))
    def te(v,n,c_): q=(v-A(c))@M; k=(np.floor((np.arctan2(q[:,0],q[:,2])+PI_+.35)/(2*PI_)*7)%3).astype(int); m=.90+.10*np.cos(np.arctan2(q[:,0],q[:,2])*46); return np.array([rgb(x) for x in BR],F)[k]*m[:,None]
    f.part(vue(g,c,M),'#ffffff',MATTE,1500,h=r*.16,B=.6,centre=c,teinte=te)
def bout(f,p,l,n=8,d0=0,ep=.030):
    """un pan d'écharpe qui suit la courbe p(t), avec ses franges ; largeur l selon x"""
    for i in range(n): f.brut(nappe(lambda u,v,i=i: tuple(A(p((i+u)/n))+A(((v-.5)*l*(1+.05*np.cos((i+u)*PI_*2)),.006*np.sin(v*PI_*7),0))),4,7,ep),BR[(i+d0)%3],MATTE)
    e=A(p(1.)); d=e-A(p(.94)); d/=np.linalg.norm(d)
    for k in range(6): b=e+A(((k-2.5)/5*l*.92,0,0)); f.brut(tube([tuple(b),tuple(b+d*.05),tuple(b+d*.10+A((.008*(-1)**k,-.012,0)))],[.013,.012,.006],4),BR[(n+d0)%3],MATTE)
def veste(f,y,assis=False):
    """la veste noire, ouverte sur le marcel et le petit ventre ; les manches sont dessinées par le jeu"""
    P=lambda *q: (q[0],q[1]+y,q[2]); co=un(cap(P(0,.70,.0),P(0,1.10,-.02),.255,.215),ell(P(0,.80,.09),(.285,.225,.235)),ell(P(0,1.10,-.02),(.285,.14,.155)),cap(P(-.28,1.12,-.01),P(.28,1.12,-.01),.112,.112),k=.09); co=off(co,.022)
    ouvert=reg(lambda x,Y,z: np.maximum(np.abs(x)-(.085+.10*np.clip((Y-y-.75)/.45,-.6,1)+.05*np.clip((.80-(Y-y))/.2,0,1)),-z+.02)); bas=reg(lambda x,Y,z: Y-(y+.60+.010*np.sin(np.arctan2(x,z)*6))); hau=reg(lambda x,Y,z: (y+1.30)-Y)
    v=moins(moins(moins(co,ouvert,k=.02),bas,k=.02),hau,k=.02); v=onde(v,lambda x,Y,z: .007*np.sin(np.arctan2(x,z)*7+Y*17)+.004*np.sin(Y*41+x*13)); f.part(v,CUIR,PAINT if 0 else MATTE,1700,h=.017,B=.9,centre=P(0,.95,0))
    f.brut(anneau(P(0,.625,.02),.262,.034,None,seg=26,s2=7),'#17181d',MATTE,lambda v_,n,c: c*(1+.25*np.cos(np.arctan2(v_[:,0:1],v_[:,2:3])*44)))
    for s in (-1,1):
        f.brut(tube([P(s*.150,.66,.285),P(s*.105,.78,.315),P(s*.120,.94,.250),P(s*.175,1.12,.165)],.011,5,lisse=1),'#b9bec8',METAL); f.part(box(P(s*.245,.78,.185),(.062,.008,.012),.004,rot(0,s*.75,s*.25)),'#b9bec8',METAL,40,h=.01,B=.4,centre=P(s*.245,.78,.185))
        f.part(un(cap(P(s*.12,1.20,.13),P(s*.21,1.24,.02),.040,.045),cap(P(s*.21,1.24,.02),P(s*.10,1.27,-.13),.045,.045),k=.03),'#1b1c22',MATTE,170,h=.018,B=.5,centre=P(s*.16,1.23,0))
def poing():
    """la grosse main de l'icône, poing fermé, posée au bout du bras (le bras arrive par en bas)"""
    f=Figure('poing'); pe='#e3a47c'; pa=un(ell((0,.075,0),(.070,.075,.052)),cap((0,-.02,0),(0,.04,0),.046,.050),k=.03); do=[cap((-.052+.035*i,.125-.006*abs(i-1.5),.020),(-.050+.034*i,.085,.062),.024,.022) for i in range(4)]; po=chain([(.055,.035,.020),(.082,.085,.045),(.045,.110,.082)],[.027,.025,.022],k=.015)
    f.part(un(un(pa,*do,k=.008),po,k=.010),pe,MATTE,420,h=.009,B=.3,centre=(0,.06,0),teinte=lambda v,n,c: np.clip(c-np.array([.0,.07,.06])*np.exp(-((v[:,1:2]-.115)/.02)**2),0,1)); f.brut(anneau((0,-.025,0),.056,.020,None,seg=14,s2=6),'#17181d',MATTE); f.bilan(); return f.cuire(force=.8,portee=.4)
def echarpe(f,c,R,r,M=None,n=9):
    """écharpe tricolore en tours de cou"""
    M=np.eye(3,dtype=F) if M is None else M
    for i in range(n): a0=i*2*np.pi/n; f.brut(bouge(anneau((0,0,0),R,r,None,seg=4,s2=8,arc=2*np.pi/n+.03,a0=a0),c,M),BR[i%3],MATTE)
    f.sdf.append((vue(tor((0,0,0),R,r),c,M),A(c)-R-.7,A(c)+R+.7))
def pan(f,p,l,n=8,d0=0):
    """pan d'écharpe : bandes tricolores le long d'une courbe p(t), largeur l selon x"""
    for i in range(n): f.brut(nappe(lambda u,v,i=i: tuple(A(p((i+u)/n))+A((( v-.5)*l,0,0))),4,3,.022),BR[(i+d0)%3],MATTE)
    f.brut(quads([],[])[0] if 0 else nappe(lambda u,v: tuple(A(p(1.+u*.05))+A(((v-.5)*l*.96,0,0))),2,9,.008),'#e9e6dc',MATTE)
def barakihead(): f=Figure('barakihead'); tete(f,(0,.215,.03),.176); f.bilan(); return f.cuire(force=.85,portee=.45)
def tronc(f,y,assis=False):
    """marcel blanc, petit ventre, épaules nues"""
    P=lambda *q: (q[0],q[1]+y,q[2]); co=un(cap(P(0,.70,.0),P(0,1.10,-.02),.235,.20),ell(P(0,.80,.10),(.265,.215,.225)),ell(P(0,1.10,-.02),(.265,.13,.145)),k=.09); pe=un(co,cap(P(-.27,1.12,-.01),P(.27,1.12,-.01),.098,.098),cap(P(0,1.10,0),P(0,1.32,.01),.085,.082),k=.05); f.part(pe,PE,MATTE,900,h=.017,B=.9,centre=P(0,.95,0),teinte=lambda v,n,c: np.clip(c-np.exp(-(np.hypot(v[:,0],v[:,1]-y-.70)/.024)**2)[:,None]*.35*(v[:,2:3]>.1),0,1))
    ou=reg(lambda x,Y,z: np.minimum(np.hypot((np.abs(x)-.31)*1.0,(Y-y-1.13)*.72)-.135,np.hypot(x*1.05,(Y-y-1.24)*(.62 if 1 else 1))-.135)); bas=reg(lambda x,Y,z: Y-(y+.655+.045*np.clip(z/.25,-1,1)+.008*np.sin(np.arctan2(x,z)*7)))
    ma=moins(moins(off(co,.016),ou,k=.012),bas,k=.012); f.part(onde(ma,lambda x,Y,z: .005*np.sin(np.arctan2(x,z)*9+Y*22)),'#f7f5ee',MATTE,1300,h=.015,B=.9,centre=P(0,.95,0))
def baraki():
    f=Figure('baraki'); tronc(f,.10)
    ja=un(ell((0,.80,.0),(.235,.14,.185)),*[chain([(s*.125,.74,0),(s*.145,.42,.025),(s*.145,.17,.0)],[.145,.112,.088],k=.04) for s in (-1,1)],k=.045); ja=onde(ja,lambda x,y,z: .009*np.sin(y*46+z*8)*np.clip((.45-y)/.25,0,1)); f.part(ja,BLEU,MATTE,1500,h=.017,B=.8,centre=(0,.5,0))
    f.part(peint(ja,reg(lambda x,y,z: np.maximum(np.maximum(np.abs(np.abs(np.abs(z)-0)-.0)-.030,.15-np.abs(x)),.20-y)),.010),'#ffffff',MATTE,320,h=.013,B=.8,centre=(0,.5,0))
    f.brut(anneau((0,.865,.0),.215,.020,rot(.10),seg=22,s2=5),'#27437f',MATTE); [f.brut(tube([(s*.02,.86,.205),(s*.05,.78,.235),(s*.045,.69,.215)],.008,5,lisse=1),'#ffffff',MATTE) for s in (-1,1)]
    for s in (-1,1):
        f.brut(anneau((s*.146,.165,0),.078,.022,None,seg=14,s2=6),'#27437f',MATTE); f.part(un(cap((s*.148,.19,-.005),(s*.15,.085,.0),.056,.056),ell((s*.155,.085,.085),(.062,.048,.13)),k=.04),'#f7f7f4',MATTE,220,B=.5,centre=(s*.15,.1,.05))
        f.part(inter(ell((s*.155,.028,.06),(.092,.060,.205)),plan((0,1,0),.052),k=.012),'#1d2027',MATTE,200,B=.5,centre=(s*.15,.03,.05)); f.part(moins(ell((s*.155,.075,.115),(.094,.082,.075)),ell((s*.155,.065,.115),(.074,.060,.12)),k=.006),'#e8413a',PAINT,260,h=.010,B=.5,centre=(s*.15,.08,.1))
    veste(f,.10); tricot(f,(0,1.385,.01),.128,.062,rot(.14)); bout(f,lambda t: (.085+.02*np.sin(t*3),1.34-.46*t,.225+.10*np.sin(min(t,1)*2.4)+.012*np.sin(t*9)),.135,7); bout(f,lambda t: (-.075-.03*t,1.33-.30*t,.235+.075*np.sin(min(t,1)*2.4)),.125,5,1)
    f.bilan(); return f.cuire(force=.95)
def guybody():
    f=Figure('guybody'); tronc(f,-.09)
    ja=un(ell((0,.60,-.02),(.235,.13,.19)),*[chain([(s*.12,.555,.0),(s*.155,.555,.40),(s*.155,.14,.41)],[.128,.108,.085],k=.04) for s in (-1,1)],k=.045); ja=onde(ja,lambda x,y,z: .008*np.sin(y*40+z*20)); f.part(ja,BLEU,MATTE,1400,h=.017,B=.8,centre=(0,.4,.2)); f.part(peint(ja,reg(lambda x,y,z: np.maximum(np.maximum(np.where(z>.36,np.abs(z-.41),np.abs(y-.555))-.026,.17-np.abs(x)),-z+.05)),.010),'#ffffff',MATTE,300,h=.013,B=.8,centre=(0,.4,.2))
    for s in (-1,1): f.part(un(cap((s*.155,.16,.41),(s*.155,.07,.41),.056,.056),ell((s*.158,.055,.50),(.062,.048,.13)),k=.04),'#f7f7f4',MATTE,200,B=.5,centre=(s*.15,.1,.45)); f.part(inter(ell((s*.158,.0,.475),(.092,.060,.205)),plan((0,1,0),.022),k=.012),'#1d2027',MATTE,180,B=.5,centre=(s*.15,.0,.45)); f.part(moins(ell((s*.158,.045,.53),(.094,.082,.075)),ell((s*.158,.035,.53),(.074,.060,.12)),k=.006),'#e8413a',PAINT,220,h=.010,B=.5,centre=(s*.15,.05,.5))
    veste(f,-.09); tricot(f,(0,1.195,.01),.128,.062,rot(.14)); bout(f,lambda t: (.085+.02*np.sin(t*3),1.15-.44*t,.225+.10*np.sin(min(t,1)*2.4)+.012*np.sin(t*9)),.135,7); bout(f,lambda t: (-.075-.03*t,1.14-.30*t,.235+.075*np.sin(min(t,1)*2.4)),.125,5,1)
    f.bilan(); return f.cuire(force=.95)
def pilote():
    """au volant de la Titine : la tête et l'écharpe dépassent du toit ouvrant (repère de la voiture, regard vers -z)"""
    f=Figure('pilote'); X=-.13; M=rot(0,np.pi-.10); C=(X,1.965,-1.40); tete(f,C,.205,M,.5)
    f.part(un(cap((X,1.25,-1.32),(X,1.52,-1.36),.235,.19),cap((X-.25,1.55,-1.36),(X+.25,1.55,-1.36),.115,.115),k=.08),CUIR,MATTE,340,B=.9,centre=(X,1.4,-1.35))
    for s in (-1,1): f.part(chain([(X+s*.25,1.55,-1.37),(X+s*.30,1.36,-1.52),(X+s*.15,1.40,-1.74)],[.100,.085,.070],k=.03),CUIR,MATTE,200,B=.8,centre=(X+s*.2,1.4,-1.5)); f.part(un(sph((X+s*.150,1.42,-1.78),.066),ell((X+s*.125,1.47,-1.80),(.035,.03,.04)),k=.03),'#e3a47c',MATTE,110,B=.4,centre=(X+s*.15,1.42,-1.78))
    tricot(f,(X,1.69,-1.38),.150,.074,rot(-.10))
    bout(f,lambda t: (X-.12-.16*t,1.74+.74*t-.26*t*t+.050*np.sin(t*8.5),-1.27+1.12*t),.18,9); bout(f,lambda t: (X+.04+.05*np.sin(t*3),1.76+.80*t-.30*t*t+.055*np.sin(t*8.5+1.6),-1.24+.86*t),.16,7,1)
    f.brut(anneau((X,1.42,-1.80),.17,.020,rot(.95),seg=18,s2=5),'#f6efdc',PAINT); f.bilan(); return f.cuire(force=.9,portee=.7)
def ouvrier():
    f=Figure('worker'); OR_='#ff6a1a'; perso(f,(0,.86,0),(0,1.33,.02),(0,1.68,.03),.178,-.12,[((-.11,.82,0),(-.14,.46,.02),(-.15,.10,-.03),(-.25,0,1)),((.11,.82,0),(.17,.46,.08),(.13,.10,.04),(.2,0,1))],[((-.23,1.37,.02),(-.42,1.10,-.04),(-.22,.98,.12)),((.23,1.37,.02),(.40,1.16,.10),(.47,1.30,.24))],peau='#e2a87f',haut=OR_,bas='#2b3a55',soulier='#7a5530',cheveux='#4a3020',bouche='sourire',q=1.5,g=1.18,gb=1.2)
    tr=cap((0,.86,0),(0,1.33,.02),.160,.185); 
    for y in (1.00,1.20): f.brut(anneau((0,y,.01),.182+.012*(y>1.1),.017,None,seg=20,s2=4),'#f4ff5a',GLOW)
    for s in (-1,1): f.brut(tube([(s*.10,1.20,.205),(s*.12,1.36,.185),(s*.13,1.45,.05),(s*.12,1.36,-.13),(s*.10,1.2,-.185)],.019,4,lisse=1),'#f4ff5a',GLOW)
    M=rot(0,-.12); C=(0,1.68,.03); ca=un(inter(ell((0,.05,-.01),(.212,.225,.225)),plan((0,-1,0),-.075),k=.012),inter(ell((0,.085,.10),(.175,.018,.20)),plan((0,0,-1),0),k=.01),*[cap((x,.262-abs(x)*.25,.10),(x,.255-abs(x)*.25,-.12),.016,.016) for x in (-.07,0,.07)],k=.02); f.part(vue(ca,C,M),'#ffd02e',PAINT,520,h=.011,B=.6,centre=C)
    f.brut(tube([(.47,.16,.30),(.47,1.36,.24)],.020,7),'#b07f45',MATTE,sdf=cap((.47,.16,.3),(.47,1.36,.24),.02)); f.brut(tube([(.40,1.38,.24),(.54,1.38,.24)],.021,7),'#8a5a30',MATTE); f.brut(nappe(lambda u,v: (.47+(v-.5)*.21*(1-.35*max(0,u-.6)),.27-.27*u,.295+.03*np.cos((v-.5)*2.6)-.02),5,5,.014),'#9aa3ae',METAL)
    f.bilan(); return f.cuire(force=.95)
def panne():
    f=Figure('panneman'); perso(f,(0,.84,0),(0,1.31,.0),(0,1.65,.02),.172,.10,[((-.10,.80,0),(-.13,.45,.03),(-.14,.10,.0),(-.3,0,1)),((.10,.80,0),(.14,.45,.03),(.15,.10,.0),(.3,0,1))],[((-.22,1.35,.0),(-.42,1.18,.02),(-.24,1.02,.16)),((.22,1.35,.0),(.42,1.52,.06),(.46,1.84,.10))],peau='#e7b48f',haut='#e4ff2e',bas='#3a4358',soulier='#2a2a30',cheveux='#6b4326',coiffure='court',bouche='rire',q=1.4,g=1.12,gb=1.15)
    for y in (.98,1.16): f.brut(anneau((0,y,.0),.176+.012*(y>1.1),.016,None,seg=20,s2=4),'#ffffff',GLOW)
    for s in (-1,1): f.brut(tube([(s*.10,1.16,.19),(s*.12,1.33,.17),(s*.13,1.42,.04),(s*.12,1.33,-.13),(s*.10,1.16,-.18)],.018,4,lisse=1),'#ffffff',GLOW)
    f.part(box((.495,1.94,.13),(.040,.082,.010),.010,rot(0,.2,-.2)),'#20242c',PAINT,70,B=.4,centre=(.49,1.94,.12)); f.bilan(); return f.cuire(force=.95)
FAB=dict(poing=poing,barakihead=barakihead,baraki=baraki,guybody=guybody,pilote=pilote,worker=ouvrier,panneman=panne)
