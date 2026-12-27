"""La plage : pêcheur de crevettes à cheval, char à voile, cerfs-volants, châteaux de sable, serviettes, poste des sauveteurs. Tout regarde vers -z."""
from detours import *
from vivants import gars, tenu, C as CT, R as RT, J0, B0, demi, TRI, bonnet, chapeau
SAB='#dcbf86'
def deplace(f,i0,d=(0,0,0),M=None,S=1.):
    """bouge toutes les pièces ajoutées depuis i0"""
    M=np.eye(3,dtype=F) if M is None else M; d=A(d); i,j=i0
    f.p[i:]=[((v*F(S))@M.T+d,t,n@M.T,c,m,(None if te is None else (lambda V,N,C_,te=te: te(((V-d)@M)/F(S),N@M,C_)))) for v,t,n,c,m,te in f.p[i:]]
    def bo(lo,hi): c=(lo+hi)/2; h=n_((hi-lo)[None])[0]/2; q=(c*F(S))@M.T+d; return q-h*S,q+h*S
    f.sdf[j:]=[((lambda P,h=h: h(((P-d)@M)/F(S))*F(S)),*bo(lo,hi)) for h,lo,hi in f.sdf[j:]]
def crevettier():
    """à Oostduinkerke, on pêche encore la crevette à cheval : ciré jaune, deux paniers d'osier, le filet derrière"""
    f=Figure('crevettier'); cheval(f,'#c9a878','#efe2c4','#e8c8b0',(0,1.36,-1.05),[(-.20,-.45,.22),(.20,-.52,-.18),(-.20,-1.62,-.24),(.20,-1.54,.26)],.64); J='#ffc81f'
    f.part(un(box((0,1.86,-1.0),(.30,.05,.34),.05),*[ell((s*.40,1.62,-1.0),(.10,.26,.30)) for s in (-1,1)],k=.05),'#7a5a38',MATTE,220,h=.035,B=1.,centre=(0,1.75,-1.))
    for s in (-1,1):
        f.brut(tour([(0,-.30),(.20,-.29),(.27,-.05),(.29,.22),(.31,.25),(.28,.26),(.25,.20),(0,.18)],16,c=(s*.68,1.42,-.62)),'#b98a4a',MATTE,lambda v,n,c: cl(c*(.78+.34*((np.sin(np.arctan2(v[:,0:1]-np.sign(v[:,0:1])*.68,v[:,2:3]+.62)*12)*np.sin(v[:,1:2]*46))>0))),sdf=cyl((s*.68,1.42,-.62),.27,.27,.03)); f.part(ell((s*.68,1.62,-.62),(.24,.05,.24)),'#e9a58c',MATTE,60,h=.04,B=.6,centre=(s*.68,1.6,-.62))
    H=(0,2.68,-1.0); r=.20; perso(f,(0,1.96,-.98),(0,2.34,-1.0),H,r,PI,[((s*.14,1.90,-1.0),(s*.42,1.62,-1.24),(s*.46,1.12,-1.16),(0,-.05,-1)) for s in (-1,1)],[((s*.22,2.36,-1.0),(s*.36,2.12,-1.12),(s*.12,2.06,-1.38)) for s in (-1,1)],peau=PE,haut=J,bas=J,soulier='#2a2a30',cheveux='#dfe3e8',bouche='sourire',q=.8,g=1.28,gb=1.25,manches='longues')
    f.brut(tour([(.0,.10),(.33,.02),(.35,.04),(.33,.06),(.225,.10),(.21,.18),(.15,.25),(.0,.27)],18,c=H),J,PAINT); f.part(un(ell((0,2.58,-1.17),(.12,.11,.07)),k=0),'#dfe3e8',MATTE,70,h=.025,B=.4,centre=(0,2.58,-1.17)); [T(f,[(s*.12,2.10,-1.84),(s*.14,2.04,-1.6),(s*.10,2.06,-1.40)],.012,'#5b3a22',MATTE,4,1) for s in (-1,1)]
    for s in (-1,1): T(f,[(s*.66,1.55,-.35),(s*1.0,1.0,1.0),(s*1.5,.42,2.4)],.030,'#8a6a44',MATTE,5,1)
    f.brut(nappe(lambda u,v: ((u-.5)*(3.0-1.2*v),.42+.30*np.sin(u*PI)*(1-v)-.18*v,2.4+1.8*v),9,5,.02),'#6f7f86',MATTE,lambda v,n,c: np.where(((np.sin(v[:,0:1]*30)*np.sin(v[:,2:3]*30))>0),c*1.25,c*.75)); return fini(f)
def charvoile():
    """le char à voile"""
    f=Figure('charvoile'); f.part(un(chain([(0,.42,.7),(0,.36,-.4),(0,.42,-2.0)],[.16,.27,.10],k=.05),ell((0,.46,-.1),(.30,.17,.62)),k=.08),W,PAINT,420,h=.045,B=2.,centre=(0,.4,-.6)); T(f,[(-1.45,.34,.35),(0,.46,.30),(1.45,.34,.35)],.045,CH,METAL,6,1)
    for x,z in ((-1.5,.35),(1.5,.35),(0,-2.05)): f.brut(tour([(.12,-.06),(.27,-.075),(.31,-.04),(.31,.04),(.27,.075),(.12,.06)],16,c=(x,.31,z),M=rot(0,0,PI/2)),NO,MATTE); f.brut(tour([(0,-.05),(.14,-.05),(.14,.05),(0,.05)],10,c=(x,.31,z),M=rot(0,0,PI/2)),'#ffd02e',PAINT)
    T(f,[(0,.4,-.75),(.05,3.2,-.62),(.12,5.6,-.10)],[.045,.04,.02],CH,METAL,6,1); T(f,[(0,1.05,-.72),(.18,1.02,1.5)],.03,CH,METAL,5)
    f.brut(nappe(lambda u,v: (.06+(.16+.34*np.sin(v*PI*.9))*np.sin(u*2.6)*.9*(1-.5*v)+.06*v,1.10+4.5*v,-.70+.60*v*v+(2.2-1.75*v**1.3)*u),7,10,.02),'#ffffff',MATTE,lambda v,n,c: np.where((v[:,1:2]>2.0)&(v[:,1:2]<2.7),rgb('#e8413a'),np.where((v[:,1:2]>2.7)&(v[:,1:2]<3.4),rgb('#ffd02e'),rgb('#fbfbf8'))))
    H=(0,1.06,.20); r=.185; perso(f,(0,.56,.05),(0,.78,.32),H,r,PI,[((s*.10,.58,-.05),(s*.15,.72,-.50),(s*.12,.52,-.92),(0,.3,-1)) for s in (-1,1)],[((s*.20,.80,.28),(s*.30,.66,-.02),(s*.12,.72,-.30)) for s in (-1,1)],peau=PE,haut='#2f74c4',bas='#22252c',cheveux='#5b3a22',bouche='rire',q=.6,g=1.05,manches='longues'); coiffe(f,H,r,casq(r,1.16,.10,False),'#e8413a',PAINT,200); return fini(f)
def cerfvolant():
    """un losange à longue queue ; la ficelle part de l'origine, au sol"""
    f=Figure('cerfvolant'); P=lambda x,y: (x,10+y,-3-.25*abs(x)-.3*y)
    for q,(a,b,c) in enumerate((((0,1.3),(-.95,.25),(0,.25)),((0,1.3),(.95,.25),(0,.25)),((0,-1.5),(-.95,.25),(0,.25)),((0,-1.5),(.95,.25),(0,.25)))): f.brut(nappe(lambda u,v: tuple(A(P(*c))*(1-u)+(A(P(*a))*(1-v)+A(P(*b))*v)*u),3,3,.012),['#ffffff','#ffd02e','#ffd02e','#ffffff'][q],MATTE)
    T(f,[P(0,1.3),P(0,-1.5)],.022,'#5b3a22',MATTE,4); T(f,[P(-.95,.25),P(.95,.25)],.022,'#5b3a22',MATTE,4); f.brut(nappe(lambda u,v: (.35*np.sin(u*9)*u,8.5-3.2*u,-2.5+.9*u+(v-.5)*.09),18,2,.01),'#e8413a',MATTE)
    for i in range(6): u=(i+.7)/6.3; p=A((.35*np.sin(u*9)*u,8.5-3.2*u,-2.5+.9*u)); f.brut(nappe(lambda a,b: tuple(p+A(((a-.5)*.62,(b-.5)*.24*(abs(a-.5)*2+.15),0))),3,2,.01),['#2f74c4','#ffd02e','#3f9a5d'][i%3],MATTE)
    T(f,[P(0,.1),(.0,6,-1.9),(0,2.2,-.7),(0,.9,0)],.007,'#f4f4f0',MATTE,3,1); f.p=[(v,t,n,c,(PAINT if m==MATTE and tuple(c)==(1,1,1) else m),te) for v,t,n,c,m,te in f.p]; return fini(f)
def chateau():
    """le château de sable, son drapeau, le seau et la pelle"""
    f=Figure('chateau'); gr=lambda g: onde(g,lambda x,y,z: .010*np.sin(x*31+z*17)*np.sin(z*37+y*23)); tours=[(-.42,-.42),(.42,-.42),(-.42,.42),(.42,.42)]
    f.part(gr(un(cone((0,.10,0),.10,1.05,.80,.05),box((0,.32,0),(.44,.20,.44),.03),*[cone((x,.40,z),.32,.21,.17,.02) for x,z in tours],cone((0,.62,0),.38,.24,.19,.02),k=.04)),SAB,MATTE,900,h=.035,B=1.6,centre=(0,.4,0),teinte=lambda v,n,c: cl(c*(.90+.18*np.clip(v[:,1:2],0,1))))
    for x,z,y,r in [(a,b,.72,.17) for a,b in tours]+[(0,0,1.0,.19)]: [f.part(box((x+np.cos(a)*r*.82,y+.05,z+np.sin(a)*r*.82),(.038,.05,.038),.012),SAB,MATTE,20,h=.03,B=.2,centre=(x+np.cos(a)*r*.82,y+.05,z+np.sin(a)*r*.82)) for a in np.arange(6)*PI/3]
    f.part(ell((0,.24,-.45),(.10,.15,.03)),'#7a6238',MATTE,40,h=.03,B=.4,centre=(0,.24,-.45)); T(f,[(0,1.0,0),(0,1.62,0)],.010,'#8a5a30',MATTE,4)
    for i,c in enumerate(TRI): f.brut(nappe(lambda u,v: ((i+u)*.10,1.60-.20*v,.02*np.sin((i+u)*2.4)),3,2,.006),c,MATTE)
    f.brut(tour([(0,.0),(.13,.0),(.17,.27),(.185,.28),(.16,.275),(0,.24)],12,c=(1.15,0,.35)),'#e8413a',PAINT); T(f,[(.97,.28,.35),(1.15,.44,.35),(1.33,.28,.35)],.012,W,MATTE,4,1); T(f,[(.9,.02,-.5),(1.2,.10,-.30)],.022,'#2f74c4',PAINT,5); f.part(ell((.80,.035,-.565),(.12,.022,.08),rot(0,-.6)),'#2f74c4',PAINT,50,B=.4,centre=(.8,.03,-.56)); return fini(f)
def serviette(k):
    """une serviette, quelqu'un qui bronze, un sac et un livre"""
    f=Figure('serviette%d'%k); c1,c2=[('#ffffff','#fbfbf8'),('#ffffff','#ffd02e')][k]
    for i in range(9): f.part(box((0,.018,-1.0+i*.25),(.50,.014,.125),.010),c1 if i%2 else c2,MATTE,20,h=.04,B=.7,centre=(0,.02,-1.0+i*.25))
    i0=f.ici(); K=dict(q=.42,peau=['#e7b48f','#c98a62'][k],soulier=['#e7b48f','#c98a62'][k],bas=['#e7b48f','#c98a62'][k],haut=['#e7b48f','#c98a62'][k],ourlet=False)
    if k==0: gars(f,bras=[((-.205,1.28,0),(-.40,1.44,-.05),(-.20,1.66,-.12)),((.205,1.28,0),(.40,1.44,-.05),(.20,1.66,-.12))],cheveux='#5b3a22',g=1.22,bouche='sourire',**K); f.part(un(ell((0,.80,0),(.205,.13,.18)),*[cap((s*.10,.76,0),(s*.116,.58,.005),.124,.124) for s in (-1,1)],k=.04),'#2f74c4',MATTE,160,h=.035,B=.6,centre=(0,.7,0))
    else: gars(f,cheveux='#c98a3a',coiffure='long',g=1.0,bouche='sourire',**K); f.part(ell((0,.81,0),(.175,.10,.155)),'#e8413a',MATTE,80,h=.035,B=.5,centre=(0,.8,0)); f.part(un(*[ell((s*.075,1.20,.115),(.080,.065,.062)) for s in (-1,1)],k=.02),'#e8413a',MATTE,80,h=.03,B=.4,centre=(0,1.2,.1))
    [f.part(ell((s*.066,1.645,.200),(.062,.050,.020)),'#17191e',PAINT,30,h=.02,B=.2,centre=(s*.066,1.645,.2)) for s in (-1,1)]
    deplace(f,i0,(0,.155,.95),rot(-PI/2)); f.part(box((.78,.20,-.55),(.16,.20,.12),.05),'#ffd02e',MATTE,80,B=.5,centre=(.78,.2,-.55)); T(f,[(.68,.36,-.55),(.78,.58,-.55),(.88,.36,-.55)],.014,'#e8413a',MATTE,4,1); f.part(box((.68,.03,.15),(.10,.018,.14),.008,rot(0,.4)),'#3f7f5a',MATTE,30,B=.3,centre=(.68,.03,.15))
    f.p=[(v,t,n,c,(PAINT if m==MATTE and tuple(c)==(1,1,1) and j<9 else m),te) for j,(v,t,n,c,m,te) in enumerate(f.p)]; f.mem=[]; return fini(f)
def poste():
    """le poste des sauveteurs : chaise haute blanche et rouge, bouée, drapeau vert"""
    f=Figure('poste')
    for x in (-.75,.75):
        for z in (-.6,.6): T(f,[(x*1.15,0,z*1.2),(x*.85,2.3,z*.85)],.055,W,MATTE,6)
    for y in (.6,1.15,1.7): k=1.15-.13*y; T(f,[(-.75*k,y,.6*k*1.04),(.75*k,y,.6*k*1.04)],.04,'#e8413a',MATTE,5)
    f.part(box((0,2.35,0),(.80,.05,.72),.02),W,MATTE,40,B=1.1,centre=(0,2.35,0)); f.part(box((0,2.95,.62),(.78,.42,.03),.02),'#e8413a',MATTE,30,B=1.,centre=(0,2.95,.62)); [f.part(box((s*.76,2.75,0),(.03,.22,.62),.02),W,MATTE,30,B=.9,centre=(s*.76,2.75,0)) for s in (-1,1)]
    f.part(box((0,4.25,0),(1.0,.04,.95),.03),'#e8413a',MATTE,40,B=1.4,centre=(0,4.25,0)); [T(f,[(s*.76,2.4,z),(s*.80,4.22,z)],.035,W,MATTE,5) for s in (-1,1) for z in (-.62,.62)]
    f.brut(anneau((-1.02,1.75,.0),.27,.075,rot(0,0,PI/2),seg=18,s2=7),W,MATTE,lambda v,n,c: np.where(np.sin(np.arctan2(v[:,1:2]-1.75,v[:,2:3])*4)>0,rgb('#ffffff'),rgb('#e8413a')))
    i0=f.ici(); C_=(0,3.62,.12); perso(f,(0,2.62,.18),(0,3.10,.16),C_,.185,PI,[((s*.10,2.60,.10),(s*.14,2.58,-.36),(s*.14,2.16,-.42),(0,-.2,-1)) for s in (-1,1)],[((-.21,3.12,.14),(-.32,2.88,-.04),(-.10,2.74,-.26)),((.21,3.12,.14),(.38,3.10,-.14),(.16,3.60,-.10))],peau='#c98a62',haut='#ffd02e',bas='#e8413a',soulier='#c98a62',cheveux='#2a1d14',bouche='sourire',q=.6,g=1.1); f.part(box((.05,3.66,-.13),(.10,.035,.05),.015),'#17191e',PAINT,40,B=.3,centre=(.05,3.66,-.13)); f.mem=[]
    T(f,[(1.15,0,.5),(1.15,5.2,.5)],.035,W,METAL,6); f.brut(nappe(lambda u,v: (1.15+1.1*u,5.1-.72*v-.05*np.sin(u*3),.5+.10*np.sin(u*6)),8,3,.012),'#2f9a4d',MATTE); return fini(f)
FAB=dict(crevettier=crevettier,charvoile=charvoile,cerfvolant=cerfvolant,chateau=chateau,serviette0=lambda: serviette(0),serviette1=lambda: serviette(1),poste=poste)
