"""La Grand-Place : vocabulaire des façades (fenêtres à croisée, corniches, pilastres, balustrades, pignons)."""
from forme import *
import random
MEN='#8d8f8c'; BO='#5d3a26'; BB='#d9d4c6'; ORJ='#e9b23c'; SOMBRE='#3a3833'
# ---------- profils (sortie, hauteur), du dessous vers le dessus ----------
def corn(h,d): return [(0,0),(.16*d,.02*h),(.16*d,.16*h),(.30*d,.26*h),(.36*d,.34*h),(.42*d,.36*h),(.86*d,.42*h),(.86*d,.66*h),(.90*d,.69*h),(.94*d,.80*h),(d,.93*h),(d,h),(0,h*1.06)]      # corniche classique
def band(h,d): return [(0,0),(.55*d,.18*h),(.6*d,.42*h),(d,.62*h),(d,h),(0,h*1.05)]
def plinthe(h,d): return [(0,0),(d,0),(d,.8*h),(.6*d,h),(0,h)]
def tore(h,d): t=np.linspace(-pi/2,pi/2,6); return [(d*(.35+.65*np.cos(a)),h*(.5+.5*np.sin(a))) for a in t]
ARCHI=lambda w,d: [(w,0),(w,d*.55),(w*.82,d),(w*.62,d*.85),(w*.55,d*.62),(w*.12,d*.62),(0,d*.45),(0,-.02)]     # archivolte ou chambranle : de l'extérieur vers l'intérieur
class Facade:
    def __init__(s,m,sil,tint='#c9b99c',mat=PIERRE,z=0,bleue=MEN,graine=1):
        s.m=m; s.sil=sil if hasattr(sil,'geom_type') else poly(sil); s.t=tint; s.mat=mat; s.z=z; s.b=bleue; s.trous=[]; s.al=random.Random(graine)
    # ---------- fenêtres ----------
    def verre(s,P,x0,y0,pw,ph,z,typ=0.,bois=None):
        k=s.al.randrange(16); t_=[(.15,.2,.18),(.365,.227,.149),(.54,.26,.15),(.91,.89,.85),(.17,.14,.125)]; b_=rgb(bois or BO); typ=typ+.02*min(range(5),key=lambda i: sum((b_-np.array(t_[i]))**2))   # la couleur des petits bois voyage avec le genre de vitre
        for p in polys(P):
            v,T=s.m._tri(p); V=np.c_[v,np.full(len(v),z)]; s.m.add(V,np.broadcast_to((0,0,1),V.shape),T,VERRE,(min(1,pw/.8),min(1,ph/.8),typ),np.c_[v[:,0]-x0+8*k,v[:,1]-y0])
    def carreau(s,x0,x1,y0,y1,z,nx=2,ny=3,typ=0.,bois=BO,e=.055,haut=None):
        """un vantail : cadre de bois et vitre à petits carreaux ; haut = tracé d'arc (points) si le dessus est courbe"""
        m=s.m; P=rect(x0,x1,y0,y1) if haut is None else baie(x0,x1,y0,None,haut); Q=P.buffer(-e,join_style=2)
        if Q.is_empty: return
        m.relief(P.difference(Q),z-.01,z+.045,BOIS,bois,0,grain=9)
        a,b,c,d=Q.bounds; s.verre(Q,a,b,(c-a)/nx,(d-b)/ny,z+.005,typ,bois)
    def fen(s,x0,x1,y0,y1,tr=.62,men=1,nx=2,ny=(2,4),prof=.24,typ=0.,bois=BO,arc=None,ap=None,cham=0,cd=.07,appui=True,croix=.11,col=None,chc=None,trous=True):
        """fenêtre à croisée de pierre. tr : hauteur de la traverse (0 = aucune), men : nombre de meneaux, ap : arc (1 plein cintre, <1 surbaissé, >1 brisé), cham : largeur du chambranle"""
        m=s.m; z=s.z; zf=z-prof; col=col or s.b; H=None; ys=y1
        if ap: w=(x1-x0)/2; ys=y1-ap*w; H=ogive(x0,x1,ys,ap) if ap>=1 else surbaisse(x0,x1,ys,ap*w)
        P=rect(x0,x1,y0,y1) if H is None else baie(x0,x1,y0,ys,H)
        if trous: s.trous.append(P)
        # tableau (les côtés du trou)
        c=np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1]; m.ruban(c,zf,z,s.mat if s.mat!=BRIQUE else BLEUE,chc or s.t,True,grain=1.4)
        if cham: m.moulure(ARCHI(cham,cd),[(x0,y0)]+(list(map(tuple,H)) if H is not None else [(x0,y1),(x1,y1)])+[(x1,y0)],'xy',z,BLEUE if s.mat==BRIQUE else s.mat,chc or s.t,bouts=False)
        if appui: m.box(x0-.06-cham,x1+.06+cham,y0-.10,y0,zf,z+.09,BLEUE,col,'alrhb')
        # croisée
        zm=zf+.12; yt=y0+(y1-y0)*tr if tr else None; xs=[x0+(x1-x0)*(i+1)/(men+1) for i in range(men)]; e=croix/2; G=[]
        if men or tr:
            G+=[rect(x-e,x+e,y0,y1) for x in xs]+([rect(x0,x1,yt-e,yt+e)] if tr else []); K=union(G).intersection(P); m.relief(K,zf-.02,zm,BLEUE,col,.022,grain=1.6)
        reste=P.difference(union(G)) if G else P
        for p in polys(reste):
            a,b,c_,d=p.bounds
            if (c_-a)<.12 or (d-b)<.12: continue
            nyy=ny if isinstance(ny,int) else (ny[1] if (tr and b<yt-.01) else ny[0]); Q=p.buffer(-.05,join_style=2)
            if Q.is_empty: continue
            m.relief(p.difference(Q),zf-.01,zf+.045,BOIS,bois,0,grain=9)
            for q in polys(Q): a,b,c_,d=q.bounds; s.verre(q,a,b,(c_-a)/nx,(d-b)/nyy,zf+.005,typ,bois)
    def porte(s,x0,x1,y0,y1,ap=None,prof=.35,bois='#6b4024',pan=(2,4),cham=0,imposte=0,verre=False,typ=.5):
        m=s.m; z=s.z; zf=z-prof; H=None; ys=y1
        if ap: w=(x1-x0)/2; ys=y1-ap*w; H=ogive(x0,x1,ys,ap) if ap>=1 else surbaisse(x0,x1,ys,ap*w)
        P=rect(x0,x1,y0,y1) if H is None else baie(x0,x1,y0,ys,H); s.trous.append(P); c=np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1]; m.ruban(c,zf,z,s.mat,s.t,True,grain=1.4)
        if cham: m.moulure(ARCHI(cham,.09),[(x0,y0)]+(list(map(tuple,H)) if H is not None else [(x0,y1),(x1,y1)])+[(x1,y0)],'xy',z,s.mat,s.t,bouts=False)
        D=P.intersection(rect(x0,x1,y0,y1-imposte)) if imposte else P
        if imposte: I=P.difference(D); Q=I.buffer(-.05,join_style=2); m.relief(I.difference(Q),zf-.01,zf+.06,BOIS,bois,0); [s.verre(q,q.bounds[0],q.bounds[1],(q.bounds[2]-q.bounds[0])/4,q.bounds[3]-q.bounds[1],zf,.5) for q in polys(Q)]
        nx,ny=pan; a,b,c_,d=D.bounds; G=[]
        for i in range(nx):
            for j in range(ny): g=rect(a+(c_-a)*(i+.14)/nx,a+(c_-a)*(i+.86)/nx,b+(d-b)*(j+.09)/ny,b+(d-b)*(j+.91)/ny).intersection(D.buffer(-.08)); G+=polys(g)
        fond=D.difference(union(G)) if G else D; m.relief(fond,zf-.03,zf+.03,BOIS,bois,.008,grain=2)
        for j,g in enumerate(G):
            if verre and g.bounds[1]>b+(d-b)*.3: s.verre(g,g.bounds[0],g.bounds[1],.6,.6,zf-.01,typ)
            else: m.relief(g,zf-.03,zf+.005,BOIS,bois,.03,grain=9)
        for i in range(1,nx): x=a+(c_-a)*i/nx; m.box(x-.012,x+.012,b,d-.02,zf,zf+.034,BOIS,'#2e1c12','a')
    def vitrine(s,x0,x1,y0,y1,prof=.3,bois=BO,nx=1,alle=.55,imp=.6,typ=.5):
        """devanture : allège, vitre, imposte"""
        m=s.m; z=s.z; zf=z-prof; P=rect(x0,x1,y0,y1); s.trous.append(P); m.ruban(np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1],zf,z,s.mat,s.t,True,grain=1.4)
        G=[]; w=(x1-x0)/nx
        for i in range(nx): a,b=x0+w*i+.06,x0+w*(i+1)-.06; G+=[rect(a,b,y0+alle,y1-imp-.05)]+([rect(a,b,y1-imp+.05,y1-.07)] if imp>.2 else [])
        m.relief(P.difference(union(G)),zf-.02,zf+.07,BOIS,bois,.012,grain=2)
        for g in G: a,b,c_,d=g.bounds; s.verre(g,a,b,c_-a,d-b,zf,typ)
    # ---------- moulures ----------
    def corniche(s,y,x0,x1,prof,res=(),col=None,mat=None,z=None,ret=(1,1),cols=None,fond=.3,grain=None):
        """bandeau horizontal ; res = [(xa,xb,avancée)…] ressauts ; ret : retours aux extrémités"""
        z=s.z if z is None else z; P=[]
        if ret[0]: P.append((x0,z-fond))
        P.append((x0,z)); 
        for a,b,d in sorted(res): P+=[(a,z),(a,z+d),(b,z+d),(b,z)]
        P.append((x1,z)); 
        if ret[1]: P.append((x1,z-fond))
        Q=[P[0]]
        for p in P[1:]:
            if abs(p[0]-Q[-1][0])+abs(p[1]-Q[-1][1])>1e-6: Q.append(p)
        s.m.moulure(prof,Q,'xz',y,s.mat if mat is None else mat,col or s.t,cols=cols,bouts=False,grain=grain)
    def denticules(s,y,h,x0,x1,z,d=.09,pas=.17,col=None,mat=None):
        n=max(1,int((x1-x0)/pas)); w=(x1-x0)/n
        for i in range(n): s.m.box(x0+w*(i+.18),x0+w*(i+.82),y,y+h,z,z+d,s.mat if mat is None else mat,col or s.t,'alrb',grain=9)
    def modillons(s,y,h,x0,x1,z,d=.32,n=8,w=.16,col=None):
        for i in range(n): x=x0+(x1-x0)*(i+.5)/n; s.m.inst('modillon',x,y,z,s_=(w,h,d),col=col or s.t)
    # ---------- ordres ----------
    def pilastre(s,x,w,y0,y1,d=.12,z=None,base=.0,bor=True,chap='dor',ch=None,cor=True,canne=None,col=None,panneau=False,orc=ORJ):
        """pilastre plat : base, fût, chapiteau (dor, ion, cor ou None). canne=(ya,yb,doré) : cannelures"""
        m=s.m; z=s.z if z is None else z; col=col or s.t; ch=ch if ch is not None else {'dor':.22,'ion':w*.55,'cor':w*1.05,None:0}[chap]; ya=y0+base; yb=y1-ch
        if base: s.boite_moul(x,w,y0,base,d,z,[(0,0),(.05,0),(.05,.45*base),(.03,.55*base),(.045,.62*base),(.045,.78*base),(.012,.86*base),(0,base)],OR if bor else s.mat,orc if bor else col)
        a,b=x-w/2,x+w/2
        if canne:
            c0,c1,o=canne; m.box(a,b,ya,c0,z,z+d,s.mat,col,'alr'); m.box(a,b,c1,yb,z,z+d,s.mat,col,'alr'); n=5; e=w/(n*2+1); Mx=OR if o else s.mat; cx=orc if o else col
            m.box(a,b,c0,c1,z,z+d-.035,Mx,cx,'alr'); [m.box(a+e*(2*i+1)-e*.06,a+e*(2*i+2)+e*.06,c0+.04,c1-.04,z+d-.035,z+d+.005,Mx,cx,'alrhb',grain=2) for i in range(n)]
            for yy in (c0,c1-.04): m.box(a,b,yy,yy+.04,z+d-.035,z+d+.005,Mx,cx,'ahb')
        elif panneau:
            P=rect(a,b,ya,yb); Q=rect(a+.09,b-.09,ya+.12,yb-.12); m.plaque(P.difference(Q),z+d,s.mat,col); m.plaque(Q,z+d-.035,s.mat,col); m.flancs(P.difference(Q),z+d-.035,z+d,s.mat,col,dehors=False); m.box(a,b,ya,yb,z,z+d,s.mat,col,'lr')
        else: m.box(a,b,ya,yb,z,z+d,s.mat,col,'alr')
        if chap=='dor': s.boite_moul(x,w,yb,ch,d,z,[(0,0),(.02,.04*ch),(.02,.14*ch),(0,.18*ch),(0,.45*ch),(.03,.5*ch),(.055,.7*ch),(.07,.74*ch),(.07,ch),(0,ch)],OR if cor else s.mat,orc if cor else col)
        elif chap: m.inst('chap_'+chap,x,yb,z+d*.0,s_=(w,ch,max(d*1.6,.2)),col=orc if cor else col) if cor else m.inst('chap_'+chap+'_p',x,yb,z,s_=(w,ch,max(d*1.6,.2)),col=col)
    def boite_moul(s,x,w,y,h,d,z,prof,mat,col): s.m.moulure(prof,[(x-w/2,z-.02),(x-w/2,z+d),(x+w/2,z+d),(x+w/2,z-.02)],'xz',y,mat,col,bouts=False,grain=9)
    def balustrade(s,x0,x1,y0,y1,z,pas=.2,kind='balustre',col=None,rail=True,colb=None,ep=.16,mat=None):
        m=s.m; col=col or s.t; mat=s.mat if mat is None else mat; h=y1-y0; r=.13*h if rail else 0
        if rail: m.box(x0,x1,y0,y0+r*.8,z-ep/2,z+ep/2,mat,col,'avh'); s.m.moulure([(0,0),(.03,.02),(.05,r*.5),(.05,r*.85),(.02,r),(-ep-.03,r)],[(x0,z+ep/2),(x1,z+ep/2)],'xz',y1-r,mat,col,bouts=False); m.quad((x1,y1-r,z-ep/2),(x0,y1-r,z-ep/2),(x0,y1,z-ep/2),(x1,y1,z-ep/2),mat,col); m.quad((x0,y1-r,z-ep/2),(x1,y1-r,z-ep/2),(x1,y1-r,z+ep/2),(x0,y1-r,z+ep/2),mat,col)
        n=max(1,int(round((x1-x0)/pas))); hh=h-r*1.8
        for i in range(n): m.inst(kind,x0+(x1-x0)*(i+.5)/n,y0+r*.8,z,s_=(hh,hh,hh) if kind!='balustre_t' else (hh*.8,hh,hh*.8),col=colb or col)
    def pignon(s,trace,y,ep=.35,prof=None,z=None,col=None,mat=None):
        """couronnement mouluré le long d'un tracé de pignon (de gauche à droite)"""
        s.m.moulure(prof or [(.10,-ep),(.10,.10),(.06,.14),(.02,.10),(0,.05),(0,0)],trace,'xy',s.z if z is None else z,s.mat if mat is None else mat,col or s.t,bouts=False)
    def disq(s,cx,cy,r,prof=.18,typ=.0,cham=.12,rx=None,rays=False):
        rx=rx or r; P=poly(ellipse(cx,cy,rx,r,24)[:-1]); s.trous.append(P); c=np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1]; s.m.ruban(c,s.z-prof,s.z,s.mat,s.t,True); e=ellipse(cx,cy,rx,r,24)[::-1]; s.m.moulure(ARCHI(cham,.07),e[:-1],'xy',s.z,s.mat,s.t,ferme=True,sens=1); Q=P.buffer(-.04); s.m.relief(P.difference(Q),s.z-prof-.01,s.z-prof+.04,BOIS,BO); s.verre(Q,cx-rx,cy-r,rx*2/3 if not rays else 9,r*2/3 if not rays else 9,s.z-prof+.005,typ)
    def fronton(s,x0,x1,y,h,d=.3,p=None,col=None,mat=None,z=None,base=True):
        """fronton triangulaire mouluré"""
        z=s.z if z is None else z; mat=s.mat if mat is None else mat; col=col or s.t; e=.16*h+.08; xm=(x0+x1)/2; T=poly([(x0,y),(x0,y-.16),(x1,y-.16),(x1,y),(xm,y+h)]); s.m.plaque(T,z+d*.2,mat,col)
        if base: s.corniche(y-e,x0,x1,band(e,d),z=z,col=col,mat=mat,ret=(1,1))
        s.m.moulure([(e,-.3),(e,d),(e*.75,d),(e*.6,d*.72),(e*.2,d*.6),(0,d*.25),(0,0)],[(x0,y),(xm,y+h),(x1,y)],'xy',z,mat,col,bouts=True)
    def fini(s,grain=None,dos=False):
        P=s.sil.difference(union(s.trous)) if s.trous else s.sil; s.m.plaque(P,s.z,s.mat,s.t,grain)
        if dos: s.m.plaque(s.sil,s.z-.35,s.mat,s.t,3.,dos=True)
