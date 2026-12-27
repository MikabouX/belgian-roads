"""Friandises et bonus, animaux, boss et chantier, décor."""
from auto import *
from camions import cornet,store,chou
Y='#f3b51c'; ME='#5b616b'
def fini(f,force=1.,portee=1.,sol=None): f.bilan(); return f.cuire(force=force,portee=portee,sol=sol)
cl=lambda c: np.clip(c,0,1)
# ---------- à ramasser ----------
def praline():
    f=Figure('praline'); co=lambda k=1.: (lambda P: 0)
    def coeur(P):                                                        # une praline en cœur, bien bombée
        x,y,z=np.abs(P[:,0]),P[:,1],P[:,2]+.02; q=np.sqrt(np.maximum(1e-6,(x-.235)**2+(z+.13)**2))-.265; e=(x*.72+z*.69)-.275; h=np.clip(.5+.5*(q-e)/.10,0,1)
        a=np.minimum(q,np.maximum(np.maximum((x*.76+z*.65)-.315,-(z+.15)),x-.5)); d=a; v=np.abs(y-.27)-.10; r=.17; s=np.sqrt(np.maximum(d+r,0)**2+np.maximum(v,0)**2)-r; return np.maximum(s*.85,-(y-.0)).astype(F)
    f.part(coeur,'#5a2d17',PAINT,1500,h=.018,B=.8,centre=(0,.3,0)); f.part(inter(off(coeur,.055),plan((0,1,0),.075),k=.02),'#3d1c0d',PAINT,500,h=.018,B=.8,centre=(0,.05,0)); g=off(coeur,0)
    for i in range(6): f.brut(ruban(coeur,fin([(-.36+i*.125,-.27),(-.30+i*.125,.12)],.06),'y',1,.036,.012),'#f7ecd8',MATTE)
    f.part(moins(ell((0,.60,-.02),(.155,.13,.125)),un(*[box((x,.62,-.02),(.006,.2,.2),.004,rot(0,0,x*2)) for x in (-.06,0,.06)],k=0),k=.02),'#c98645',PAINT,300,h=.014,B=.4,centre=(0,.6,0)); return fini(f,portee=.6)
def speculoos():
    """un spéculoos moulé : bord dentelé et moulin en relief"""
    f=Figure('speculoos')
    def base(P):
        x,z=P[:,0],P[:,2]; w=.022*np.cos(x*42)*(np.abs(z)>.5)+.022*np.cos(z*42)*(np.abs(x)>.3); qx,qz=np.abs(x)-.44+w,np.abs(z)-.64+w; d=np.minimum(np.maximum(qx,qz),0)+np.hypot(np.maximum(qx,0),np.maximum(qz,0)); v=np.abs(P[:,1]-.10)-.085; return (np.minimum(np.maximum(d,v),0)+np.hypot(np.maximum(d,0),np.maximum(v,0))-.015).astype(F)
    X=lambda a,b,c,d,h=.05: box((a,.185,b),(c,h,d),.018)
    def aile(a): u,v=np.cos(a),np.sin(a); M=rot(0,a); return un(box((u*.19,.19,-.20-v*.19),(.19,.045,.016),.012,M),box((u*.21+v*.055,.185,-.20-v*.21+u*.055),(.13,.030,.050),.012,M),k=.01)
    mou=un(cone((0,.17,.20),.05,.2,.2),k=0) if 0 else un(lambda P: (np.maximum(np.maximum(np.abs(P[:,0])-(.115+.10*np.clip((P[:,2]+.2)/.65,0,1)),np.maximum(-(P[:,2]+.20),P[:,2]-.46)),np.abs(P[:,1]-.18)-.055)*.8).astype(F),ell((0,.18,-.20),(.13,.065,.12)),*[aile(.5+i*np.pi/2) for i in range(4)],sph((0,.23,-.20),.045),k=.025)
    cad=moins(box((0,.18,0),(.385,.035,.585),.02),box((0,.2,0),(.345,.1,.545),.02),k=.015); t=un(base,mou,cad,k=.02); t=moins(t,un(box((0,.24,.38),(.05,.04,.10),.02),*[box((x,.24,z),(.022,.03,.028),.01) for x,z in ((0,.02),(0,.17))],k=0),k=.015)
    f.part(t,'#a8622c',MATTE,2600,h=.016,B=.9,centre=(0,.1,0),teinte=lambda v,n,c: cl(c*(1+.38*np.clip((v[:,1:2]-.185)/.05,0,1))-np.clip((np.maximum(np.abs(v[:,0:1])/.44,np.abs(v[:,2:3])/.64)-.88)/.12,0,1)*np.array([.14,.10,.05],F))); return fini(f,portee=.45,force=1.2)
def pistolet():
    """le pistolet garni : pain fendu, jambon, fromage, salade"""
    f=Figure('pistolet'); haut=ell((0,.34,0),(.60,.34,.46)); h=moins(inter(haut,plan((0,-1,0),-.36),k=.05),cap((-.40,.735,0),(.40,.735,0),.075,.075),k=.05); f.part(h,'#e0a04a',MATTE,900,h=.02,B=.9,centre=(0,.5,0),teinte=lambda v,n,c: cl(c+np.clip((v[:,1:2]-.38)/.3,0,1)*np.array([-.07,-.13,-.08],F)+np.exp(-((v[:,2:3]/.05)**2+(np.maximum(0,np.abs(v[:,0:1])-.36)/.05)**2))*np.array([.12,.22,.28],F)*(v[:,1:2]>.55)))
    f.part(inter(ell((0,.30,0),(.59,.29,.45)),plan((0,1,0),.21),k=.05),'#d8943f',MATTE,500,h=.022,B=.9,centre=(0,.15,0)); f.part(cyl((0,.345,0),.022,.40,.015),'#f3dfb4',MATTE,90,B=.8,centre=(0,.34,0))
    bord=lambda R,a,n_f,y0,am: (lambda P: 0)
    def feuille(y,rx,rz,am,k,ep,ph): return lambda P: ((np.maximum(np.hypot(P[:,0]/rx,P[:,2]/rz)-1-.04*np.sin(np.arctan2(P[:,0]/rx,P[:,2]/rz)*k*1.7+ph),0)*min(rx,rz)+np.maximum(np.abs(P[:,1]-y-am*np.sin(np.arctan2(P[:,0],P[:,2])*k+ph)*np.clip(np.hypot(P[:,0]/rx,P[:,2]/rz)-.55,0,1)*2)-ep,-.005))*.6).astype(F)
    f.part(feuille(.225,.66,.52,.055,9,.016,0),'#7ec04b',MATTE,800,h=.018,B=.9,centre=(0,.22,0),teinte=lambda v,n,c: cl(c*(.8+.35*np.clip(np.hypot(v[:,0:1]/.66,v[:,2:3]/.52)-.4,0,1)*1.6))); f.part(feuille(.275,.63,.49,.028,5,.018,1),'#f2a6b0',MATTE,420,h=.02,B=.9,centre=(0,.27,0)); f.part(box((0,.315,0),(.46,.014,.46),.01,rot(.0,.5)),'#ffd23f',MATTE,120,B=.9,centre=(0,.31,0)); f.part(feuille(.345,.61,.47,.02,4,.016,2),'#f7bcc4',MATTE,360,h=.02,B=.9,centre=(0,.34,0))
    def co(P): x,y=np.abs(P[:,0])/1.25,(P[:,1]-1.0)/1.25+.0; a=np.where(x+y>.13,np.hypot(x-.065,y-.065)-.092,np.maximum((x-y*.0+(-y)*1.0-.13)*.707,-9)); b=np.where(x+y>.13,a,np.maximum((x-(y+.16))*.707,np.where(y<0,-9,-9))); r=np.sqrt(np.maximum(b+.03,0)**2+np.maximum(np.abs(P[:,2])-.02,0)**2)-.05; return (r*.8).astype(F)
    f.part(co,'#ff3b4a',GLOW,260,h=.016,B=.5,centre=(0,1.0,0),ombre=False); return fini(f,portee=.6)
def gaufre():
    """gaufre de Bruxelles, alvéoles profondes, chantilly tournée et fraise"""
    f=Figure('gaufre'); b=box((0,.10,0),(.525,.10,.65),.035); al=lambda P: box((0,0,0),(.082,.075,.082),.02)(np.stack([np.mod(P[:,0]+.525,.21)-.105,P[:,1]-.19,np.mod(P[:,2]+.65,.2167)-.108],1).astype(F)); t=moins(b,al,k=.02); f.part(t,'#e0a045',MATTE,2400,h=.018,B=.9,centre=(0,.1,0),teinte=lambda v,n,c: cl(c+np.clip((v[:,1:2]-.15)/.05,0,1)*np.array([-.05,-.12,-.10],F)+(np.abs(np.sin(v[:,0:1]*19+v[:,2:3]*7))>.7)*.02))
    ch=un(*[vue(tor((0,0,0),.20*(1-i*.235),.105*(1-i*.17)),(0,.27+i*.115,0),rot(.05,i)) for i in range(4)],cone((0,.72,0),.09,.06,.01,.005),ell((0,.27,0),(.2,.1,.2)),k=.03); f.part(onde(ch,lambda x,y,z: .014*np.sin(np.arctan2(x,z)*8+y*16)),'#fffdf6',PAINT,1100,h=.016,B=.6,centre=(0,.45,0))
    fr=ell((.0,.80,.02),(.105,.135,.105)); f.part(fr,'#e0242b',PAINT,220,h=.014,B=.4,centre=(0,.8,0),teinte=lambda v,n,c: np.where((np.sin(v[:,1:2]*70)*np.sin(np.arctan2(v[:,0:1],v[:,2:3]-.02)*7+v[:,1:2]*40)>.75),np.array([1,.85,.45],F),c)); [f.part(ell((np.cos(a)*.05,.925,.02+np.sin(a)*.05),(.055,.014,.022),rot(0,-a,.15)),'#4f9a3a',MATTE,30,B=.3,centre=(0,.92,.02)) for a in np.arange(5)*1.257]
    for i in range(9): a=i*2.4; r=.33+.09*(i%3); f.part(sph((np.cos(a)*r*1.05,.215,np.sin(a)*r*1.35),.022),'#ffffff',MATTE,24,h=.012,B=.2,centre=(np.cos(a)*r*1.05,.215,np.sin(a)*r*1.35),ombre=False)
    return fini(f,portee=.5)
def croissant():
    f=Figure('croissant'); C=lambda a: A((np.sin(a)*.62,.34,.50-np.cos(a)*.62)); L=[]
    for i in range(-4,5): a=i*.30; r=.30-abs(i)**1.25*.036; T_=A((np.cos(a),0,np.sin(a))); L.append(vue(ell((0,0,0),(r,.150,r*.93)),C(a),vers(T_)@rot(.10*i,0,.16*np.sign(i)*(abs(i)>0))))
    f.part(un(*L,cap(C(1.2),C(1.42),.10,.05),cap(C(-1.2),C(-1.42),.10,.05),k=.022),'#e39a42',PAINT if 0 else MATTE,1700,h=.02,B=1.1,centre=(0,.34,.2),teinte=lambda v,n,c: cl(c*(1.06-.16*np.clip(n[:,1:2],0,1))+np.sin(np.arctan2(v[:,0:1],.5-v[:,2:3])*21)*np.array([.05,.055,.04],F))); return fini(f,portee=.5,force=1.3)
def bretzel():
    f=Figure('bretzel'); p=[(-.20,.60),(-.02,.44),(.20,.24),(.42,.36),(.47,.62),(.36,.88),(.12,.90),(.0,.72),(-.12,.90),(-.36,.88),(-.47,.62),(-.42,.36),(-.20,.24),(.02,.44),(.20,.60)]
    P=np.array(p,float)
    for _ in range(2): P=np.concatenate([P[:1]]+[np.stack([.75*P[i]+.25*P[i+1],.25*P[i]+.75*P[i+1]]) for i in range(len(P)-1)]+[P[-1:]])
    P=P*A((1.12,1.08)); s=np.linspace(-1,1,len(P)); z=.055*np.where(np.abs(s)>.72,np.sign(s)*1.,0); R=.060+.058*np.exp(-(s/.33)**2); t=chain([(a,b,c) for (a,b),c in zip(P,z)],list(R),k=.004); f.part(t,'#9c4f1a',PAINT,1900,h=.016,B=.9,centre=(0,.6,0),teinte=lambda v,n,c: cl(c+np.exp(-((v[:,1:2]-.26)/.05)**2-(v[:,0:1]/.2)**2)*(v[:,2:3]>.03)*np.array([.32,.32,.28],F)))
    for i in range(16): j=int((i+.5)/16*len(P)); d=.05*np.sin(i*2.1); q=(P[j][0]+d,P[j][1]+.03*np.cos(i*3.3)); f.part(box((q[0],q[1],z[j]+R[j]*.93),(.021,.021,.017),.007,rot(i,i*2,i*.7)),'#ffffff',MATTE,24,h=.008,B=.2,centre=(q[0],q[1],z[j]+R[j]),ombre=False)
    return fini(f,portee=.5)
def cub():
    f=Figure('cub'); p=[(.0,0),(.30,0),(.36,.03),(.372,.075),(.35,.16),(.29,.28),(.215,.42),(.14,.56),(.085,.645),(.035,.69),(0,.70)]; f.brut(tour(p,26,vif=1.2),'#c2297f',PAINT,sdf=cone((0,.35,0),.35,.36,.05,.02),teinte=lambda v,n,c: cl(c*(.72+.42*v[:,1:2]/.7)+np.exp(-((n[:,1:2]-.55)/.10)**2)*.10))
    M=vers((-.38,.28,.88)); f.brut(bouge(pose2(cone((0,.35,0),.35,.37,.045,.02),rond([(-.17,.24),(-.10,.22),(-.045,.50),(-.075,.53)],.03),'z',1,.034,2)),'#ffb3e0',GLOW); f.brut(pose2(cone((0,.35,0),.35,.37,.045,.02),cercle(-.19,.15,.03,9,.022),'z',1,.03,1),'#ffb3e0',GLOW)
    return fini(f,portee=.5)
def frite():
    f=Figure('frite'); cornet(f,(0,0,0),1.12,.52,20,rayures=3,nf=24); s=un(ell((.05,1.66,.10),(.22,.10,.20)),ell((.20,1.60,.22),(.10,.13,.08)),ell((-.10,1.62,.24),(.075,.12,.06)),sph((.05,1.74,.09),.085),k=.07); f.part(s,'#fffbe6',PAINT,360,h=.022,B=.6,centre=(.05,1.6,.1)); return fini(f,portee=.8)
def roue():
    f=Auto('roue'); M=vers((0,0,1)); C=(0,.62,0); f.brut(tour([(.34,-.13),(.40,-.185),(.55,-.19),(.622,-.12),(.63,0),(.622,.12),(.55,.19),(.40,.185),(.34,.13)],28,c=C,M=M,vif=.9),'#23262d',MATTE,sdf=cyl(C,.19,.62,.06,M))
    for i in range(22): a=i*2*np.pi/22; d=A((np.cos(a),np.sin(a),0)); t=A((-np.sin(a),np.cos(a),0)); f.part(box(tuple(A(C)+d*.625),(.030,.028,.135),.01,np.stack([t,d,A((0,0,1))],1)),'#15171b',MATTE,20,h=.03,B=.4,centre=tuple(A(C)+d*.62),ombre=False)
    for s in (-1,1):
        N=vers((0,0,s)); f.brut(tour([(.36,.13),(.33,.165),(.30,.13),(.24,.07),(.17,.085),(.12,.15),(.0,.165)],24,c=C,M=N),'#f2bd3c',METAL)
        for i in range(5): a=i*1.2566; f.brut(tour([(.034,.06),(.034,.115),(.02,.13),(0,.13)],6,c=tuple(A(C)+N@A((np.cos(a)*.205,0,np.sin(a)*.205))),M=N),'#fff3c4',METAL); a+=.628; f.brut(tour([(.045,.082),(.0,.083)],10,c=tuple(A(C)+N@A((np.cos(a)*.245,.0,np.sin(a)*.245))),M=N),'#3a2c0c',MATTE)
        f.trait([(np.cos(a)*.475,.62+np.sin(a)*.475) for a in np.arange(20)*np.pi/10],'z',s,'#f4f1e8',.045,.006,ferme=True,f=cyl(C,.188,.62,.05,M))
    return fini(f,portee=.6)
def jerrycan():
    f=Auto('jerrycan'); c=box((0,.47,0),(.375,.47,.165),.09); c=moins(c,un(box((.40,1.0,0),(.17,.16,.3),.02,rot(0,0,.75)),k=0),k=.03); re=un(box((0,.45,.175),(.27,.33,.02),.02),box((0,.45,-.175),(.27,.33,.02),.02),k=0); c=moins(c,re,k=.02); X=un(*[box((0,.45,s*.155),(.37,.030,.022),.012,rot(0,0,q*.86)) for s in (-1,1) for q in (-1,1)],k=.01); c=un(c,X,k=.015); f.part(c,'#3f9a5d',PAINT,1300,h=.018,B=.9,centre=(0,.5,0))
    for z in (-.09,0,.09): f.brut(tube([(-.26,.92,z),(-.22,1.03,z),(.02,1.03,z),(.06,.92,z)],.026,6,lisse=1),'#2f7a48',PAINT)
    M=rot(0,0,-.78); f.brut(tour([(.075,-.05),(.075,.10),(.105,.11),(.105,.20),(.085,.22),(0,.22)],14,c=(.27,.90,0),M=M),'#ffd02e',PAINT); f.part(un(sph((0,.41,.185),.105),cone((0,.545,.185),.09,.085,.008,.004),k=.04),'#ffd02e',PAINT,200,h=.014,B=.4,centre=(0,.45,.18)); return fini(f,portee=.6)
def stroopwafel():
    f=Figure('stroopwafel'); M=vers((0,0,1)); 
    def g(s): return lambda P: (np.maximum(np.hypot(P[:,0],P[:,1]-.5)-.52,np.abs(P[:,2]-s*.075)-.042-.013*np.clip(1.6-3.2*np.minimum(np.abs(np.mod(P[:,0]+.06,.12)-.06),np.abs(np.mod(P[:,1]-.44,.12)-.06))/.06,-1,1)*(np.hypot(P[:,0],P[:,1]-.5)<.47)-.0)*.75-.012).astype(F)
    for s in (-1,1): f.part(g(s),'#d9983f',MATTE,1300,h=.017,B=.8,centre=(0,.5,0),teinte=lambda v,n,c: cl(c-np.clip((np.hypot(v[:,0:1],v[:,1:2]-.5)-.40)/.14,0,1)*np.array([.12,.14,.08],F)))
    f.part(onde(cyl((0,.5,0),.036,.515,.03,M),lambda x,y,z: .015*np.sin(np.arctan2(x,y-.5)*13)),'#8a4310',PAINT,360,h=.024,B=.8,centre=(0,.5,0)); return fini(f,portee=.35)
# ---------- animaux ----------
def sanglier():
    """regarde vers -x"""
    f=Figure('boar'); co=un(ell((.10,.66,0),(.70,.42,.35)),ell((-.42,.74,0),(.42,.42,.33)),cap((-.62,.70,0),(-1.02,.50,0),.27,.13),cap((-1.02,.50,0),(-1.22,.47,0),.125,.105),k=.12); co=onde(co,lambda x,y,z: .014*np.sin(x*38+y*9)*np.sin(z*30+x*12)); f.part(co,'#4a3628',MATTE,1500,h=.026,B=1.6,centre=(0,.6,0),teinte=lambda v,n,c: cl(c*(1.18-.45*np.clip((v[:,1:2]-.7)/.4,-.5,1))+np.clip((-.95-v[:,0:1])/.2,0,1)*np.array([.20,.14,.10],F)))
    f.brut(tour([(.0,.0),(.085,.0),(.105,.02),(.10,.05),(.0,.06)],14,c=(-1.20,.47,0),M=vers((-1,-.08,0))),'#c08a72',MATTE); [f.part(ell((-1.262,.475,s*.038),(.012,.026,.017)),'#2b1a14',MATTE,24,h=.01,B=.2,centre=(-1.26,.47,s*.04),ombre=False) for s in (-1,1)]
    for s in (-1,1):
        f.brut(tube([(-1.04,.44,s*.115),(-1.12,.48,s*.175),(-1.12,.60,s*.185)],[.030,.024,.004],6,lisse=1),'#f6f0dc',PAINT); f.part(moins(ell((-.70,1.07,s*.19),(.055,.17,.10),rot(s*.35,0,.25)),ell((-.75,1.07,s*.20),(.04,.12,.065),rot(s*.35,0,.25)),k=.01),'#3a281d',MATTE,150,h=.016,B=.5,centre=(-.7,1.05,s*.2))
        f.part(sph((-.90,.73,s*.185),.050),'#ffffff',PAINT,60,h=.014,B=.3,centre=(-.9,.73,s*.18)); f.part(sph((-.935,.735,s*.205),.026),'#1a1008',PAINT,30,h=.009,B=.2,centre=(-.93,.73,s*.2)); f.brut(tube([(-.99,.77,s*.15),(-.93,.80,s*.205),(-.83,.84,s*.21)],[.018,.028,.012],5),'#2b1f17',MATTE)
        for x,a in ((-.42,-.06),(.48,.05)): f.part(un(cap((x,.50,s*.20),(x+a,.20,s*.21),.125,.060),cap((x+a,.20,s*.21),(x+a-.02,.05,s*.21),.055,.055),k=.03),'#33241a',MATTE,150,h=.02,B=.7,centre=(x,.3,s*.2)); f.part(box((x+a-.035,.03,s*.21),(.075,.03,.058),.02),'#17100c',MATTE,40,B=.3,centre=(x+a-.03,.03,s*.21))
    for i in range(13): x=-.74+i*.115; yb=1.13-.06*abs(i-4)*.25*(i>4)-.05*(i<2); f.brut(tour([(.045,-.08),(.03,.08),(0,.20-.05*(i%2))],5,c=(x,yb-.05,.03*(-1)**i),M=rot(.18*(-1)**i,0,-.45)),'#241811',MATTE)
    f.brut(tube([(.78,.72,0),(.92,.80,.03),(.96,.70,-.02),(.90,.66,.03),(.97,.60,0)],[.03,.022,.02,.018,.03],6,lisse=2),'#241811',MATTE); return fini(f)
def vache():
    """une Blanc Bleu Belge, tout en muscles ; regarde vers -x"""
    f=Figure('cow'); co=un(cap((-.62,1.20,0),(.62,1.22,0),.40,.42),ell((.70,1.22,.20),(.42,.46,.27)),ell((.70,1.22,-.20),(.42,.46,.27)),ell((-.62,1.18,.20),(.34,.42,.24)),ell((-.62,1.18,-.20),(.34,.42,.24)),cap((-.80,1.34,0),(-1.18,1.52,0),.27,.19),k=.10)
    for s in (-1,1):
        for x,dx in ((-.66,.02),(.76,-.04)): co=un(co,chain([(x,.95,s*.27),(x+dx,.48,s*.27),(x,.14,s*.27)],[.19,.095,.080],k=.03),k=.07)
    bl=[(.55,1.45,.32,.30),(-.28,1.42,.34,.24),(.05,1.05,.40,.17),(.62,1.42,-.34,.28),(-.35,1.25,-.42,.26),(.2,1.62,.02,.18),(-1.0,1.6,.1,.14)]
    te=lambda v,n,c: np.where(v[:,1:2]<.125,rgb('#3a3230'),c)
    for x,y,z,r in bl: f.part(peint(co,lambda P,c_=(x,y,z),r=r: (n_(P-A(c_))-r+.05*np.sin(P[:,0]*15+c_[0]*9)*np.sin(P[:,1]*14)).astype(F),.012),'#7f8fa8',MATTE,170,h=.022,B=.9,centre=(x,y,z),ombre=False)
    f.part(co,'#f4f4f2',MATTE,2600,h=.03,B=1.8,centre=(0,.9,0),teinte=te); tt=un(cap((-1.22,1.56,0),(-1.60,1.36,0),.185,.145),ell((-1.64,1.33,0),(.10,.125,.165)),k=.06); f.part(tt,'#f4f4f2',MATTE,520,h=.022,B=.8,centre=(-1.4,1.45,0),teinte=lambda v,n,c: cl(c+np.clip((-1.57-v[:,0:1])/.05,0,1)*(rgb('#eaa49c')-c)+np.exp(-((v[:,0:1]+1.30)/.10)**2)*(np.abs(v[:,2:3])>.09)*(rgb('#7f8fa8')-c)*.9))
    for s in (-1,1):
        f.part(ell((-1.725,1.35,s*.065),(.014,.03,.022)),'#6b3a36',MATTE,24,h=.012,B=.2,centre=(-1.72,1.35,s*.06),ombre=False); f.part(moins(ell((-1.14,1.62,s*.30),(.055,.075,.155),rot(s*-.15)),ell((-1.18,1.62,s*.31),(.03,.045,.11),rot(s*-.15)),k=.01),'#8d9bb2',MATTE,130,h=.016,B=.5,centre=(-1.14,1.62,s*.3)); f.brut(tube([(-1.18,1.72,s*.10),(-1.20,1.80,s*.17),(-1.24,1.88,s*.17)],[.035,.028,.008],6,lisse=1),'#e6dcc0',MATTE)
        f.part(sph((-1.375,1.555,s*.145),.042),'#17110e',PAINT,50,h=.013,B=.3,centre=(-1.37,1.55,s*.14)); f.part(sph((-1.40,1.575,s*.175),.012),'#ffffff',GLOW,24,h=.006,B=.1,centre=(-1.40,1.575,s*.175),ombre=False); f.brut(bouge(quads([[(-1.12,1.60,s*.315),(-1.12,1.60,s*.40),(-1.12,1.50,s*.40),(-1.12,1.50,s*.315)]],['#ffd23f'])[0]),'#ffb02e',MATTE)
    f.part(un(ell((.42,.84,0),(.19,.13,.18)),*[cap((.36+dx,.80,s*.07),(.36+dx,.69,s*.08),.032,.024) for dx in (0,.13) for s in (-1,1)],k=.03),'#eeb0aa',MATTE,200,h=.02,B=.5,centre=(.42,.8,0)); f.brut(tube([(1.08,1.52,0),(1.20,1.36,.02),(1.19,.86,.03)],[.035,.026,.022],6,lisse=2),'#dfe3ea',MATTE); f.part(ell((1.19,.76,.03),(.05,.14,.05)),'#7f8fa8',MATTE,70,h=.02,B=.4,centre=(1.19,.76,.03)); return fini(f)
def poule():
    """la poule qui n'était pas contente (origine au ventre, face à +z)"""
    f=Figure('hen'); W='#f7f4ec'; PL=lambda x,y,z: .012*np.sin(y*34+np.abs(x)*10)*np.sin(np.arctan2(x,z)*12)
    f.part(onde(un(ell((0,0,-.02),(.42,.46,.46)),cap((0,.18,.05),(0,.52,.13),.31,.235),ell((0,.14,-.36),(.22,.24,.20)),k=.12),PL),W,MATTE,1500,h=.026,B=1.1,centre=(0,.1,0)); f.part(un(*[ell((0,.80-abs(i-1)*.06-.03*(i==2),.27-i*.13),(.045,.105-.012*i,.085)) for i in range(3)],cap((0,.70,.24),(0,.70,.02),.05,.05),k=.035),'#e0322a',PAINT if 0 else MATTE,260,h=.018,B=.5,centre=(0,.78,.1))
    f.part(un(cone((0,.50,.42),.13,.085,.012,.01,vers((0,-.12,1))),k=0),'#ffb02e',PAINT,110,h=.016,B=.4,centre=(0,.5,.4)); f.part(cone((0,.415,.385),.075,.06,.012,.01,vers((0,-.35,1))),'#e8951c',PAINT,70,h=.014,B=.4,centre=(0,.42,.4)); [f.part(ell((s*.045,.32,.36),(.045,.09,.04)),'#e0322a',MATTE,60,h=.016,B=.3,centre=(s*.04,.32,.36)) for s in (-1,1)]
    for s in (-1,1):
        f.part(sph((s*.115,.60,.285),.098),'#ffffff',PAINT,110,h=.018,B=.4,centre=(s*.11,.6,.28)); f.part(ell((s*.095,.595,.372),(.042,.050,.025)),'#14161a',PAINT,50,h=.010,B=.3,centre=(s*.1,.6,.37)); f.part(sph((s*.085,.618,.397),.012),'#ffffff',GLOW,24,h=.006,B=.1,centre=(s*.085,.618,.397),ombre=False); f.brut(tube([(s*.035,.635,.385),(s*.12,.69,.375),(s*.225,.745,.30)],[.030,.034,.015],6),'#7a4a22',MATTE)
        ai=un(ell((s*.43,.10,-.03),(.095,.27,.26),rot(0,0,s*.35)),*[ell((s*(.475+.01*i),-.10+.02*i,-.18-.07*i+.02),(.05,.10,.17),rot(.5,0,s*.3)) for i in range(3)],k=.04); f.part(onde(ai,lambda x,y,z: .010*np.sin(z*30+y*18)),'#ebe6da',MATTE,420,h=.022,B=.8,centre=(s*.45,.05,-.05))
        f.brut(tube([(s*.16,-.34,.0),(s*.16,-.60,.03),(s*.16,-.775,.05)],[.055,.030,.028],7),'#ffb02e',MATTE); [f.brut(tube([(s*.16,-.775,.05),(s*.16+dx,-.785,.05+dz)],[.026,.014],5),'#ffb02e',MATTE) for dx,dz in ((-.08,.15),(0,.19),(.08,.15),(0,-.10))]
    for i in range(7): t=(i-3)/3; f.brut(nappe(lambda u,v,t=t: (t*.12+t*.26*u+(v-.5)*.13*np.sin(np.pi*min(1,.25+u*.85)),.20+.50*u-.07*u*abs(t)*3*u,-.42-.30*u+.10*u*u),6,3,.02),W if i%2 else '#dfd8c8',MATTE)
    return fini(f)
# ---------- boss et chantier ----------
def chenille(f,x,z0,z1,h,larg,n,seg='#22252c',roues=5,lien=True):
    r=h/2; q=1 if x>0 else -1; f.part(box((x,r,-(z0+z1)/2),(larg/2-.02*h,r*.90,(z1-z0)/2-.03),r*.86),'#17191e',MATTE,300,h=h*.05,B=(z1-z0)*.62,centre=(x,r,-(z0+z1)/2)); a,b=z0+r,z1-r; per=2*(b-a)+2*np.pi*r
    for i in range(n):
        s=(i+.5)/n*per
        if s<b-a: c=(a+s,h); d=(1,0)
        elif s<b-a+np.pi*r: t=(s-(b-a))/r; c=(b+r*np.sin(t),r+r*np.cos(t)); d=(np.cos(t),-np.sin(t))
        elif s<2*(b-a)+np.pi*r: c=(b-(s-(b-a)-np.pi*r),0); d=(-1,0)
        else: t=(s-2*(b-a)-np.pi*r)/r; c=(a-r*np.sin(t),r-r*np.cos(t)); d=(-np.cos(t),np.sin(t))
        if c[1]<h*.02 and not lien: continue
        T_=A((0,d[1],-d[0])); N_=A((0,d[0],d[1])); m=per/n*.42; e=h*.045; o=A((x,c[1],-c[0])); X=A((larg/2,0,0)); p=lambda sx,sn,st: o+X*sx+N_*(e*sn)+T_*(m*st)
        Q=[[p(-1,.6,-1),p(-1,.6,1),p(1,.6,1),p(1,.6,-1)],[p(-1,-1.4,-1),p(-1,.6,-1),p(1,.6,-1),p(1,-1.4,-1)],[p(-1,-1.4,1),p(-1,.6,1),p(1,.6,1),p(1,-1.4,1)],[p(q,-1.4,-1),p(q,.6,-1),p(q,.6,1),p(q,-1.4,1)]]
        m_,_=quads(Q,[seg]*4); vv,ii,nn=m_; fl=((vv-(o-N_*e*.4))*nn).sum(1)<0; f.brut(orient(vv,ii,np.where(fl[:,None],-nn,nn)),'#363b45',MATTE)
    for i in range(roues): z=a+(b-a)*i/(roues-1); R=r*(.66 if i in (0,roues-1) else .52); f.brut(tour([(R,-.02*h),(R,.05*h),(R*.82,.07*h),(R*.72,.02*h),(R*.36,.03*h),(R*.30,.10*h),(0,.11*h)],16,c=(x+q*larg*.49,r if i in (0,roues-1) else r*.80,-z),M=rot(0,0,-np.pi/2*q)),'#7d8590',METAL)
def boss():
    f=Auto('boss'); NOI='#1d2027'
    for s in (-1,1): chenille(f,s*2.45,.2,7.4,1.55,1.18,34,roues=6); f.part(box((s*2.45,1.72,-3.8),(.66,.09,3.4),.07),Y,PAINT,120,h=.06,B=4.5,centre=(s*2.45,1.7,-3.8)); [f.brut(pose2(box((s*2.45,1.72,-3.8),(.66,.09,3.4),.07),[(s*2.45-.5,z),(s*2.45+.5,z),(s*2.45+.5,z+.12),(s*2.45-.5,z+.12)],'y',1,.01,1),NOI,MATTE) for z in np.arange(.8,7,.5)]
    ch=coque([(1.0,1.65),(.92,2.2),(1.0,3.05),(1.35,3.35),(6.0,3.35),(6.45,2.9),(6.45,1.65)],lambda z,y: 2.72-.18*np.maximum(0,y-2.6),.32,2); te=coque([(2.15,3.1),(2.05,3.7),(2.15,4.55),(2.55,4.95),(5.6,4.9),(5.95,4.5),(5.95,3.1)],lambda z,y: 2.12-.12*np.maximum(0,y-4),.36,2)
    t=un(ch,te,k=.16); orb=un(*[ell((s*1.15,3.88,-2.02),(.70,.58,.42)) for s in (-1,1)],k=0); t=moins(t,orb,k=.10); bou=box((0,2.62,-.86),(1.62,.44,.42),.18); t=moins(t,bou,k=.08); f.part(t,Y,PAINT,3400,h=.07,B=5.,centre=(0,3.2,-3.8),teinte=lambda v,n,c: np.where(((np.abs(v[:,0:1])<1.6)&(np.abs(v[:,1:2]-2.62)<.44)&(v[:,2:3]>-1.36)&(v[:,2:3]<-1.02)&(n[:,2:3]>-.5))|((np.minimum(np.hypot(v[:,0:1]-1.15,(v[:,1:2]-3.88)*1.2),np.hypot(v[:,0:1]+1.15,(v[:,1:2]-3.88)*1.2))<.62)&(v[:,2:3]>-2.5)&(v[:,2:3]<-2.12)),np.array([.10,.09,.10],F),c)); f.f=t
    # la gueule : dents de godet
    for i in range(8): x=-1.36+i*.389; f.part(cone((x,2.86,-.99),.20,.035,.165,.03,rot(.10,0,.06*(-1)**i)),'#f7f2e2',PAINT,60,h=.035,B=.7,centre=(x,2.86,-.99))
    for i in range(7): x=-1.17+i*.389; f.part(cone((x,2.40,-1.0),.19,.165,.035,.03,rot(-.06)),'#efe8d4',PAINT,60,h=.035,B=.7,centre=(x,2.4,-1.0))
    f.part(tube and un(box((0,3.09,-.95),(1.72,.09,.13),.06),box((0,2.17,-.95),(1.72,.09,.13),.06),*[box((s*1.68,2.63,-.95),(.09,.50,.13),.06) for s in (-1,1)],k=.06),NOI,PAINT if 0 else MATTE,420,h=.045,B=2.2,centre=(0,2.6,-.95))
    for s in (-1,1):
        f.brut(tour([(.56,-.10),(.62,-.02),(.60,.07),(.47,.09),(.45,.0)],22,c=(s*1.15,3.85,-2.14),M=vers((0,0,1))),ME,METAL); f.part(box((s*1.12,4.44,-1.98),(.78,.15,.26),.09,rot(.25,0,s*.36)),NOI,MATTE,160,h=.04,B=1.2,centre=(s*1.12,4.44,-1.98))       # sourcils
        # échappements, gyrophares, garde-corps, vérins, projecteurs
        f.brut(tour([(.24,4.6),(.24,4.9),(.17,4.95),(.17,6.1),(.21,6.15),(.21,6.45),(.15,6.46),(.15,6.2),(.0,6.2)],12,c=(s*1.55,0,-5.3)),'#4a505c',METAL,sdf=cap((s*1.55,4.7,-5.3),(s*1.55,6.4,-5.3),.2)); f.brut(tour([(.30,3.30),(.30,3.42),(.0,3.43)],14,c=(s*2.32,0,-1.65)),NOI,MATTE); f.brut(tour([(.235,3.42),(.235,3.60),(.17,3.76),(.0,3.80)],14,c=(s*2.32,0,-1.65)),OR,GLOW)
        f.brut(tube([(s*2.45,3.35,-2.4),(s*2.45,4.05,-2.5),(s*2.45,4.05,-5.7),(s*2.45,3.35,-5.8)],.05,6,lisse=1),NOI,MATTE); [f.brut(tube([(s*2.45,3.3,z),(s*2.45,4.05,z)],.04,5),NOI,MATTE) for z in (-3.5,-4.6)]
        for i in range(5): f.trait([(3.1+i*.32,3.62),(3.1+i*.32,4.5)],'x',s,NOI,.13,.012)
        f.peau(rond([(1.5,1.86),(5.9,1.86),(5.9,2.12),(1.5,2.12)],.04),'x',s,NOI,MATTE,.012,2); 
    for i in range(13): x=-2.45+i*.377; f.peau([(x-.05,1.72),(x+.18,1.72),(x+.32,2.02),(x+.09,2.02)],'z',1,'#f7f7f4' if i%2 else NOI,MATTE,.02,1)
    ca=coque([(2.75,4.7),(2.6,5.4),(2.7,6.0),(4.7,6.0),(4.8,4.7)],lambda z,y: 1.14-.10*np.maximum(0,y-5),.14,2); cab=lambda P: ca(P+A((.7,0,0))); f.part(cab,Y,PAINT,420,h=.05,B=2.2,centre=(-.7,5.3,-3.7)); f.vitre([(-1.62,4.98),(.22,4.98),(.14,5.82),(-1.54,5.82)],'z',1,.12,f=cab,joint=.05); [f.vitre([(2.95,4.98),(4.55,4.98),(4.45,5.82),(2.95,5.82)],'x',s,.12,f=cab,joint=.05) for s in (-1,1)]
    f.part(box((-.7,6.10,-3.65),(1.38,.11,1.28),.10),Y,PAINT,160,h=.05,B=2.2,centre=(-.7,6.1,-3.6)); [f.brut(tour([(.16,.0),(.20,.10),(.16,.12),(.0,.11)],12,c=(-.7+dx,6.30,-2.45),M=vers((0,-.1,1))),BL,GLOW) for dx in (-.8,-.27,.27,.8)]
    f.part(box((1.45,5.02,-3.4),(.42,.14,.55),.08),NOI,MATTE,60,h=.05,B=1.2,centre=(1.45,5,-3.4))
    for x,y in ((-2.2,2.95),(2.2,2.95),(-2.2,2.3),(2.2,2.3)): f.brut(tour([(.09,.0),(.09,.05),(.05,.08),(0,.08)],6,c=tuple(touche(t,[(x,y)],'z',1)[0]),M=vers((0,0,1))),ME,METAL)
    return fini(f,portee=2.6)
def bossarm():
    f=Figure('bossarm'); NOI='#1d2027'; pr=lambda pts,w,k=.05: (lambda g: lambda P: np.maximum(g(-P[:,2],P[:,1]),np.abs(P[:,0])-w).astype(F)-F(0))(poly(lisse2(pts,1)))
    b1=off(pr([(-.40,-.15),(-.10,-.40),(.45,.10),(1.10,1.40),(1.95,2.45),(1.70,2.90),(1.20,2.75),(.35,1.75)],.30),.05); b2=off(pr([(1.90,2.85),(1.45,2.95),(-.10,2.05),(-1.50,1.10),(-1.55,.75),(-1.25,.70),(.40,1.50),(1.95,2.35)],.21),.05)
    f.part(b1,Y,PAINT,700,h=.04,B=2.4,centre=(0,1.3,-.8)); f.part(b2,Y,PAINT,600,h=.04,B=2.4,centre=(0,1.8,0))
    for y,z,r,w in ((0,0,.50,.46),(2.6,-1.6,.36,.42),(.92,1.42,.24,.32)): f.brut(tour([(r,-w),(r,w)],16,c=(0,y,z),M=rot(0,0,np.pi/2)),ME,METAL,sdf=cyl((0,y,z),w,r,.03,rot(0,0,np.pi/2))); [f.brut(tour([(r,.0),(r*.8,.05),(r*.4,.05),(r*.35,.12),(0,.12)],16,c=(s*w,y,z),M=rot(0,0,-np.pi/2*s)),ME,METAL) for s in (-1,1)]
    for a,b in (((0,.35,.42),(0,2.0,-.42)),((0,2.95,-1.2),(0,1.95,.55))): a,b=A(a),A(b); m=a+(b-a)*.55; f.brut(tube([tuple(a),tuple(m)],.13,9),NOI,MATTE); f.brut(tube([tuple(m),tuple(b)],.075,8),'#dfe4ea',METAL)
    go=off(pr([(-1.05,.95),(-1.60,1.05),(-2.05,.70),(-2.10,.05),(-1.75,-.25),(-1.45,-.10),(-1.75,.15),(-1.72,.55),(-1.5,.72),(-1.10,.70)],.72),.04); cote=un(*[(lambda s: lambda P: np.maximum(poly([(-1.10,.85),(-1.55,.98),(-1.98,.65),(-2.02,.05),(-1.70,-.18)])(-P[:,2],P[:,1]),np.abs(P[:,0]-s*.72)-.05).astype(F))(s) for s in (-1,1)],k=0); f.part(un(go,cote,k=.03),ME,METAL,800,h=.045,B=1.8,centre=(0,.4,1.6),teinte=lambda v,n,c: cl(c*(.75+.35*np.clip((v[:,1:2]+.2)/1.1,0,1))))
    for i in range(5): f.part(cone((-.60+i*.30,-.30,1.52),.17,.10,.035,.02,vers((0,-.65,-.75))),'#dfe4ea',METAL,60,h=.03,B=.7,centre=(-.6+i*.3,-.3,1.5))
    for i in range(4): f.brut(ruban(b1,fin([(.55+i*.26,.55+i*.42),(.30+i*.26,.95+i*.42)],.2),'x',1,.13,.012),NOI,MATTE); f.brut(ruban(b1,fin([(.55+i*.26,.55+i*.42),(.30+i*.26,.95+i*.42)],.2),'x',-1,.13,.012),NOI,MATTE)
    return fini(f,portee=2.)
def canon():
    """le canon à babeluttes, tout en cuivre, sur son affût rouge"""
    f=Figure('canon'); RG='#c8102e'; CU='#c98a2b'; OR_='#f1c55a'; a=.16; d=A((0,np.sin(a),-np.cos(a))); M=vers(d); C=(0,.50,-.0)
    f.brut(tour([(.0,0),(.42,0),(.44,.04),(.40,.10),(.34,.14),(.0,.15)],20),'#2a2f38',METAL,sdf=cyl((0,.07,0),.07,.42,.02)); [f.brut(tour([(.03,.12),(.03,.16),(0,.165)],6,c=(np.cos(t)*.38,-.03,np.sin(t)*.38)),OR_,METAL) for t in np.arange(8)*np.pi/4]
    for s in (-1,1): f.part(lambda P,s=s: (np.maximum(poly(lisse2([(-.30,.10),(.34,.10),(.22,.42),(.10,.64),(-.10,.64),(-.20,.42)],2))(-P[:,2],P[:,1]),np.abs(P[:,0]-s*.33)-.045)).astype(F)-F(.012),RG,PAINT,200,h=.022,B=.8,centre=(s*.33,.35,0)); f.brut(tour([(.10,.0),(.10,.04),(.05,.07),(0,.07)],12,c=(s*.38,.50,0),M=rot(0,0,-np.pi/2*s)),OR_,METAL)
    f.brut(tour([(.0,-.36),(.05,-.35),(.075,-.30),(.05,-.25),(.10,-.23),(.24,-.16),(.29,-.04),(.29,.10),(.275,.30),(.25,.60),(.225,.95),(.215,1.08),(.27,1.14),(.285,1.20),(.26,1.25),(.19,1.25),(.175,1.15),(.17,.85),(.0,.80)],26,c=C,M=M),CU,METAL,lambda v,n,c: cl(np.where((np.hypot(v[:,0:1],(v-A(C))@M[:,1:2]*0+((v-A(C))@M[:,2:3]))<.18)&(((v-A(C))@M[:,1:2])>.78),c*.12,c)),sdf=cap(C,tuple(A(C)+d*1.15),.27,.22))
    for t,r in ((-.02,.292),(.32,.275),(.70,.243)): f.brut(tour([(r,-.04),(r+.035,-.03),(r+.035,.03),(r,.04)],24,c=tuple(A(C)+d*t),M=M),OR_,METAL)
    f.brut(tube([(0,.76,.06),(.02,.86,.12),(-.02,.95,.10),(.01,1.02,.17)],.018,5,lisse=2),'#efe7d3',MATTE); f.part(sph((.01,1.03,.18),.035),'#ffb02e',GLOW,40,h=.012,B=.2,centre=(.01,1.03,.18))
    # la caisse de babeluttes
    c=box((0,.25,.56),(.28,.17,.18),.02); f.part(moins(c,box((0,.42,.56),(.245,.12,.145),.01),k=.01),'#b07f45',MATTE,160,h=.02,B=.7,centre=(0,.25,.56)); [f.part(box((0,y,.56),(.292,.018,.192),.01),'#7a5530',MATTE,44,B=.7,centre=(0,y,.56)) for y in (.16,.33)]
    for i in range(8): x,z=-.17+(i%3)*.17+.03*(i>5),.46+(i//3)*.10; f.part(un(box((x,.42+.05*(i>5),z),(.062,.045,.05),.025,rot(.3*i,i,.2)),k=0),('#f7f0dc','#b8722a','#2f74c4')[i%3],PAINT,60,h=.018,B=.3,centre=(x,.42,z))
    return fini(f,portee=.8)
def babelutte():
    f=Figure('babelutte'); f.part(box((0,0,0),(.215,.215,.33),.09),'#c98434',GLASS,260,h=.022,B=.7,centre=(0,0,0)); f.part(onde(box((0,0,0),(.228,.228,.30),.10),lambda x,y,z: .006*np.sin(z*60+x*8)),'#fbf4df',PAINT,500,h=.02,B=.7,centre=(0,0,0),teinte=lambda v,n,c: np.where(np.abs(np.abs(v[:,2:3])-.0)<.055,rgb('#2f74c4'),np.where(np.abs(np.abs(v[:,2:3])-.12)<.012,rgb('#2f74c4'),c)))
    for s in (-1,1): f.brut(nappe(lambda u,v,s=s: (np.cos(v*2*np.pi)*(.05+.23*u)*(1+.13*np.sin(v*2*np.pi*7)*u),np.sin(v*2*np.pi)*(.05+.23*u)*(1+.13*np.sin(v*2*np.pi*7)*u),s*(.30+.30*u+.03*np.sin(v*2*np.pi*7)*u)),4,29,.01),'#fbf4df',PAINT); f.brut(anneau((0,0,s*.315),.055,.02,rot(np.pi/2),seg=12,s2=5),'#e6d9b4',PAINT)
    return fini(f,portee=.5)
def digger():
    f=Auto('digger'); NOI='#1d2027'; [chenille(f,s*.68,.30,2.5,.52,.42,18,roues=5) for s in (-1,1)]
    f.brut(tour([(.42,.45),(.42,.62),(.0,.63)],16,c=(0,0,-1.4)),NOI,MATTE); t=coque([(.42,.66),(.38,1.0),(.52,1.32),(1.15,1.36),(2.15,1.30),(2.20,.66)],lambda z,y: .82,.10,2); f.part(t,Y,PAINT,800,h=.03,B=1.6,centre=(0,1,-1.3)); f.f=t
    f.peau(rond([(-.62,.78),(.62,.78),(.62,1.12),(-.62,1.12)],.05),'z',1,NOI,MATTE,.010,2); [f.trait([(-.55,.84+i*.07),(.55,.84+i*.07)],'z',1,ME,.02,.014) for i in range(4)]; [f.peau([(x,.70),(x+.1,.70),(x+.15,.78),(x+.05,.78)],'z',1,'#f4f4f0',MATTE,.012,1) for x in np.arange(-.75,.6,.2)]
    ca=coque([(1.18,1.25),(1.15,1.9),(1.25,2.20),(2.05,2.20),(2.20,1.9),(2.24,1.25)],lambda z,y: .38,.09,2); cab=lambda P: ca(P+A((.40,0,0))); f.part(cab,Y,PAINT,300,h=.03,B=1.2,centre=(-.4,1.75,-1.65)); f.vitre([(-.70,1.42),(-.10,1.42),(-.10,2.08),(-.70,2.08)],'z',1,.06,f=cab); f.vitre([(-.70,1.40),(-.10,1.40),(-.10,2.08),(-.70,2.08)],'z',-1,.06,f=cab); [f.vitre([(1.28,1.42),(2.10,1.42),(2.05,2.08),(1.30,2.08)],'x',s,.06,f=cab) for s in (-1,1)]
    f.brut(tour([(.09,2.19),(.09,2.24),(.075,2.34),(0,2.37)],10,c=(-.4,0,-1.6)),OR,GLOW); f.brut(tour([(.05,1.3),(.05,1.62),(.0,1.62)],8,c=(.45,0,-.75)),NOI,METAL)
    g=lambda pts,w: (lambda q: lambda P: np.maximum(q(-P[:,2],P[:,1]),np.abs(P[:,0]-.35)-w).astype(F)-F(.02))(poly(lisse2(pts,1)))
    f.part(g([(1.75,1.15),(2.0,1.1),(2.55,2.0),(3.15,2.50),(3.05,2.78),(2.70,2.72),(2.05,2.05)],.11),Y,PAINT,260,h=.03,B=1.8,centre=(.35,1.9,-2.4)); f.part(g([(2.82,2.75),(3.05,2.85),(3.55,2.0),(4.08,1.08),(3.92,.98),(3.35,1.8)],.085),Y,PAINT,220,h=.03,B=1.8,centre=(.35,1.9,-3.4))
    for a,b in (((.35,1.35,-2.15),(.35,2.05,-2.6)),((.35,2.62,-2.35),(.35,2.40,-3.35))): a,b=A(a),A(b); m=(a+b)/2; f.brut(tube([tuple(a),tuple(m)],.06,7),NOI,MATTE); f.brut(tube([tuple(m),tuple(b)],.035,6),'#dfe4ea',METAL)
    go=lambda P: np.maximum(poly([(3.80,1.10),(4.10,1.12),(4.32,.85),(4.25,.50),(3.95,.38),(3.62,.45),(3.70,.55),(4.0,.52),(4.12,.70),(4.05,.92),(3.82,.98)])(-P[:,2],P[:,1]),np.abs(P[:,0]-.35)-.36).astype(F)-F(.015); f.part(go,ME,METAL,240,h=.028,B=1.2,centre=(.35,.75,-4)); [f.part(cone((.08+i*.18,.42,-3.55),.07,.012,.035,.008,vers((0,.05,-1))),'#dfe4ea',METAL,24,h=.02,B=.3,centre=(.08+i*.18,.42,-3.55)) for i in range(4)]
    return fini(f)
# ---------- décor ----------
def feuillage(boules,seed=0,am=.10):
    B_=[(A(c),r) for c,r in boules]
    def f(P):
        d=np.full(len(P),1e9,F)
        for c,r in B_: e=n_((P-c)*A((1,1.08,1)))-r; h=np.clip(.5+.5*(e-d)/.18,0,1); d=e*(1-h)+d*h-.18*h*(1-h)
        x,y,z=P[:,0]+seed,P[:,1],P[:,2]; b=np.sin(x*3.7+1.3*np.sin(z*2.9))*np.sin(y*4.1+1.1*np.sin(x*3.1))*np.sin(z*3.9+1.2*np.sin(y*2.7)); return ((d-am*b*1.4)*.8).astype(F)
    return f
def feuilles(bas,haut,y0,y1): bas,haut=rgb(bas),rgb(haut); return lambda v,n,c: cl(bas+(haut-bas)*np.clip((v[:,1:2]-y0)/(y1-y0)*.65+.35*n[:,1:2],0,1)+.035*np.sin(v[:,0:1]*13)*np.sin(v[:,2:3]*12)*np.sin(v[:,1:2]*11))
def arbre():
    f=Figure('tree'); f.part(un(cap((0,-.05,0),(.05,1.5,0),.20,.13),cap((.05,1.4,0),(-.55,2.4,.15),.11,.06),cap((.05,1.4,0),(.62,2.45,.1),.10,.06),cap((.05,1.4,0),(.05,2.8,0),.11,.06),*[cap((np.cos(a)*.10,.12,np.sin(a)*.10),(np.cos(a)*.34,-.06,np.sin(a)*.34),.10,.04) for a in (0,2.1,4.2)],k=.08),'#6b4a30',MATTE,150,h=.05,B=2.,centre=(0,1.2,0)); f.part(feuillage([((0,3.15,0),1.30),((-.95,2.55,.25),.88),((.98,2.65,.2),.92),((.15,2.45,.90),.82),((-.1,2.6,-.85),.85),((.05,4.05,-.1),.90),((-.55,3.65,.35),.72)]),'#5fa94e',MATTE,620,h=.10,B=3.,centre=(0,3.1,0),teinte=feuilles('#33702f','#86c95e',1.6,4.8)); return fini(f,portee=2.5,force=.9)
def peuplier():
    f=Figure('poplar'); f.part(cap((0,-.05,0),(0,1.6,0),.17,.10),'#6b4a30',MATTE,50,h=.05,B=2.,centre=(0,.8,0)); f.part(feuillage([((0,1.9,0),.62),((.12,2.7,.1),.80),((-.1,3.6,.0),.84),((.08,4.6,-.05),.78),((-.04,5.6,.0),.66),((.02,6.5,0),.48),((0,7.25,0),.28)],3,.085),'#69a54a',MATTE,520,h=.11,B=4.5,centre=(0,4.4,0),teinte=feuilles('#3d7a34','#8cc65e',1.2,7.4)); return fini(f,portee=2.5,force=.8)
def sapin():
    f=Figure('fir'); f.part(cap((0,-.05,0),(0,1.0,0),.20,.15),'#5a3f2a',MATTE,40,h=.05,B=2.,centre=(0,.5,0))
    def g(P):
        r=np.hypot(P[:,0],P[:,2]); a=np.arctan2(P[:,0],P[:,2]); y=P[:,1]; d=np.full(len(P),1e9,F)
        for i in range(6):
            y0=.72+i*.80; H=1.55-i*.09; R=1.58-i*.235; br=np.cos(a*(9-i//2)+i*1.3); Rr=R*(1+.10*br); t=np.clip((y-y0)/H,0,1); rr=Rr*(1-t)**.85; e=np.maximum((r-rr)*.62,(y0+.16*(1-r/R)+.10*br*(r/R)-.12*(r/R)**2)-y); d=np.minimum(d,np.maximum(e,(y-y0-H)*.6))
        return (d*.85).astype(F)
    f.part(g,'#38784b',MATTE,900,h=.075,B=3.4,centre=(0,3.1,0),teinte=lambda v,n,c: cl(rgb('#1f4f33')+(rgb('#5a9f63')-rgb('#1f4f33'))*np.clip(np.hypot(v[:,0:1],v[:,2:3])/np.maximum(.25,1.6-.27*(v[:,1:2]-.7))*.75+.25*n[:,1:2],0,1))); return fini(f,portee=2.,force=.9)
def buisson():
    f=Figure('bush'); f.part(feuillage([((0,.42,0),.60),((.62,.34,.1),.44),((-.55,.30,.15),.40),((.15,.30,.42),.36)],1,.05),'#6cae52',MATTE,300,h=.06,B=1.6,centre=(0,.4,0),teinte=feuilles('#33702f','#83c65e',0,1.05)); return fini(f,portee=1.5,force=.9)
def ballot():
    f=Figure('hay'); r_=lambda P: np.hypot(P[:,1]-.85,P[:,2]); 
    def g(P): r=r_(P); a=np.arctan2(P[:,1]-.85,P[:,2]); sp=.022*np.sin(r*34-a); return (np.maximum(r-.85-.012*np.sin(a*31+P[:,0]*9)-.010*np.sin(P[:,0]*43),np.abs(P[:,0])-.65-sp)*.8-.0).astype(F)
    f.part(g,'#dfb547',MATTE,900,h=.035,B=1.2,centre=(0,.85,0),teinte=lambda v,n,c: cl(c*(1+.16*np.sin(np.hypot(v[:,1:2]-.85,v[:,2:3])*34-np.arctan2(v[:,1:2]-.85,v[:,2:3]))*(np.abs(n[:,0:1])>.6)+.07*np.sin(np.arctan2(v[:,1:2]-.85,v[:,2:3])*31+v[:,0:1]*20)))); [f.brut(anneau((x,.85,0),.862,.012,rot(0,0,np.pi/2),seg=20,s2=3),'#f4f1e8',MATTE) for x in (-.4,-.13,.13,.4)]
    for i in range(14): a=i*2.4; p=A((np.sin(i*1.7)*.6,.85+np.sin(a)*.86,np.cos(a)*.86)); f.brut(tube([tuple(p),tuple(p+A((.05*np.sin(i),np.sin(a)*.09,np.cos(a)*.09)))],.008,3),'#f0d06a',MATTE)
    return fini(f)
def P_(f,c,h,col,mat=MATTE,M=None,te=None):
    """boîte à arêtes vives, douze triangles"""
    c,h=A(c),A(h); M=np.eye(3,dtype=F) if M is None else M; Q=[]
    for i in range(3):
        for s in (-1,1): j,k=(i+1)%3,(i+2)%3; q=[]; [q.append([s if x==i else (a if x==j else b) for x in range(3)]) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))]; q=np.array(q,F); Q.append((q if s>0 else q[::-1])*h@M.T+c)
    m,t=quads(Q,[col]*6); f.brut(m,'#ffffff' if te is None else col,mat,(lambda v,n,c0: te(v,n,t(v,n,c0))) if te else t,sdf=box(tuple(c),tuple(h),.02,M))
def fenetre(f,x,y,z,w,h,dir_=(0,1),volet=None,fleurs=False,croix=True,cadre='#f7f3ea',lum='#ffdf9a',linteau=None):
    """fenêtre sur une façade : dir_ (dx, dz) = normale de la façade"""
    n=A((dir_[0],0,dir_[1])); t=A((dir_[1],0,-dir_[0])); M=np.stack([t,A((0,1,0)),n],1); C=A((x,y,z)); B_=lambda c,h_,col,mat=MATTE: P_(f,tuple(C+M@A(c)),h_,col,mat,M)
    B_((0,h/2,.02),(w/2+.09,h/2+.09,.05),cadre); B_((0,h/2,.05),(w/2,h/2,.04),lum,GLOW); 
    if croix: B_((0,h/2,.07),(.03,h/2,.035),cadre); B_((0,h*.62,.07),(w/2,.03,.035),cadre)
    B_((0,-.10,.10),(w/2+.16,.05,.13),'#d9d4c8')
    if linteau: B_((0,h+.17,.03),(w/2+.16,.09,.05),linteau)
    if volet: [B_((s*(w*.75+.14),h/2,.05),(w*.24,h/2+.05,.04),volet) for s in (-1,1)]
    if fleurs:
        B_((0,-.02,.20),(w/2,.10,.11),'#a5563a')
        for i in range(5): c=C+M@A(((i-2)*w*.22,.14,.22)); f.part(sph(tuple(c),.115),('#e8505b','#ff8fb0','#ffffff','#e8505b','#ffb02e')[i],MATTE,24,h=.05,B=.4,centre=tuple(c),ombre=False)
def briques(l,h,dz=.0,c2='#e9e2d4'):
    return None
def toit(f,w,h,d,y,col,deb=.25,rang=9,sens='x'):
    """toit à deux pans, rangs de tuiles ; faîte le long de x"""
    for s in (-1,1):
        L_=np.hypot(d/2+deb,h*(1+deb/(d/2)))
        for i in range(rang):
            u0,u1=i/rang,(i+1)/rang; p=lambda u,e,x: (x*(w/2+deb*.7),y+h*(1-u*(1+deb/(d/2)))+e,s*u*(d/2+deb)); a=.95+.10*((i*7)%3-1)
            Q=[[p(u0,.05,-1),p(u0,.05,1),p(u1,.11,1),p(u1,.11,-1)],[p(u1,.11,-1),p(u1,.11,1),p(u1,.0,1),p(u1,.0,-1)]]; m,_=quads(Q,[col]*2); v,t,n=m; out=A((0,.7,s)); fl=(n@out)<0; f.brut(orient(v,t,np.where(fl[:,None],-n,n)),col,MATTE,lambda v,n,c,a=a: cl(c*a))
    f.sdf.append((lambda P: ((np.abs(P[:,2])*h/(d/2)+P[:,1]-y-h)*.7).astype(F),A((-w,y-1,-d)),A((w,y+h+1,d))))
def pignon(f,w,d,y,h,col,mat=PAINT):
    for s in (-1,1): 
        x=s*w/2; Q=[[(x,y,-d/2),(x,y,d/2),(x,y+h,0),(x,y+h,0)]]; m,_=quads(Q,[col]); v,t,n=m; n=np.tile(A((s,0,0)),(4,1)); f.brut(orient(v,t[:1],n),col,mat)
def cheminee(f,x,y,z,h=1.4,c='#a34a34'):
    P_(f,(x,y+h/2,z),(.34,h/2,.34),c); P_(f,(x,y+h+.06,z),(.42,.07,.42),'#d9d4c8'); [f.brut(tour([(.10,0),(.12,.30),(.08,.30),(.0,.2)],8,c=(x+dx,y+h+.12,z)),'#c9643f',MATTE) for dx in (-.15,.15)]
def assises(f,w,d,y0,y1,col='#ffffff',n=6,x=0,z=0):
    """rangs de briques suggérés : joints clairs en léger relief"""
    for i in range(n): P_(f,(x,y0+(y1-y0)*(i+.5)/n,z),(w/2+.012,.022,d/2+.012),col,PAINT,None,lambda v,n_,c: cl(c*.86))
def maison():
    """maison flamande à pignons à gradins"""
    f=Figure('house'); P_(f,(0,2.3,0),(3.2,2.3,2.8),'#ffffff',PAINT); assises(f,6.4,5.6,.4,4.4,n=9)
    for s in (-1,1):
        for i in range(6): hw=2.8-i*.47; P_(f,(s*3.05,4.6+i*.52+.26,0),(.17,.26,hw),'#ffffff',PAINT); [P_(f,(s*3.05,4.6+i*.52+.55,q*(hw-.18)),(.22,.05,.24),'#f4f1e8') for q in (-1,1)]
        P_(f,(s*3.05,7.95,0),(.17,.30,.25),'#ffffff',PAINT); P_(f,(s*3.05,8.28,0),(.23,.06,.32),'#f4f1e8')
    toit(f,5.9,2.75,5.7,4.55,'#5a5f6b',.10,9); cheminee(f,1.5,6.2,.9)
    for s in (-1,1):
        for x in (-2.05,2.05): fenetre(f,x,1.0,s*2.80,1.0,1.25,(0,s),'#2f5f4a' if s>0 else None,linteau='#f4f1e8')
        for x in (-2.05,0,2.05): fenetre(f,x,3.0,s*2.80,.95,1.15,(0,s),'#2f5f4a' if s>0 else None,fleurs=s>0,linteau='#f4f1e8')
        for z in (-1.35,1.35): fenetre(f,s*3.2,2.85,z,.95,1.2,(s,0),linteau='#f4f1e8')
        fenetre(f,s*3.2,5.15,0,.80,1.05,(s,0),linteau='#f4f1e8')
    P_(f,(0,1.1,2.83),(.68,1.12,.06),'#f4f1e8'); P_(f,(0,1.02,2.88),(.52,1.0,.05),'#2f5f4a'); P_(f,(0,1.62,2.92),(.34,.24,.03),'#ffdf9a',GLOW); f.part(sph((.36,1.0,2.96),.05),'#f1c55a',METAL,24,h=.025,B=.2,centre=(.36,1.0,2.96)); P_(f,(0,.07,3.15),(.85,.08,.35),'#a9a69e'); P_(f,(0,.14,0),(3.27,.16,2.87),'#8d8a86'); f.brut(tour([(.0,0),(.22,0),(.30,.42),(.0,.42)],10,c=(1.05,0,3.1)),'#a5563a',MATTE); f.part(ell((1.05,.62,3.1),(.34,.36,.34)),'#5fa94e',MATTE,60,h=.07,B=.8,centre=(1.05,.6,3.1)); return fini(f,portee=2.5,sol=0.,force=.9)
def ardenne():
    """maison ardennaise : pierre, colombages et ardoises"""
    f=Figure('house2'); P_(f,(0,1.15,0),(3.3,1.2,2.8),'#a39a8c'); P_(f,(0,3.4,0),(3.2,1.1,2.7),'#f6efdf'); rnd=np.random.default_rng(4); BO='#5b4030'
    for i in range(80):
        q=i%4; u=rnd.uniform(-1,1); y=rnd.uniform(.25,2.1); w,h=rnd.uniform(.18,.38),rnd.uniform(.09,.16); c=('#8f877b','#b8afa0','#7d766c','#c4b9a6')[i%4]
        if q<2: P_(f,(u*3.0,y,(-1,1)[q]*2.80),(w,h,.03),c)
        else: P_(f,((-1,1)[q-2]*3.30,y,u*2.45),(.03,h,w),c)
    for s in (-1,1):
        for y in (2.36,4.42): P_(f,(0,y,s*2.72),(3.26,.10,.05),BO); P_(f,(s*3.22,y,0),(.05,.10,2.76),BO)
        for x in (-3.12,-1.05,1.05,3.12): P_(f,(x,3.4,s*2.72),(.09,1.0,.05),BO)
        for x,q in ((-2.08,1),(2.08,-1)): P_(f,(x,2.72,s*2.72),(1.0,.07,.045),BO,M=rot(0,0,q*.30))
        for z in (-2.6,0,2.6): P_(f,(s*3.22,3.4,z),(.05,1.0,.09),BO)
        for y in (5.3,6.2): P_(f,(s*3.22,y,0),(.05,.08,2.7*(1-(y-4.5)/3.1)),BO)
        P_(f,(s*3.22,5.9,0),(.05,1.45,.09),BO)
        for x in (-2.08,0,2.08): fenetre(f,x,3.0,s*2.70,.85,1.0,(0,s),fleurs=s>0,cadre='#ffffff')
        for x in (-2.0,2.0): fenetre(f,x,.80,s*2.80,1.0,1.05,(0,s),'#a5342f' if s>0 else None,linteau='#8a8276')
        fenetre(f,s*3.2,2.9,1.3,.85,1.0,(s,0)); fenetre(f,s*3.2,2.9,-1.3,.85,1.0,(s,0))
    pignon(f,6.4,5.4,4.45,3.0,'#f6efdf',MATTE); toit(f,6.4,3.1,5.4,4.5,'#4a505e',.45,10); cheminee(f,-1.7,6.3,-.6,1.7,'#9b9284')
    P_(f,(0,1.02,2.86),(.60,1.02,.06),BO); [P_(f,(x,1.0,2.93),(.02,.95,.02),'#3f2b20') for x in (-.28,0,.28)]; P_(f,(0,.07,3.2),(.85,.08,.38),'#a9a69e'); P_(f,(0,2.32,3.15),(1.0,.05,.42),'#4a505e',M=rot(.25))
    for i in range(9): f.brut(tour([(.0,-.14),(.13,-.14),(.13,.14),(.0,.14)],7,c=(2.0+(i%3)*.28-.14*(i//3%2),.14+(i//3)*.24,3.0),M=vers((0,0,1))),'#b98a55',MATTE)
    return fini(f,portee=2.5,sol=0.,force=.9)
def ferme():
    """longère hesbignonne : blanchie à la chaux, tuiles orange, porte de grange"""
    f=Figure('house3'); P_(f,(0,1.75,0),(3.4,1.75,2.7),'#ffffff',PAINT); P_(f,(0,.28,0),(3.44,.30,2.74),'#3a3f49'); assises(f,6.8,5.4,.8,3.4,n=6); pignon(f,6.8,5.4,3.48,3.2,'#ffffff'); toit(f,6.8,3.3,5.4,3.5,'#c8623c',.40,11); cheminee(f,1.9,5.3,.7,1.5)
    for s in (-1,1):
        for x in ((-2.4,-.9) if s>0 else (-2.3,0,2.3)): fenetre(f,x,1.15,s*2.70,1.0,1.2,(0,s),'#3f7fae' if s>0 else None,fleurs=s>0 and x<-2,linteau='#c9795a')
        fenetre(f,s*3.4,1.15,1.1,.95,1.2,(s,0),linteau='#c9795a'); fenetre(f,s*3.4,1.15,-1.1,.95,1.2,(s,0),linteau='#c9795a'); fenetre(f,s*3.4,4.0,0,.75,.95,(s,0),linteau='#c9795a')
        # lucarnes
        x=-1.4; P_(f,(x,5.05,s*1.78),(.62,.62,.62),'#ffffff',PAINT); fenetre(f,x,4.72,s*2.40,.75,.75,(0,s)); [P_(f,(x+q*.36,5.86,s*1.85),(.46,.05,.80),'#c8623c',M=rot(0,0,-q*.62)) for q in (-1,1)]
    BO='#3f7fae'; P_(f,(1.9,1.35,2.73),(1.02,1.38,.05),'#c9795a'); P_(f,(1.9,1.25,2.79),(.88,1.25,.05),BO); [P_(f,(1.9,y,2.86),(.86,.07,.03),'#ffffff') for y in (.35,1.25,2.2)]; [P_(f,(1.9+q*.44,1.27,2.86),(.52,.055,.025),'#ffffff',M=rot(0,0,q*1.0)) for q in (-1,1)]; P_(f,(1.9,1.27,2.86),(.025,1.25,.035),'#2b5f86')
    P_(f,(.32,1.02,2.74),(.50,1.05,.05),'#c9795a'); P_(f,(.32,.98,2.79),(.40,.96,.05),BO); P_(f,(.32,1.5,2.84),(.26,.24,.025),'#ffdf9a',GLOW); f.brut(tour([(.30,0),(.36,.35),(.30,.72),(.26,.70),(.0,.62)],12,c=(3.0,0,3.2)),'#8a5a30',MATTE); [f.brut(anneau((3.0,y,3.2),.35,.02,None,seg=14,s2=4),'#5b616b',METAL) for y in (.2,.5)]
    return fini(f,portee=2.5,sol=0.,force=.9)
def fritkot():
    """le fritkot : cabane rouge, comptoir éclairé, frituriste, ardoise et cornet géant"""
    f=Auto('frit'); RG='#d9352b'; BC='#f7f3ea'
    c=box((0,1.62,0),(2.3,1.30,1.30),.12); f.part(moins(c,box((0,2.02,1.0),(1.75,.60,.95),.05),k=.02),RG,PAINT,900,h=.05,B=2.9,centre=(0,1.6,0),teinte=lambda v,n,c0: np.where((np.abs(v[:,0:1])<1.77)&(np.abs(v[:,1:2]-2.02)<.62)&(v[:,2:3]<1.22)&(v[:,2:3]>.0),np.array([1.,.88,.62],F),c0)); f.f=c; P_(f,(0,.17,0),(2.36,.18,1.36),'#6a6f7a'); P_(f,(0,2.0,.10),(1.72,.56,.04),'#ffe9b0',GLOW)
    for i in range(12):
        if i%2: x=-2.2+i*.4; P_(f,(x,.86,1.315),(.20,.45,.012),BC)
    [f.trait([(z,.42),(z,2.75)],'x',s,'#b02820',.03,.008,MATTE,pas=3) for s in (-1,1) for z in (-1.0,-.5,0,.5,1.0)]
    P_(f,(0,1.38,1.52),(1.86,.05,.30),'#b07f45'); P_(f,(0,1.38,1.83),(1.88,.065,.02),'#dfe4ea',METAL)
    perso(f,(-.75,.95,.55),(-.75,1.50,.57),(-.75,1.92,.60),.20,.15,[],[((-1.0,1.55,.6),(-1.15,1.40,.85),(-.95,1.50,1.15)),((-.5,1.55,.6),(-.35,1.42,.85),(-.45,1.55,1.18))],peau='#efbb94',haut='#ffffff',bas='#ffffff',cheveux='#5a3a22',bouche='rire',q=.8,g=1.35,gb=1.2); f.part(un(cap((-.75,2.08,.57),(-.75,2.13,.57),.175,.18),box((-.75,2.08,.57),(.19,.06,.17),.05),k=.02),'#ffffff',MATTE,120,h=.03,B=.6,centre=(-.75,2.1,.57)); cornet(f,(-.42,1.43,1.32),.28,.12,9,rayures=2,nf=9)
    P_(f,(.55,1.55,.70),(.42,.14,.28),'#dfe4ea',METAL); [P_(f,(.55+dx,1.71,.72),(.16,.02,.20),'#ffb81f',GLOW) for dx in (-.2,.2)]
    for i,cc in enumerate(('#d9282e','#ffd23f','#f7f3ea','#c98a2b')): f.brut(tour([(.0,1.43),(.07,1.43),(.072,1.64),(.045,1.70),(.015,1.72),(.01,1.80),(0,1.80)],8,c=(1.15+i*.17,0,1.5)),cc,MATTE)
    store(f,-2.05,2.05,2.72,1.28,.95,.32,11,RG if 0 else '#ffd02e',BC); [f.brut(tube([(s*1.98,2.0,1.3),(s*1.98,2.42,2.18)],.03,5),'#dfe4ea',METAL) for s in (-1,1)]
    P_(f,(0,2.98,0),(2.42,.06,1.42),BC); en=box((-1.25,3.28,1.30),(.95,.24,.06),.04); f.part(en,BC,MATTE,60,h=.03,B=1.4,centre=(-1.25,3.28,1.3)); mot(f,'FRITES',-1.25,3.12,.33,'z',1,RG,g=en,gras=.2)
    for i in range(9): f.part(sph((-2.12+i*.217,3.57 if 0 else 3.55,1.34),.045),'#ffe9b0',GLOW,24,h=.022,B=.2,centre=(-2.12+i*.217,3.55,1.34),ombre=False)
    f.part(cyl((.85,3.08,0),.08,.42,.04),RG,MATTE,80,h=.04,B=1.,centre=(.85,3.08,0)); cornet(f,(.85,3.08,0),1.75,.85,22,nf=30)
    # ardoise, table mange-debout, poubelle, drapeau
    for s in (-1,1): P_(f,(-2.75,.48,1.75+s*.16),(.34,.50,.02),'#8a5a30',M=rot(-s*.28)); P_(f,(-2.75,.50,1.75+s*.185),(.28,.42,.02),'#23302b',M=rot(-s*.28))
    [P_(f,(-2.75+dx,.72-i*.16,1.905+i*.045),(w,.02,.012),'#f4f4f0',M=rot(-.28)) for i,(w,dx) in enumerate(((.20,0),(.15,-.04),(.18,-.01)))]
    f.brut(tour([(.0,0),(.28,0),(.28,.04),(.05,.07),(.05,1.05),(.45,1.08),(.46,1.13),(0,1.13)],16,c=(2.75,0,2.1)),'#dfe4ea',METAL); cornet(f,(2.65,1.13,2.05),.28,.12,8,rayures=2,nf=8); f.brut(tour([(.0,0),(.26,0),(.30,.70),(.31,.74),(.24,.80),(.0,.82)],12,c=(-2.02+4.9,0,.9)),'#3f7f55',MATTE)
    f.brut(tube([(2.1,2.9,-1.0),(2.1,4.7,-1.0)],.03,5),'#dfe4ea',METAL)
    for i,cc in enumerate(('#1d2027','#ffd21f','#e02b34')): f.brut(nappe(lambda u,v,i=i: (2.1+(i+u)*.32,4.68-.62*v-.03*np.sin((i+u)*2.2),-1.0+.09*np.sin((i+u)*2.4)),4,2,.02),cc,MATTE)
    return fini(f,portee=1.8,force=.9)
def moulin():
    f=Figure('windmill'); BR='#b0603e'; rang=26; R=lambda y: 2.5-.80*(y/7.4)**.8; Q=[];C_=[]; rnd=np.random.default_rng(1)
    for i in range(13):
        y0,y1=i*7.4/13,(i+1)*7.4/13
        for j in range(rang): a0,a1=[(j+k+.5*(i%2))/rang*2*np.pi for k in (0,1)]; p=lambda y,a: (np.cos(a)*R(y),y,np.sin(a)*R(y)); Q.append([p(y0,a0),p(y1,a0),p(y1,a1),p(y0,a1)]); C_.append(('#b0603e','#a85836','#ba6b48','#9e5133')[rnd.integers(4)])
    m,t=quads(Q,C_); v,ti,n=m; n=v*A((1,0,1)); n=n/n_(n)[:,None]; n[:,1]=.18; f.brut(orient(v,ti,n),'#ffffff',MATTE,t,sdf=cone((0,3.7,0),3.7,2.5,1.7,.05))
    f.brut(tour([(2.2,2.42),(3.05,2.55),(3.08,2.75),(2.0,2.76)],24),'#8a5a30',MATTE,sdf=cyl((0,2.65,0),.12,3.05,.03)); f.brut(anneau((0,3.55,0),2.98,.045,None,seg=24,s2=4),'#f4efe2',MATTE)
    for i in range(16): a=i*np.pi/8; f.brut(tube([(np.cos(a)*2.98,2.7,np.sin(a)*2.98),(np.cos(a)*2.98,3.55,np.sin(a)*2.98)],.035,4),'#f4efe2',MATTE); f.brut(tube([(np.cos(a)*2.9,2.55,np.sin(a)*2.9),(np.cos(a)*2.36,1.75,np.sin(a)*2.36)],.06,4),'#6b4a30',MATTE)
    f.brut(tour([(1.98,7.25),(2.02,7.40),(1.95,7.55),(1.88,8.05),(1.55,8.65),(1.0,9.10),(.40,9.32),(.0,9.38)],22,vif=.9),'#4a4440',MATTE,lambda v,n,c: cl(c*(1+.18*np.sin(np.arctan2(v[:,0:1],v[:,2:3])*22))),sdf=ell((0,7.6,0),(1.9,1.75,1.9))); f.brut(tour([(2.02,7.30),(2.08,7.42),(1.98,7.50)],22),'#f4efe2',MATTE); f.brut(tour([(.24,-.3),(.24,.75),(.14,.85),(0,.86)],12,c=(0,7.45,1.6),M=vers((0,0,1))),'#6b4a30',MATTE)
    P_(f,(0,1.05,2.36),(.62,1.08,.10),'#f4efe2'); P_(f,(0,1.0,2.44),(.48,.95,.06),'#2f5f4a')
    for y,a in ((4.3,.42),(4.3,-.42),(6.0,0),(4.3,2.2),(4.3,-2.2),(1.2,1.4),(1.2,-1.4)): d=(np.sin(a),np.cos(a)); fenetre(f,d[0]*(R(y)-.03),y,d[1]*(R(y)-.03),.55,.75,d)
    return fini(f,portee=2.5,sol=0.,force=.9)
def ailes():
    f=Figure('sails')
    for i in range(4):
        a=i*np.pi/2+.3; M=rot(0,0,a); g=lambda p: tuple(M@A(p)); f.brut(tube([g((0,.0,0)),g((0,6.4,0))],[.11,.055],5),'#6b5338',MATTE)
        for k in range(12): y=1.05+k*.45; f.brut(tube([g((-.18,y,.02)),g((1.20,y,.05))],.025,3,bouts=False),'#8a6a48',MATTE)
        for x in (.60,1.20): f.brut(tube([g((x,1.0,.05)),g((x,6.05,.05))],.025,3,bouts=False),'#8a6a48',MATTE)
        f.brut(bouge(nappe(lambda u,v: (.06+1.12*u,1.05+4.95*v,.09+.09*np.sin(np.pi*u)*np.sin(np.pi*v)),4,5,.0),(0,0,0),M),'#f4efe2',MATTE)
    f.brut(tour([(.0,-.1),(.30,-.1),(.30,.12),(.18,.24),(0,.26)],12,M=vers((0,0,1))),'#6b4a30',MATTE); return fini(f,portee=1.5,force=.6)
FAB=dict(praline=praline,speculoos=speculoos,pistolet=pistolet,gaufre=gaufre,croissant=croissant,bretzel=bretzel,cub=cub,frite=frite,roue=roue,jerrycan=jerrycan,stroopwafel=stroopwafel,boar=sanglier,cow=vache,hen=poule,boss=boss,bossarm=bossarm,canon=canon,babelutte=babelutte,digger=digger,tree=arbre,poplar=peuplier,fir=sapin,bush=buisson,hay=ballot,house=maison,house2=ardenne,house3=ferme,frit=fritkot,windmill=moulin,sails=ailes)
