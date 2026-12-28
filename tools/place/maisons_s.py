"""Côté sud-ouest (12 à 8 : Mont Thabor, Rose, Arbre d'Or, Cygne, Étoile), côté nord-est à gauche de la Maison du Roi (39 à 34), et la Maison des Ducs de Brabant."""
from maisons_no import *
def thabor(m):
    T='#c5bba8'; f=Facade(m,None,T,graine=12); W=5.0; X=[(.75,1.68),(2.05,3.0),(3.62,4.55)]; P=[.32,1.85,3.3,4.75]; c=2.55
    f.vitrine(.3,1.9,.25,2.95,bois='#4a3428'); f.porte(2.1,3.0,.1,2.95,imposte=.6,verre=True,bois='#6a3a24'); f.vitrine(3.2,4.7,.25,2.95,bois='#4a3428'); m.box(.1,W-.1,3.02,3.3,.0,.16,BOIS,'#2c2a28','alrhb'); f.corniche(3.38,0,W,corn(.34,.30))
    for i,(a,b) in enumerate(X):
        f.fen(a,b,4.72,7.2,.62,1,2,(3,4),appui=False); f.fen(a,b,8.65,10.3,.55,1,2,(3,4),appui=False)
        if i!=1: f.balustrade(a-.05,b+.05,3.85,4.6,.02,.17,'balustre_or'); m.inst('feston',(a+b)/2,7.6,.02,s_=(1.0,1.3,1.1))
        else: m.inst('cartouche',(a+b)/2,3.82,.02,s_=(1.1,.95,1.2)); f.balustrade(a-.02,b+.02,7.55,8.35,.02,.17,'balustre_or')
    for x in P: f.pilastre(x,.42,3.72,7.4,.10,base=.0,chap=None); f.boite_moul(x,.42,4.58,.22,.10,0,[(0,0),(.05,0),(.05,.1),(.02,.18),(0,.22)],OR,ORJ); f.pilastre(x,.42,7.4,10.55,.10,chap='cor',ch=.62)
    f.corniche(7.36,0,W,band(.12,.08)); f.corniche(10.62,0,W,band(.24,.12)); f.corniche(11.15,0,W,corn(.36,.32))
    for s in (-1,1): f.fen(c+s*1.15-.24,c+s*1.15+.24,11.75,12.45,0,0,2,2)
    f.fen(c-.42,c+.42,11.7,13.1,0,0,3,4,ap=1,cham=.14); f.corniche(12.62,0,1.95,band(.12,.10)); f.corniche(12.62,3.15,W,band(.12,.10)); L=courbe([(.12,12.75),('b',(.15,13.5),(.9,13.0),(1.3,14.0)),(1.45,14.3),(1.5,14.95),('b',(1.55,15.7),(2.0,16.05),(c,16.08))]); f.sil=union(rect(0,W,0,12.7),poly(np.r_[[(.12,12.5)],L,miroir(L,c)[1:],[(2*c-.12,12.5)]])); f.pignon(L,0); f.pignon(miroir(L,c),0); f.disq(c,14.5,.23,cham=.13); f.corniche(15.1,1.4,W-1.3,band(.14,.14))
    for s in (-1,1): volute(f,c+s*2.1,12.98,.24,-s,.08); m.inst('feston',c+s*.75,13.7,.04,s_=(.95,1.1,1.1),rz=s*.45); m.box(c+s*1.45-.16,c+s*1.45+.16,13.9,14.3,-.3,.06,PIERRE,T,'avlrh'); m.inst('urne',c+s*1.45,14.3,-.1,s_=.6,col='#a59c8a')
    m.box(c-.28,c+.28,16.0,16.25,-.3,.1,PIERRE,T,'avlrh'); m.inst('urne',c,16.25,-.1,s_=1.15,col='#6f7a80'); f.fini(); toit(m,.25,W-.25,12.5,15.8,-.4,-11,TUILE,'#94503a',tm='#d8d0be'); m.quad((0,0,0),(0,0,-11),(0,12.5,-11),(0,12.5,0),ENDUIT,'#cfc8ba'); cheminee(m,W-.3,-2.5,12.8,16.0,.6); store(m,.1,W-.1,2.95,.5,.8,.18,'#3b3230','#3b3230','#2c2a28'); return W
def rose(m):
    T='#c9bfab'; f=Facade(m,None,T,graine=11); W=5.9; X=[(.62,1.8),(2.4,3.58),(4.2,5.38)]; P=[.28,2.1,3.88,5.65]; c=3.0
    f.porte(.7,1.9,.1,2.6,bois='#7a4326'); f.vitrine(2.2,3.7,.25,2.6,bois='#4a3428'); f.vitrine(4.05,5.5,.25,2.6,bois='#4a3428'); 
    for a,b in X: f.fen(a-.05,b+.1,2.92,3.68,0,2,2,2,appui=False); f.fen(a,b,5.1,7.95,.62,1,3,(3,5),appui=False); f.fen(a,b,9.12,11.3,.55,1,3,(3,4),appui=False); m.inst('feston',(a+b)/2,11.38,.02,s_=(1.15,.95,1.1))
    f.balustrade(X[0][0]-.05,X[0][1]+.05,4.18,4.95,.02,.18,'balustre_or'); f.balustrade(X[2][0]-.05,X[2][1]+.05,4.18,4.95,.02,.18,'balustre_or'); m.inst('cartouche',3.0,4.15,.02,s_=(1.25,1.0,1.2)); store(m,.4,5.5,2.85,.35,.7,.12,'#8e3b36','#8e3b36','#8e3b36')
    for x in P: f.pilastre(x,.44,4.1,8.2,.10,base=0,chap='dor',ch=.2); f.pilastre(x,.44,8.98,11.75,.10,base=0,chap='dor',ch=.3); m.box(x-.22,x+.22,0,3.9,0,.12,PIERRE,T,'alr')
    f.corniche(3.78,0,W,corn(.34,.30)); f.corniche(8.2,0,W,band(.18,.12)); f.corniche(8.6,0,W,corn(.36,.32)); f.corniche(11.75,0,W,band(.16,.12)); f.corniche(12.1,0,W,corn(.44,.36))
    L=courbe([(.14,12.6),(.14,13.8),('b',(.5,14.5),(1.25,14.0),(1.55,14.7)),(1.6,15.9)]); f.sil=union(rect(0,W,0,12.7),poly(np.r_[[(.14,12.4)],L,miroir(L,c),[(2*c-.14,12.4)]])); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.44,c+.44,12.62,14.45,0,0,3,6,ap=.5,cham=.13)
    for s in (-1,1):
        f.fen(c+s*1.95-.3,c+s*1.95+.3,12.62,13.65,0,0,2,4,ap=1,cham=.12); f.pilastre(c+s*.95,.30,12.55,15.9,.10,chap='dor',ch=.36); volute(f,c+s*2.45,13.95,.34,-s,.10); x=c+s*2.6; m.box(x-.2,x+.2,14.2,14.6,-.3,.06,PIERRE,T,'avlrh'); m.inst('candelabre',x,14.6,-.12,s_=(1.1,1.0,1.1)); volute(f,c+s*1.35,16.95,.42,s,.14); m.inst('chute',c+s*1.72,16.75,-.02,s_=(.7,.62,1.2),rz=-s*.4)
    f.corniche(15.85,c-1.6,c+1.6,corn(.30,.28)); H=surbaisse(c-1.45,c+1.45,16.15,.78,10); m.relief(poly(np.r_[H]),-.35,.0,PIERRE,T,dos=True); f.pignon(H,0,prof=[(.15,-.35),(.15,.24),(.09,.28),(.02,.12),(0,0)]); m.tour([(.95,16.8),(.62,17.1),(.45,17.6),(.52,17.75),(.62,17.85),(.62,18.05),(0,18.05)],x=c,z=-.15,n=4,facettes=True,phase=pi/4,mat=PIERRE,col=T); m.inst('urne',c,18.05,-.15,s_=1.1,col='#8f9493')
    f.fini(); toit(m,.3,W-.3,12.4,16.6,-.4,-12,TUILE,'#94503a',tm='#8c4c3a'); return W
def arbredor(m):
    T='#cdc0a3'; f=Facade(m,None,T,graine=10); W=8.1; X=[(1.28,2.45),(3.5,4.9),(5.85,7.05)]; P=[.7,2.95,5.42,7.55]; c=4.15
    f.fen(1.25,2.42,.65,4.5,0,1,5,12,ap=1,cham=.10,typ=.25); f.fen(5.88,7.05,.65,4.5,0,1,5,12,ap=1,cham=.10,typ=.25); f.porte(3.45,4.85,.45,4.5,imposte=1.15,bois='#7a3b26',pan=(2,3)); m.box(3.2,5.1,0,.22,0,.95,BLEUE,MEN,'alrh'); m.box(3.3,5.0,.22,.45,0,.6,BLEUE,MEN,'alrh')
    for x in P:
        for k in range(8): m.tour([(.36 if k%2 else .32,.3+.52*k),(.36 if k%2 else .32,.82+.52*k)],x=x,z=.02,n=12,a0=-pi/2,a1=pi/2,mat=PIERRE,col=T)
        m.box(x-.42,x+.42,0,.3,0,.46,PIERRE,T,'alrh'); f.boite_moul(x,.76,4.46,.32,.40,0,[(0,0),(.02,.06),(.05,.16),(.06,.18),(.06,.32),(0,.32)],PIERRE,T)
        m.box(x-.40,x+.40,6.15,6.4,0,.52,PIERRE,T,'alrh'); m.box(x-.34,x+.34,6.4,7.75,0,.46,PIERRE,T,'alr'); f.boite_moul(x,.68,7.7,.22,.46,0,[(0,0),(.06,.08),(.08,.14),(.08,.22),(0,.22)],PIERRE,T); m.tour([(.31,7.9),(.31,8.0),(.27,8.1),(.27,9.7),(.265,9.75),(.235,13.0)],x=x,z=.20,n=16,mat=PIERRE,col=T); m.inst('chute',x,8.1,.40,s_=(1.9,1.65,1.4)); m.inst('chute',x-.17,8.1,.33,s_=(1.4,1.65,1.4)); m.inst('chute',x+.17,8.1,.33,s_=(1.4,1.65,1.4)); m.inst('chap_cor',x,12.92,-.03,s_=(.60,.82,.62))
    f.corniche(4.78,0,W,band(.16,.40)); m.box(0,W,4.95,5.6,0,.36,PIERRE,T,'alr'); [m.box(q+.07*k,q+.04+.07*k,5.02,5.45,.36,.40,OR,ORJ,'alrb',grain=9) for q in np.linspace(.4,W-.6,9) for k in range(3)]; f.corniche(5.6,0,W,corn(.52,.62)); m.box(0,W,6.12,6.16,0,.6,PIERRE,T,'h')
    for i,(a,b) in enumerate(X): f.fen(a,b,6.2,9.62,.64,1,2 if i!=1 else 3,(3,5),appui=False); f.fen(a,b,10.95,13.25,.6,1,2 if i!=1 else 3,(2,3),appui=False); m.inst('relief%d'%(i+1),(a+b)/2,9.92,.0,s_=((b-a)*1.02,1.55,1.8),col='#bfb298')
    f.corniche(13.72,0,W,band(.2,.30)); m.box(0,W,13.92,14.62,0,.22,PIERRE,T,'alr'); lettres(m,'MAISON DES',.35,14.08,.22,.36,2.35); lettres(m,'BRASSEVRS',W-2.75,14.08,.22,.36,2.35); [m.inst('tete',x,14.02,.22,s_=(.34,.46,.4),col='#d9b04a') for x in np.linspace(3.1,5.1,5)]; f.denticules(14.66,.16,0,W,.22,.12,.2); f.corniche(14.84,-.08,W+.08,corn(.36,.62))
    H=surbaisse(-.2,W+.2,15.2,2.15,18); m.plaque(poly(H),.12,PIERRE,T); f.pignon(H,0,prof=[(.30,-.35),(.30,.66),(.20,.70),(.10,.52),(.04,.30),(0,.18),(0,.12)]); m.relief(rect(c-1.5,c+1.5,15.35,16.75),.12,.20,PIERRE,T,.03); [lettres(m,t,c-1.35+.06*k,16.42-.24*k,.20,.15,2.7-.12*k,e=.10) for k,t in enumerate(('CAROLO ALEXANDRO','LOTHARINGIAE DVCI','BELGII GVBERNATORI','PRAETORIO MAXIMO'))]
    for s in (-1,1): m.inst('lion',c+s*2.35,15.3,.16,s_=(-s*1.75,1.85,1.5),col='#b7ab95')
    # socle et cavalier
    for s in (-1,1): m.box(c+s*1.95-.75,c+s*1.95+.75,16.4,18.55,-1.3,-.1,PIERRE,T,'avlr'); f.corniche(18.4,c+s*1.95-.75,c+s*1.95+.75,corn(.26,.2),z=-.1,fond=1.1); m.box(c+s*1.95-.8,c+s*1.95+.8,18.6,18.68,-1.3,.1,PIERRE,T,'h'); m.inst('dauphin',c+s*3.35,16.35,-.3,s_=(-s*1.9,2.5,1.8),col='#7f7e78'); q=courbe([(c+s*2.6,18.7),('b',(c+s*2.5,19.6),(c+s*1.75,19.0),(c+s*1.55,20.4)),('b',(c+s*1.45,21.2),(c+s*1.2,21.0),(c+s*1.05,20.7))]); m.relief(sg.LineString(q).buffer(.24).union(poly(np.r_[q,[(c+s*1.05,18.6)]])),-.85,-.35,PIERRE,'#8c8a82',.05,dos=True); [volute(f,a,b,r,s if k else -s,-.25,col='#8c8a82') for k,(a,b,r) in enumerate(((c+s*2.45,19.0,.32),(c+s*1.42,20.55,.26)))]; lettres(m,'ANNO' if s<0 else 'XVI IIC',c+s*3.35-.45,16.05,.02,.30,.9) if s<0 else [chiffre(m,ch,c+2.95+.22*i,16.05,.02,.32) for i,ch in enumerate('1698')]
    m.tour([(1.75,16.9),(1.75,17.45),(1.55,17.6),(1.30,18.1),(1.22,18.3),(1.18,20.1),(1.22,20.2),(1.35,20.35),(1.35,20.6),(1.20,20.7),(1.20,21.15),(1.28,21.2),(1.28,21.32),(0,21.32)],x=c,z=-.6,n=8,facettes=True,phase=pi/8,mat=PIERRE,col='#b3ad9e'); [m.inst('chute',c+s*x,18.15,z,s_=(2.2,2.0,1.6),ry=s*r) for s in (-1,1) for x,z,r in ((.42,.52,0),(.88,.25,.7))]; m.inst('cartouche',c,18.4,.52,s_=(.85,1.2,1.2)); [m.inst('feston',c+x,20.25,z,s_=(.95,.8,1),ry=r) for x,z,r in ((-.95,.30,-.75),(0,.66,0),(.95,.30,.75))]; m.inst('cheval',c,21.3,-.6,ry=pi/2,s_=2.45); f.sil=rect(0,W,0,15.3); f.fini(); toit(m,.4,W-.4,15,21.2,-1.2,-16,tm='#8c5a48'); cheminee(m,W-.6,-3,16,20.6,.8); return W
def cygne(m):
    T='#cabca0'; f=Facade(m,None,T,graine=9); W=8.4; X=[(.72,2.02),(3.1,4.55),(5.88,7.45)]; c=3.9; c=W/2-.2
    X=[(.85,2.2),(c-.72,c+.72),(W-2.45,W-1.0)]
    for i in (0,2): a,b=X[i]; f.fen(a,b,1.05,3.65,.7,1,3,(2,4),cham=.12,cd=.05,bois='#8a4326'); m.box(a-.1,b+.1,3.72,3.95,.05,.5,TOILE,'#1f4a3a','alrhb'); f.fen(a,b,8.15,11.15,.62,1,3,(4,5),cham=.16); f.corniche(11.35,a-.3,b+.3,band(.14,.18)); f.fronton(a-.3,b+.3,11.52,.55,.26)
    f.porte(c-.62,c+.62,.5,3.3,cham=.16,bois='#7a4326',pan=(2,4)); m.box(c-1.1,c+1.1,0,.25,0,.9,BLEUE,MEN,'alrh'); m.box(c-.95,c+.95,.25,.5,0,.55,BLEUE,MEN,'alrh')
    m.relief(poly(ellipse(c,4.35,.82,.66)[:-1]),.0,.08,PIERRE,'#2f5a48',.03); cyg(m,c,3.85,.08); [m.inst('chute',c+s*.75,3.75,.05,s_=(1.4,1.2,1.4),rz=s*.25,col='#4f7a52') for s in (-1,1)]
    for i,(a,b) in enumerate(X): f.fen(a,b,5.4,6.95,0,1,3,3,cham=.12,cd=.05); f.fen(a,b,13.75,16.25,.55,1,3,(3,4),cham=.16)
    f.porte(c-.66,c+.66,8.75,11.15,cham=.16,verre=True,bois='#6a3a24'); [m.inst('console_p',c+s*.98,6.15,.0,s_=(.6,1.25,1.6),col='#d3b46c') for s in (-1,1)]; m.box(c-1.6,c+1.6,7.4,7.68,0,.95,PIERRE,T); f.corniche(7.5,c-1.65,c+1.65,band(.26,.14),z=.95,fond=.95); f.corniche(7.45,0,W,corn(.34,.28)); f.balustrade(c-1.45,c+1.45,7.72,8.6,.82,.24,'balustre_or'); [m.box(c+s*1.48-.13,c+s*1.48+.13,7.7,8.68,.68,.94,PIERRE,T,'avlrh') for s in (-1,1)]
    [m.box(c+s*1.05-.12,c+s*1.05+.12,8.2,11.5,0,.16,PIERRE,T,'alr') for s in (-1,1)]; f.corniche(11.42,c-1.35,c+1.35,corn(.34,.34)); m.inst('cartouche',c,12.2,.10,s_=(1.7,2.3,1.8)); [m.inst('st_f',c+s*.95,11.85,.18,s_=(s*1.8,1.8,1.6),col='#a89f8f') for s in (-1,1)]; [m.inst('cartouche',(X[i][0]+X[i][1])/2,12.5,.02,s_=(1.55,.95,1.)) for i in (0,2)]; [m.relief(rect(X[i][0]+.12,X[i][1]-.12,12.65,13.15),.03,.10,PIERRE,'#7c3a2a') for i in (0,2)]
    f.corniche(16.7,0,W,band(.2,.12)); f.corniche(17.55,-.05,W+.05,corn(.42,.62)); [m.inst('modillon',x,16.95,.05,s_=(.24,.6,.42),col=T) for x in np.linspace(.35,W-.35,10)]; [m.inst('boule_or',x,17.05,.06,s_=(.34,.34,.2)) for x in np.linspace(.78,W-.78,9)]
    f.fronton(-.3,W+.3,18.0,2.5,.6,base=False); f.z=.13; f.disq(W/2,18.85,.5,cham=.14,prof=.05); f.trous=f.trous[:-1]; f.z=0
    # attique, statues et comble en dôme
    AT='#c9bda4'; m.quad((0,18,-.8),(W,18,-.8),(W,20.0,-.8),(0,20.0,-.8),PIERRE,AT); f.corniche(19.8,0,W,corn(.34,.3),z=-.8,fond=12,col=AT); 
    for x,h in ((.45,19.2),(W/2,20.65),(W-.45,19.2)): m.box(x-.42,x+.42,18.0,h,-.85,.0,PIERRE,T,'avlr'); f.corniche(h-.12,x-.42,x+.42,band(.18,.12),z=0,fond=.8); m.box(x-.45,x+.45,h,h+.08,-.85,.1,PIERRE,T,'h'); m.inst(['st_e','st_f','st_a'][int(x>1)+int(x>5)],x,h+.08,-.4,s_=2.35,col='#8f8a7e')
    A=[(0,20.05,0),(.35,21.6,.6),(1.1,23.2,1.4),(2.3,24.5,2.4),(2.9,24.8,2.8)]; Z0,Z1=-1.0,-12.5
    for (d0,y0,e0),(d1,y1,e1) in zip(A[:-1],A[1:]): R0=[(d0,Z0-e0),(W-d0,Z0-e0),(W-d0,Z1+e0),(d0,Z1+e0)]; R1=[(d1,Z0-e1),(W-d1,Z0-e1),(W-d1,Z1+e1),(d1,Z1+e1)]; [m.quad((R0[k][0],y0,R0[k][1]),(R0[(k+1)%4][0],y0,R0[(k+1)%4][1]),(R1[(k+1)%4][0],y1,R1[(k+1)%4][1]),(R1[k][0],y1,R1[k][1]),ARDOISE,'#54575d',grain=1.2) for k in range(4)]
    m.box(2.9,W-2.9,24.75,25.0,Z1+2.8,Z0-2.8,PLOMB,'#8f979b','avlrh'); f.balustrade(2.9,W-2.9,25.0,25.75,Z0-2.9,.28,col='#d9d4c8'); [m.inst('boule_or',x,25.75,Z0-2.9,s_=.4) for x in (2.95,W-2.95)]
    for s in (-1,1): lucarne(m,W/2+s*1.55,20.9,-1.15,1.0,1.45)
    m.quad((0,0,0),(0,0,-13),(0,20,-13),(0,20,0),PIERRE,T,grain=1.6); m.quad((W,0,-13),(W,0,0),(W,20,0),(W,20,-13),ENDUIT,'#e2d5b6',grain=1.4); f.sil=rect(0,W,0,18.0); f.fini(); return W
def cyg(m,x,y,z):
    m.relief(union(poly(ellipse(x+.05,y+.36,.40,.22)[:-1]),ligne([(x-.28,y+.40),(x-.42,y+.62),(x-.32,y+.84),(x-.20,y+.80)],.10),poly([(x-.20,y+.84),(x-.02,y+.74),(x-.20,y+.74)]),poly([(x+.1,y+.4),(x+.55,y+.66),(x+.42,y+.30)])),z,z+.12,PIERRE,'#e8e4da',.03,grain=9)
def lucarne(m,x,y,z,w,h,col='#d9d4c8',toitc='#54575d',rond=True):
    """fenêtre de toit cintrée"""
    f=Facade(m,baie(x-w/2,x+w/2,y,y+h-w/2,ogive(x-w/2,x+w/2,y+h-w/2,.8,6)) if rond else rect(x-w/2,x+w/2,y,y+h),col,ENDUIT,z=z,graine=int(x*100)%97); f.fen(x-w*.33,x+w*.33,y+.12,y+h-w*.22,0,0,2,3,ap=.8 if rond else None,appui=False,prof=.08); f.fini(9); H=ogive(x-w/2,x+w/2,y+h-w/2,.8,6) if rond else [(x-w/2,y+h),(x,y+h+w*.42),(x+w/2,y+h)]; m.moulure([(.09,-1.6),(.09,.10),(.02,.12),(0,0)],[(x-w/2,y)]+[tuple(p) for p in H]+[(x+w/2,y)],'xy',z,ARDOISE,toitc,bouts=False,grain=2)
def etoile(m):
    T='#c9bfab'; f=Facade(m,None,T,graine=8); W=4.7; c=2.4; X=[(.75,1.36),(1.92,3.08),(3.62,4.22)]; P=[.36,1.62,3.36,4.44]
    A=baie(.72,4.2,0,2.05,surbaisse(.72,4.2,2.05,1.5,14)); f.trous.append(A); L=surbaisse(.72,4.2,2.05,1.5,14); m.ruban(np.array(sg.polygon.orient(A,-1.).exterior.coords)[:-1],-.9,0,PIERRE,T,True); m.moulure(ARCHI(.42,.06),[(.72,0)]+list(map(tuple,L))+[(4.2,0)],'xy',0,PIERRE,'#b5b1a8',bouts=False)
    f.corniche(4.5,0,W,corn(.36,.30)); m.inst('blason',c+.1,4.95,.02,s_=(1.0,.85,1.),col='#3f7a6f')
    for i,(a,b) in enumerate(X): n=1 if i==1 else 0; f.fen(a,b,5.82,8.12,.62,n,2,(2,4),appui=False); f.fen(a,b,9.55,12.15,.62,n,2,(3,4),appui=False)
    f.balustrade(X[1][0]-.04,X[1][1]+.04,8.38,9.35,.02,.17,'balustre_or')
    for x in P: f.pilastre(x,.36,5.6,12.3,.10,base=.24,chap='cor',ch=.62); m.box(x-.22,x+.22,4.86,5.6,0,.14,PIERRE,T,'alrh')
    f.corniche(12.4,0,W,band(.24,.12)); f.corniche(13.2,0,W,corn(.5,.42)); L=courbe([(.42,13.7),(.42,15.1),(.75,15.2),('b',(1.05,15.6),(1.15,16.4),(1.2,16.95))]); f.sil=union(rect(0,W,0,13.8),poly(np.r_[[(.42,13.5)],L,miroir(L,c+.05),[(2*c+.1-.42,13.5)]])); c+=.05; f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.36,c+.36,13.82,15.75,0,0,2,6,ap=1,cham=.13); f.disq(c,16.5,.19,rx=.17,cham=.12); [m.moulure(ARCHI(.10,.08),ellipse(c+s*1.45,14.35,.17,.24,16)[::-1][:-1],'xy',0,PIERRE,T,ferme=True) for s in (-1,1)]; f.fronton(c-1.45,c+1.45,17.05,.78,.32); m.tour([(.40,17.75),(.40,17.95),(.24,18.1),(.24,18.4),(.10,18.8),(.10,18.95),(0,19.0)],x=c,z=-.1,n=8,mat=PIERRE,col='#9a968c')
    m.relief(poly([(c+(.32 if k%2==0 else .13)*np.sin(k*pi/5),19.25+(.32 if k%2==0 else .13)*np.cos(k*pi/5)) for k in range(10)]),-.16,-.08,OR,ORJ,dos=True); f.fini()
    # le flanc de la rue Charles Buls, sur arcades
    with m.pose(W,0,0,pi/2):
        G=13.; g=Facade(m,rect(0,G,0,13.6),T,graine=88); n=4
        for i in range(n): x0=.6+3.1*i; q=surbaisse(x0,x0+2.35,2.35,1.05,10); B=baie(x0,x0+2.35,0,2.35,q); g.trous.append(B); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],-.7,0,PIERRE,T,True); m.moulure(ARCHI(.30,.05),[(x0,0)]+list(map(tuple,q))+[(x0+2.35,0)],'xy',0,PIERRE,'#b5b1a8',bouts=False)
        for i in range(5): a=.95+2.45*i; g.fen(a,a+1.0,5.82,8.12,.62,1,2,(2,4)); g.fen(a,a+1.0,9.55,12.15,.62,1,2,(3,4)); (g.balustrade(a,a+1,4.98,5.68,.02,.2,'balustre_or') if i%2==0 else m.inst('blason',a+.5,5.0,0,s_=(.8,.75,1),col='#3f7a6f'))
        g.corniche(4.5,0,G,corn(.36,.30),ret=(0,1)); g.corniche(12.4,0,G,band(.24,.12),ret=(0,1)); g.corniche(13.2,0,G,corn(.5,.42),ret=(0,1)); g.fini(); m.quad((0,13.7,.1),(G,13.7,.1),(G,17.2,-2.4),(0,17.2,-2.4),ARDOISE,'#585a5f',grain=1.4); [lucarne(m,2.2+2.6*i,14.5,-.35,.75,1.3,'#8b8e90',rond=False) for i in range(4)]
        # intérieur du passage : fond, plafond
        m.quad((0,0,-4.2),(G,0,-4.2),(G,4.2,-4.2),(0,4.2,-4.2),PIERRE,'#b8ab93'); m.quad((0,3.7,0),(G,3.7,0),(G,3.7,-4.5),(0,3.7,-4.5),PIERRE,'#b8ab93')
    m.quad((0,13.7,0),(0,17.2,-1),(0,13.7,-11),(0,13.7,-11),ARDOISE,'#585a5f'); return W
# ---------- côté nord-est, à gauche ----------
def simple(m,f,W,X,Y,bal=(),pil=None,cap='dor',tr=.7,ny=(2,5),ch=.24,bois=BO,men=0,nx=4,corb=(),cor=None):
    for y0,y1 in Y:
        for a,b in X: f.fen(a,b,y0,y1,tr,men,nx,ny,appui=False,bois=bois)
    for y0,y1 in bal: [f.balustrade(a-.03,b+.03,y0,y1,.0,.17) for a,b in X]
def boutique(m,f,W,h=3.0,n=2,store_=('#a5352c','#a5352c'),bois='#4a3428',lamb=None):
    w=W/n; [f.vitrine(.25+w*i,w*(i+1)-.25,.2,h,bois=bois,alle=.35,imp=.5) for i in range(n)]; store(m,.1,W-.1,h-.05,.55,1.0,.1,store_[0],store_[1],lamb or store_[0])
def ane(m):
    T='#cfc5b0'; f=Facade(m,None,T,graine=39); W=5.0; X=[(.35,1.3),(2.0,3.05),(3.7,4.65)]; boutique(m,f,W,3.0,2,('#2b2b2b','#2b2b2b')); 
    for i,(a,b) in enumerate(X): f.fen(a,b,5.5,8.0,.66,0,4,(2,5),appui=False); f.fen(a,b,9.5,12.0,.66,0,4,(2,5),appui=False); f.balustrade(a,b,4.6,5.35,.0,.17); (f.balustrade(a,b,8.5,9.3,.0,.17) if i!=1 else m.inst('cartouche',(a+b)/2,8.4,.0,s_=(1.15,1.05,1))); f.fen(a+.1,b-.1,3.45,4.0,0,0,3,2,ap=.8,appui=False)
    f.corniche(4.15,0,W,corn(.34,.3)); f.corniche(8.22,0,W,band(.18,.14)); f.corniche(12.3,0,W,band(.18,.12)); f.corniche(13.0,0,W,corn(.4,.36)); c=W/2; L=courbe([(.3,13.4),(.3,14.4),('b',(1.0,14.4),(1.3,15.0),(1.35,16.6)),(1.35,17.3)]); f.sil=union(rect(0,W,0,13.6),poly(np.r_[[(.3,13.3)],L,miroir(L,c),[(W-.3,13.3)]])); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.45,c+.45,13.45,15.75,.62,0,3,(3,4),cham=.1); [f.fen(c+s*1.45-.24,c+s*1.45+.24,13.45,14.7,0,0,2,4,cham=.08) for s in (-1,1)]; f.disq(c,16.75,.2,rx=.24,cham=.11); f.corniche(16.15,1.25,W-1.25,band(.14,.14)); [volute(f,c+s*1.5,15.2,.28,s,.08) for s in (-1,1)]; f.fronton(c-1.35,c+1.35,17.4,.75,.3); m.inst('urne_p',c,18.1,-.1,s_=1.1,col='#8f8b80'); f.fini(); toit(m,.3,W-.3,13.2,17.6,-.4,-12,TUILE,'#7c4336'); m.quad((0,0,0),(0,0,-12),(0,13.2,-12),(0,13.2,0),BRIQUE,'#9a5b46'); return W
def barbe(m):
    T='#c9bca2'; f=Facade(m,None,T,graine=38); W=4.2; X=[(.62,1.85),(2.4,3.62)]; P=[.28,2.12,3.92]; boutique(m,f,W,2.8,1); [f.fen(a-.1,b+.1,3.35,4.1,0,0,1,1,appui=False,typ=.5) for a,b in X]
    for a,b in X: f.fen(a,b,5.65,8.2,.70,0,4,(2,4),appui=False,bois='#a03a28'); f.fen(a,b,9.35,11.95,.72,0,4,(2,4),appui=False,bois='#a03a28'); f.balustrade(a-.05,b+.05,4.75,5.5,.0,.18); fleurs(m,a,b,5.62)
    for x in P: f.pilastre(x,.32,4.65,8.5,.10,base=0,chap='dor',ch=.26,col='#b3b0a8'); f.pilastre(x,.32,9.2,12.2,.10,base=.2,chap='dor',ch=.34,col='#d9b04a')
    f.corniche(4.3,0,W,corn(.34,.3)); f.corniche(8.6,0,W,corn(.44,.34)); f.corniche(12.3,0,W,corn(.44,.34)); c=2.1; f.sil=union(rect(0,W,0,12.8),rect(.45,W-.45,12.7,14.9)); 
    for a,b in ((.82,1.72),(2.48,3.38)): f.fen(a,b,12.95,14.6,0,0,2,3,cham=.06,bois='#a03a28')
    f.corniche(14.75,.35,W-.35,band(.2,.2)); H=surbaisse(.35,W-.35,14.95,1.0,10); m.relief(poly(H),-.35,0,PIERRE,T,dos=True); f.pignon(H,0,prof=[(.16,-.35),(.16,.24),(.10,.28),(.02,.12),(0,0)]); [m.inst('chute',c+s*(.5+.42*i),16.0-.24*i-.1*i*i,.0,s_=(1.4,.62,1.6),rz=-s*(1.35-.3*i)) for i in range(3) for s in (-1,1)]; [m.inst('chute',c+s*1.85,13.0,.02,s_=(1.2,1.7,1.4)) for s in (-1,1)]; m.inst('urne_or',c,16.0,-.1,s_=1.1); f.fini(); toit(m,.3,W-.3,12.6,16.2,-.4,-12,TUILE,'#7c4336'); cheminee(m,.35,-2,13,17.2,.8); return W
def fleurs(m,a,b,y,z=.12):
    m.box(a,b,y-.02,y+.16,z-.12,z+.12,BOIS,'#5a4632','alrb'); r=random.Random(int(a*977+y*31)); n=int((b-a)/.11)
    for i in range(n): m.inst('touffe',a+(b-a)*(i+.5)/n,y+.10,z+r.uniform(-.05,.06),ry=r.uniform(0,6),s_=r.uniform(.26,.40),col=r.choice(['#4f7a35','#5b8a3c','#3f6a2e','#c9322c','#d1453a','#c93a52']))
def chene(m):
    T='#d3cab8'; f=Facade(m,None,T,graine=37); W=4.2; X=[(.25,1.2),(1.62,2.58),(3.0,3.95)]; boutique(m,f,W,2.8,1); f.vitrine(.2,2.6,3.1,4.2,alle=.05,imp=0,bois='#33302c'); f.vitrine(2.75,4.0,3.1,4.2,alle=.05,imp=0,bois='#33302c'); f.corniche(4.4,0,W,corn(.34,.3))
    for a,b in X: f.fen(a,b,5.7,8.3,.60,0,4,(4,4),appui=False); f.fen(a,b,9.6,11.9,.62,0,4,(3,4),appui=False); f.balustrade(a,b,4.8,5.6,.0,.16); f.balustrade(a,b,8.65,9.45,.0,.16); fleurs(m,a,b,5.62); fleurs(m,a,b,9.5)
    f.corniche(8.42,0,W,band(.18,.14)); f.corniche(12.05,0,W,band(.14,.1)); f.corniche(12.5,0,W,corn(.34,.3)); c=2.1; L=courbe([(.2,12.8),(.2,13.9),('b',(.8,14.0),(1.05,14.6),(1.08,15.6)),(1.08,15.85)]); f.sil=union(rect(0,W,0,13),poly(np.r_[[(.2,12.7)],L,miroir(L,c),[(W-.2,12.7)]])); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.46,c+.46,13.1,15.0,0,0,3,5,ap=1,cham=.12); f.fronton(c-1.12,c+1.12,15.9,.62,.26); m.inst('urne_p',c,16.5,-.1,s_=.9,col='#8f8b80'); [m.inst('boule',c+s*1.85,13.9,-.12,s_=.5,col='#a59c8a') for s in (-1,1)]; f.fini(); toit(m,.25,W-.25,12.7,16.0,-.4,-12); return W
def renardeau(m):
    T='#dad3c4'; f=Facade(m,None,T,graine=36); W=6.6; X=[(.25,1.3),(1.95,3.02),(3.55,4.62),(5.3,6.38)]; boutique(m,f,W,2.8,2,('#4a4a48','#2f6b52')); f.vitrine(.2,3.2,3.05,4.15,alle=.05,imp=0,nx=2,bois='#33302c'); f.vitrine(3.4,W-.2,3.05,4.15,alle=.05,imp=0,nx=2,bois='#33302c'); f.corniche(4.35,0,W,corn(.34,.3))
    simple(m,f,W,X,((5.72,8.3),(9.6,11.9)),((4.75,5.6),(8.6,9.42)),tr=.55,ny=(3,4)); f.corniche(8.42,0,W,band(.18,.14)); f.corniche(12.05,0,W,band(.14,.1)); f.corniche(12.85,0,W,corn(.36,.36)); lettres(m,'A N  N O',.45,12.28,.0,.3,2.4,PIERRE,'#7a6a52'); [chiffre(m,ch,3.85+.62*i,12.28,.0,.3,PIERRE,'#7a6a52') for i,ch in enumerate('1696')]; [m.inst('cartouche',x,12.18,.0,s_=(.6,.55,.8)) for x in (.9,2.6,4.15,5.8)]; f.sil=rect(0,W,0,13.1)
    for x in (2.05,4.45):
        g=Facade(m,rect(x-.85,x+.85,13.1,15.2),T,z=-.35,graine=int(x*10)); g.fen(x-.52,x+.52,13.4,14.75,0,1,2,4,cham=.1); g.fini(); g.corniche(15.0,x-.9,x+.9,band(.22,.2)); H=surbaisse(x-.9,x+.9,15.22,.72,9); m.relief(poly(H),-.7,-.35,PIERRE,'#b98a72'); g.pignon(H,0,z=-.35,prof=[(.14,-1.6),(.14,.2),(.08,.24),(0,.1),(0,0)]); m.inst('boule',x,15.95,-.45,s_=.55,col='#8f8b80'); [m.inst('console_p',x+s*1.0,13.2,-.75,ry=s*pi/2,s_=(.5,1.3,.7),col=T) for s in (-1,1)]
    c=3.25; [m.quad(*q,ARDOISE,'#4c4f55',grain=1.3) for q in (((0,13.2,-.2),(W,13.2,-.2),(c,17.8,-3.4),(c,17.8,-3.4)),((W,13.2,-.2),(W,13.2,-9),(c,17.8,-3.4),(c,17.8,-3.4)),((0,13.2,-9),(0,13.2,-.2),(c,17.8,-3.4),(c,17.8,-3.4)))]; m.tour([(.2,17.6),(.12,17.9),(.05,18.0),(.05,18.6),(.10,18.7),(.03,18.8),(.02,19.8)],x=c,z=-3.4,n=6,mat=PLOMB,col='#6b6f73'); m.box(c-.02,c+.35,19.4,19.6,-3.42,-3.38,OR,ORJ); cheminee(m,.7,-3,13.3,18.2,.85); cheminee(m,W-.45,-3,13.3,17.0,.6); f.fini(); return W
def paon(m):
    T='#ece7da'; f=Facade(m,None,T,ENDUIT,graine=35); W=5.1; X=[(.42,1.42),(2.02,3.02),(3.68,4.68)]; R='#5d2a1e'; boutique(m,f,W,2.8,1,('#a5352c','#d9d4c8')); f.vitrine(.2,W-.2,3.0,4.2,alle=.05,imp=0,nx=3,bois='#5d2a1e'); f.corniche(4.38,0,W,corn(.3,.26))
    for i,(a,b) in enumerate(X):
        f.fen(a,b,5.7,8.3,0,0,3,8,appui=False,bois=R,prof=.18); f.fen(a,b,9.6,11.9,0,0,3,7,appui=False,bois=R,prof=.18)
        if i!=1: f.balustrade(a,b,4.72,5.55,.0,.17); m.inst('feston',(a+b)/2,8.8,.0,s_=(1.0,1.1,1.)); 
        else: m.inst('cartouche',(a+b)/2,4.72,.0,s_=(1.15,1.0,1.)); f.balustrade(a,b,8.65,9.45,.0,.17); m.inst('feston',(a+b)/2,12.2,.0,s_=(1.0,1.1,1.))
    f.corniche(8.45,0,W,band(.16,.12)); f.corniche(12.0,0,W,band(.12,.08)); [chiffre(m,ch,x,12.3,.0,.3) for x,ch in ((.8,'1'),(1.0,'6'),(4.0,'9'),(4.25,'7'))]; c=2.52; f.corniche(12.85,0,1.9,band(.14,.10)); f.corniche(12.85,3.15,W,band(.14,.10)); L=courbe([(.12,13.0),(.12,14.6),('b',(1.1,14.6),(1.3,15.3),(1.3,16.0)),('b',(1.35,16.7),(1.8,16.9),(1.95,17.05))]); f.sil=union(rect(0,W,0,13.2),poly(np.r_[[(.12,12.8)],L,miroir(L,c),[(2*c-.12,12.8)]])); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.5,c+.5,13.05,14.9,0,0,3,6,ap=.7,cham=.08,bois=R,appui=False); [f.fen(c+s*1.6-.32,c+s*1.6+.32,13.1,14.0,0,0,2,3,cham=.07,bois=R) for s in (-1,1)]; f.disq(c,15.75,.40,rx=.28,cham=.13); f.fronton(c-.85,c+.85,17.1,.6,.24); f.fini(); toit(m,.3,W-.3,13.4,16.6,-.4,-12); cheminee(m,.2,-2.5,13.5,16.9,.5); return W
def heaume(m):
    T='#cfc0a0'; O='#c7a66a'; f=Facade(m,None,T,graine=34); W=7.6; X=[(.72,2.2),(3.1,4.55),(5.5,6.92)]; P=[.33,2.65,5.02,7.28]; c=3.82
    f.porte(.8,1.95,.1,2.9,bois='#2b2420',verre=True); m.moulure([(.2,0),(.2,.7),(.1,.75),(0,.5),(0,0)],surbaisse(.45,2.3,3.1,.55,8),'xy',0,PIERRE,T); f.vitrine(2.95,4.75,.2,3.3,bois='#2b2420'); f.vitrine(5.35,7.1,.2,3.3,bois='#2b2420'); store(m,2.7,W-.2,3.75,.35,.9,.1,'#a5352c','#d9d4c8')
    for i,(a,b) in enumerate(X): f.fen(a,b,4.2,5.2,0,1,2,2,appui=False); f.fen(a,b,6.55,9.75,.64,1,3,(3,5),appui=False); f.fen(a,b,11.25,13.95,.6,1,3,(3,4),appui=False); (m.inst('relief%d'%(i+1),(a+b)/2,5.62,.0,s_=(1.45,1.55,1.5),col='#cbbfa4') if i!=1 else f.balustrade(a,b,5.62,6.38,.0,.18)); fleurs(m,a,b,6.5) if i else None
    for x in P: m.box(x-.3,x+.3,0,5.35,0,.12,PIERRE,T,'alr'); m.box(x-.30,x+.30,5.55,6.42,0,.16,PIERRE,T,'alrh'); f.pilastre(x,.54,6.42,10.05,.13,base=.2,bor=False,chap='dor',ch=.26,col=O); f.pilastre(x,.54,11.1,14.25,.13,base=.2,bor=False,chap='cor',ch=.45,col='#d3c19a')
    f.corniche(5.32,0,W,corn(.26,.24)); f.corniche(10.05,0,W,band(.16,.18)); [m.box(q+.08*k,q+.045+.08*k,10.25,10.6,.0,.06,PIERRE,O,'alrb',grain=9) for q in np.linspace(.3,W-.5,14) for k in range(2)]; f.corniche(10.66,0,W,corn(.40,.40)); f.corniche(14.3,0,W,band(.2,.14)); f.corniche(14.85,0,W,corn(.46,.46)); 
    L=courbe([(.42,15.35),(.42,16.7),('b',(1.2,16.9),(1.9,17.6),(2.15,18.7)),(2.15,19.0)]); f.sil=union(rect(0,W,0,15.4),poly(np.r_[[(.42,15.1)],L,miroir(L,c),[(2*c-.42,15.1)]]),rect(c-1.35,c+1.35,18.8,21.2)); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.62,c+.62,15.4,16.95,0,1,3,4,cham=.09); m.moulure(ARCHI(.12,.14),surbaisse(c-.85,c+.85,17.35,.42,8),'xy',0,PIERRE,T); [f.fen(c+s*2.3-.34,c+s*2.3+.34,15.4,16.55,0,0,2,4) for s in (-1,1)]
    for s in (-1,1): [m.inst('chute',c+s*(2.9-.42*i),16.95+.22*i+.09*i*i,.02,s_=(1.3,.72,1.5),rz=s*(1.25-.24*i)) for i in range(3)]; f.pilastre(c+s*1.15,.34,15.35,18.75,.09,base=0,chap='dor',ch=.3); x=c+s*3.5; m.box(x-.24,x+.24,15.3,17.15,-.35,.05,PIERRE,T,'avlrh'); m.inst('urne_p',x,17.15,-.12,s_=.85,col='#8a6a56')
    f.corniche(18.72,c-1.75,c+1.75,corn(.4,.32)); f.disq(c,20.1,.40,rx=.55,cham=.14); f.fronton(c-1.5,c+1.5,21.25,.9,.34); m.inst('urne_p',c,22.1,-.08,s_=1.1,col='#8f8b80'); f.fini(); toit(m,.4,W-.4,15,20.2,-.4,-12,TUILE,'#8c4c3a'); m.quad((W,0,-12),(W,0,0),(W,15.2,0),(W,15.2,-12),BRIQUE,'#94553f',grain=1.6); cheminee(m,W-1.1,-2.5,16,18.6,.7); return W
# ---------- la Maison des Ducs de Brabant ----------
def ducs(m):
    T='#cfc3a8'; f=Facade(m,None,T,graine=19); W=48.6; c=W/2; BR='#7a3b1f'
    P=[.78,3.38,6.0,8.62,11.35,14.28,17.22,19.65,22.05,24.45]; P=P+[W-p for p in P[-2::-1]]; P[9]=c; n=len(P); P=sorted(P); X=[(P[i]+.66,P[i+1]-.62) for i in range(n-1)]
    def coul(i): return BR if 2<i<13 or i>15 else '#4a2f22'
    for i,(a,b) in enumerate(X):
        w=b-a; b0=coul(i); nx=3
        f.fen(a,b,8.0,11.75,.42,1,nx,(5,4),appui=False,bois=b0,croix=.09,col=b0); f.fen(a,b,13.0,16.35,.45,1,nx,(4,4),appui=False,bois=b0,croix=.09,col=b0); f.fen(a+.02,b-.02,4.72,5.95,0,1,3,4,appui=False,bois=b0,croix=.09,col=b0)
        k=i%4
        if i in (2,3,8,9,14,15): f.porte(a+.12,b-.12,.72,2.75 if i not in (8,9) else 2.5,ap=None if i not in (8,9) else 1,cham=.22,imposte=.0,bois=['#3a3a3c','#8a4a22'][i%2],pan=(2,3)); m.inst('cartouche',(a+b)/2,3.62,.02,s_=(1.3,1.0,1.1)); m.moulure([(.16,0),(.16,.42),(.08,.46),(.0,.28),(0,0)],surbaisse(a-.32,b+.32,3.02,.42,9),'xy',0,PIERRE,T)
        else: f.vitrine(a,b,.45,3.25,bois=b0,alle=.12,imp=.62); m.relief(rect(a+.1,b-.1,3.72,4.4),.0,.03,PIERRE,T,.02)
        if (i in (0,2,3,5,6,8,9,11,12,14,15,17)): m.inst('cartouche',(a+b)/2,11.78,.03,s_=(1.42,1.22,1.1)); m.inst('blason',(a+b)/2,11.95,.02,s_=(.9,.9,.8),col='#c9a14a')
        else: f.balustrade(a,b,11.85,12.92,.0,.2)
        if i in (1,4,7,10,13,16): m.inst('cartouche',(a+b)/2,6.72,.03,s_=(1.5,1.15,1.1)); m.inst('blason',(a+b)/2,6.85,.02,s_=(1.,.9,.8),col='#c9a14a')
        else: f.balustrade(a,b,6.82,7.92,.0,.2)
    for x in P:
        m.box(x-.52,x+.52,0,6.55,0,.30,PIERRE,T,'alr'); m.box(x-.60,x+.60,0,.62,0,.38,PIERRE,'#a9a08c','alrh'); m.box(x-.56,x+.56,6.72,8.2,0,.32,PIERRE,T,'alr'); m.box(x-.40,x+.40,6.85,8.05,.32,.345,PIERRE,'#b3a88f','a'); m.inst('buste',x,6.95,.40,s_=(1.02,1.12,1.05),col='#b5ab98')
        f.boite_moul(x,1.12,8.15,.26,.32,0,[(0,0),(.05,.05),(.07,.1),(.07,.2),(0,.26)],PIERRE,'#b9794f'); f.pilastre(x,.88,8.4,16.4,.24,base=.42,bor=False,chap='cor',ch=.98,canne=(8.95,11.0,True),orc='#d9a13a'); 
    R=[(x-.60,x+.60,.32) for x in P]; f.corniche(6.25,0,W,corn(.52,.36),res=R); f.corniche(4.5,0,W,band(.10,.05)); f.corniche(16.42,0,W,band(.28,.20)); m.box(0,W,16.7,17.45,0,.16,PIERRE,T,'alr',grain=1.3); f.corniche(17.45,-.05,W+.05,corn(.62,.85)); m.box(0,W,18.05,18.12,-1.5,.8,PIERRE,T,'h',grain=2)
    # grand fronton cintré et sa frise
    r=7.45; m.box(c-r-.1,c+r+.1,18.0,22.0,-1.4,-.25,PIERRE,T,'avlr',grain=1.3); H=surbaisse(c-r,c+r,18.05,3.35,26); m.plaque(poly(H),-.05,PIERRE,'#d3c6ab'); f.pignon(H,0,prof=[(.55,-.3),(.55,.85),(.42,.92),(.28,.72),(.16,.50),(.05,.40),(0,.2),(0,-.05)]); f.corniche(21.9,c-r-.15,c+r+.15,band(.24,.18),z=-.25,fond=1.2); 
    Q=[c-r+.35,c-2.55,c+2.55,c+r-.35]
    for x in Q: m.box(x-.42,x+.42,22.1,23.25,-.95,-.15,PIERRE,T,'avlrh'); m.inst('urne_v',x,23.25,-.55,s_=(1.75,2.05,1.75))
    for a,b in zip(Q[:-1],Q[1:]): f.balustrade(a+.42,b-.42,22.12,23.2,-.5,.27)
    for k,(x,s,nm,h) in enumerate(((-4.4,1,'st_assise',1.),(-3.3,1,'amour',.9),(-2.5,1,'st_f',1.35),(-1.7,1,'amour',.8),(1.9,-1,'amour',.85),(2.6,-1,'st_a',1.3),(3.5,-1,'amour',.85),(4.6,-1,'st_assise',1.))): m.inst(nm,c+x,18.28+.02*k,.02,s_=(s*(1.6 if nm=='st_assise' else 1.25)*h,1.6*h,1.1),col='#d3c6ab')
    m.inst('st_e',c-.1,18.95,.05,s_=2.0,col='#dccfb4'); m.inst('st_f',c+.55,18.9,.02,s_=(1.7,1.8,1.4),col='#d9ccb0'); m.inst('buste',c+.2,18.35,.05,s_=(2.2,.9,1.),col='#d3c6ab'); [m.moulure(ARCHI(.05,.10),arc(x,y,q,0,360,18)[::-1][:-1],'xy',.05,OR,ORJ,ferme=True) for x,y,q in ((c+.95,18.72,.40),(c-.75,18.58,.26))]; [m.relief(ligne([(x-q*np.cos(a),y-q*np.sin(a)),(x+q*np.cos(a),y+q*np.sin(a))],.045),.06,.12,OR,ORJ,grain=9) for x,y,q in ((c+.95,18.72,.38),(c-.75,18.58,.24)) for a in np.arange(4)*pi/4]; [m.inst('chute',c+x,19.0,.03,s_=(1.5,.95,1.2),rz=r_) for x,r_ in ((-1.6,.5),(1.75,-.5),(3.1,-.3))]; [m.inst('chute_p',c+s*5.6,18.2,.03,s_=(3.2,.9,1.2),rz=s*1.2,col='#cfc2a6') for s in (-1,1)]
    # balustrades du toit et lucarnes rondes
    for s in (-1,1):
        for q in (0,1):
            x=c+s*(11.6+8.05*q); g=Facade(m,union(rect(x-1.35,x+1.35,18.05,19.6),baie(x-1.12,x+1.12,18.05,19.3,ogive(x-1.12,x+1.12,19.3,1.,10)),rect(x-.82,x+.82,19.6,21.7)),T,z=-.3,graine=q); g.disq(x,18.98,.72,cham=.32,prof=.2,bois=None) if 0 else g.disq(x,18.98,.70,cham=.30,prof=.2); g.fini(); m.box(x-1.35,x+1.35,18.05,19.4,-1.6,-.3,PIERRE,T,'lr'); H2=ogive(x-1.12,x+1.12,19.3,1.,10); g.pignon(H2,0,prof=[(.14,-1.2),(.14,.12),(.08,.16),(0,.05),(0,0)]); m.box(x-.82,x+.82,19.9,21.6,-1.4,-.3,PIERRE,T,'lrv'); g.corniche(21.45,x-.82,x+.82,band(.22,.18),fond=1.1); g.fronton(x-1.12,x+1.12,21.68,.62,.28,base=False); m.inst('urne',x,22.25,-.5,s_=1.15,col='#a59c8a'); [m.inst('boule_or',x+t*1.32,20.0,-.5,s_=.62) for t in (-1,1)]; [m.box(x+t*1.32-.25,x+t*1.32+.25,18.1,20.0,-.75,-.25,PIERRE,T,'avlrh') for t in (-1,1)]; m.relief(rect(x-.07,x+.07,18.3,19.66),-.5,-.44,BOIS,BO); m.relief(rect(x-.68,x+.68,18.91,19.05),-.5,-.44,BOIS,BO)
        A=[(c+s*(r+.15),c+s*10.0),(c+s*13.2,c+s*15.45),(c+s*15.9,c+s*18.05),(c+s*21.25,c+s*23.5)]; [f.balustrade(min(a),max(a),18.12,19.35,-.45,.27) for a in A]
        for x in (c+s*15.68,c+s*23.8): m.box(x-.3,x+.3,18.1,19.55,-.75,-.15,PIERRE,T,'avlrh'); m.inst('boule_or' if x!=c+s*23.8 else 'boule',x,19.55,-.45,s_=.55,col='#b98a5a')
    # toit brisé
    for x0,x1 in ((.6,c-r),(c+r,W-.6)): m.quad((x0,18.1,-1.3),(x1,18.1,-1.3),(x1,20.7,-2.1),(x0,20.7,-2.1),ARDOISE,'#3f4146',grain=1.3); m.box(x0-.1,x1+.1,20.65,20.85,-2.4,-1.95,PLOMB,'#55585c','ahb',grain=3); m.quad((x0,20.85,-2.0),(x1,20.85,-2.0),(x1,22.6,-6),(x0,22.6,-6),ARDOISE,'#44464b',grain=1.6)
    m.quad((c-r,22.0,-1.4),(c+r,22.0,-1.4),(c+r,22.6,-6),(c-r,22.6,-6),ARDOISE,'#44464b',grain=2); [m.quad((x,18.1,z0),(x,18.1,z1),(x,22.6,-6),(x,20.7,-2.1 if z0<-3 else -2.1),ARDOISE,'#3f4146') for x,z0,z1 in ()]; m.quad((.6,18.1,-10),(.6,18.1,-1.3),(.6,20.8,-2.1),(.6,22.6,-6),ARDOISE,'#3f4146'); m.quad((W-.6,18.1,-1.3),(W-.6,18.1,-10),(W-.6,22.6,-6),(W-.6,20.8,-2.1),ARDOISE,'#3f4146')
    m.quad((0,0,0),(0,0,-16),(0,18,-16),(0,18,0),PIERRE,T,grain=1.6); m.quad((W,0,-16),(W,0,0),(W,18,0),(W,18,-16),PIERRE,T,grain=1.6)
    # perrons à double volée
    for i in (2,8,14):
        x=P[i+1]; perron(m,x,2.7,.72)
    f.sil=rect(0,W,0,18.1); f.fini(); return W
def perron(m,x,l,h,col='#8f908c'):
    """escalier à deux volées contre la façade"""
    m.box(x-l,x+l,0,h,.35,1.75,BLEUE,col,'ah'); n=4
    for s in (-1,1):
        for i in range(n): a,b=x+s*(l+.32*i),x+s*(l+.32*(i+1)); y=h*(1-(i+1)/(n+1)); m.box(min(a,b),max(a,b),0,y,.35,1.75,BLEUE,col,'alrh')
        P=[(x+s*l,h),(x+s*(l+.32*n),0)]; q=[(p[0],p[1]+.85) for p in P]; q=q if s>0 else q[::-1]; m.moulure([(.06,-.09),(.09,0),(.06,.09),(-.03,.09),(-.03,-.09),(.06,-.09)],q,'xy',1.68,BLEUE,col)
        for i in range(5): u=(i+.5)/5; m.inst('balustre',P[0][0]+(P[1][0]-P[0][0])*u,P[0][1]*(1-u)+.02,1.68,s_=(.62,.84,.62),col=col)
        for px,py in ((x+s*l,h),(x+s*(l+.32*n+.1),0)): m.box(px-.14,px+.14,py,py+1.0,1.52,1.84,BLEUE,col,'avlrh'); m.inst('boule',px,py+1.0,1.68,s_=.42,col=col)
    f=Facade(m,None,col,BLEUE); f.balustrade(x-l+.15,x+l-.15,h,h+.9,1.68,.26,col=col)
RANG=[('thabor',thabor,0,5.0),('rose',rose,5.05,10.95),('arbredor',arbredor,11,19.1),('cygne',cygne,19.15,27.55),('etoile',etoile,27.6,32.3),
 ('ane',ane,40,45),('barbe',barbe,45.05,49.25),('chene',chene,49.3,53.5),('renardeau',renardeau,53.55,60.15),('paon',paon,60.2,65.3),('heaume',heaume,65.35,72.95),('ducs',ducs,80,128.6)]
