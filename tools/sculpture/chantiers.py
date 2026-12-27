"""Les ouvriers des chantiers, très occupés à autre chose : cartes, barbecue, bain dans la benne, sieste, quilles, danse, tricot, pêche dans le nid-de-poule, trampoline. Face à +z (vers le joueur)."""
from sculpt import *
PI=np.pi; OR_='#ff6a1a'; JA='#ffd02e'; FL='#f4ff5a'; BOIS='#b98a55'; BOIS2='#96693a'; ROU='#d9282e'; NO='#22252c'; W='#ffffff'; CH='#c9ced6'
PX=['#eab78f','#c98a62','#f0c3a0','#8d5a3b']
ASSIS=((0,.56,0),(0,1.02,-.01),(0,1.38,.01),[((s*.11,.54,.03),(s*.17,.53,.43),(s*.17,.10,.44),(s*.15,0,1)) for s in (-1,1)])
DEBOUT=((0,.86,0),(0,1.33,.02),(0,1.68,.03),[((s*.11,.82,0),(s*.15,.46,.03),(s*.15,.10,.0),(s*.25,0,1)) for s in (-1,1)])
def fini(f): f.bilan(); return f.cuire(force=.95)
def casque(f,C,R,M,c=JA):
    k=R/.178; L=lambda g: vue(g,C,M); E=lambda a,b: ell(tuple(k*q for q in a),tuple(k*q for q in b))
    f.part(L(un(inter(E((0,.05,-.01),(.215,.23,.23)),plan((0,-1,0),-.075*k),k=.012),inter(E((0,.085,.10),(.18,.02,.205)),plan((0,0,-1),0),k=.01),k=.02)),c,PAINT,230,h=.02,B=.6,centre=C)
    f.brut(bouge(tube([(0,.17*k,.17*k),(0,.275*k,.06*k),(0,.285*k,-.06*k),(0,.18*k,-.20*k)],.018*k,5,lisse=1),C,M),c,PAINT)
def ouv(f,x,z,ry,pose_,bras,y=0.,peau=0,bouche='sourire',bas='#2b3a55',coif=JA,rx=0.,haut=OR_,q=.8,gilet=True,**o):
    """un ouvrier posé en (x, y, z), tourné de ry ; bras dans son repère à lui"""
    N=rot(0,ry); P=lambda p: tuple(N@A(p)+A((x,y,z))); D=lambda d: tuple(N@A(d)); h,t,c,j=pose_; R=.178
    perso(f,P(h),P(t),P(c),R,ry,[(P(a),P(b),P(e),D(d)) for a,b,e,d in j],[(P(a),P(b),P(e)) for a,b,e in bras],peau=PX[peau%4],haut=haut,bas=bas,soulier='#7a5530',cheveux=['#4a3020','#2a1d14','#a86a34','#1d1712'][peau%4],bouche=bouche,q=q,g=1.18,gb=1.2,rx=rx,**o)
    if gilet:
        a,b=A(h),A(t)
        for u in (.32,.74): f.brut(bouge(anneau((0,0,0),.186+.012*(u>.5),.018,None,seg=16,s2=4),P(tuple(a+(b-a)*u)),N),FL,GLOW)
        for s in (-1,1): f.brut(tube([P(tuple(b+A(d))) for d in ((s*.10,-.12,.20),(s*.12,.05,.175),(s*.13,.125,.03),(s*.12,.05,-.15),(s*.10,-.12,-.20))],.019,4,lisse=1),FL,GLOW)
    if coif: casque(f,P(c),R,N@rot(rx),coif)
    return P
B_=lambda *l: [((s*.23,h,.02),(s*e[0],e[1],e[2]),(s*w[0],w[1],w[2])) for s,h,e,w in l]
def seau(f,x,z,c='#2f74c4',h=.44): f.brut(tour([(0,h),(.20,h),(.215,h-.02),(.17,.0),(0,0)],14,c=(x,0,z)),c,PAINT)
def carte(f,p,M,dos=ROU,l=.105,h=.15):
    g=lambda k,l_,h_,e: (lambda u,v: tuple(A(p)+M@A(((u-.5)*2*l_*k,(v-.5)*2*h_,e))))
    f.brut(nappe(g(1,l,h,0),2,2,.010),W,PAINT); f.brut(nappe(g(1,l*.78,h*.82,-.012),2,2,.004),dos,PAINT)
def eventail(f,P,ry,p,n=4):
    for i in range(n): a=(i-(n-1)/2)*.30; carte(f,P((p[0]-np.sin(a)*.17,p[1]+.13*np.cos(a),p[2]+.004*i)),rot(0,ry+PI)@rot(.25)@rot(0,0,-a))
def cartes():
    f=Figure('ch_cartes'); f.part(un(cyl((0,.70,0),.045,.56,.02),cyl((0,.05,0),.05,.46,.02),k=.0),BOIS,MATTE,330,h=.06,B=1.2,centre=(0,.4,0)); f.part(cyl((0,.38,0),.34,.24,.02),BOIS2,MATTE,90,B=1,centre=(0,.4,0))
    J=B_((-1,1.03,(.33,.84,.20),(.17,.98,.44)),(1,1.03,(.33,.84,.20),(.17,.98,.44)))
    for i,(x,z,ry) in enumerate(((-1.02,-.05,PI/2-.25),(1.02,-.05,-PI/2+.25),(0,-1.02,0))):
        seau(f,x,z,['#2f74c4','#3f9a5d','#e8413a'][i]); P=ouv(f,x,z,ry,ASSIS,J,peau=i,bouche=['rire','sourire','rire'][i],coif=[JA,W,JA][i]); eventail(f,P,ry,(0,1.02,.54))
    for i,(x,z,a) in enumerate(((-.12,.12,.3),(.10,.18,-.4),(.02,-.08,1.1),(.26,-.05,.2),(-.30,-.06,-.7))): carte(f,(x,.755+.006*i,z),rot(0,a)@rot(PI/2),dos=ROU if i%2 else '#2f74c4')
    for i in range(5): f.part(ell((-.02+.10*np.cos(i*1.3),.80,.36+.06*np.sin(i*1.3)),(.05,.055,.05)),'#e0357f',PAINT,30,B=.4,centre=(0,.8,.36))          # la mise : des cuberdons
    return fini(f)
def saucisse(f,a,b,c='#a8482a'): f.part(cap(a,b,.038,.038),c,PAINT,40,B=.4,centre=a)
def cornet(f,p,k=1.):
    x,y,z=p; f.brut(tour([(0,-.17*k),(.03*k,-.16*k),(.10*k,.05*k),(.085*k,.05*k),(0,.02*k)],12,c=p),W,PAINT,lambda v,n,c: np.where(np.sin(np.arctan2(v[:,0:1]-x,v[:,2:3]-z)*6)>0,rgb(ROU),rgb(W)))
    for i in range(9): a=i*2.4; r=.018*k*np.sqrt(i); f.brut(tube([(x+r*np.cos(a),y,z+r*np.sin(a)),(x+2.3*r*np.cos(a),y+(.15+.03*(i%3))*k,z+2.3*r*np.sin(a))],.015*k,4),'#ffd34d',MATTE)
def barbecue():
    f=Figure('ch_barbecue'); x0=-.35                                      # une brouette pleine de braises en guise de barbecue
    f.part(moins(un(box((x0,.70,0),(.46,.17,.36),.09),box((x0,.62,0),(.36,.12,.28),.08),k=.05),box((x0,.86,0),(.40,.17,.30),.06),k=.02),'#3f9a5d',PAINT,340,h=.05,B=1.2,centre=(x0,.7,0)); f.part(box((x0,.75,0),(.40,.03,.30),.02),'#ff5a1c',GLOW,60,B=.8,centre=(x0,.75,0))
    f.brut(tour([(0,-.05),(.17,-.05),(.20,0),(.17,.05),(0,.05)],16,c=(x0-.62,.20,0),M=rot(PI/2)),NO,MATTE); [f.brut(tube([(x0-.62,.20,s*.09),(x0+.1,.50,s*.26),(x0+.92,.66,s*.30)],.028,5),CH,METAL) for s in (-1,1)]; [f.brut(tube([(x0+.30,.55,s*.27),(x0+.34,.0,s*.30)],.026,5),CH,METAL) for s in (-1,1)]
    for i in range(7): f.brut(tube([(x0-.40+i*.133,.885,-.33),(x0-.40+i*.133,.885,.33)],.011,4),CH,METAL)
    for i in range(5): saucisse(f,(x0-.32+i*.16,.925,-.12-.05*(i%2)),(x0-.30+i*.16,.925,.16))
    P=ouv(f,x0,-.72,0,DEBOUT,B_((-1,1.37,(.42,1.12,.10),(.30,1.10,.42)),(1,1.37,(.44,1.20,.08),(.34,1.34,.34))),peau=2,bouche='rire',coif=None,haut=OR_); C=P((0,1.68,.03))
    f.part(un(cyl((C[0],C[1]+.17,C[2]),.07,.165,.03),*[sph((C[0]+.13*np.cos(a),C[1]+.31,C[2]+.13*np.sin(a)),.115) for a in np.arange(5)*1.257],sph((C[0],C[1]+.36,C[2]),.13),k=.04),W,MATTE,280,h=.03,B=.8,centre=(C[0],C[1]+.28,C[2]))   # la toque
    f.part(inter(un(box((x0,.98,-.515),(.17,.24,.03),.03),box((x0,.72,-.53),(.20,.20,.03),.03),k=.05),plan((0,0,-1),.62),k=.0),W,MATTE,110,B=.8,centre=(x0,.9,-.52)); f.part(cap(P((.34,1.40,.40)),P((.36,1.62,.50)),.018,.018),BOIS2,MATTE,30,B=.6,centre=P((.35,1.5,.45))); f.part(vue(box((0,0,0),(.07,.09,.012),.012),P((.36,1.70,.53)),rot(.4)),CH,METAL,50,B=.4,centre=P((.36,1.7,.53)))
    seau(f,.98,.05,'#e8413a'); P=ouv(f,.98,.05,-.55,ASSIS,B_((-1,1.03,(.36,.88,.22),(.14,1.08,.38)),(1,1.03,(.36,.84,.20),(.20,.80,.46))),peau=1,bouche='rire'); cornet(f,P((.17,.98,.52)),1.35)
    a,b=P((-.34,1.13,.40)),P((.14,1.16,.44)); f.part(cap(a,b,.075,.075),'#e2ab5c',MATTE,130,B=.6,centre=a); f.part(cap(tuple(A(a)+A((0,.055,.03))),tuple(A(b)+A((0,.055,.03))),.045,.045),'#7fbf4f',MATTE,70,B=.6,centre=a); saucisse(f,tuple(A(a)+A((-.03,.085,.01))),tuple(A(b)+A((.03,.085,.01))))
    return fini(f)
def benne():
    f=Figure('ch_benne'); h=lambda P: np.maximum(np.abs(P[:,0])-(1.02+.18*np.clip(P[:,1]/.95,0,1)),np.abs(P[:,2])-(.62+.12*np.clip(P[:,1]/.95,0,1)))
    f.part(lambda P: (np.maximum(np.maximum(h(P),-(h(P)+.07)*(P[:,1]>.12)-9*(P[:,1]<=.12)),np.abs(P[:,1]-.49)-.45)*.9).astype(F),'#f0b51f',PAINT,620,h=.055,B=1.8,centre=(0,.5,0))
    for x in (-.78,-.26,.26,.78): f.part(box((x*1.08,.50,.70),(.035,.40,.05),.015),'#d99a12',PAINT,40,B=.8,centre=(x,.5,.7))
    f.part(box((0,.95,.74),(1.24,.045,.05),.02),'#d99a12',PAINT,60,h=.07,B=1.6,centre=(0,.95,.74)); f.part(box((0,.95,-.74),(1.24,.045,.05),.02),'#d99a12',PAINT,60,h=.07,B=1.6,centre=(0,.95,-.74))
    f.part(onde(box((0,.80,0),(1.12,.05,.68),.02),lambda x,y,z: .014*np.sin(x*9)*np.sin(z*8)),'#46b8e8',PAINT,220,h=.09,B=1.6,centre=(0,.8,0))
    for i in range(15): a=i*2.4; r=.24*np.sqrt(i); f.part(sph((r*np.cos(a)*1.15,.88,r*np.sin(a)*.62),.07+.045*(i%3)),W,PAINT,46,B=.6,centre=(r*np.cos(a),.88,r*np.sin(a)*.6))
    bain=((0,.70,0),(0,1.13,-.06),(0,1.48,-.04),[]); nu=dict(gilet=False,haut='#eab78f')
    ouv(f,-.62,-.22,.15,bain,B_((-1,1.16,(.42,1.00,.0),(.52,1.02,.32)),(1,1.16,(.36,1.36,.04),(.30,1.66,.10))),bouche='rire',**nu)
    ouv(f,.60,-.25,-.2,bain,B_((-1,1.16,(.42,1.05,-.05),(.62,1.02,-.24)),(1,1.16,(.42,1.05,-.05),(.62,1.02,-.24))),peau=2,bouche='sourire',coif=None,gilet=False,haut='#f0c3a0')
    C=(.60,1.44,-.29); f.part(un(*[ell((C[0]+s*.075,C[1]+.03,C[2]+.17),(.068,.055,.03)) for s in (-1,1)],cap((C[0]-.16,C[1]+.05,C[2]+.12),(C[0]+.16,C[1]+.05,C[2]+.12),.014,.014),k=.015),NO,PAINT,110,B=.5,centre=C)   # lunettes de soleil
    f.part(ell((C[0],C[1]+.20,C[2]-.01),(.20,.07,.19)),W,MATTE,90,B=.6,centre=C); f.part(un(ell((-.02,.95,.38),(.15,.11,.19)),sph((-.02,1.12,.46),.095),k=.05),JA,PAINT,130,B=.6,centre=(0,1,.4)); f.part(ell((-.02,1.10,.57),(.05,.025,.06)),'#f08a1d',PAINT,30,B=.4,centre=(0,1.1,.57)); [f.part(sph((-.02+s*.045,1.15,.54),.018),NO,PAINT,20,h=.01,B=.3,centre=(0,1.15,.54)) for s in (-1,1)]
    f.brut(tube([(1.02,.4,-.55),(1.05,2.45,-.60)],.025,6),W,PAINT); n=12; f.brut(tour([(.0,.30),(.35,.24),(.75,.08),(.98,-.10),(.96,-.11),(.70,.04),(0,.22)],24,c=(1.05,2.22,-.60),M=rot(.12,0,.10)),W,MATTE,lambda v,nn,c: np.where(np.floor((np.arctan2(v[:,0:1]-1.05,v[:,2:3]+.6)+PI)/(2*PI)*n)%2>0,rgb(ROU),rgb(W)))
    return fini(f)
def hamac():
    f=Figure('ch_hamac')
    for s in (-1,1): fut(f,(s*1.42,0,0),(s*1.38,1.62,0),.055,.055,8,6,lambda i,j: ROU if i%2 else W,PAINT); f.part(box((s*1.42,.05,0),(.20,.05,.28),.03),NO,MATTE,50,B=.6,centre=(s*1.42,.05,0)); [f.brut(tube([(s*1.38,1.40,0),(s*.98,1.02,q*.30)],.012,4),'#e8d8b0',MATTE) for q in (-1,-.3,.3,1)]
    g=lambda u,v: ((u-.5)*1.98,.50+.52*(2*u-1)**2+.13*(2*v-1)**2,(v-.5)*.66*(1.15-.30*(2*u-1)**2)); f.brut(nappe(g,16,8,.02),W,MATTE,lambda v,n,c: np.where(np.floor((v[:,2:3]+2)/.11)%3<1,rgb('#2f74c4'),np.where(np.floor((v[:,2:3]+2)/.11)%3<2,rgb(W),rgb(JA))))
    # il dort sur le dos, la tête à gauche, casque sur les yeux
    H,T_,C=(.05,.72,.0),(-.42,.80,.0),(-.76,.96,.02); perso(f,H,T_,C,.178,0.,[((.12,.72,s*.10),(.50,.86-.04*s,s*.12),(.88,.93,s*.13),(.15,1,s*.3)) for s in (-1,1)],[((-.36,.86,.22),(-.18,.72,.40),(-.02,.42,.46)),((-.36,.86,-.20),(-.14,.98,-.24),(-.02,.96,.02))],peau=PX[0],haut=OR_,bas='#2b3a55',soulier='#7a5530',cheveux='#4a3020',bouche='sourire',q=.9,g=1.18,gb=1.2,rx=-.75,ry_=0) if 0 else None
    M0=rot(0,.35)@rot(-.95); perso(f,H,T_,C,.178,.35,[((.12,.72,s*.10),(.50,.88-.04*s,s*.12),(.90,.95,s*.13),(.15,1,s*.3)) for s in (-1,1)],[((-.36,.86,.20),(-.18,.72,.40),(-.02,.42,.46)),((-.36,.86,-.18),(-.14,.98,-.20),(-.02,.97,.04))],peau=PX[0],haut=OR_,bas='#2b3a55',soulier='#7a5530',cheveux='#4a3020',bouche='sourire',q=.9,g=1.18,gb=1.2,rx=-.95)
    for u in (.3,.75): c=tuple(A(H)+(A(T_)-A(H))*u); f.brut(anneau(c,.192,.018,vers(tuple(A(T_)-A(H))),seg=16,s2=4),FL,GLOW)
    casque(f,tuple(A(C)+M0@A((0,.0,.10))),.178,M0@rot(.95))
    f.brut(tube([(-.05,.36,.47),(-.05,.40,.47)],.03,5),PX[0],MATTE); cornet(f,(.35,.20,.62),1.15); f.part(box((-.55,.17,.62),(.26,.15,.11),.04),ROU,PAINT,120,B=.7,centre=(-.55,.17,.62)); [f.brut(tour([(0,0),(.085,0),(.10,.012),(.05,.02),(0,.005)],14,c=(-.55+s*.13,.17,.735),M=rot(PI/2)),NO,MATTE) for s in (-1,1)]; f.brut(tube([(-.36,.31,.60),(-.30,.62,.56)],.008,4),CH,METAL)
    return fini(f)
def quilles():
    f=Figure('ch_quilles')                                               # bowling : les cônes font les quilles
    P=ouv(f,-.80,-1.0,.05,((0,.70,-.02),(.02,1.12,.20),(.02,1.45,.34),[((-.11,.66,0),(-.16,.50,.40),(-.16,.10,.36),(-.1,0,1)),((.11,.66,0),(.18,.40,-.22),(.20,.14,-.58),(.1,-.5,1))]),B_((-1,1.16,(.46,1.22,.02),(.72,1.38,-.16)),(1,1.16,(.36,.86,.36),(.20,.62,.66))),peau=3,bouche='rire',rx=.1)
    b=(-.62,.23,.35); f.part(moins(sph(b,.23),un(*[cap((b[0]+dx,b[1]+.15,b[2]+dz),(b[0]+dx*1.5,b[1]+.4,b[2]+dz*1.5),.028,.028) for dx,dz in ((-.04,.02),(.04,.02),(0,.09))])),'#7a3ff2',PAINT,420,h=.025,B=.6,centre=b)
    def cone_(x,z,rz=0.,rx=0.,y=0.): M=rot(rx,0,rz); f.brut(tour([(.0,.0),(.26,.0),(.26,.04),(.17,.06),(.134,.262),(.132,.275),(.097,.47),(.095,.485),(.045,.70),(0,.70)],12,c=(x,y,z),M=M),OR_,PAINT,lambda v,n,c,x=x,z=z,y=y,M=M: np.where(np.abs((((v-A((x,y,z)))@M)[:,1:2]-.38))<.104,rgb(W),c))
    for x,z in ((.35,.80),(.05,1.15),(.65,1.15)): cone_(x,z)
    cone_(1.02,.95,-1.1,.2,.12); cone_(-.40,1.30,.9,-.2,.10)
    ouv(f,.85,-.75,-.45,DEBOUT,B_((-1,1.37,(.40,1.60,.05),(.30,1.98,.10)),(1,1.37,(.40,1.60,.05),(.30,1.98,.10))),peau=0,bouche='rire',coif=W)
    return fini(f)
def danseur():
    f=Figure('ch_danseur'); ouv(f,0,0,0,((.04,.84,0),(-.02,1.32,.0),(-.03,1.67,.03),[((-.09,.80,0),(-.26,.50,.16),(-.18,.12,.02),(-.4,0,1)),((.13,.80,0),(.24,.46,.10),(.28,.10,-.04),(.5,0,1))]),B_((-1,1.36,(.40,1.18,.14),(.20,1.06,.30)),(1,1.36,(.44,1.62,.06),(.62,1.96,.10))),bouche='rire',q=.85); return fini(f)
def radio():
    f=Figure('ch_radio'); f.part(box((0,.30,0),(.52,.28,.17),.06),'#2a2f3c',PAINT,170,B=1,centre=(0,.3,0)); f.brut(tube([(-.40,.56,0),(-.36,.74,0),(.36,.74,0),(.40,.56,0)],.03,6,lisse=1),CH,METAL); f.part(box((0,.36,.17),(.13,.09,.012),.01),'#ffb02a',GLOW,40,B=.4,centre=(0,.36,.17))
    for s in (-1,1): f.brut(tour([(0,-.02),(.10,.02),(.185,.03),(.20,.0),(.0,-.02)][::1],18,c=(s*.31,.28,.165),M=rot(PI/2)),'#e8413a',PAINT); f.part(sph((s*.31,.28,.17),.06),W,PAINT,60,B=.5,centre=(s*.31,.28,.17))
    f.brut(tube([(.38,.58,-.06),(.62,1.10,-.10)],.010,4),CH,METAL); return fini(f)
def tricot():
    f=Figure('ch_tricot'); V='#8a3f6b'                                   # un vieux fauteuil, et une écharpe qui n'en finit pas
    f.part(un(box((0,.30,-.05),(.50,.20,.44),.10),box((0,.80,-.44),(.50,.52,.14),.13),*[box((s*.54,.44,-.06),(.13,.32,.46),.12) for s in (-1,1)],k=.04),V,MATTE,620,h=.05,B=1.6,centre=(0,.6,-.1)); [f.part(sph((x,.95+y,-.30),.022),'#e9c46a',METAL,18,B=.3,centre=(x,.95+y,-.3)) for x in (-.36,.36) for y in (0,.24)]
    P=ouv(f,0,-.10,0,ASSIS,B_((-1,1.03,(.37,.80,.16),(.14,.86,.40)),(1,1.03,(.37,.80,.16),(.14,.86,.40))),peau=1,bouche='sourire',rx=.18); C=P((0,1.38,.01))
    [f.brut(anneau((C[0]+s*.068,C[1]+.0,C[2]+.178),.047,.009,vers((0,0,1)),seg=14,s2=4),'#e9c46a',METAL) for s in (-1,1)]
    for s in (-1,1): f.brut(tube([(s*.18,.88,.34),(-s*.16,1.06,.42)],.012,4),CH,METAL)
    p=lambda t: (0+.0*t,.90-.0*t,.34) ; BR=['#1d2027','#ffd02e','#d9282e']; K=[(0,.90,.33),(0,.72,.44),(.02,.52,.60),(.05,.10,.66),(.15,.035,.95),(.55,.03,1.30),(.98,.03,1.15),(1.12,.03,.70),(.92,.03,.25),(1.02,.03,-.25),(1.18,.03,-.70)]
    K=np.array(K); s_=np.linspace(0,len(K)-1,34); Q=np.array([[np.interp(t,range(len(K)),K[:,i]) for i in range(3)] for t in s_]); D=np.gradient(Q,axis=0); L=np.cross(D,(0,1,0)); L=np.where(np.linalg.norm(L,axis=1,keepdims=True)<.02,A((-1,0,0)),L); L/=np.linalg.norm(L,axis=1,keepdims=True); L[:9]=A((-1,0,0))
    for i in range(33): f.brut(nappe(lambda u,v,i=i: tuple((Q[i]*(1-u)+Q[i+1]*u)+(L[i]*(1-u)+L[i+1]*u)*(v-.5)*.34+A((0,.012*np.sin(v*PI*5),0))),3,5,.03),BR[(i//2)%3],MATTE)
    f.part(sph((-.62,.17,.62),.17),ROU,MATTE,170,h=.035,B=.6,centre=(-.62,.17,.62)); [f.brut(anneau((-.62,.17,.62),.172,.010,rot(a,b),seg=16,s2=4),'#f0605f',MATTE) for a,b in ((0,0),(.8,.4),(1.6,.2),(.5,1.9))]; f.part(sph((-.92,.12,.40),.12),JA,MATTE,110,h=.03,B=.6,centre=(-.92,.12,.40))
    return fini(f)
def peche():
    f=Figure('ch_peche'); c=(.25,.0,.95)                                  # la pêche au gros, dans le nid-de-poule
    f.part(lambda P: (np.maximum(np.maximum(np.hypot(P[:,0]-c[0],(P[:,2]-c[2])*1.25)-(.70+.07*np.sin(np.arctan2(P[:,2]-c[2],P[:,0]-c[0])*5+1)),.50+.05*np.sin(np.arctan2(P[:,2]-c[2],P[:,0]-c[0])*7)-np.hypot(P[:,0]-c[0],(P[:,2]-c[2])*1.25)),np.abs(P[:,1]-.02)-.055)*.8).astype(F),'#4a4d55',MATTE,320,h=.05,B=1.4,centre=c)
    f.part(cyl((c[0],.025,c[2]),.012,.53,.005),'#2b7fb8',PAINT,90,B=1.2,centre=c); [f.brut(anneau((c[0]+.05,.045,c[2]),r,.010,None,seg=20,s2=4),'#bfe6fa',PAINT) for r in (.12,.24)]
    [f.brut(tube([(-.35+s*.24,.0,-.62),(-.35+s*.24,.46,-.18)],.022,5),CH,METAL) for s in (-1,1)]; [f.brut(tube([(-.35+s*.24,.0,-.12),(-.35+s*.24,.46,-.50),(-.35+s*.24,.98,-.66)],.022,5),CH,METAL) for s in (-1,1)]; f.brut(nappe(lambda u,v: (-.35+(v-.5)*.48,.45-.03*np.sin(v*PI),-.52+.40*u),4,5,.02),'#2f74c4',MATTE); f.brut(nappe(lambda u,v: (-.35+(v-.5)*.48,.62+.34*u,-.575-.09*u-.03*np.sin(v*PI)),4,5,.02),'#2f74c4',MATTE)
    P=ouv(f,-.35,-.36,.35,ASSIS,B_((-1,1.03,(.32,.82,.20),(.06,.86,.44)),(1,1.03,(.34,.84,.20),(.10,.90,.52))),peau=0,bouche='sourire',coif=None); C=P((0,1.38,.01))
    f.brut(tour([(0,.225),(.13,.215),(.185,.10),(.19,.07),(.32,.0),(.33,.015),(.20,.09),(0,.235)],20,c=C),'#8a9a4a',MATTE)
    a,b=P((.02,.82,.40)),(.42,2.05,.72); f.brut(tube([a,tuple(A(a)*.5+A(b)*.5+A((0,.05,0))),b],.020,6,lisse=1),BOIS2,PAINT); f.brut(tube([b,(.34,1.0,.90),(.30,.05,.95)],.006,3),W,GLOW); f.part(sph((.30,.10,.95),.06),ROU,PAINT,50,B=.4,centre=(.3,.1,.95))
    seau(f,-1.02,.30,'#9aa3ae',.40); q=(-1.02,.52,.30); f.part(un(ell(q,(.075,.24,.12)),k=0),'#f08a1d',PAINT,150,B=.7,centre=q); f.part(un(*[ell((q[0],q[1]+.27,q[2]+s*.09),(.025,.11,.06),rot(s*.6)) for s in (-1,1)],k=.02),'#ffb347',PAINT,80,B=.5,centre=(q[0],q[1]+.27,q[2]))
    return fini(f)
def trampoline():
    f=Figure('ch_trampo'); f.brut(anneau((0,.62,0),1.12,.055,None,seg=28,s2=7),'#2f74c4',PAINT); f.brut(tour([(0,.0),(.92,.0),(.92,.02),(0,.02)],26,c=(0,.60,0)),NO,MATTE)
    for i in range(20): a=i*2*PI/20; f.brut(tube([(.92*np.cos(a),.61,.92*np.sin(a)),(1.10*np.cos(a),.62,1.10*np.sin(a))],.014,4),CH,METAL)
    for i in range(6): a=(i+.5)*PI/3; f.brut(tube([(1.10*np.cos(a),.60,1.10*np.sin(a)),(1.16*np.cos(a),.0,1.16*np.sin(a))],.035,6),CH,METAL)
    return fini(f)
def sauteur():
    f=Figure('ch_sauteur'); ouv(f,0,0,0,((0,.86,0),(0,1.33,.02),(0,1.68,.03),[((s*.11,.82,0),(s*.38,.58,.14),(s*.52,.28,-.02),(s*.8,-.4,.6)) for s in (-1,1)]),B_((-1,1.37,(.50,1.52,.02),(.74,1.76,.04)),(1,1.37,(.50,1.52,.02),(.74,1.76,.04))),peau=2,bouche='rire',q=.85); return fini(f)
def palette():
    f=Figure('ch_palette')                                               # trois palettes empilées : l'estrade du spectacle
    for k in range(2):
        for x in (-1.25,0,1.25): f.part(box((x,.06+k*.20,0),(.09,.055,1.12),.01),BOIS2,MATTE,24,B=1.6,centre=(x,.06,0))
        for i in range(8): f.part(box((0,.145+k*.20,-1.02+i*.291),(1.36,.028,.115),.01),BOIS if (i+k)%3 else '#c79a64',MATTE,24,B=1.8,centre=(0,.15,-1.02+i*.291))
    return fini(f)
FAB=dict(ch_palette=palette,ch_cartes=cartes,ch_barbecue=barbecue,ch_benne=benne,ch_hamac=hamac,ch_quilles=quilles,ch_danseur=danseur,ch_radio=radio,ch_tricot=tricot,ch_peche=peche,ch_trampo=trampoline,ch_sauteur=sauteur)
