"""Les passants et les pigeons de la Grand-Place : proportions réelles, vêtements d'aujourd'hui ; les couleurs, la marche et les gestes sont donnés dans le jeu.
Zones : 0 peau, 1 cheveux, 2 haut, 3 bas, 4 souliers, 5 sac, 6 chemise, 7 œil, 8 lèvres, 9 blanc, 10 téléphone. Membres : 0 corps, 1-2 jambes (g, d), 3-4 bras, 5-6 pan de robe ou de manteau, 7 tête."""
import sys, os, pickle; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../sculpture'))
from sculpt import *
from skimage.measure import marching_cubes
import fast_simplification as fs
rng=np.random.default_rng(3); _K=rng.normal(size=(26,3)); _PH=rng.uniform(0,6.28,26)
def plis(a,f=22.,sy=1.):
    """plis du tissu : quelques ondes croisées"""
    K=_K*f*A((1,sy,1)); 
    def g(x,y,z): q=np.stack([x,y,z],-1); s=0
    def h(x,y,z):
        s=np.zeros(np.shape(x),F)
        for k,p in zip(K[:14],_PH): s+=np.sin(x*k[0]+y*k[1]+z*k[2]+p)
        return s*a/4.
    return h
def maille(f,lo,hi,h,n):
    """grille, isosurface, allègement, normales exactes"""
    lo,hi=A(lo),A(hi); g=[np.arange(lo[k],hi[k]+h,h,dtype=F) for k in range(3)]; V=np.zeros([len(x) for x in g],F); X,Y=np.meshgrid(g[1],g[2],indexing='ij')
    for i,x in enumerate(g[0]): V[i]=f(np.stack([np.full_like(X,x),X,Y],-1))
    v,t,_,_=marching_cubes(V,0.); v=v*h+lo; t=t[:,::-1]
    if len(t)>n: v,t=fs.simplify(v.astype(F),t.astype(np.int32),target_reduction=1-n/len(t),agg=3)
    e=.0025; v=v.astype(F); G=np.stack([f(v+A([e*(k==0),e*(k==1),e*(k==2)]))-f(v-A([e*(k==0),e*(k==1),e*(k==2)])) for k in range(3)],1); G/=np.linalg.norm(G,axis=1,keepdims=True)+1e-9
    c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); 
    if (c*G[t].mean(1)).sum()<0: t=t[:,::-1]
    return v,t,G
class Gens:
    def __init__(s): s.P=[]
    def part(s,f,lo,hi,h,n,zone,membre): v,t,g=maille(f,lo,hi,h,n); m=membre(v) if callable(membre) else np.full(len(v),membre); s.P.append((v,t,g,np.full(len(v),zone),m))
    def tout(s):
        V,T,N,Z,M=[],[],[],[],[]; n=0
        for v,t,g,z,m in s.P: V.append(v);T.append(t+n);N.append(g);Z.append(z);M.append(m);n+=len(v)
        return dict(V=np.concatenate(V),T=np.concatenate(T).astype(np.int32),N=np.concatenate(N).astype(F),Z=np.concatenate(Z),M=np.concatenate(M).astype(int))
cote=lambda v: np.where(v[:,0]>0,1,2); pans=lambda v: np.where(v[:,1]<.90,np.where(v[:,0]>0,5,6),0)
S2=(1,-1)
def tete(g,fem=False,coif='court',lun=False,barbe=False,cas=False,n=1500):
    y=0.; m=.93 if fem else 1.; sk=un(ell((0,1.652,-.012),(.074*m,.100,.094)),ell((0,1.600,.022),(.056*m,.066,.064)),sph((0,1.553,.056 if not fem else .052),.021 if not fem else .017),k=.028); sk=un(sk,ell((-.045*m,1.606,.05),(.020,.020,.020)),ell((.045*m,1.606,.05),(.020,.020,.020)),k=.03); sk=un(sk,cap((-.030,1.664,.070),(.030,1.664,.070),.012),k=.02)
    for s in S2: sk=moins(sk,ell((s*.0315,1.641,.104),(.019,.012,.0165)),.012)
    nez=un(cap((0,1.655,.082),(0,1.619,.104),.007,.0105),ell((0,1.612,.098),(.0155 if not fem else .0125,.008,.012)),k=.010); sk=un(sk,nez,k=.010); sk=un(sk,*[ell((s*.075*m,1.632,-.010),(.008,.028,.017),rot(0,s*.35,0)) for s in S2],k=.008); lev=un(ell((0,1.582,.0835),(.021,.0052,.010)),ell((0,1.5735,.0815),(.018,.0062,.010)),k=.003); sk=un(sk,off(lev,-.001),k=.006); cou=un(cap((0,1.43,-.022),(0,1.56,-.006),.054 if not fem else .046,.051 if not fem else .043),cap((-.10,1.43,-.03),(0,1.50,-.02),.03,.045),cap((.10,1.43,-.03),(0,1.50,-.02),.03,.045),k=.03)
    T7=lambda v: np.where(v[:,1]>1.40,7,0); g.part(un(sk,cou,k=.02),(-.14,1.40,-.13),(.14,1.77,.13),.0048,n,0,T7); g.part(lev,(-.03,1.56,.06),(.03,1.60,.10),.002,60,8,T7)
    for s in S2: g.part(ell((s*.0312,1.6405,.0800),(.0125,.0062,.0085)),(s*.0312-.015,1.632,.068),(s*.0312+.015,1.649,.092),.0018,60,9,T7); g.part(ell((s*.0305,1.6408,.0868),(.0052,.0053,.0030)),(s*.0305-.008,1.633,.082),(s*.0305+.008,1.649,.092),.0012,40,7,T7); g.part(chain([(s*.0185,1.6430,.0850),(s*.0310,1.6485,.0880),(s*.0440,1.6425,.0785)],[.0014,.0021,.0014],.002),(s*.031-.018,1.636,.07),(s*.031+.018,1.655,.095),.0012,50,7,T7); g.part(chain([(s*.014,1.6600,.0905),(s*.030,1.6650,.0885),(s*.046,1.6590,.0745)],[.0028,.0032,.0018],.003),(s*.03-.024,1.650,.066),(s*.03+.024,1.672,.098),.002,50,1,T7)
    cr=un(ell((0,1.662,-.014),(.083*m,.104,.101)),k=.01); mech=plis(.0055,48.)
    if coif=='court': f=onde(moins(cr,un(ell((0,1.60,.075),(.066*m,.088,.060)),box((0,1.55,.03),(.12,.062,.11),.02),k=.02),.012),mech); g.part(f,(-.12,1.52,-.14),(.12,1.79,.11),.0045,900,1,T7)
    if coif=='chauve': f=onde(moins(moins(off(cr,-.004),box((0,1.55,.045),(.12,.07,.10),.02),.01),ell((0,1.74,.02),(.075,.075,.10)),.01),mech); g.part(f,(-.12,1.52,-.14),(.12,1.79,.11),.005,400,1,T7)
    if coif=='long': 
        f=un(moins(off(cr,.006),ell((0,1.605,.082),(.060,.082,.064)),.015),*[chain([(s*.062,1.68,-.01),(s*.083,1.58,-.015),(s*.092,1.47,.004),(s*.088,1.36,.035)],[.030,.030,.030,.016],.03) for s in S2],chain([(0,1.68,-.07),(0,1.55,-.085),(0,1.42,-.095),(0,1.33,-.085)],[.055,.066,.062,.03],.04),k=.035); g.part(onde(f,plis(.007,70.,.18)),(-.15,1.28,-.19),(.15,1.79,.11),.0062,900,1,T7)
    if coif=='boucle': f=un(moins(off(cr,.022),ell((0,1.605,.090),(.062,.084,.070)),.02),ell((0,1.60,-.05),(.125,.115,.085)),*[ell((s*.085,1.56,-.01),(.045,.085,.055)) for s in S2],k=.03); g.part(onde(f,plis(.015,52.)),(-.17,1.42,-.18),(.17,1.82,.12),.0055,1700,1,T7)
    if coif=='queue': f=un(moins(cr,ell((0,1.600,.082),(.061,.086,.064)),.012),chain([(0,1.70,-.095),(0,1.68,-.135),(0,1.58,-.150),(0,1.46,-.130)],[.026,.030,.028,.012],.02),k=.02); g.part(onde(f,plis(.006,65.,.3)),(-.12,1.42,-.20),(.12,1.79,.11),.0055,700,1,T7)
    if barbe: f=moins(moins(off(un(ell((0,1.592,.024),(.059,.062,.066)),sph((0,1.553,.056),.026),k=.02),.004),ell((0,1.640,.07),(.09,.045,.08)),.01),ell((0,1.579,.095),(.020,.008,.02)),.006); g.part(onde(f,plis(.006,90.)),(-.08,1.51,-.05),(.08,1.64,.11),.005,300,1,T7)
    if cas: f=un(moins(ell((0,1.678,-.012),(.090,.088,.108)),box((0,1.60,0),(.2,.075,.2),.0)),ell((0,1.676,.105),(.066,.010,.070),rot(.22)),k=.012); g.part(f,(-.12,1.65,-.14),(.12,1.80,.20),.005,450,5,T7)
    if lun: f=un(*[tor((s*.031,1.640,.098),.0165,.0020,rot(np.pi/2)) for s in S2],cap((-.014,1.643,.100),(.014,1.643,.100),.0018),*[cap((s*.047,1.643,.094),(s*.076,1.641,.0),.0018) for s in S2]); g.part(f,(-.085,1.615,-.01),(.085,1.665,.105),.0022,420,7,T7)
EP=(.178,1.388,-.014); CO=(.214,1.118,-.022); PO=(.220,.872,.026)
def bras(g,r=(.058,.047,.036),manche='longue',e=.0,zone=2,n=520):
    for s,m in ((1,3),(-1,4)):
        a,b,c=[A((s*p[0],p[1],p[2])) for p in (EP,CO,PO)]; peau=un(cap(b,c,r[1]-.008-e*.3,.024),k=.01); h=c+A((s*.006,-.03,.012)); main=un(ell(c+A((s*.004,-.052,.012)),(.016,.044,.032),rot(-.15,0,s*.06)),*[chain([c+A((s*.004,-.080,.012+q*.014)),c+A((-s*.002,-.118-.006*(q==0),.020+q*.013)),c+A((-s*.012,-.146-.006*(q==0),.026+q*.012))],[.0098,.0085,.0065],.004) for q in (-1.4,-.4,.6,1.5)],chain([c+A((-s*.006,-.030,.036)),c+A((-s*.012,-.066,.056)),c+A((-s*.016,-.092,.056))],[.011,.0095,.007],.006),k=.008); g.part(un(main,cap(c+A((0,.05,-.005)),c+A((0,-.02,.004)),.024,.021),k=.02),tuple(c-A((.05,.18,.06))),tuple(c+A((.05,.07,.09))),.0048,360,0,m)
        if manche=='longue': f=un(cap(a,b,r[0]-.006+e*.6,r[1]+e),cap(b,c+A((0,-.012,0)),r[1]+e,r[2]+e),k=.025); lo=np.minimum(np.minimum(a,b),c)-.09; hi=np.maximum(np.maximum(a,b),c)+.09; g.part(onde(f,plis(.0055,34.)),lo,hi,.009,n,zone,m)
        else:
            d=a*(1-.62)+b*.62; f=moins(un(cap(a,d,r[0]+e-.004,r[1]+e+.010),k=.02),plan(-(b-a),-float(-(b-a)@d)/np.linalg.norm(b-a)) if 0 else sph(tuple(d+(b-a)*.35),.075)); g.part(onde(f,plis(.004,34.)),np.minimum(a,b)-.09,np.maximum(a,b)+.09,.009,int(n*.6),zone,m); g.part(un(cap(a*.5+b*.5,b,r[0]-.018,r[1]-.010),cap(b,c+A((0,.02,0)),r[1]-.010,.023),k=.02),np.minimum(np.minimum(a,b),c)-.07,np.maximum(np.maximum(a,b),c)+.07,.009,360,0,m)
def jambes(g,r=(.092,.064,.050),e=.0,n=1300,zone=3,bas=.075,nu=False):
    L=[]; 
    for s in S2: L.append(chain([(s*.088,.90,-.005),(s*.098,.49,.012),(s*.103,bas,-.022)],[r[0]+e,r[1]+e,r[2]+e],.03)); L.append(ell((s*.075,.93,-.052),(.078,.092,.072)))
    f=un(*L,ell((0,.965,-.005),(.150,.085,.098)),k=.045 if not nu else .02); f=onde(f,plis(.0042 if not nu else .0,26.,1.5)); f=moins(f,plan((0,1,0),bas-.012) if 0 else (lambda P: P[...,1]-F(bas-.006))); g.part(f,(-.24,bas-.02,-.17),(.24,1.05,.15),.0092,n,zone,cote)
def souliers(g,ville=False,n=300,talon=0.):
    for s,m in ((1,1),(-1,2)):
        x=s*.106; f=un(ell((x,.040,-.035),(.037,.046,.056)),ell((x+s*.004,.032,.070),(.043,.036,.086)),cap((x,.05,-.03),(x,.115,-.035),.034,.037),k=.03); f=moins(f,lambda P: -(P[...,1]-F(.002)) if 0 else P[...,1]*0+1e3); g.part(inter(f,lambda P: -P[...,1]+F(.0)),(x-.06,-.012,-.11),(x+.06,.17,.18),.0062,n,4,m); g.part(inter(box((x+s*.002,.012,.016),(.037,.012,.116),.011),lambda P: -P[...,1]),(x-.06,-.006,-.13),(x+.06,.03,.16),.007,90,9 if not ville else 4,m)
def torse(g,ouvert=False,ventre=0.,fem=False,e=.0,bas=.92,n=1100,col=True,capuche=False,zone=2):
    w=.93 if fem else 1.; f=un(ell((0,1.30,-.012),(.168*w,.170,.108)),ell((0,1.12,.0+ventre*.3),(.140*w+ventre*.4,.16,.095+ventre)),ell((0,.965,-.004),(.170+(.004 if fem else 0),.13,.122+ventre*.4)),*[cap((s*.055,1.462,-.030),(s*EP[0]*.92,1.398,-.014),.030,.046) for s in S2],k=.055)
    if fem: f=un(f,*[ell((s*.066,1.283,.078),(.056,.054,.046)) for s in S2],k=.035)
    f=off(f,e); f=onde(f,plis(.0055,24.,1.7)); f=moins(f,lambda P: P[...,1]-F(bas)); f=moins(f,un(cap((0,1.42,-.02),(0,1.62,.0),.054,.058)),.006)
    if ouvert:
        ch=moins(off(f,-.012),lambda P: -(P[...,1]-F(1.5)) if 0 else P[...,1]*0+1e3); g.part(off(f,-.014),(-.25,bas-.01,-.20),(.25,1.50,.24),.0105,500,6,0); fente=reg(lambda x,y,z: np.maximum(np.abs(x)-(.030+.055*np.clip((y-1.05)/.4,0,1)),-(z-.02))); f=moins(f,fente,.006)
    g.part(f,(-.28,bas-.01,-.22),(.28,1.52,.28),.0095,n,zone,0)
    if col: c=[(.066*np.sin(a),1.468-.018*np.cos(a),-.020+.066*np.cos(a)) for a in np.linspace(.35 if ouvert else 0,2*np.pi-(.35 if ouvert else 0),15)]; g.part(chain(c,[.0085]*15,.006),(-.10,1.42,-.10),(.10,1.51,.08),.0045,300,zone,0)
    if capuche: g.part(onde(un(ell((0,1.44,-.105),(.095,.065,.052)),k=.02),plis(.006,30.)),(-.13,1.35,-.19),(.13,1.53,-.02),.008,240,zone,0)
def sacados(g,n=520):
    f=un(box((0,1.22,-.185),(.125,.185,.062),.055),box((0,1.13,-.250),(.095,.085,.024),.022),k=.012); g.part(onde(f,plis(.004,24.)),(-.18,1.0,-.31),(.18,1.46,-.09),.0095,n,5,0)
    for s in S2: g.part(chain([(s*.085,1.40,-.13),(s*.105,1.475,-.055),(s*.108,1.42,.062),(s*.112,1.25,.105),(s*.130,1.10,.055),(s*.130,1.06,-.10)],[.016]*6,.01),(s*.11-.05,1.02,-.16),(s*.11+.05,1.51,.14),.0075,150,5,0)
def besace(g):
    f=box((-.215,.94,.0),(.030,.092,.115),.022); g.part(f,(-.27,.82,-.14),(-.16,1.06,.14),.008,220,5,0); g.part(chain([(-.205,1.03,-.09),(-.10,1.30,-.135),(.06,1.47,-.085),(.095,1.468,.0),(.03,1.36,.115),(-.10,1.18,.135),(-.205,1.03,.10)],[.009]*7,.006),(-.24,1.0,-.17),(.13,1.50,.17),.0075,260,5,0)
def tel(g): f=box((-.236,.775,.062),(.0055,.074,.037),.005,rot(.25,0,0)); g.part(f,(-.26,.68,.0),(-.21,.87,.13),.005,60,10,4)
def homme(): g=Gens(); tete(g,coif='court'); torse(g,ouvert=True,e=.012,bas=.80); bras(g,e=.008); jambes(g); souliers(g,True); tel(g); return g
def touriste(): g=Gens(); tete(g,coif='court',cas=True,barbe=True); torse(g,e=.004,bas=.88); bras(g,manche='courte'); jambes(g,e=.004); souliers(g); sacados(g); tel(g); return g
def papy(): g=Gens(); tete(g,coif='chauve',lun=True); torse(g,ventre=.045,e=.010,bas=.86); bras(g,e=.008); jambes(g,e=.006); souliers(g,True); tel(g); return g
def femme():
    g=Gens(); tete(g,True,'long'); torse(g,fem=True,e=.012,bas=.90); bras(g,(.052,.042,.033),e=.008); f=un(ell((0,.94,-.002),(.170,.14,.118)),cone((0,.77,.0),.17,.215,.165,.03),k=.06); f=moins(onde(f,plis(.008,18.,.4)),lambda P: P[...,1]-F(.625)); f=moins(f,lambda P: -(P[...,1]-F(.99)) if 0 else P[...,1]*0+1e3); g.part(f,(-.28,.60,-.25),(.28,1.06,.25),.0098,700,2,pans); jambes(g,(.078,.052,.040)); souliers(g,True); besace(g); tel(g); return g
def robe():
    g=Gens(); tete(g,True,'queue'); torse(g,fem=True,e=.002,bas=.92,col=False); bras(g,(.048,.039,.030),manche='courte'); f=un(ell((0,1.0,-.002),(.142,.12,.100)),cone((0,.76,.0),.24,.235,.130,.02),k=.05); f=moins(onde(f,lambda x,y,z: (.012*np.sin(np.arctan2(z,x)*11)*np.clip((1.0-y)*2.6,0,1)).astype(F)),lambda P: P[...,1]-F(.535)); g.part(f,(-.30,.50,-.29),(.30,1.10,.29),.0098,800,2,pans); jambes(g,(.074,.050,.037),zone=0,nu=True,n=900); souliers(g); besace(g); tel(g); return g
def jeune(): g=Gens(); tete(g,True,'boucle'); torse(g,fem=True,e=.006,bas=.93); bras(g,(.050,.041,.032),manche='courte'); jambes(g,(.082,.055,.042)); souliers(g); sacados(g); tel(g); return g
def enfant(): g=Gens(); tete(g,coif='court'); torse(g,e=.012,bas=.86,capuche=True); bras(g,(.056,.046,.037),e=.008); jambes(g,e=.004); souliers(g); return g          # réduit et retouché dans le jeu : tête plus grosse
def pigeon(vole=False):
    g=Gens(); c=un(ell((0,.115,-.01),(.052,.056,.098),rot(.30)),ell((0,.150,.055),(.034,.050,.036)),k=.04); q=box((0,.100,-.150),(.022 if not vole else .045,.006,.060),.005,rot(.12)); t=ell((0,.212,.078),(.0205,.0215,.026)); g.part(un(c,q,k=.03),(-.08,.03,-.24),(.08,.21,.12),.0062,420,2,0); g.part(un(t,cap((0,.165,.062),(0,.205,.074),.028,.020),k=.012),(-.05,.135,.02),(.05,.245,.12),.0045,220,1,7); g.part(cap((0,.208,.100),(0,.202,.122),.0055,.0025),(-.01,.19,.09),(.01,.22,.13),.0025,40,4,7)
    for s in S2: g.part(sph((s*.0175,.2165,.0855),.0042),(s*.0175-.006,.208,.079),(s*.0175+.006,.224,.092),.0018,24,8,7)
    if not vole:
        for s,m in ((1,1),(-1,2)): g.part(un(cap((s*.020,.075,.0),(s*.022,.008,.008),.0055,.0045),*[cap((s*.022,.006,.008),(s*.022+a,.004,.036),.0035,.0022) for a in (-.014,0,.014)],cap((s*.022,.006,.008),(s*.022,.004,-.012),.0032,.002),k=.004),(s*.022-.03,-.002,-.02),(s*.022+.03,.09,.05),.0035,90,8,m)
        for s in S2: g.part(ell((s*.044,.125,-.035),(.016,.040,.098),rot(.22,s*.08,0)),(s*.044-.03,.06,-.16),(s*.044+.03,.19,.08),.0062,150,3,0)
    else:
        for s,m in ((1,3),(-1,4)): f=un(ell((s*.12,.150,.005),(.085,.0075,.055)),ell((s*.24,.150,-.030),(.105,.0055,.042),rot(0,s*.45,0)),k=.02); g.part(f,(min(s*.02,s*.36),.13,-.13),(max(s*.02,s*.36),.17,.08),.0062,260,3,m)
    return g
TOUS=dict(homme=homme,touriste=touriste,papy=papy,femme=femme,robe=robe,jeune=jeune,enfant=enfant,pigeon=pigeon,envol=lambda: pigeon(True))
def ombre(g,n=64):
    """les creux, par lancer de rayons"""
    from apercu import Scene,lobe; q=g['V'].astype(float); s=Scene(dict(V=np.concatenate([q,[(-3,0,-3),(3,0,-3),(3,0,3),(-3,0,3)]]).astype(F),T=np.concatenate([g['T'],np.array([[0,2,1],[0,3,2]])+len(q)]))) ; r=np.random.default_rng(1); N=g['N'].astype(float); c=np.zeros(len(q)); 
    for _ in range(n): c+=s.ombre(q+N*.004,lobe(N,r),.8)<0
    return (c/n).astype(F)
if __name__=='__main__':
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import time; R={}
    for k,f in TOUS.items():
        if len(sys.argv)>1 and k not in sys.argv[1:]: continue
        t=time.time(); g=f().tout(); g['O']=ombre(g); R[k]=g; print(k,len(g['V']),len(g['T']),round(time.time()-t,1),flush=True)
    d='/tmp/gp/passants.pkl'; O=pickle.load(open(d,'rb')) if os.path.exists(d) and len(sys.argv)>1 else {}; O.update(R); pickle.dump(O,open(d,'wb'))
