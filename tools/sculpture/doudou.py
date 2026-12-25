from sculpt import *
V1,V2,V3='#2f9e4d','#45b45f','#23803d'
def figure():
    f=Figure('dragon'); rnd=np.random.default_rng(3); NOIR='#1d1d22'; JAUNE='#ffd21f'; RGE='#e02b34'; BLC='#ffffff'
    # ---- le corps d'osier et de toile ----
    axe=[(-3.05,1.52,0),(-2.2,1.58,0),(-1.1,1.68,0),(.2,1.70,0),(1.3,1.62,0),(2.1,1.66,0),(2.75,1.86,0),(3.1,1.98,0)]; ray=[.26,.52,.76,.80,.66,.50,.40,.36]; corps=chain(axe,ray,k=.16)
    f.part(corps,V3,MATTE,1000,h=.035,B=4,centre=(0,1.7,0),teinte=lambda v,n,c: c*(1+.10*np.clip(n[:,1:2],-1,1)))
    X=np.array(axe)[:,0]; YC=lambda x: np.interp(x,X,np.array(axe)[:,1]); RC=lambda x: np.interp(x,X,ray)
    vent=reg(lambda x,y,z: np.maximum(y-(np.interp(x,X,np.array(axe)[:,1])-.46*np.interp(x,X,ray)),np.abs(x-.1)-2.75)); f.part(peint(corps,vent,.034),'#efe2a0',MATTE,900,h=.026,B=4,centre=(0,1.3,0),teinte=lambda v,n,c: c*(.90+.10*np.sign(np.sin(v[:,0:1]*19))))
    # ---- écailles posées en tuiles ----
    Vv,Tt,Nn,Cc=[],[],[],[]; k=0; xs=np.arange(2.62,-2.75,-.30)
    for i,x in enumerate(xs):
        r=float(RC(x)); m=max(5,int(round(2*2.05*r/.30))); 
        for j in range(m):
            a=(j+.5*(i%2)-(m-1)/2-.25)/m*2*2.05; d=np.array([0,np.cos(a),np.sin(a)],F); lo,hi=.05,1.6; c0=A((x,YC(x),0))
            for _ in range(22): md=(lo+hi)/2; (lo,hi)=(md,hi) if corps((c0+d*md)[None])[0]<0 else (lo,md)
            p=c0+d*lo; g=grad(corps,p[None])[0]; g/=np.linalg.norm(g); e1=A((-1,0,0)); e1=e1-g*(e1@g); e1/=np.linalg.norm(e1); e2=np.cross(g,e1); L,W=.215,.165; ph=np.linspace(0,2*np.pi,9)[:-1]
            pts=[p+g*.052+e1*.02]+[p+e1*np.cos(q)*L*(1 if np.cos(q)>0 else .8)+e2*np.sin(q)*W+g*(.030+.030*np.cos(q)) for q in ph]; no=[g]+[ (g+.55*(e1*np.cos(q)+e2*np.sin(q))) for q in ph]
            no=[q/np.linalg.norm(q) for q in no]; col=rgb([V1,V2,V2,V1,V3][rnd.integers(5)]); 
            if rnd.random()<.22:                                      # petits rubans collés sur la toile, comme sur le vrai
                th=rnd.uniform(-.7,.7); u=e1*np.cos(th)+e2*np.sin(th); w=np.cross(g,u); o=p+g*.078; q4=np.array([o-u*.085-w*.026,o+u*.085-w*.026,o+u*.085+w*.026,o-u*.085+w*.026],F); f.brut(orient(q4,np.array([[0,1,2],[0,2,3]]),np.tile(g,(4,1)).astype(F)),(JAUNE,RGE,NOIR,BLC)[rnd.integers(4)],MATTE)
            Vv+=pts; Nn+=no; Cc+=[col*.96]+[np.clip(col*(1.0+.20*np.cos(q)),0,1) for q in ph]; Tt+=[[k,k+1+(q+1)%8,k+1+q] for q in range(8)]; k+=9
    v,t,n=orient(np.array(Vv,F),np.array(Tt),np.array(Nn,F)); Cc=np.array(Cc,F); f.brut((v,t,n),V1,MATTE,lambda v,n,c: Cc)
    # ---- crête : ailerons noirs, blancs et rouges ----
    def aileron(x,s):
        y=YC(x)+RC(x)-.05; pr=np.array([(.30,0),(.20,.20),(.02,.42),(-.20,.60),(-.17,.36),(-.22,.16),(-.30,0)])*s; pente=(YC(x+.1)+RC(x+.1)-YC(x-.1)-RC(x-.1))/.2; M=rot(0,0,np.arctan(pente)*.8)
        for k_,e,c in ((1.,.030,RGE),(.80,.040,BLC),(.60,.050,NOIR)):
            q=pr*k_+np.array([-.012*s*(1-k_)*5,.0]); m=len(q); ce=q.mean(0); V_=[];N_=[];I=[]
            for z in (-e,e):
                b=len(V_); V_+=[(ce[0],ce[1],z)]+[(a_,b_,z*.7) for a_,b_ in q]; N_+=[(0,0,np.sign(z))]*(m+1); I+=[[b,b+1+i,b+1+(i+1)%m] for i in range(m)]
            for i in range(m-1): a_,b_=q[i],q[i+1]; b=len(V_); d=b_-a_; nn=np.array([d[1],-d[0],0]); nn/=np.linalg.norm(nn)+1e-9; nn=nn if nn[:2]@((a_+b_)/2-ce)>0 else -nn; V_+=[(a_[0],a_[1],-e*.7),(a_[0],a_[1],e*.7),(b_[0],b_[1],-e*.7),(b_[0],b_[1],e*.7)]; N_+=[tuple(nn)]*4; I+=[[b,b+1,b+2],[b+1,b+3,b+2]]
            f.brut(bouge(orient(np.array(V_,F),np.array(I),np.array(N_,F)),(x,y,0),M),c,MATTE)
        return A((x,y,0))+M@A((-.18*s,.58*s,0))
    pts=[aileron(x,s) for x,s in ((-2.45,.62),(-1.85,.80),(-1.15,.95),(-.40,1.05),(.38,1.0),(1.10,.88),(1.72,.76),(2.28,.66),(2.76,.56))]
    # ---- rubans de Belgique et de Mons ----
    def ruban(p,c,d,l=.62,w=.075,ph=0.):
        p,d=A(p),A(d); d/=np.linalg.norm(d); o=np.cross(d,[0,1,0]); o/=np.linalg.norm(o)+1e-9
        f.brut(nappe(lambda u,v: p+d*u*l+A((0,-.38*u*u*l+.05*np.sin(u*9+ph),0))+(A((0,1,0))*.75+o*.65*np.cos(u*6+ph))*(v-.5)*w,8,2,.006),c,MATTE)
    for i,p in enumerate(pts):
        for j,c in enumerate(((NOIR,JAUNE,RGE),(RGE,BLC))[i%2]): ruban(p,c,(-1,.15,(j-.7)*.55*(-1)**i),l=.50+.05*j,ph=i+j*2)
    # ---- la tête ----
    i0=f.ici()
    haut=un(ell((3.20,2.16,0),(.46,.37,.40)),chain([(3.35,2.10,.10),(4.05,2.04,.10),(4.66,2.02,.075)],[.27,.205,.175],k=.05),chain([(3.35,2.10,-.10),(4.05,2.04,-.10),(4.66,2.02,-.075)],[.27,.205,.175],k=.05),k=.10)
    for s in (-1,1): haut=un(haut,sph((4.70,2.19,.115*s),.078),ell((3.44,2.42,.22*s),(.20,.13,.15),rot(0,0,-.25)),k=.06)
    haut=inter(haut,plan((.06,-1,0),-1.90+.06*3.6),k=.025); f.part(haut,V1,MATTE,1500,h=.02,B=1.5,centre=(3.9,2.1,0),teinte=lambda v,n,c: c*(1+.12*np.clip(n[:,1:2],-1,1)))
    ln=A((.243,.970,0)); d0=float(ln@A((3.15,1.86,0))); bas=un(chain([(3.12,1.76,.09),(3.85,1.55,.09),(4.44,1.40,.06)],[.25,.165,.14],k=.05),chain([(3.12,1.76,-.09),(3.85,1.55,-.09),(4.44,1.40,-.06)],[.25,.165,.14],k=.05),k=.08); bas=inter(bas,plan(ln,d0),k=.025); f.part(bas,V1,MATTE,800,h=.02,B=1.5,centre=(3.8,1.6,0),teinte=lambda v,n,c: c*(1+.12*np.clip(n[:,1:2],-1,1)))
    up=plan((.06,-1,0),-1.90+.06*3.6)
    f.part(peint(haut,lambda P: np.maximum(-(up(P))-.042,3.36-P[...,0]),.016),RGE,MATTE,560,h=.014,B=1.3,centre=(4.,1.95,0)); f.part(peint(bas,lambda P: np.maximum(-(P@ln-d0)-.042,3.36-P[...,0]),.016),RGE,MATTE,460,h=.014,B=1.3,centre=(3.9,1.6,0))
    f.part(ell((3.42,1.84,0),(.20,.12,.24)),'#6d1420',MATTE,120,B=.8,centre=(3.4,1.84,0))
    lg=chain([(3.36,1.74,0),(3.80,1.665,0),(4.22,1.575,0),(4.44,1.60,0)],[.085,.085,.075,.05],k=.05); f.part(lambda P: lg(P*A((1,1,.52)))*.8,'#ff7a86',MATTE,240,h=.014,B=1.2,centre=(3.9,1.65,0))
    def dent(p,d,l,r): f.brut(tour([(0,-.02),(r,-.02),(r*.72,l*.5),(0,l)],7,c=p,M=vers(d),vif=1.2),'#fffdf0',PAINT)
    for i in range(8):
        x=3.60+i*.142; w=.285-.028*i if i<7 else .10
        for s in (-1,1): dent((x,1.90+.06*(x-3.6)-.008,s*(w-.01)),(.06,-1,.04*s),.150 if i%2 else .185,.034)
        x=3.56+i*.118; w=.235-.018*i if i<7 else .075; y=(d0-.243*x)/.970
        for s in (-1,1): dent((x,y+.008,s*(w-.01)),(.24,1,.04*s),.150 if i%2 else .120,.030)
    # ---- yeux, oreilles, naseaux ----
    for s in (-1,1):
        oe=sph((3.55,2.455,.245*s),.150); f.part(oe,'#fffef8',PAINT,260,h=.012,B=.5,centre=(3.55,2.45,.24*s)); g=A((.80,.02,.60*s)); g/=np.linalg.norm(g); q=A((3.55,2.455,.245*s))+g*.150
        f.part(peint(oe,lambda P,q=q: n_(P-A(q))-.088,.006),NOIR,PAINT,120,h=.009,B=.4,centre=tuple(q)); f.part(sph(tuple(q+A((.015,.040,0))),.024),BLC,GLOW,40,h=.007,B=.3,centre=tuple(q),ombre=False)
        lid=A((-.42,.90,.16*s)); lid/=np.linalg.norm(lid); f.brut(tour([(.170*np.sin(a),.170*np.cos(a)) for a in np.linspace(1.02,0.001,6)],16,c=(3.55,2.455,.245*s),M=vers(lid)),V3,MATTE)
        M=rot(-.5*s,0,.55); f.part(ell((3.02,2.55,.33*s),(.085,.24,.13),M),V1,MATTE,200,h=.016,B=.7,centre=(3.02,2.55,.33*s)); f.part(ell(tuple(A((3.02,2.55,.33*s))+M@A((.045,-.01,.0))),(.060,.17,.085),M),RGE,MATTE,120,h=.014,B=.6,centre=(3.05,2.55,.33*s))
        f.part(ell((4.775,2.205,.120*s),(.035,.032,.026)),NOIR,MATTE,40,h=.008,B=.3,centre=(4.77,2.2,.12*s))
    f.echelle(i0,(2.95,1.93,0),1.24)
    # ---- la queue et ses crins porte-bonheur ----
    Q=[(-2.9,1.52,0),(-3.7,1.60,0),(-4.6,1.76,0),(-5.5,2.0,0),(-6.1,2.20,0)]; f.brut(tube(Q,[.235,.17,.135,.105,.085],12,lisse=1),V1,MATTE,sdf=chain(Q,[.235,.17,.135,.105,.085],k=.02))
    for i in range(7): t=.10+i*.135; a=t*4; j=int(a); p=A(Q[j])*(1-a+j)+A(Q[min(4,j+1)])*(a-j); r=np.interp(t,[0,.25,.5,.75,1],[.235,.17,.135,.105,.085]); f.brut(anneau(tuple(p),r+.006,.026,vers((-1,.2,0)),seg=12,s2=5),(RGE,BLC,JAUNE,NOIR,RGE,BLC,RGE)[i],MATTE)
    for i in range(30):
        a=i*2.39996; sp=.05+.30*np.sqrt((i+.5)/30); d=A((-1,.12+sp*np.cos(a)*.9,sp*np.sin(a))); d/=np.linalg.norm(d); p=A((-6.08,2.195,0))+A((0,np.cos(a),np.sin(a)))*.045; l=.55+.25*rnd.random(); f.brut(tube([p,p+d*l*.35,p+d*l*.7+A((0,-.03,0)),p+d*l+A((0,-.14,0))],[.022,.036,.030,.004],4,bouts=False),('#3a2a1e','#4d3826','#2c2018')[i%3],MATTE)
    # ---- les hommes blancs ----
    def blanc(x,s,h,dx,pas,tete_ry,peau,barbe=None):
        """un porteur, tourné vers l'avant, les mains sur le dragon"""
        z=s*1.12; hy_=.90*h; ey=1.36*h; p=pas*.17; H=(x-.02,hy_,z); T=(x+.05,ey-.06,z-.02*s); C=(x+.10,1.70*h,z)
        pr=lambda y,xx: float(np.sqrt(max(.01,RC(xx)**2-min(RC(xx)*.95,abs(y-YC(xx)))**2)))+.06
        yb=1.50; xb=x+.30; w1=(xb,yb,s*pr(yb,xb)); xa=x+.02; ya=1.72; w2=(xa+dx,ya,s*pr(ya,xa+dx))
        perso(f,H,T,C,.168,np.pi/2+tete_ry*s,[((x-.02,hy_-.04,z-.085),(x+.10+p,.50*h,z-.09),(x-.02+p*1.5,.085,z-.09),(1,0,0)),((x-.02,hy_-.04,z+.085),(x+.10-p,.50*h,z+.09),(x-.10-p*1.3,.085+.05*abs(pas),z+.09),(1,-.15*abs(pas),0))],
              [((x+.05,ey-.02,z+.17),(x+.28,ey-.20,z+.12*s-.02*s),w1),((x+.05,ey-.02,z-.17),(x+.16,ey-.02,z-.20*s),w2)] if s>0 else [((x+.05,ey-.02,z-.17),(x+.28,ey-.20,z-.10),w1),((x+.05,ey-.02,z+.17),(x+.16,ey-.02,z+.20),w2)],peau=peau,haut='#ffffff',bas='#ffffff',soulier='#f4f1ea',cheveux='#4a3020' if barbe is None else barbe,coiffure='court',q=.62,bouche='rire' if pas>0 else 'sourire')
        f.brut(tour([(.155,-.055),(.166,-.05),(.170,.05),(.150,.06)],14,c=(x-.005,hy_+.075,z)),NOIR,PAINT)                       # large ceinture noire
        f.part(vue(inter(ell((0,.055,-.01),(.196,.198,.196)),plan((0,-1,.25),-.055),k=.01),C,rot(0,np.pi/2)),'#ffffff',MATTE,130,h=.013,B=.5,centre=C)   # bonnet blanc
        for y,r_,xx,zz in ((.50*h-.09,.082,x+.09+p*1.1,z-.09),(.50*h-.09,.082,x+.06-p*1.1,z+.09)): f.brut(anneau((xx,y,zz),r_,.017,seg=10,s2=4),RGE,MATTE); ruban((xx-.03,y,zz+.07*s),RGE,(-.7,-.5,.3*s),l=.17,w=.034,ph=x)
        ruban((x-.13,hy_+.06,z+.10*s),RGE,(-1,-.6,.3*s),l=.26,w=.05,ph=x*3)
    for x,s,h,dx,pas,t,pe in ((1.55,1,1.0,.0,1,-.35,'#f0bd96'),(.15,1,1.04,.05,-1,.25,'#e8ae84'),(-1.30,1,.98,.0,1,-.2,'#f3c6a2'),(1.35,-1,1.03,.0,-1,.2,'#e8ae84'),(-.05,-1,.98,.0,1,-.2,'#f0bd96'),(-1.50,-1,1.02,.0,-1,.2,'#f3c6a2')): blanc(x,s,h,dx,pas,t,pe)
    x=-4.35; perso(f,(x,.90,.34),(x+.03,1.30,.33),(x+.06,1.66,.42),.168,np.pi/2-.5,[((x,.86,.26),(x+.16,.50,.25),(x+.08,.085,.25),(1,0,0)),((x,.86,.43),(x+.02,.48,.44),(x-.20,.12,.44),(1,-.25,0))],[((x+.03,1.34,.17),(x+.12,1.42,.02),(x+.10,1.60,.0)),((x+.03,1.34,.50),(x-.16,1.44,.42),(x-.20,1.62,.14))],peau='#e8ae84',haut='#ffffff',bas='#ffffff',soulier='#f4f1ea',cheveux='#2f2119',q=.62,bouche='rire')
    f.brut(tour([(.155,-.055),(.166,-.05),(.170,.05),(.150,.06)],14,c=(x+.005,.975,.34)),NOIR,PAINT); f.part(vue(inter(ell((0,.055,-.01),(.196,.198,.196)),plan((0,-1,.25),-.055),k=.01),(x+.06,1.66,.42),rot(0,np.pi/2)),'#ffffff',MATTE,130,h=.013,B=.5,centre=(x+.06,1.7,.42))
    f.bilan(); return f.cuire(force=.95)
