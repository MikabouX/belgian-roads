"""Le baraki (tête, corps assis, corps debout, au volant), l'ouvrier et l'automobiliste en panne. Face à +z."""
from sculpt import *
PE='#eab78f'; BLEU='#2e4f9a'; BR=['#1d2027','#ffd02e','#d9282e']
def tete(f,C,R,M=None,q=1.):
    """bonnet noir, gros nez, barbe de trois jours et grand sourire"""
    M=np.eye(3,dtype=F) if M is None else M; L=lambda g: vue(g,C,M); N=lambda n: int(n*q)
    cr=un(ell((0,0,0),(R,R*1.06,R*.98)),ell((0,-.42*R,.20*R),(.72*R,.56*R,.68*R)),k=.14*R); cr=un(cr,ell((0,-.08*R,1.06*R),(.27*R,.24*R,.25*R)),ell((1.0*R,-.05*R,0),(.14*R,.24*R,.18*R)),ell((-1.0*R,-.05*R,0),(.14*R,.24*R,.18*R)),k=.05*R)
    def teinte(v,n,c):
        q_=(v-A(C))@M/R; c=joue(v,c,(v-A(C))@M,R); b=np.clip((-.20-q_[:,1]+.14*np.abs(q_[:,0]))/.16,0,1)*np.clip((q_[:,2]+.35)/.3,0,1)*np.clip((np.hypot(q_[:,0]*.9,q_[:,1]+.42)-.18)/.12,0,1); nz=np.exp(-((q_[:,0]/.30)**2+((q_[:,1]+.08)/.26)**2+((q_[:,2]-1.12)/.30)**2)); c=c*(1-b[:,None]*.42)+rgb('#5b4a42')*b[:,None]*.42; return np.clip(c+nz[:,None]*np.array([.02,-.20,-.18],F),0,1)
    f.part(L(cr),PE,MATTE,N(900),h=R*.045,B=R*2.2,centre=C,teinte=teinte)
    for s in (-1,1):
        f.part(L(ell((s*.35*R,.20*R,.80*R),(.21*R,.24*R,.19*R))),'#ffffff',PAINT,N(90),h=R*.03,B=R*2,centre=C); f.part(L(ell((s*.32*R,.19*R,.965*R),(.105*R,.13*R,.055*R))),'#1a1512',PAINT,N(50),h=R*.022,B=R*2,centre=C,ombre=False); f.part(L(sph((s*.32*R+.035*R,.245*R,1.005*R),.035*R)),'#ffffff',GLOW,24,h=R*.014,B=R*2,centre=C,ombre=False)
        f.brut(bouge(tube([(s*.60*R,.44*R,.76*R),(s*.40*R,.56*R,.86*R),(s*.17*R,.47*R,.95*R)],[.045*R,.07*R,.05*R],5,lisse=1),C,M),'#3b2a20',MATTE)
    rg=reg(lambda x,y,z: np.maximum(np.maximum(np.hypot(x,(y+.24*R)*.95)-.44*R,y+.32*R+.10*R*(x/(.44*R))**2*-1),-z)); f.part(L(peint(cr,rg,.02*R)),'#6e1f1a',MATTE,N(150),h=R*.03,B=R*2,centre=C)
    de=reg(lambda x,y,z: np.maximum(np.maximum(np.abs(x)-.30*R,np.abs(y+.385*R-.08*(x/R)**2*R)-.055*R),-z)); f.part(L(peint(cr,de,.045*R)),'#ffffff',PAINT,N(90),h=R*.025,B=R*2,centre=C)
    la=reg(lambda x,y,z: np.maximum(np.hypot(x,(y+.68*R)*1.4)-.17*R,-z)); f.part(L(peint(cr,la,.035*R)),'#e0605c',MATTE,N(50),h=R*.03,B=R*2,centre=C,ombre=False)
    bo=inter(ell((0,.18*R,-.06*R),(1.10*R,1.12*R,1.10*R)),plan((0,-1,.10),-.30*R),k=.05*R); bo=onde(bo,lambda x,y,z: .008*R*np.sin(np.arctan2(x,z)*20)); f.part(L(bo),'#15161a',MATTE,N(700),h=R*.05,B=R*2.4,centre=C)
    rv=onde(vue(tor((0,0,0),1.02*R,.155*R),(0,.36*R,-.05*R),rot(-.12)),lambda x,y,z: .012*R*np.sin(np.arctan2(x,z)*20)); f.part(L(rv),'#1f2025',MATTE,N(620),h=R*.045,B=R*2.4,centre=C)
    f.part(L(onde(sph((0,1.34*R,-.10*R),.20*R),lambda x,y,z: .02*R*np.sin(x*60/R*.3)*np.sin(z*60/R*.3))),'#e9e6dc',MATTE,N(110),h=R*.05,B=R*2.6,centre=C)
def echarpe(f,c,R,r,M=None,n=9):
    """écharpe tricolore en tours de cou"""
    M=np.eye(3,dtype=F) if M is None else M
    for i in range(n): a0=i*2*np.pi/n; f.brut(bouge(anneau((0,0,0),R,r,None,seg=4,s2=8,arc=2*np.pi/n+.03,a0=a0),c,M),BR[i%3],MATTE)
    f.sdf.append((vue(tor((0,0,0),R,r),c,M),A(c)-R-.7,A(c)+R+.7))
def pan(f,p,l,n=8,d0=0):
    """pan d'écharpe : bandes tricolores le long d'une courbe p(t), largeur l selon x"""
    for i in range(n): f.brut(nappe(lambda u,v,i=i: tuple(A(p((i+u)/n))+A((( v-.5)*l,0,0))),4,3,.022),BR[(i+d0)%3],MATTE)
    f.brut(quads([],[])[0] if 0 else nappe(lambda u,v: tuple(A(p(1.+u*.05))+A(((v-.5)*l*.96,0,0))),2,9,.008),'#e9e6dc',MATTE)
def barakihead(): f=Figure('barakihead'); tete(f,(0,.17,.02),.185); f.bilan(); return f.cuire(force=.9,portee=.5)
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
    echarpe(f,(0,1.405,.01),.140,.056,rot(.12)); pan(f,lambda t: (.10+.02*np.sin(t*3),1.33-.42*t,.20+.075*np.sin(min(t,1)*2.2)+.02*np.sin(t*9)),.13,6)
    f.bilan(); return f.cuire(force=.95)
def guybody():
    f=Figure('guybody'); tronc(f,-.09)
    ja=un(ell((0,.60,-.02),(.235,.13,.19)),*[chain([(s*.12,.555,.0),(s*.155,.555,.40),(s*.155,.14,.41)],[.128,.108,.085],k=.04) for s in (-1,1)],k=.045); ja=onde(ja,lambda x,y,z: .008*np.sin(y*40+z*20)); f.part(ja,BLEU,MATTE,1400,h=.017,B=.8,centre=(0,.4,.2)); f.part(peint(ja,reg(lambda x,y,z: np.maximum(np.maximum(np.where(z>.36,np.abs(z-.41),np.abs(y-.555))-.026,.17-np.abs(x)),-z+.05)),.010),'#ffffff',MATTE,300,h=.013,B=.8,centre=(0,.4,.2))
    for s in (-1,1): f.part(un(cap((s*.155,.16,.41),(s*.155,.07,.41),.056,.056),ell((s*.158,.055,.50),(.062,.048,.13)),k=.04),'#f7f7f4',MATTE,200,B=.5,centre=(s*.15,.1,.45)); f.part(inter(ell((s*.158,.0,.475),(.092,.060,.205)),plan((0,1,0),.022),k=.012),'#1d2027',MATTE,180,B=.5,centre=(s*.15,.0,.45)); f.part(moins(ell((s*.158,.045,.53),(.094,.082,.075)),ell((s*.158,.035,.53),(.074,.060,.12)),k=.006),'#e8413a',PAINT,220,h=.010,B=.5,centre=(s*.15,.05,.5))
    echarpe(f,(0,1.215,.01),.140,.052,rot(.12)); pan(f,lambda t: (.10+.02*np.sin(t*3),1.14-.42*t,.20+.075*np.sin(min(t,1)*2.2)+.02*np.sin(t*9)),.13,6)
    f.bilan(); return f.cuire(force=.95)
def pilote():
    """au volant de la Titine : la tête et l'écharpe dépassent du toit ouvrant (repère de la voiture, regard vers -z)"""
    f=Figure('pilote'); X=-.13; M=rot(0,np.pi-.10); C=(X,1.93,-1.42); tete(f,C,.215,M,.9)
    f.part(un(cap((X,1.25,-1.32),(X,1.52,-1.36),.22,.18),cap((X-.24,1.55,-1.36),(X+.24,1.55,-1.36),.10,.10),k=.08),'#f7f5ee',MATTE,340,B=.9,centre=(X,1.4,-1.35))
    for s in (-1,1): f.part(chain([(X+s*.25,1.55,-1.37),(X+s*.30,1.36,-1.52),(X+s*.15,1.40,-1.74)],[.085,.07,.06],k=.03),PE,MATTE,200,B=.8,centre=(X+s*.2,1.4,-1.5))
    echarpe(f,(X,1.69,-1.38),.150,.068,rot(-.10))
    pan(f,lambda t: (X-.12-.16*t,1.74+.74*t-.26*t*t+.050*np.sin(t*8.5),-1.27+1.12*t),.17,10); pan(f,lambda t: (X+.04+.05*np.sin(t*3),1.76+.80*t-.30*t*t+.055*np.sin(t*8.5+1.6),-1.24+.86*t),.15,8,1)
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
FAB=dict(barakihead=barakihead,baraki=baraki,guybody=guybody,pilote=pilote,worker=ouvrier,panneman=panne)
