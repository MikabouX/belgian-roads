"""La Grand-Place : les ornements répétés (statues, chapiteaux, cartouches, pinacles…), sculptés une fois puis posés en exemplaires.
Chaque modèle : liste de morceaux (V, T, N, matière, couleur). Couleur '#fff' = prend celle de l'exemplaire."""
import sys, os, pickle, hashlib; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sculpture'))
from sculpt import un,moins,inter,onde,ell,cap,sph,box,cyl,cone,tor,chain,rot,vers,plan,off,mailler,A,F,n_
import numpy as np
from forme import Maille,PIERRE,BLEUE,OR,VERRE,BOIS,ARDOISE,BRONZE,PLOMB,FER,TOILE,FEUILLE,rgb,rect,poly,ogive,baie,union,ligne,disque,arc,courbe,miroir
import shapely.geometry as sg
pi=np.pi; W='#ffffff'
D={}                                                                        # nom -> fonction
def orn(*noms):
    def d(f):
        for n in noms: D[n]=(f,n)
        return f
    return d
def S(f,n,h=None,B=.8,c=(0,.5,0),mat=PIERRE,col=W): v,t,nn=mailler(f,n,h,B,c); return (v,t,nn,mat,col)
def deM(m):
    """un Maille -> morceaux, un par matière et couleur"""
    a=m.tout(); R=[]; T=a['T']; k=a['K'][T[:,0]]; c=np.round(a['C'][T[:,0]]*255).astype(int); cl=np.c_[k,c]; u,ix=np.unique(cl,axis=0,return_inverse=True); ix=ix.ravel()
    for i,q in enumerate(u): t=T[ix==i]; w,inv=np.unique(t,return_inverse=True); R.append((a['V'][w],inv.reshape(-1,3),a['N'][w],int(q[0]),tuple(q[1:]/255)))
    return R
# ---------- statues drapées, 1 m de haut, regard vers +z ----------
def drape(g=0,tete='cheveux',bras=((-.17,.60,.03),(-.10,.55,.11),(.17,.60,.03),(.11,.62,.12)),objet=None,robe=.138,cape=True,plis=9,h=None,hanche=.018,n=1150,cuirasse=False,tourne=0.):
    r=np.random.RandomState(g+3); ph=r.uniform(0,6); sw=hanche*(1 if g%2 else -1)
    corps=[cap((sw*.4,.05,0),(sw,.50,0),robe,.095),cap((sw,.48,0),(0,.70,0),.092,.088),ell((0,.725,-.005),(.108,.085,.075)),cap((-.098,.775,-.005),(.098,.775,-.005),.040)]
    if cuirasse: corps=[cap((-.05,.05,.01),(-.045,.42,0),.036,.055),cap((.055,.05,-.01),(.045,.42,0),.036,.055),ell((-.05,.035,.03),(.032,.028,.06)),ell((.055,.035,.02),(.032,.028,.06)),cone((0,.46,0),.085,.125,.095,.02),ell((0,.66,0),(.100,.13,.078)),cap((-.11,.775,-.005),(.11,.775,-.005),.045)]
    f=un(*corps,k=.05); f0=f
    def pli(x,y,z):
        a=np.arctan2(x-sw,z+.02); m=np.clip((.70-y)*3,0,1)*np.clip(y*14,0,1); return (np.sin(a*plis+ph+y*5)*.55+np.sin(a*(plis*1.7)-ph+y*9)*.30+np.abs(np.sin(a*3+y*7+ph))*.4)*.020*m
    f=onde(f,pli)
    g_=[f]
    if cape: dos=ell((0,.45,-.05),(.150,.40,.075)); g_.append(onde(dos,lambda x,y,z: np.sin(x*62+ph+y*3)*.012+np.sin(x*31-ph)*.009)); g_.append(cap((-.10,.74,.04),(.09,.52,.075),.030,.022))
    c1,m1,c2,m2=bras; g_+= [cap((-.115,.765,0),c1,.036,.031),cap(c1,m1,.031,.021),cap((.115,.765,0),c2,.036,.031),cap(c2,m2,.031,.021),sph(m1,.022),sph(m2,.022)]
    g_.append(cap((0,.78,0),(0,.86,.005),.030,.028)); R=rot(0,tourne); t=[ell((0,.905,.008),(.043,.058,.050)),ell((0,.895,.053),(.010,.014,.012)),ell((0,.872,.040),(.022,.020,.020))]
    if tete=='cheveux': t+=[ell((0,.915,-.014),(.054,.062,.054)),cap((-.045,.90,-.01),(-.06,.80,.0),.022,.018),cap((.045,.90,-.01),(.06,.80,.0),.022,.018)]
    if tete=='couronne': t+=[ell((0,.905,-.016),(.054,.056,.052)),cyl((0,.965,0),.020,.050,.006)]+[sph((.047*np.sin(a),.992,.047*np.cos(a)),.013) for a in np.arange(6)*pi/3]
    if tete=='casque': t+=[ell((0,.925,-.004),(.056,.056,.060)),cap((0,.97,.04),(0,.965,-.055),.016),cap((0,.93,.055),(0,.918,.075),.012)]
    if tete=='barbe': t+=[ell((0,.918,-.014),(.052,.058,.052)),ell((0,.85,.040),(.032,.045,.026))]
    if tete=='voile': t+=[ell((0,.905,-.018),(.062,.074,.058)),cap((0,.86,-.03),(0,.70,-.06),.055,.075)]
    if tete=='mitre': t+=[ell((0,.905,-.012),(.050,.052,.050)),inter(ell((0,1.0,0),(.055,.095,.045)),box((0,1.05,0),(.06,.10,.05),.01),k=.01),ell((0,.852,.036),(.030,.035,.022))]
    g_+=t; f=un(*g_,k=.016)
    if objet=='epee': f=un(f,box((m1[0]*1.0,.32,m1[2]+.02),(.010,.27,.006),.004),box((m1[0],.57,m1[2]+.02),(.045,.010,.010),.006),k=.006)
    if objet=='livre': f=un(f,box(((m1[0]+m2[0])/2+.05,m2[1]+.02,m2[2]+.03),(.040,.052,.016),.006,rot(-.5)),k=.006)
    if objet=='baton': f=un(f,cap((m2[0]+.01,.02,m2[2]+.03),(m2[0]+.01,1.02,m2[2]+.02),.010),k=.004)
    if objet=='crosse': f=un(f,cap((m2[0]+.01,.02,m2[2]+.03),(m2[0]+.01,1.04,m2[2]+.02),.011),tor((m2[0]+.035,1.07,m2[2]+.02),.032,.010,rot(pi/2)),k=.004)
    if objet=='palme': f=un(f,ell((m2[0],m2[1]+.10,m2[2]),(.030,.12,.014),rot(0,0,-.2)),k=.008)
    if objet=='gerbe': f=un(f,ell((m2[0]*.7,m2[1]+.06,m2[2]+.02),(.06,.09,.05)),k=.01)
    socle=cyl((0,.015,0),.018,.145,.006); f=un(f,socle,k=.004); return [S(f,n,h or .0085,.75,(0,.5,0))]
POSE={'st_a':dict(g=1,tete='barbe',objet='livre',bras=((-.16,.60,.03),(-.02,.60,.12),(.17,.60,.03),(.06,.57,.13))),
 'st_b':dict(g=2,tete='couronne',objet='epee',bras=((-.17,.62,.04),(-.11,.56,.10),(.18,.60,-.02),(.13,.50,.06))),
 'st_c':dict(g=3,tete='voile',bras=((-.15,.61,.05),(-.03,.66,.11),(.15,.61,.05),(.03,.65,.12))),
 'st_d':dict(g=4,tete='casque',cuirasse=True,objet='baton',bras=((-.18,.62,.0),(-.12,.50,.05),(.19,.64,.05),(.17,.74,.10))),
 'st_e':dict(g=5,tete='couronne',bras=((-.16,.60,.05),(-.06,.52,.12),(.17,.62,.02),(.09,.66,.11)),objet='palme'),
 'st_f':dict(g=6,tete='cheveux',bras=((-.17,.61,.01),(-.10,.68,.10),(.16,.60,.03),(.07,.55,.12)),objet='gerbe',cape=False,plis=7)}
for _k in POSE: D[_k]=((lambda k: drape(**POSE[k])),_k)
@orn('st_eveque')
def _(n): return [(v,t,nn,BRONZE,'#3b3a36') for v,t,nn,_,_ in drape(8,'mitre',((-.15,.62,.05),(-.04,.68,.12),(.18,.63,.04),(.16,.74,.09)),'crosse',.150,True,8,n=2600,h=.007)]
@orn('st_homo')
def _(n): return drape(9,'casque',((-.19,.86,.05),(-.31,.96,.10),(.18,.62,.02),(.17,.48,.05)),None,.10,True,6,n=2400,h=.007,cuirasse=True)
@orn('st_renom')
def _(n):        # une figure légère qui danse sur un globe, voile au vent, trompe en main
    f=un(cap((0,.10,0),(.03,.32,.02),.018,.035),cap((.03,.32,.02),(.0,.52,0),.038,.050),cap((-.10,.20,-.09),(-.02,.36,.01),.018,.034),cap((-.02,.36,.01),(-.01,.52,0),.036,.05),ell((0,.55,0),(.060,.065,.048)),ell((0,.67,0),(.062,.085,.045)),cap((-.075,.735,0),(.075,.735,0),.024),cap((0,.74,0),(0,.80,0),.018),ell((0,.835,.005),(.034,.043,.038)),ell((0,.85,-.012),(.040,.040,.040)),cap((-.08,.735,0),(-.17,.84,.02),.020,.016),cap((-.17,.84,.02),(-.20,.98,.03),.016,.012),cap((.08,.735,0),(.17,.76,.05),.020,.016),cap((.17,.76,.05),(.10,.84,.10),.016,.012),cap((.02,.85,.08),(.30,.88,.14),.006,.012),k=.018)
    v=un(*[cap(p,q,.012,.012) for p,q in zip([(-.20,.98,.03),(-.12,1.10,0),(.02,1.12,-.05),(.14,1.04,-.09),(.20,.90,-.10)],[(-.12,1.10,0),(.02,1.12,-.05),(.14,1.04,-.09),(.20,.90,-.10),(.16,.76,-.08)])],k=.02); v=onde(un(v,ell((.04,1.09,-.05),(.12,.035,.012),rot(0,.3,-.1)),k=.03),lambda x,y,z: np.sin(x*50)*.003)
    return [S(un(f,v,k=.01),2600,.006,.75,(0,.55,0),OR)]+[S(sph((0,.05,0),.055),300,.008,.2,(0,.05,0),OR)]
@orn('st_michel')
def _(n):        # l'archange terrasse le dragon, ailes ouvertes, épée levée
    f=un(cap((-.04,.16,.03),(-.05,.40,0),.024,.040),cap((.07,.20,.02),(.05,.40,0),.024,.040),cone((0,.46,0),.07,.095,.065,.02),ell((0,.60,0),(.075,.10,.06)),cap((-.09,.69,0),(.09,.69,0),.03),ell((0,.80,.01),(.036,.046,.040)),ell((0,.83,0),(.045,.035,.046)),cap((.09,.69,0),(.18,.80,.02),.024,.018),cap((.18,.80,.02),(.15,.95,.03),.018,.014),box((.10,1.10,.03),(.010,.17,.005),.003,rot(0,0,.35)),cap((-.09,.69,0),(-.17,.60,.05),.024,.018),ell((-.19,.58,.08),(.02,.09,.07)),k=.016)
    a=[ell((s*.17,.72,-.07),(.055,.20,.016),rot(0,s*.4,-s*.45)) for s in (-1,1)]; a=onde(un(*a,k=.02),lambda x,y,z: np.sin((y-np.abs(x)*.6)*95)*.004); dr=un(chain([(-.20,.06,.05),(-.08,.13,.04),(.06,.10,.0),(.18,.07,.05),(.24,.14,.03)],[.03,.055,.055,.035,.02],.02),ell((-.23,.09,.07),(.05,.035,.04)),k=.02)
    return [S(un(f,a,dr,k=.012),3200,.007,.75,(0,.6,0),OR)]
@orn('st_assise')
def _(n):        # figure couchée d'un fronton (accoudée), 1 m de long
    f=un(cap((-.42,.06,.02),(-.10,.10,.0),.045,.075),cap((-.10,.10,0),(.12,.16,0),.085,.085),ell((.20,.26,0),(.085,.12,.07),rot(0,0,-.35)),cap((.17,.35,0),(.29,.31,0),.035),ell((.245,.44,.01),(.040,.052,.045)),ell((.25,.46,-.01),(.048,.045,.046)),cap((.30,.32,0),(.40,.16,.04),.030,.024),cap((.40,.16,.04),(.34,.05,.08),.024,.02),cap((.16,.34,.03),(.04,.26,.09),.030,.022),cap((-.42,.06,.02),(-.50,.05,.05),.03,.022),k=.03)
    return [S(onde(f,lambda x,y,z: (np.sin(x*38+y*20)*.5+np.sin(x*21-y*34)*.5)*.010*np.clip((.16-x)*4,0,1)),900,.010,.7,(0,.25,0))]
@orn('amour')
def _(n): return [S(un(ell((0,.42,0),(.13,.17,.11)),ell((0,.72,.02),(.105,.12,.11)),ell((0,.78,-.02),(.12,.10,.11)),cap((-.12,.52,0),(-.26,.60,.06),.05,.035),cap((.12,.52,0),(.24,.40,.10),.05,.035),cap((-.06,.30,.03),(-.12,.08,.10),.075,.045),cap((.06,.30,.03),(.13,.10,.02),.075,.045),k=.04),500,.018,.8,(0,.45,0))]
@orn('buste')
def _(n): return [S(un(onde(ell((0,.30,0),(.30,.24,.15)),lambda x,y,z: np.sin(np.arctan2(x,z)*9+y*12)*.014*np.clip((.42-y)*5,0,1)),cap((0,.48,0),(0,.62,.02),.075,.07),ell((0,.76,.03),(.105,.135,.12)),ell((0,.79,-.02),(.135,.145,.125)),cap((-.10,.72,-.02),(-.13,.50,.02),.06,.04),cap((.10,.72,-.02),(.13,.50,.02),.06,.04),ell((0,.74,.145),(.022,.032,.028)),ell((0,.66,.11),(.05,.035,.035)),k=.03),1100,.013,.8,(0,.5,0))]
@orn('cheval')
def _(n):        # l'électeur à cheval, tout en or
    c=[ell((0,.50,0),(.12,.135,.27)),ell((0,.52,.20),(.105,.14,.12)),ell((0,.52,-.20),(.12,.14,.13)),cap((0,.60,.26),(0,.82,.40),.085,.055),cap((0,.84,.40),(0,.72,.53),.052,.034),ell((0,.83,.42),(.05,.055,.065)),cap((-.06,.40,.22),(-.06,.22,.24),.045,.025),cap((-.06,.22,.24),(-.06,.03,.23),.022,.022),cap((.06,.42,.24),(.07,.33,.38),.045,.026),cap((.07,.33,.38),(.07,.19,.36),.022,.022),cap((-.065,.42,-.22),(-.065,.25,-.27),.055,.028),cap((-.065,.25,-.27),(-.065,.03,-.24),.024,.024),cap((.065,.42,-.20),(.065,.26,-.16),.055,.028),cap((.065,.26,-.16),(.065,.03,-.12),.024,.024),cap((0,.58,-.30),(0,.46,-.42),.04,.05),cap((0,.46,-.42),(0,.24,-.40),.05,.03)]
    e=[ell((0,.78,-.02),(.085,.15,.075)),cap((-.09,.90,-.02),(.09,.90,-.02),.04),ell((0,1.03,0),(.045,.058,.05)),ell((0,1.075,0),(.085,.022,.075)),cap((.10,.90,-.02),(.20,1.00,.08),.03,.024),cap((.20,1.00,.08),(.24,1.14,.18),.022,.018),cap((-.10,.90,-.02),(-.14,.76,.06),.03,.024),cap((-.14,.76,.06),(-.04,.72,.16),.022,.018)]+[cap((s*.08,.66,0),(s*.15,.52,.10),.05,.038) for s in (-1,1)]+[cap((s*.15,.52,.10),(s*.15,.34,.05),.036,.026) for s in (-1,1)]
    cr=onde(un(ell((0,.80,.33),(.022,.12,.09),rot(.5)),cap((0,.72,-.12),(0,.56,-.26),.10,.12),k=.03),lambda x,y,z: np.sin(y*70+z*40)*.005); return [S(un(*c,*e,cr,k=.030),4200,.010,.85,(0,.55,0),OR)]
@orn('phenix')
def _(n):
    a=onde(un(*[ell((s*.27,.52,0),(.30,.085,.03),rot(0,0,s*.55)) for s in (-1,1)],*[ell((s*.36,.42,0),(.10,.20,.022),rot(0,0,s*.35)) for s in (-1,1)],k=.05),lambda x,y,z: np.sin((np.abs(x)+y*.3)*60)*.008); f=un(ell((0,.36,.02),(.09,.17,.09)),cap((0,.50,.03),(0,.68,.06),.045,.032),ell((0,.71,.08),(.036,.038,.055)),*[ell((x,.14+abs(x)*.1,.03),(.075,.15,.05),rot(0,0,-x*1.6)) for x in (-.34,-.2,-.07,.07,.2,.34)],k=.03); return [S(un(f,a,k=.02),2200,.010,.8,(0,.4,0),OR)]
@orn('lion')
def _(n):        # lion couché de profil, tête vers le spectateur, 1 m de long
    return [S(un(ell((.10,.22,0),(.34,.16,.13)),ell((.36,.20,.02),(.14,.15,.13)),onde(ell((-.26,.34,.04),(.19,.21,.16)),lambda x,y,z: np.sin(np.arctan2(y-.34,x+.26)*14)*.012),ell((-.28,.36,.17),(.095,.105,.09)),ell((-.28,.32,.25),(.055,.045,.04)),cap((-.28,.10,.10),(-.46,.06,.22),.055,.045),cap((-.10,.08,.12),(-.22,.05,.26),.055,.045),cap((.34,.10,.12),(.16,.05,.20),.06,.045),cap((.46,.22,-.02),(.52,.40,-.02),.024,.03),k=.035),1300,.013,.7,(0,.3,0))]
@orn('dauphin')
def _(n): return [S(un(ell((-.12,.16,.04),(.17,.14,.13)),cap((-.02,.18,.02),(.16,.30,0),.11,.085),cap((.16,.30,0),(.20,.52,0),.085,.06),cap((.20,.52,0),(.08,.70,0),.06,.045),cap((.08,.70,0),(.13,.88,0),.045,.03),ell((.12,.95,0),(.12,.05,.03),rot(0,0,.5)),ell((-.27,.12,.04),(.05,.045,.09)),k=.04),900,.014,.8,(0,.5,0))]
@orn('tete')
def _(n): return [S(un(ell((0,.5,0),(.24,.34,.18)),ell((0,.52,.17),(.045,.09,.06)),ell((0,.31,.13),(.10,.06,.06)),*[ell((s*.10,.60,.15),(.055,.03,.03)) for s in (-1,1)],onde(ell((0,.72,-.02),(.32,.25,.18)),lambda x,y,z: np.sin(np.arctan2(x,y-.5)*12)*.018),*[cap((s*.28,.62,0),(s*.30,.28,.02),.075,.05) for s in (-1,1)],k=.04),700,.018,.8,(0,.5,0))]
# ---------- ornements plats : largeur 1, saillie sur z ----------
def spire(cx,cy,r,s=1,k=1.6,e=.045,z=.06,a0=0.):
    t=np.linspace(0,k*2*pi,18); P=[(cx+s*r*(1-u/(k*2*pi)*.78)*np.cos(a0+u),cy+r*(1-u/(k*2*pi)*.78)*np.sin(a0+u),z+.03*u/(k*2*pi)) for u in t]; return chain(P,[e*(1-.45*i/18) for i in range(18)],.01)
def feuille(x,y,h,w,z=.05,c=.10,a=0.):
    M=rot(0,0,a); d=lambda u,v: (x-np.sin(a)*u+np.cos(a)*v,y+np.cos(a)*u+np.sin(a)*v); p=d(h*.5,0); q=d(h*.94,0); f=ell((p[0],p[1],z),(w*.5,h*.52,.05),M); f=onde(f,lambda X,Y,Z: (np.abs(np.sin(((X-x)*np.cos(a)+(Y-y)*np.sin(a))/w*9))*.018)); return un(f,ell((q[0],q[1],z+c*.7),(w*.34,h*.11,c*.7),M),k=.03)
@orn('chap_cor')
def _(n):        # chapiteau corinthien de pilastre : largeur 1, hauteur 1, saillie 1 -> mis à l'échelle
    f=[box((0,.45,.10),(.44,.45,.20),.04)]+[feuille(x,.02,.42,.27,.30,.16) for x in (-.36,0,.36)]+[feuille(x,.18,.52,.27,.28,.22) for x in (-.20,.20,-.50,.50)]+[spire(s*.44,.76,.13,s,1.4,.045,.34) for s in (-1,1)]+[spire(s*.14,.74,.08,-s,1.2,.034,.32) for s in (-1,1)]+[box((0,.945,.14),(.58,.05,.34),.02),sph((0,.93,.50),.07)]
    return [(v*A((1,1,.9)),t,nn,OR,W) for v,t,nn,_,_ in [S(un(*f,k=.018),1500,.019,1.1,(0,.5,0))]]
@orn('chap_cor_p')
def _(n): return [(v,t,nn,PIERRE,W) for v,t,nn,_,_ in D['chap_cor'][0]('')]
@orn('chap_ion','chap_ion_p')
def _(n):
    f=[box((0,.30,.10),(.48,.28,.22),.03)]+[spire(s*.42,.46,.30,s,1.7,.075,.34) for s in (-1,1)]+[ell((x,.40,.33),(.085,.17,.09)) for x in (-.15,.02,.17)]+[box((0,.90,.14),(.62,.09,.36),.03),cap((-.4,.70,.32),(.4,.70,.32),.06)]
    return [S(un(*f,k=.02),1000,.021,1.1,(0,.5,0),PIERRE if n.endswith('_p') else OR)]
@orn('cartouche','cartouche_p')
def _(n):        # cadre d'enroulements autour d'un écu bombé ; 1 de large, .8 de haut, posé sur y=0
    f=[ell((0,.40,.02),(.27,.25,.09))]+[spire(s*.36,.62,.13,s,1.4,.042,.05,.3) for s in (-1,1)]+[spire(s*.38,.20,.12,s,1.4,.040,.05,3.) for s in (-1,1)]+[chain([(s*.10,.76,.05),(s*.28,.72,.07),(s*.42,.50,.06),(s*.40,.34,.06),(s*.28,.10,.07),(s*.08,.04,.05)],[.045,.05,.045,.045,.05,.04],.02) for s in (-1,1)]+[feuille(0,.66,.18,.20,.06,.07),feuille(0,.14,.17,.18,.06,.06,pi)]
    return [S(un(*f,k=.018),1200,.015,.8,(0,.4,0),PIERRE if n.endswith('_p') else OR)]
@orn('blason')
def _(n):        # ovale peint dans un cadre doré
    c=D['cartouche'][0]('cartouche')[0]; return [c,S(ell((0,.40,.055),(.215,.185,.085)),160,.02,.6,(0,.4,0),PIERRE,W)]
@orn('feston','feston_p')
def _(n):        # guirlande suspendue entre deux nœuds, 1 de large
    p=[(-.46+.92*u,.30-.27*np.sin(u*pi),.05) for u in np.linspace(0,1,9)]; f=un(chain(p,[.035,.05,.065,.08,.085,.08,.065,.05,.035],.03),*[ell((s*.46,.32,.05),(.055,.05,.05)) for s in (-1,1)],*[cap((s*.47,.30,.04),(s*.49,.10,.03),.035,.022) for s in (-1,1)],k=.02); return [S(onde(f,lambda x,y,z: (np.sin(x*62)*np.sin(y*70+z*40))*.014),800,.013,.7,(0,.2,0),PIERRE if n.endswith('_p') else OR)]
@orn('chute','chute_p')
def _(n):        # retombée de fruits et de feuilles, 1 de haut, .3 de large
    r=np.random.RandomState(4); f=[cap((0,.95,.03),(0,.05,.03),.04,.03)]+[ell((r.uniform(-.09,.09),y,.05+r.uniform(0,.03)),(r.uniform(.045,.075),r.uniform(.04,.06),.05)) for y in np.linspace(.08,.93,17)]+[feuille(0,y,.16,.20,.04,.05,a) for y,a in ((.92,1.2),(.92,-1.2),(.55,2.2),(.55,-2.2),(.12,pi))]; return [S(un(*f,k=.014),900,.013,.7,(0,.5,0),PIERRE if n.endswith('_p') else OR)]
@orn('rinceau')
def _(n):        # frise de rinceaux, 1 de long, .22 de haut
    f=[]
    for i in range(3): x=-.33+.33*i; s=1 if i%2 else -1; f+=[spire(x,.11,.085,s,1.3,.022,.02,pi/2*s),feuille(x+.13,.11-.07*s,.13,.09,.02,.04,.9*s)]
    f.append(chain([(-.5+.1*i,.11+.05*np.sin(i*1.9),.015) for i in range(11)],[.018]*11,.01)); return [S(un(*f,k=.012),900,.010,.6,(0,.1,0),OR)]
@orn('coquille')
def _(n): return [S(onde(un(ell((0,.22,0),(.46,.42,.13)),k=0),lambda x,y,z: -np.abs(np.sin(np.arctan2(x,y+.18)*9))*.045*np.clip((y+.05)*3,0,1)),900,.016,.8,(0,.3,0),OR)]
def reliefs(g,n=1500):
    """panneau de figures en bas-relief, 1 de large, .45 de haut"""
    r=np.random.RandomState(g); f=[box((0,.225,-.02),(.49,.215,.02),.01)]; x=-.42
    while x<.42:
        h=r.uniform(.26,.36); l=r.uniform(-.05,.05); y0=.04; f+=[cap((x,y0+.03,.02),(x+l,y0+h*.55,.03),.040,.034),ell((x+l,y0+h*.68,.03),(.042,.055,.032)),ell((x+l*1.2,y0+h*.93,.04),(.022,.028,.026)),cap((x+l,y0+h*.76,.04),(x+l+r.uniform(-.09,.09),y0+h*r.uniform(.5,1.05),.05),.016,.012)]; x+=r.uniform(.10,.17)
    return un(*f,k=.018),n
@orn('relief1','relief2','relief3')
def _(n): f,k=reliefs(int(n[-1])*7); return [S(f,k,.010,.7,(0,.2,0))]
@orn('trophee')
def _(n):        # le grand trophée du Roi d'Espagne : buste en médaillon, drapeaux, deux captifs ; 1 de large, 1.05 de haut
    r=np.random.RandomState(2); dr=[ell((s*x,.72+dy,-.0),(.050,.30,.022),rot(0,0,s*a)) for s in (-1,1) for x,dy,a in ((.12,.10,-.15),(.24,.06,-.35),(.33,.0,-.55))]; dr=onde(un(*dr,k=.02),lambda x,y,z: np.sin(x*70+y*20)*.006)
    f=un(box((0,.40,-.03),(.30,.38,.03),.01),dr,*[un(ell((s*.34,.24,.05),(.075,.12,.065)),ell((s*.35,.42,.06),(.045,.055,.05)),cap((s*.36,.30,.06),(s*.24,.16,.12),.035,.028),cap((s*.32,.14,.06),(s*.16,.10,.12),.05,.035),cap((s*.36,.12,.05),(s*.44,.02,.10),.05,.03),k=.025) for s in (-1,1)],k=.015); g=un(tor((0,.62,.05),.135,.026,rot(pi/2)),*[ell((.150*np.cos(a),.62+.150*np.sin(a),.05),(.026,.026,.03)) for a in np.arange(14)*2*pi/14],chain([(-.16,.30,.05),(-.06,.20,.07),(0,.18,.08),(.06,.20,.07),(.16,.30,.05)],[.022]*5,.01),box((0,.12,.04),(.03,.08,.02),.01),k=.01); b=un(ell((0,.56,.07),(.085,.06,.05)),ell((0,.66,.09),(.042,.055,.05)),ell((0,.68,.07),(.060,.065,.045)),k=.02); return [S(f,3200,.010,.8,(0,.5,0)),S(g,1100,.010,.6,(0,.5,0),OR),S(b,500,.010,.4,(0,.6,0))]
@orn('cariatide')
def _(n):        # terme : buste drapé sur une gaine, 1 de haut
    f=un(ell((0,.90,.03),(.062,.075,.07)),ell((0,.92,.0),(.078,.075,.07)),cap((0,.80,.01),(0,.86,.02),.04),cap((-.12,.755,.0),(.12,.755,.0),.055),ell((0,.66,.02),(.125,.13,.09)),cap((-.15,.74,0),(-.10,.58,.07),.042,.03),cap((.15,.74,0),(.08,.60,.09),.042,.03),onde(cone((0,.44,0),.14,.10,.13,.03),lambda x,y,z: np.sin(np.arctan2(x,z)*11+y*8)*.010),k=.035); return [S(f,1000,.012,.7,(0,.6,0)),S(un(cone((0,.16,0),.17,.055,.10,.02),k=0),120,.02,.4,(0,.15,0))]
@orn('console','console_p')
def _(n):        # console à enroulement, haute de 1, large de .5, saillie .5
    m=Maille(); P=poly(courbe([(0,0),(.10,.02),('b',(.22,.05),(.10,.45),(.26,.62)),('b',(.40,.74),(.50,.84),(.50,.92)),(.50,1.),(0,1.)],10)); 
    with m.pose(-.25,0,0,-pi/2): m.relief(P,-.5,0,PIERRE,W,.03,grain=9,dos=True)
    v=S(un(*[tor((x,.80,.38),.10,.035,rot(0,0,pi/2)) for x in (-.23,.23)],cap((0,.90,.44),(0,.35,.16),.10,.07),k=.02),360,.022,.8,(0,.5,.2)); return deM(m)+[v]
@orn('modillon')
def _(n): m=Maille(); m.box(-.5,.5,.75,1.,0,1,PIERRE,W,'alrb'); m.quad((-.42,.75,.92),(-.42,.10,.10),(.42,.10,.10),(.42,.75,.92),PIERRE,W); m.quad((.42,.1,.1),(.42,.1,0),(.42,.75,0),(.42,.75,.92),PIERRE,W); m.quad((-.42,.1,0),(-.42,.1,.1),(-.42,.75,.92),(-.42,.75,0),PIERRE,W); m.quad((-.42,.1,0),(.42,.1,0),(.42,.1,.1),(-.42,.1,.1),PIERRE,W); return deM(m)
# ---------- tournages ----------
def tr(prof,n=10,mat=PIERRE,col=W,cols=None,fac=False): m=Maille(); m.tour(prof,n=n,mat=mat,col=col,cols=cols,facettes=fac); return deM(m)
BAL=[(.14,0),(.14,.07),(.08,.10),(.07,.15),(.15,.27),(.16,.34),(.10,.52),(.062,.66),(.062,.72),(.10,.76),(.10,.80),(.075,.83),(.075,.88),(.14,.92),(.14,1.)]
@orn('balustre')
def _(n): return tr(BAL,8)
@orn('balustre_or')
def _(n): return tr(BAL,8,cols=[(OR,'#e9b23c') if i in (0,1,2,11,12,13) else None for i in range(14)])
@orn('balustre_t')
def _(n):        # balustre torsadé
    m=Maille(); k=10; y=np.linspace(.10,.90,19); a=np.linspace(0,2*pi,k+1); V=np.array([[(.055*np.cos(v*pi*2*3.2)+(.085)*np.cos(u)*1.,v,.055*np.sin(v*pi*2*3.2)+.085*np.sin(u)) for u in a] for v in y]); N=np.array([[(np.cos(u),0,np.sin(u)) for u in a] for v in y]); T=[]
    for i in range(18):
        for j in range(k): p,q=i*(k+1)+j,i*(k+1)+j+1; T+=[[p,p+k+1,q],[q,p+k+1,q+k+1]]
    m.add(V.reshape(-1,3),N.reshape(-1,3),T,BLEUE,W); m.box(-.14,.14,0,.10,-.14,.14,OR,'#e9b23c','avlrh'); m.box(-.14,.14,.90,1,-.14,.14,OR,'#e9b23c','avlrb'); return deM(m)
URN=[(.22,0),(.22,.06),(.10,.10),(.08,.17),(.13,.20),(.24,.30),(.31,.46),(.30,.56),(.33,.58),(.33,.62),(.22,.66),(.15,.70),(.10,.76),(.06,.80),(.09,.86),(.05,.94),(.0,1.)]
@orn('urne')
def _(n): return tr(URN,12,cols=[(OR,'#e9b23c') if i in (3,4,8,9,14,15) else None for i in range(16)])
@orn('urne_or')
def _(n): return tr(URN,12,OR,'#e9b23c')
@orn('urne_p')
def _(n): return tr(URN,12)
@orn('urne_v')
def _(n): return tr(URN,14,cols=[(OR,'#c98f2e') if i in (0,1,4,5,8,12,13,14,15) else (BRONZE,'#6fa58c') for i in range(16)])
@orn('boule')
def _(n): return tr([(.16,0),(.16,.12),(.09,.18),(.09,.24),(.30,.40),(.38,.60),(.30,.82),(.12,.95),(0,1.)],10)
@orn('boule_or')
def _(n): return tr([(.16,0),(.16,.12),(.09,.18),(.09,.24),(.30,.40),(.38,.60),(.30,.82),(.12,.95),(0,1.)],12,OR,'#e9b23c')
@orn('candelabre')
def _(n): return tr([(.20,0),(.20,.05),(.09,.10),(.07,.18),(.16,.26),(.18,.34),(.08,.42),(.06,.50),(.13,.58),(.15,.66),(.07,.74),(.05,.80),(.09,.86),(.03,.95),(0,1.)],10,OR,'#e9b23c')
@orn('touffe')
def _(n):        # un paquet de feuilles ou de fleurs
    r=np.random.RandomState(5); m=Maille()
    for i in range(16): a=r.uniform(0,6.28); t=r.uniform(.1,1.3); d=A((np.sin(a)*np.cos(t),np.sin(t),np.cos(a)*np.cos(t)))*r.uniform(.25,.5); u=A((np.cos(a),0,-np.sin(a)))*.13; w=np.cross(d,u); w=w/np.linalg.norm(w)*.13; nn=d/np.linalg.norm(d)*.6+A((0,.6,0)); m.add([d-u,d-w*.6,d+u,d+w*1.2],[nn]*4,[[0,1,2],[0,2,3],[2,1,0],[3,2,0]],FEUILLE,W)
    return deM(m)
# ---------- gothique ----------
@orn('fleuron')
def _(n): return [S(un(cap((0,0,0),(0,.92,0),.055,.04),*[ell((.20*np.sin(a),.52,.20*np.cos(a)),(.13,.085,.13)) for a in np.arange(4)*pi/2],*[ell((.12*np.sin(a),.80,.12*np.cos(a)),(.08,.06,.08)) for a in np.arange(4)*pi/2+pi/4],sph((0,.96,0),.06),cone((0,.25,0),.05,.05,.11,.02),k=.03),420,.022,.8,(0,.5,0))]
@orn('crochet')
def _(n): return [S(un(cap((0,0,0),(.0,.35,.45),.16,.12),ell((0,.55,.55),(.26,.22,.22)),ell((0,.30,.62),(.18,.12,.14)),k=.08),90,.05,1.1,(0,.4,.3))]
def fleche(m,y0,y1,r0,r1,n=4,cro=6,mat=PIERRE,col=W,ph=pi/4,cs=1.):
    m.tour([(r0,y0),(r1,y1)],n=n,mat=mat,col=col,facettes=True,phase=ph)
    for i in range(cro):
        u=(i+.5)/cro; r=r0+(r1-r0)*u; y=y0+(y1-y0)*u; e=r0*.42*cs*(1-.45*u)
        for k in range(n): a=ph+k*2*pi/n; petit(m,r*np.sin(a),y,r*np.cos(a),a,e,mat,col)
def petit(m,x,y,z,a,e,mat,col):
    """un crochet de pierre, réduit à une pyramide relevée"""
    d=np.array([np.sin(a),0,np.cos(a)]); t=np.array([np.cos(a),0,-np.sin(a)]); o=np.array([x,y,z]); P=[o-t*e*.5+A((0,-e*.35,0)),o+t*e*.5+A((0,-e*.35,0)),o+A((0,e*.55,0)),o+d*e*1.05+A((0,e*.45,0))]
    for i,j,k in ((0,1,3),(1,2,3),(2,0,3)): p,q,r=np.array(P[i],float),np.array(P[j],float),np.array(P[k],float); nn=np.cross(q-p,r-p); nn=nn/(np.linalg.norm(nn)+1e-9); m.add([p,q,r],[nn]*3,[[0,1,2]],mat,col)
@orn('pinacle')
def _(n):        # 1 de haut : petit fût à gâbles puis flèche à crochets
    m=Maille(); m.tour([(.13,0),(.13,.03),(.105,.05),(.105,.30)],n=4,facettes=True,phase=pi/4,mat=PIERRE,col=W)
    for k in range(4):
        with m.pose(0,0,0,k*pi/2): m.relief(poly([(-.09,.24),(.09,.24),(0,.42)]),.06,.10,PIERRE,W,0,grain=9,dos=True)
    fleche(m,.30,.93,.095,.012,4,6); m.tour([(.0,.90),(.035,.925),(.02,.95),(.03,.975),(0,1.)],n=5,mat=PIERRE,col=W); return deM(m)
@orn('dais')
def _(n):        # dais gothique au-dessus d'une statue : couronne d'arcs et flèche ajourée ; 1 de haut, .30 de large
    m=Maille()
    for k in range(-1,2):
        with m.pose(0,0,.02,k*pi/3.2):
            P=poly([(-.085,.0),(.085,.0),(.085,.13),(0,.235),(-.085,.13)]).difference(baie(-.055,.055,-.02,.04,ogive(-.055,.055,.04,1.35,4))); m.relief(P,.085,.115,PIERRE,W,0,grain=9,dos=True)
    m.tour([(.0,.12),(.125,.12),(.135,.16),(.09,.20)],n=8,facettes=True,phase=pi/8,mat=PIERRE,col=W); fleche(m,.19,.94,.095,.010,4,7,ph=0); m.tour([(0,.92),(.03,.945),(.015,.965),(.026,.98),(0,1.)],n=5,mat=PIERRE,col=W)
    for x in (-.12,.12): m.tour([(.022,.10),(.022,.26),(.0,.40)],x=x,z=.05,n=4,facettes=True,phase=pi/4,mat=PIERRE,col=W)
    return deM(m)
@orn('cul')
def _(n):        # console feuillagée sous une statue ; 1 de large, 1 de haut
    return [S(un(cone((0,.50,.05),.36,.10,.34,.05),cyl((0,.90,.05),.09,.46,.03),*[ell((.30*np.sin(a),.62,.05+.30*np.cos(a)),(.16,.14,.14)) for a in (-1.2,-.4,.4,1.2)],*[ell((.17*np.sin(a),.32,.05+.17*np.cos(a)),(.12,.12,.11)) for a in (-.8,0,.8)],k=.05),420,.035,1.1,(0,.5,0))]
@orn('gargouille')
def _(n): return [S(un(cap((0,0,0),(0,.06,.75),.10,.07),ell((0,.09,.86),(.085,.09,.13)),*[ell((s*.08,.18,.84),(.02,.06,.03)) for s in (-1,1)],k=.05),260,.03,1.,(0,0,.5))]
# ---------- mobilier de la place ----------
VF='#2f4a3e'
@orn('reverbere')
def _(n):        # candélabre de fonte verte, 1 = 1 mètre
    m=Maille(); m.tour([(.34,0),(.34,.12),(.28,.18),(.26,.5),(.30,.56),(.22,.62),(.16,.95),(.19,1.0),(.13,1.08),(.085,1.3),(.075,2.35),(.11,2.4),(.075,2.46),(.06,3.35),(.10,3.42),(.05,3.48)],n=12,mat=FER,col=VF); m.tour([(.0,3.48),(.12,3.5),(.17,3.56),(.24,4.05)],n=6,facettes=True,mat=VERRE,col=(.99,.99,.5)); m.tour([(.26,4.05),(.28,4.10),(.20,4.22),(.10,4.30),(.07,4.42),(.03,4.55),(0,4.6)],n=12,mat=FER,col='#6b3f2c')
    for k in range(6): a=k*pi/3; m.box(.16*np.sin(a)-.012,.16*np.sin(a)+.012,3.5,3.56,.16*np.cos(a)-.012,.16*np.cos(a)+.012,FER,VF)
    for k in range(6):
        a=k*pi/3; p=np.array([.17*np.sin(a),3.56,.17*np.cos(a)]); q=np.array([.24*np.sin(a),4.05,.24*np.cos(a)]); u=np.array([np.cos(a),0,-np.sin(a)])*.014; m.quad(p-u,p+u,q+u,q-u,FER,VF); m.quad(p+u,p-u,q-u,q+u,FER,VF)
    return deM(m)
@orn('corbeille')
def _(n):        # couronne de fleurs suspendue au réverbère
    r=np.random.RandomState(11); R=[]; T=dict((c,D['touffe'][0]('')[0]) for c in range(1))[0]; C=['#4d7a36','#5a8a3e','#436d30','#7a9a44','#c43a5e','#d64a2e','#e8b0c4','#e9d25a','#a63a8a']; M_={}
    for i in range(46):
        a=r.uniform(0,2*pi); h=r.uniform(-.28,.20); q=.38*np.sqrt(max(.1,1-(h/.36)**2)); s=r.uniform(.24,.36); ro=rot(r.uniform(-.5,.5),a); c=C[r.randint(0,4) if r.rand()<.55 else r.randint(4,9)]; M_.setdefault(c,[]).append((T[0]@ro.T*s+A((q*np.sin(a),h,q*np.cos(a))),T[1],T[2]@ro.T))
    for c,l in M_.items(): R.append((np.concatenate([x[0] for x in l]),np.concatenate([x[1]+k*len(T[0]) for k,x in enumerate(l)]),np.concatenate([x[2] for x in l]),FEUILLE,c))
    m=Maille(); m.tour([(.05,-.42),(.30,-.30),(.42,-.05),(.40,.0),(.1,.02)],n=12,mat=BOIS,col='#4a3a28'); return R+deM(m)
@orn('parasol')
def _(n):
    m=Maille(); R_=1.45; k=8
    for i in range(k):
        a,b=i*2*pi/k+pi/8,(i+1)*2*pi/k+pi/8; c='#b5342d' if i%2 else '#1f7a55'; c='#ffffff'; p=[(R_*np.sin(t),2.25,R_*np.cos(t)) for t in (a,b)]; q=[(.55*R_*np.sin(t),2.62,.55*R_*np.cos(t)) for t in (a,b)]; m.quad(p[0],p[1],q[1],q[0],TOILE,c,grain=9); m.quad(q[0],q[1],(0,2.82,0),(0,2.82,0),TOILE,c,grain=9); r0=[(x,y-.18,z) for x,y,z in p]; m.quad(r0[0],r0[1],p[1],p[0],TOILE,c,grain=9)
    m.tour([(.03,0),(.03,2.8),(.05,2.85),(0,2.95)],n=6,mat=BOIS,col='#c9b48a'); m.tour([(.28,0),(.28,.08),(.05,.1)],n=8,mat=FER,col='#3a3a38'); return deM(m)
@orn('table')
def _(n): m=Maille(); m.tour([(.0,.72),(.38,.72),(.38,.75),(0,.75)],n=14,mat=BOIS,col='#5a4433'); m.tour([(.03,.02),(.03,.72)],n=6,mat=FER,col='#2c2c2c'); m.tour([(.22,0),(.22,.03),(0,.04)],n=8,mat=FER,col='#2c2c2c'); return deM(m)
@orn('chaise')
def _(n):        # chaise tressée, dossier vers -z
    m=Maille(); c='#8d7554'; [m.box(x-.014,x+.014,0,(.45 if z>0 else .88),z-.014,z+.014,BOIS,'#5a4028','avlr',grain=9) for x in (-.19,.19) for z in (-.19,.19)]; m.box(-.21,.21,.43,.47,-.21,.21,BOIS,c); m.box(-.19,.19,.58,.88,-.205,-.18,BOIS,c); return deM(m)
@orn('bac')
def _(n):        # bac à fleurs d'une terrasse, 1.2 m
    m=Maille(); m.box(-.6,.6,.05,.5,-.2,.2,BOIS,'#6b4a30','avlrh'); [m.box(-.6,.6,.05+.15*k-.006,.05+.15*k+.006,.2,.204,BOIS,'#3a281a','a') for k in (1,2)]; R=deM(m); T=D['touffe'][0]('')[0]; r=np.random.RandomState(3)
    for c in ('#4d7a36','#5d8f3e','#c8322c','#d2452f'):
        L=[(T[0]@rot(0,r.uniform(0,6)).T*r.uniform(.26,.40)+A((r.uniform(-.55,.55),.5+r.uniform(0,.10),r.uniform(-.13,.13))),T[1],T[2]) for _ in range(9)]; R.append((np.concatenate([x[0] for x in L]),np.concatenate([x[1]+k*len(T[0]) for k,x in enumerate(L)]),np.concatenate([x[2] for x in L]),FEUILLE,c))
    return R
@orn('barriere')
def _(n):        # treillis de bois d'une terrasse, 1.5 m
    m=Maille(); c='#7a5a3c'; m.relief(union(rect(-.75,.75,.08,.16),rect(-.75,.75,.84,.92),rect(-.75,-.67,0,1.0),rect(.67,.75,0,1.0),*[ligne([(-.7+.2*k,.12),(-.7+.2*k+.74,.88)],.03).intersection(rect(-.7,.7,.12,.88)) for k in range(-3,8)],*[ligne([(-.7+.2*k+.74,.12),(-.7+.2*k,.88)],.03).intersection(rect(-.7,.7,.12,.88)) for k in range(-3,8)]),-.02,.02,BOIS,c,0,grain=9,dos=True); return deM(m)
@orn('poubelle')
def _(n): return tr([(.24,0),(.26,.05),(.27,.75),(.30,.78),(.30,.84),(.22,.88),(.20,.86)],14,FER,'#2d4a3c')
@orn('borne')
def _(n): return tr([(.13,0),(.13,.06),(.09,.10),(.085,.78),(.11,.82),(.10,.90),(0,.95)],10,FER,'#4a4d50')
@orn('drapeau_b','drapeau_v')
def _(n):        # drapeau sur hampe inclinée ; b : belge, v : ville (vert et rouge)
    m=Maille(); m.tour([(.035,0),(.025,3.6),(.06,3.66),(0,3.75)],n=6,mat=FER,col='#2a2622'); K=['#17171a','#f0c832','#c8242c'] if n.endswith('b') else ['#2c7a4a','#b8312f']; nx,ny=12,8; G=[[(.05+1.45*i/nx*(.55+.45*(1-j/ny)),3.45-1.9*j/ny-.55*(i/nx)**1.4,.16*np.sin(i*.9+j*.35)*(i/nx)) for i in range(nx+1)] for j in range(ny+1)]
    for j in range(ny):
        for i in range(nx): c=K[min(len(K)-1,int(i/nx*len(K)))]; p=G[j][i],G[j+1][i],G[j+1][i+1],G[j][i+1]; m.quad(*p,TOILE,c,grain=9)
    return deM(m)
# ---------- dentelles de pierre : une case de 1 x 1, répétée ----------
def flamme(ep=.055):
    """réseau flamboyant : accolades, soufflets et ronds"""
    e=ep; L=[]
    for s_ in (-1,1):
        q=courbe([(.5+s_*.5,.0),('b',(.5+s_*.48,.38),(.5+s_*.10,.40),(.5,.72))],7); L.append(ligne(q,e)); q=courbe([(.5+s_*.5,1.),('b',(.5+s_*.48,.72),(.5+s_*.16,.74),(.5,.72))],6); L.append(ligne(q,e)); L.append(ligne(arc(.5+s_*.30,.72,.13,0,360,9),e*.8)); L.append(ligne(courbe([(.5+s_*.25,.0),('b',(.5+s_*.24,.16),(.5+s_*.12,.22),(.5,.30))],5),e*.8))
    return union(L).intersection(rect(0,1,0,1))
@orn('dentelle','dentelle_d')
def _(n): m=Maille(); m.relief(flamme(),.0,.10,PIERRE,W,0,grain=9,dos=n.endswith('_d')); return deM(m)
@orn('trefle','trefle_d')
def _(n):        # panneau étroit à tête tréflée : 1 de large, 1 de haut (à étirer)
    m=Maille(); o=union(rect(.14,.86,.06,.62),disque(.5,.72,.17,8),disque(.30,.60,.15,8),disque(.70,.60,.15,8)); m.relief(rect(0,1,0,1).difference(o),.0,.10,PIERRE,W,0,grain=9,dos=n.endswith('_d')); return deM(m)
@orn('crenelage')
def _(n):        # garde-corps de l'hôtel de ville : montants, têtes tréflées, crêtes : 1 de large, 1 de haut
    m=Maille(); P=union(rect(0,1,0,.10),rect(.0,.20,0,.84),rect(.80,1,0,.84),rect(.42,.58,.05,.62),rect(0,1,.60,.70)).difference(union(disque(.31,.56,.10,7),disque(.69,.56,.10,7))); P=union(P,rect(-.04,.24,.84,.92),rect(.76,1.04,.84,.92),poly([(.0,.92),(.2,.92),(.10,1.)]),poly([(.8,.92),(1.,.92),(.9,1.)])); m.relief(P,-.06,.06,PIERRE,W,0,grain=9,dos=True); return deM(m)
def tout(noms=None):
    c='/tmp/ornements_place'; os.makedirs(c,exist_ok=True); R={}; src=open(os.path.abspath(__file__)).read()
    base=hashlib.md5((src.split("# ---------- statues")[0]+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'forme.py')).read()[:0]).encode()).hexdigest()[:6]; sha=hashlib.md5(src.encode()).hexdigest()[:8]
    for n in noms or D:
        p=f'{c}/{n}_{sha}.pkl'
        if not os.path.exists(p): pickle.dump(D[n][0](n),open(p,'wb'))
        R[n]=pickle.load(open(p,'rb'))
    return R
if __name__=='__main__':
    import time
    for n in sys.argv[1:] or D: t=time.time(); r=tout([n])[n]; print(n,sum(len(x[1]) for x in r),'triangles',sum(len(x[0]) for x in r),'points',round(time.time()-t,1),'s')
