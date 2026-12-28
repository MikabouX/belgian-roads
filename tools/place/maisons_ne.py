"""Côté nord-est, à droite de la Maison du Roi : numéros 28 à 20 (relevé d'après photos de face, en mètres)."""
from facade import *
T1='#c8b598'; T2='#cfc1a2'; T3='#e3dac6'; T4='#bfae94'; T5='#bcab92'; T6='#b9a88f'
def toit(m,x0,x1,ye,yr,z0,z1,mat=ARDOISE,col='#4a4d52',murs=True,tm='#b9a994',ym=0,deb=.12):
    """toit à deux pans, faîte perpendiculaire à la façade, avec murs latéraux"""
    xm=(x0+x1)/2; m.quad((x0-deb,ye,z1),(x0-deb,ye,z0),(xm,yr,z0),(xm,yr,z1),mat,col,grain=1.6); m.quad((x1+deb,ye,z0),(x1+deb,ye,z1),(xm,yr,z1),(xm,yr,z0),mat,col,grain=1.6)
    if murs: m.quad((x0,ym,z1),(x0,ym,z0),(x0,ye,z0),(x0,ye,z1),BRIQUE,tm,grain=2.5); m.quad((x1,ym,z0),(x1,ym,z1),(x1,ye,z1),(x1,ye,z0),BRIQUE,tm,grain=2.5)
    m.box(xm-.09,xm+.09,yr-.05,yr+.06,z1,z0,PLOMB,'#5b6066','lrh',grain=3)
def cheminee(m,x,z,y0,y1,w=.7,d=.5,col='#8a4a38'):
    m.box(x-w/2,x+w/2,y0,y1,z-d/2,z+d/2,BRIQUE,col,'avlr'); m.box(x-w/2-.06,x+w/2+.06,y1-.22,y1-.06,z-d/2-.06,z+d/2+.06,PIERRE,'#8d8577','avlrhb'); [m.tour([(.10,y1-.06),(.09,y1+.35),(.07,y1+.35)],x=x+q*w*.22,z=z,n=8,mat=BRIQUE,col='#a55a3f') for q in (-1,1)]
def volute(f,cx,cy,r,s=1,d=.16,col=None,mat=None):
    """enroulement en bout de pignon"""
    t=np.linspace(0,2.6*pi,26); P=np.c_[cx+s*r*(1-t/(2.6*pi)*.72)*np.cos(t),cy+r*(1-t/(2.6*pi)*.72)*np.sin(t)]; f.m.moulure([(.055,-.05),(.055,d),(.03,d+.03),(-.03,d+.03),(-.055,d),(-.055,-.05)],P if s<0 else P[::-1],'xy',f.z,f.mat if mat is None else mat,col or f.t,bouts=True,grain=9)
def store(m,x0,x1,y,h=.75,av=1.15,z=.1,c1='#9d3b34',c2='#2f6b52',lamb='#1f5a45'):
    """store rayé ; le motif est calculé dans le jeu (bandes le long de u)"""
    a,b=rgb(c1),rgb(c2); n=max(3,int((x1-x0)/.17)); w=(x1-x0)/n
    for i in range(n):
        c=a if i%2 else b; q=(x0+w*i,x0+w*(i+1)); m.quad((q[0],y-h,z+av),(q[1],y-h,z+av),(q[1],y,z),(q[0],y,z),TOILE,c,grain=2); m.quad((q[1],y-h,z+av),(q[0],y-h,z+av),(q[0],y,z),(q[1],y,z),TOILE,c*.55,grain=2)
    m.box(x0,x1,y-h-.20,y-h,z+av-.012,z+av,TOILE,lamb,'av'); m.box(x0,x1,y-.06,y+.08,z-.05,z+.12,BOIS,'#d8d2c2','ahb')
def amman(m):
    f=Facade(m,None,T1,graine=28); W=5.75; X=[(.78,1.9),(2.5,3.62),(4.2,5.3)]; PX=[.36,2.2,3.9,5.44]
    # rez : porte cintrée et vitrines
    f.porte(.62,1.85,.25,2.55,ap=1,cham=.14,verre=True); f.vitrine(2.35,3.65,.35,2.75); f.vitrine(4.05,5.4,.35,2.75); f.corniche(2.85,0,W,band(.18,.10)); 
    for a,b in ((.75,1.75),(2.35,3.65),(4.05,5.4)): f.fen(a,b,3.12,3.62,0,1,3,1,appui=False)
    f.corniche(3.85,0,W,corn(.5,.42)); 
    for lv,(y0,y1,tr,ch) in enumerate(((5.25,8.35,.62,'dor'),(9.55,12.35,.64,'ion'),(13.55,16.15,.66,'cor'))):
        for i,(a,b) in enumerate(X): f.fen(a,b,y0,y1,tr,ny=(3,5),appui=False,bois='#5a3022')
        for x in PX: f.pilastre(x,.46,y0-.12,y1+.12,.13,base=.22,chap=ch,ch=.24 if ch!='cor' else .48)
    for i in (0,2): f.balustrade(X[i][0],X[i][1],4.42,5.2,.02,.19,'balustre',colb='#d3c7ae')
    m.inst('cartouche',3.06,4.42,.0,s_=(.95,.95,1.4)); 
    for x in PX: m.box(x-.2,x+.2,4.4,5.13,0,.13,PIERRE,T1,'alrh'); [m.box(x-.15+.11*k,x-.08+.11*k,8.58,8.95,.0,.15,OR,ORJ,'alrb',grain=9) for k in range(3)]
    f.corniche(9.02,0,W,corn(.38,.30),res=[(x-.27,x+.27,.10) for x in PX]); f.corniche(12.95,0,W,corn(.36,.30),res=[(x-.27,x+.27,.10) for x in PX]); f.corniche(16.42,0,W,corn(.58,.44),res=[(x-.27,x+.27,.10) for x in PX])
    # pignon
    y=17.0; g=[(.62,y),(.62,17.95),('b',(1.2,17.95),(1.42,18.4),(1.5,19.3)),(1.5,19.72)]; h=[(1.35,19.72),('b',(1.3,20.45),(2.0,20.0),(2.1,20.9)),(2.1,21.0),('b',(2.35,21.55),(2.6,21.72),(3.06,21.72))]; L=courbe(g); H=courbe(h); G=np.concatenate([[(.05,y)],[(.05,18.35),(.62,18.35)][:0] or np.zeros((0,2)),L,H]); sil=np.concatenate([G,miroir(G,3.06)[1:]]); 
    f.sil=union(poly(np.r_[[(0,0)],sil,[(W,0)]]),rect(0,W,0,y),rect(.02,.62,y,18.45),rect(5.5,W-.02,y,18.45))
    f.fen(2.65,3.5,17.3,18.95,0,0,3,5,ap=1,cham=.12,bois='#8a5a2c'); 
    for a in (1.12,4.42): f.fen(a,a+.56,17.3,18.15,0,0,2,3,ap=.6,cham=.10,bois='#8a5a2c')
    f.pignon(L[1:],0); f.pignon(miroir(L[1:],3.06),0); f.corniche(19.62,1.42,4.70,corn(.26,.22)); f.pignon(H[1:],0); f.pignon(miroir(H[1:],3.06),0); f.disq(3.06,20.65,.21,cham=.14); f.corniche(20.95,2.0,4.12,band(.14,.16))
    for s,x in ((1,1.62),(-1,4.5)): volute(f,x,20.02,.27,s,.1)
    m.box(2.7,3.42,21.68,21.86,-.3,.12,PIERRE,T1,'avlrh'); m.inst('urne',3.06,21.86,-.1,s_=.95,col='#a9a292')
    for x in (.33,W-.27): f.corniche(18.4,x-.30,x+.30,band(.14,.10)); m.inst('urne',x,18.55,-.12,s_=.72,col='#a9a292')
    f.fini(); toit(m,.35,W-.1,16.6,20.4,-.4,-13,tm='#8c4c3a',mat=TUILE,col='#7c4a3a'); m.quad((0,0,0),(0,0,-13),(0,17,-13),(0,17,0),BRIQUE,'#8c4c3a')
    store(m,.0,5.5,3.05,.55,.9,.12,'#8e3b36','#8e3b36','#6e2a26'); return W
def pigeon(m):
    f=Facade(m,None,T2,graine=27); W=8.35; o=5.75; PX=[6.12-o,8.35-o,11.42-o,13.72-o]; c=9.92-o
    f.vitrine(.45,4.0,.3,3.55,nx=3,bois='#4a3428'); f.porte(4.55,5.55,.15,3.3,imposte=.7,verre=True,bois='#4a3428'); f.vitrine(5.95,7.95,.3,3.55,nx=2,bois='#4a3428'); f.corniche(3.78,0,W,corn(.5,.36))
    # entresol
    f.fen(6.6-o,7.95-o,5.3,7.0,0,1,2,4,ap=.55,cham=.10); f.fen(12-o,13.35-o,5.3,7.0,0,1,2,4,ap=.55,cham=.10); f.fen(8.82-o,11.02-o,5.3,7.05,0,3,2,4,ap=.42,cham=.10,croix=.10)
    for x in PX: m.box(x-.26,x+.26,4.42,5.75,0,.16,PIERRE,T2,'alrh'); f.boite_moul(x,.5,5.75,.32,.16,0,[(0,0),(.03,.04),(.03,.12),(.06,.2),(.06,.32),(0,.32)],OR,ORJ); m.inst('cariatide',x,6.05,.10,s_=(1.5,1.62,1.3),col='#c5b797'); m.inst('tete',x,7.05,.12,s_=(.55,.62,.7),col='#c5b797')
    f.corniche(7.72,0,W,corn(.46,.34),res=[(x-.32,x+.32,.12) for x in PX])
    # premier étage : serlienne au milieu
    for a in (6.5-o,11.95-o): f.fen(a,a+1.42,8.42,10.55,0,1,2,4,appui=False); f.fen(a,a+1.42,10.88,11.95,0,1,2,2,appui=False); [m.inst('chap_ion',q,10.52,.0,s_=(.26,.22,.28)) for q in (a-.13,a+1.55)]; f.corniche(10.72,a-.22,a+1.64,band(.14,.10))
    f.fen(9.25-o,10.62-o,8.42,11.55,0,1,3,7,ap=1,cham=.13,appui=False)
    for q in (9.03-o,10.84-o): m.tour([(.15,8.42),(.15,8.55),(.11,8.62),(.115,9.4),(.095,10.5)],x=q,z=.16,n=12,mat=PIERRE,col=T2,cols=[(OR,ORJ),(OR,ORJ)]); m.inst('chap_ion',q,10.48,.04,s_=(.34,.24,.30))
    m.inst('console',c,11.5,.02,s_=(.55,.72,.7),col=ORJ)
    for x in PX: f.pilastre(x,.5,8.3,12.08,.14,base=.24,chap='ion',ch=.28)
    f.corniche(12.15,0,W,corn(.42,.36),res=[(x-.30,x+.30,.12) for x in PX])
    # second étage, trois baies cintrées
    for a in (6.5-o,9.2-o,11.92-o): f.fen(a,a+1.42,13.5,15.95,0,1,3,6,ap=1,cham=.15); f.balustrade(a-.1,a+1.52,12.76,13.4,.06,.21)
    for x in PX: f.pilastre(x,.46,12.72,16.32,.14,base=.20,chap='cor',ch=.50)
    f.corniche(16.42,0,W,corn(.85,.62)); f.modillons(16.52,.34,.1,W-.1,.05,.42,12,.17)
    # pignon à ailes creuses
    L=courbe([(.62,17.32),('b',(1.6,17.4),(2.1,18.4),(2.1,20.3)),(2.1,20.75)]); c=4.17; f.sil=union(poly(np.r_[[(0,0),(0,17.3)],L,miroir(L,c),[(W,17.3),(W,0)]])); f.pignon(L[:-1],0,prof=[(.16,-.35),(.16,.12),(.10,.16),(.04,.10),(0,.05),(0,0)]); f.pignon(miroir(L[:-1],c),0,prof=[(.16,-.35),(.16,.12),(.10,.16),(.04,.10),(0,.05),(0,0)])
    f.fen(9.28-o,10.62-o,17.55,20.15,.56,1,2,(4,4)); [m.box(x-.17,x+.17,17.3,20.6,0,.07,PIERRE,T2,'alr') for x in (8.45-o,8.95-o,10.95-o,11.45-o)]; f.corniche(20.5,1.9,6.44,band(.3,.22)); f.fronton(1.45,6.9,20.95,1.35,.42); m.box(3.55,4.8,22.18,22.45,-.35,.2,PIERRE,T2,'avlrh'); m.box(3.85,4.5,22.45,22.68,-.3,.12,PIERRE,T2,'avlrh'); m.inst('urne',c,22.68,-.08,s_=.95,col='#9b9484')
    for s in (-1,1): m.box(c+s*1.95-.28,c+s*1.95+.28,21.5,22.05,-.3,.1,PIERRE,T2,'avlrh'); m.inst('urne',c+s*1.95,22.05,-.1,s_=.72,col='#9b9484'); x=.34 if s<0 else W-.34; m.box(x-.3,x+.3,17.3,18.6,-.35,.08,PIERRE,T2,'avlr'); f.corniche(18.55,x-.3,x+.3,band(.16,.1),z=.08); m.box(x-.3,x+.3,18.6,18.72,-.35,.08,PIERRE,T2,'h'); m.inst('urne',x,18.72,-.12,s_=.78,col='#9b9484')
    f.fini(); toit(m,.4,W-.4,17,21.3,-.4,-13); cheminee(m,.7,-3,17,20.9); store(m,.15,3.95,4.2,.85,1.25,.14); return W
def chaloupe(m):
    f=Facade(m,None,T3,graine=24); W=8.5; o=14.1; c=18.38-o; XF=(15.0-o,20.1-o); w=1.58; PX=[14.52-o,17.02-o,19.62-o,22.12-o]
    for a in XF: f.vitrine(a-.35,a+w+.25,.3,3.7,nx=2,bois='#3f2a22')
    f.porte(c-.75,c+.75,.15,3.2,imposte=.6,verre=True,bois='#3f2a22'); m.moulure(ARCHI(.22,.16),surbaisse(c-1.05,c+1.05,3.95,.85,10),'xy',0,PIERRE,T3); [m.inst('chute',c+s*.55,3.85,.05,s_=(.9,.75,1),rz=-s*.7) for s in (-1,1)]
    f.corniche(4.2,0,W,band(.22,.22))
    for a in XF:
        f.fen(a,a+w,5.35,7.15,0,1,2,4); m.inst('tete',a+w/2,4.55,.0,s_=(.5,.52,.6),col='#d9b04a'); [m.inst('feston',a+w/2+s*.42,4.55,0,s_=(.55,.8,.8)) for s in (-1,1)]
        f.fen(a,a+w,8.35,12.1,.64,1,2,(3,6)); m.moulure([(.16,0),(.16,.22),(.10,.26),(.02,.14),(0,0)],surbaisse(a-.12,a+w+.12,12.42,.42,10),'xy',0,PIERRE,T3); f.corniche(12.28,a-.12,a+w+.12,band(.14,.18)); f.fen(a,a+w,13.35,15.65,0,1,2,5)
    # médaillon et portique du milieu
    m.moulure(ARCHI(.20,.20),ogive(c-1.0,c+1.0,5.9,1.0,12),'xy',0,PIERRE,T3,bouts=False); [m.box(c+s*1.1-.12,c+s*1.1+.12,4.35,5.9,0,.18,PIERRE,T3,'alrh') for s in (-1,1)]; m.moulure(ARCHI(.17,.24),ellipse(c,5.85,.52,.60,26)[::-1][:-1],'xy',0,PIERRE,T3,ferme=True); m.plaque(poly(ellipse(c,5.85,.52,.60)[:-1]),.02,PIERRE,'#b7ab97'); m.inst('buste',c,5.32,.10,s_=1.02,col='#c9bda6'); [m.inst('chute',c+s*.98,5.1,.18,s_=(.8,.75,1)) for s in (-1,1)]
    f.fen(c-.76,c+.76,8.4,12.2,.63,1,2,(3,6)); f.fen(c-.64,c+.64,13.35,15.65,0,1,2,5); [m.box(c+s*1.0-.13,c+s*1.0+.13,8.35,12.3,0,.20,PIERRE,T3,'alr') for s in (-1,1)]; f.corniche(12.3,c-1.2,c+1.2,band(.26,.26),z=.12); f.fronton(c-1.2,c+1.2,12.62,.62,.34); m.inst('rinceau',c-.45,13.15,.30,s_=(1.0,1.6,1.4),rz=.42); m.inst('rinceau',c+.45,13.15,.30,s_=(-1.0,1.6,1.4),rz=-.42); m.inst('coquille',c,13.2,.32,s_=.45)
    # balcon
    m.box(c-1.45,c+1.45,7.42,7.68,0,1.0,PIERRE,T3); f.corniche(7.46,c-1.5,c+1.5,band(.26,.14),z=1.0,fond=1.0); f.balustrade(c-1.2,c+1.2,7.7,8.55,.88,.2); [f.balustrade(0,0,0,0,0) if 0 else None for _ in ()]
    for s in (-1,1):
        m.box(c+s*1.32-.13,c+s*1.32+.13,7.68,8.62,.74,1.0,PIERRE,T3,'avlrh'); m.inst('urne_or',c+s*1.32,8.62,.87,s_=.72); m.inst('console',c+s*1.02,6.35,.0,s_=(.55,1.08,1.5),col=T3)
        with m.pose(c+s*1.32,0,.44,pi/2): f.balustrade(-.36,.36,7.7,8.55,0,.2)
    # ordre colossal
    for x in PX: f.pilastre(x,.72,4.45,7.35,.12,base=0,chap='ion',ch=.34); f.pilastre(x,.72,7.6,15.95,.18,base=.45,bor=False,chap='cor',ch=.86,canne=(9.7,11.85,True),panneau=False)
    f.corniche(7.36,0,W,corn(.26,.26),res=[(x-.42,x+.42,.16) for x in PX]); 
    # entablement
    R=[(x-.44,x+.44,.17) for x in PX]; f.corniche(15.98,0,W,band(.26,.14),res=R); m.box(0,W,16.28,16.80,0,.05,PIERRE,T3,'a'); 
    n=9
    for i in range(n): m.inst('rinceau',.5+(W-1)*i/(n-1),16.32,.05,s_=(1.02,2.0,1.6))
    f.denticules(16.86,.13,0,W,.05,.12,.16,ORJ,OR); f.corniche(17.0,-.1,W+.1,corn(.34,.52)); f.fronton(-.42,W+.42,17.42,2.15,.5,base=False); T=poly([(1.35,17.55),(W-1.35,17.55),(c,19.0)]); m.relief(T.difference(T.buffer(-.10,join_style=2)),.10,.16,PIERRE,T3,.02)
    for s in (-1,1):
        for i in range(17):
            u=(i+.8)/18; x=c+s*(W/2+.1)*(1-u); m.box(x-.05,x+.05,17.42+1.98*u-.17,17.42+1.98*u-.03,.10,.40,OR,ORJ,'alrb',grain=9)
        m.inst('rinceau',c+s*2.35,17.62,.10,s_=(s*1.3,1.5,1.4))
    # couronnement
    for s in (-1,1):
        x=.42 if s<0 else W-.42; m.box(x-.27,x+.27,17.3,20.0,-.45,.05,PIERRE,T3,'avlr'); f.corniche(19.92,x-.27,x+.27,band(.16,.12),z=.05,fond=.5); m.box(x-.3,x+.3,20.0,20.08,-.45,.08,PIERRE,T3,'h'); m.inst('urne_or',x,20.08,-.2,s_=1.05)
        a,b=(x+s*-.27,c+s*1.55); y0,y1=18.75,19.75; k=8
        for i in range(k): u=(i+.5)/k; m.inst('balustre',a+(b-a)*u,y0+(y1-y0)*u,-.12,s_=(.7,.62,.7),col=T3)
        q=[(a,y0+.60),(b,y1+.60)]; q=q if a<b else q[::-1]; m.moulure([(.14,-.24),(.14,.0),(.05,.03),(0,0),(0,-.24)],q,'xy',0,PIERRE,T3); P=poly([(a,y0-.05),(b,y1-.05),(b,y1-1.6),(a,y0-1.6)]); m.relief(P,-.24,.0,PIERRE,T3); m.inst('feston',c+s*2.05,20.45,-.02,s_=(1.15*s,1.35,1.4),rz=s*.85); volute(f,c+s*1.72,20.45,.34,-s,.1)
    P=courbe([(c-1.45,19.3),(c-1.45,20.2),('b',(c-1.42,21.0),(c-1.12,21.2),(c-1.12,21.7)),(c-1.12,22.15)]); m.relief(poly(np.r_[P,miroir(P,c)]),-.42,.02,PIERRE,T3,.02,dos=True); [m.box(c+s*.92-.18,c+s*.92+.18,19.5,22.1,0,.14,PIERRE,T3,'alr') for s in (-1,1)]
    f.corniche(22.1,c-1.35,c+1.35,corn(.28,.26),z=.02,fond=.45); H=surbaisse(c-1.25,c+1.25,22.4,1.05,12); m.relief(poly(np.r_[[(c-1.25,22.35)],H,[(c+1.25,22.35)]]),-.42,.0,PIERRE,T3,dos=True); f.pignon(H,0,prof=[(.18,-.42),(.18,.24),(.12,.28),(.03,.18),(0,0)]); [volute(f,c+s*.62,22.72,.24,s,.18) for s in (-1,1)]
    m.inst('cartouche',c,20.0,.05,s_=(1.15,1.30,1.6)); m.inst('cartouche',c,21.35,.10,s_=(1.0,1.15,1.6)); m.inst('feston',c-.5,21.65,.12,s_=(.8,1,1.3)); m.inst('feston',c+.5,21.65,.12,s_=(.8,1,1.3)); [m.inst('chute',c+s*1.35,22.3,-.05,s_=(1.3,.95,1.5),rz=s*.8) for s in (-1,1)]
    m.box(c-.42,c+.42,23.4,23.68,-.42,.2,PIERRE,T3,'avlrh'); m.inst('st_homo',c,23.68,-.1,s_=2.85,col='#cfc7b8')
    f.sil=rect(0,W,0,17.3); f.fini(); toit(m,.4,W-.4,17,21.6,-.6,-13); store(m,.1,2.35,4.15,.7,1.1,.14); store(m,3.0,5.9,3.95,.7,1.3,.2); store(m,6.1,W-.05,4.05,.85,1.2,.14); return W
def ange(m):
    f=Facade(m,None,T4,graine=23); W=5.6; o=22.6; X=[(22.92-o,23.95-o),(24.6-o,25.72-o),(26.33-o,27.35-o)]; PX=[.22,24.27-o,26.02-o,W-.24]; c=(X[1][0]+X[1][1])/2
    f.vitrine(.35,1.9,.3,3.6,bois='#4a3428'); f.porte(2.15,3.1,.15,3.4,imposte=.7,verre=True,bois='#4a3428'); f.vitrine(3.4,5.3,.3,3.6,nx=2,bois='#4a3428'); f.corniche(3.95,0,W,corn(.46,.34))
    for i,(a,b) in enumerate(X):
        f.fen(a,b,5.25,7.0,0,1,2,4,appui=False); f.fen(a,b,8.12,10.22,.66,1,2,(2,4),appui=False); f.fen(a,b,11.2,13.35,.64,1,2,(2,4),appui=False); f.fen(a,b,14.2,15.72,0,1,2,4,appui=False)
        if i!=1: m.inst('tete',(a+b)/2,7.45,0,s_=(.42,.5,.5),col='#cba04a'); [m.inst('feston_p',(a+b)/2+s*.33,7.45,0,s_=(.45,.7,.6),col='#cdb27a') for s in (-1,1)]
    for y0,y1 in ((10.36,11.0),(13.48,14.08)): f.balustrade(X[1][0],X[1][1],y0,y1,.0,.17)
    for k,(x,ch) in enumerate(((.62,'1'),(1.0,'6'),(3.98,'9'),(4.42,'7'))): chiffre(m,ch,x,13.62,.03,.36)
    for x in PX: f.pilastre(x,.40,4.45,7.2,.10,chap='ion',ch=.24); m.box(x-.2,x+.2,7.42,9.45,0,.10,PIERRE,T4,'alr'); f.boite_moul(x,.40,9.45,.22,.10,0,[(0,0),(.04,.03),(.04,.10),(.02,.16),(0,.22)],OR,ORJ); f.pilastre(x,.40,9.67,15.98,.10,chap='cor',ch=.60)
    f.corniche(7.2,0,W,band(.24,.18),res=[(x-.24,x+.24,.08) for x in PX]); f.corniche(16.05,0,W,band(.3,.14),res=[(x-.24,x+.24,.10) for x in PX]); f.denticules(16.62,.14,0,W,.05,.12,.15,'#d8cbb0'); f.corniche(16.76,0,W,corn(.34,.42))
    # balcon rond
    with m.pose(c,0,0):
        m.tour([(0,7.02),(.35,7.1),(.72,7.3),(.80,7.38),(.80,7.5),(0,7.5)],n=16,a0=-pi/2,a1=pi/2,mat=PIERRE,col=T4); m.tour([(.76,8.18),(.82,8.22),(.82,8.32),(.68,8.32),(.68,8.18)],n=16,a0=-pi/2,a1=pi/2,mat=PIERRE,col=T4)
        for i in range(11): a=-pi/2+pi*(i+.5)/11; m.inst('balustre',.74*np.sin(a),7.5,.74*np.cos(a),s_=.70,col='#d3c7ae')
        [m.inst('boule_or',s*.74,8.32,.1,s_=.3) for s in (-1,1)]
    c=25.12-o; L=courbe([(.55,17.1),(.55,17.95),('b',(1.05,17.9),(1.15,18.4),(1.0,19.0)),('b',(.9,19.6),(1.05,20.0),(1.55,20.05)),(1.55,20.9)]); f.sil=union(rect(0,W,0,17.2),poly(np.r_[[(.55,17.0)],L,miroir(L,c),[(2*c-.55,17.0)]]),rect(.02,.55,17,18.3),rect(2*c-.55,W-.02,17,18.3)); f.pignon(L[1:-1],0); f.pignon(miroir(L[1:-1],c),0); f.fen(c-.46,c+.46,17.3,19.62,.62,1,2,(3,5),cham=.10)
    for s in (-1,1):
        f.pilastre(c+s*.98,.36,17.15,20.72,.10,chap='cor',ch=.46); m.moulure(ARCHI(.09,.06),ogive(c+s*1.75-.28,c+s*1.75+.28,17.75,1.,6),'xy',0,PIERRE,T4,bouts=False); x=.28 if s<0 else W-.26; f.corniche(18.2,x-.27,x+.27,band(.14,.08)); m.inst('boule_or',x,18.34,-.1,s_=.34)
        m.box(c+s*.9-.24,c+s*.9+.24,21.45,21.85,-.3,.08,PIERRE,T4,'avlrh'); m.inst('urne',c+s*.9,21.85,-.1,s_=.68,col='#a59c8a')
    f.corniche(20.72,c-1.35,c+1.35,corn(.26,.24)); f.fronton(c-1.42,c+1.42,21.02,.75,.32); m.box(c-.32,c+.32,21.8,22.15,-.3,.1,PIERRE,T4,'avlrh'); m.inst('urne',c,22.15,-.1,s_=.95,col='#a59c8a')
    f.fini(); toit(m,.35,W-.35,16.9,20.8,-.4,-13); cheminee(m,.35,-2.5,16.5,20); cheminee(m,W-.4,-2.5,16.5,19.8); store(m,.1,W-.1,4.0,.8,1.2,.14); return W
def chiffre(m,ch,x,y,z,h,mat=OR,col=ORJ):
    P={'1':[(.3,1),(.3,0)],'6':[(.6,.9),(.2,.7),(.05,.35),(.2,.03),(.5,.05),(.6,.3),(.4,.5),(.1,.4)],'9':[(.1,.1),(.5,.3),(.62,.65),(.5,.97),(.2,.95),(.08,.7),(.25,.5),(.58,.6)],'7':[(.05,.95),(.62,.95),(.25,0)],'8':[(.35,.5),(.1,.72),(.35,.98),(.6,.72),(.35,.5),(.05,.25),(.35,.02),(.65,.25),(.35,.5)]}[ch]; m.relief(ligne([(x+a*h,y+b*h) for a,b in P],h*.17),z-.02,z+.04,mat,col,.008,grain=9)
def joseph(m):
    f=Facade(m,None,T5,graine=22); W=7.4; o=28.2; X=[(.28,1.42),(2.05,3.2),(3.88,5.02),(5.68,6.82)]
    f.porte(.25,1.15,.15,3.5,imposte=.8,verre=True,bois='#5b2f22'); f.vitrine(1.45,3.35,.3,3.7,bois='#5b2f22'); f.porte(3.6,4.6,.15,3.5,imposte=.8,verre=True,bois='#5b2f22'); f.vitrine(4.8,7.1,.3,3.7,nx=2,bois='#5b2f22'); f.corniche(4.0,0,W,corn(.44,.32)); m.box(.15,3.7,3.95,4.22,.05,.34,BOIS,'#1f5a45','alrhb'); m.box(3.85,W-.1,3.95,4.22,.05,.34,BOIS,'#1f5a45','alrhb')
    for i,(a,b) in enumerate(X):
        f.fen(a,b,5.55,7.25,0,1,2,4,cham=.07,cd=.04); f.fen(a,b,8.45,12.15,.63,1,2,(3,6),cham=.07,cd=.04); f.fen(a,b,13.42,16.02,.66,1,2,(2,4),cham=.07,cd=.04)
        if i in (0,3): f.balustrade(a,b,7.42,8.28,.0,.17)
        else: m.inst('cartouche',(a+b)/2,4.62,0,s_=(.85,.62,1.))
        m.box(a-.32,a-.18,4.6,16.2,0,.04,PIERRE,T5,'alr') if i else None
    f.corniche(12.98,0,W,band(.26,.20)); f.corniche(12.4,0,W,band(.12,.08)); f.corniche(16.3,0,W,band(.14,.08)); f.corniche(16.72,0,W,corn(.36,.36)); c=31.75-o
    L=courbe([(.5,17.1),(.5,18.0),('b',(1.1,18.05),(1.15,18.8),(1.05,19.7)),(1.05,19.75)]); H=courbe([(1.38,20.05),('b',(1.3,20.9),(1.9,20.8),(2.15,20.95)),('b',(2.5,21.2),(2.35,21.6),(2.2,21.95)),(2.2,22.1)])
    f.sil=union(rect(0,W,0,17.2),poly(np.r_[[(.5,17)],L,miroir(L,c),[(2*c-.5,17)]]),poly(np.r_[[(1.38,19.7)],H,miroir(H,c),[(2*c-1.38,19.7)]]),rect(.02,.5,17,18.35),rect(2*c-.5,W-.02,17,18.35)); f.pignon(L[1:-1],0); f.pignon(miroir(L[1:-1],c),0); f.pignon(H[:-1],0); f.pignon(miroir(H[:-1],c),0); f.corniche(19.72,c-2.62,c+2.62,corn(.3,.26))
    for s in (-1,1):
        f.fen(c+s*.88-.34,c+s*.88+.34,17.15,19.05,0,0,2,6,ap=1,cham=.12); m.moulure(ARCHI(.09,.05),ellipse(c+s*2.6,17.55,.30,.34,18)[::-1][:-1],'xy',0,PIERRE,T5,ferme=True); m.moulure(ARCHI(.09,.05),ellipse(c+s*.85,20.55,.30,.36,18)[::-1][:-1],'xy',0,PIERRE,T5,ferme=True); volute(f,c+s*1.95,20.45,.32,-s,.08); [m.box(c+s*q-.14,c+s*q+.14,17.1,19.7,0,.05,PIERRE,T5,'alr') for q in (.3,1.45)]; m.box(c+s*.18-.0,c+s*.18+.0,1,1,0,0,PIERRE,T5,'') ; x=.26 if s<0 else W-.26; f.corniche(18.3,x-.26,x+.26,band(.12,.08)); m.inst('boule_or',x,18.42,-.1,s_=.34)
    f.fronton(c-1.7,c+1.7,22.2,.92,.36); m.box(c-.34,c+.34,23.05,23.4,-.3,.12,PIERRE,T5,'avlrh'); m.inst('urne',c,23.4,-.08,s_=1.12,col='#a59c8a')
    f.fini(); toit(m,.4,W-.4,16.9,21.6,-.4,-13); cheminee(m,W-1.2,-2.5,17.5,19.4,.6); return W
def cerf(m):
    f=Facade(m,None,T6,graine=20); W=3.55; o=35.6; X=[(.32,1.42),(1.92,3.02)]; c=37.2-o
    f.porte(.3,1.05,.15,3.0,imposte=.6,verre=True,bois='#4a3428'); f.vitrine(1.35,3.2,.3,3.6,nx=2,bois='#4a3428'); f.corniche(4.05,0,W,corn(.4,.28))
    for a,b in X: f.fen(a,b,5.7,8.05,.66,1,2,(2,4),cham=.06,cd=.04); f.fen(a,b,9.2,10.92,.68,1,2,(2,3),cham=.06,cd=.04); f.fen(a,b,11.9,13.45,.66,1,2,(2,3),cham=.06,cd=.04); m.inst('blason',(a+b)/2,5.0,0,s_=(.55,.5,.8),col='#3f5a48'); m.inst('blason',(a+b)/2,8.45,0,s_=(.55,.5,.8),col='#7c3a2a')
    f.corniche(5.45,0,W,band(.12,.09)); f.corniche(9.0,0,W,band(.12,.09)); f.corniche(11.15,0,W,band(.16,.11)); f.corniche(13.62,0,W,band(.12,.08)); f.corniche(14.45,0,W,corn(.24,.22)); L=courbe([(.42,14.7),(.42,15.7),('b',(.85,15.75),(1.0,16.1),(1.0,16.6)),(.9,16.95),('b',(1.05,17.5),(1.35,17.7),(1.65,17.72))]); f.sil=union(rect(0,W,0,14.8),poly(np.r_[[(.42,14.5)],L,miroir(L,c)[1:],[(2*c-.42,14.5)]]),rect(.02,.42,14.5,15.95),rect(2*c-.42,W-.02,14.5,15.95)); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0); f.fen(c-.34,c+.34,14.78,16.1,0,0,2,5,ap=1,cham=.13); f.disq(c,16.78,.16,cham=.12); [volute(f,c+s*.95,15.12,.2,s,.06) for s in (-1,1)]
    for s in (-1,1): x=.22 if s<0 else W-.24; f.corniche(15.9,x-.22,x+.22,band(.12,.07)); m.inst('urne',x,16.02,-.1,s_=.62,col='#a59c8a')
    m.box(c-.22,c+.22,17.7,17.88,-.3,.1,PIERRE,T6,'avlrh'); m.inst('urne',c,17.88,-.08,s_=.95,col='#a59c8a'); f.fini(); toit(m,.3,W-.3,14.6,17.6,-.4,-10); m.quad((W,0,-10),(W,0,0),(W,14.6,0),(W,14.6,-10),BRIQUE,'#94553f'); store(m,.95,W-.1,4.1,.8,1.2,.14); return W
RANG=[('amman',amman,0,5.75),('pigeon',pigeon,5.75,14.1),('chaloupe',chaloupe,14.1,22.6),('ange',ange,22.6,28.2),('joseph',joseph,28.2,35.6),('cerf',cerf,35.6,39.15)]
