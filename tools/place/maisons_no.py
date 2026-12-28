"""Côté nord-ouest : numéros 7 à 1 (Renard, Cornet, Louve, Sac, Brouette, Roi d'Espagne)."""
from maisons_ne import *
def renard(m):
    T='#b6a88f'; G='#8d8c86'; f=Facade(m,None,T,graine=7); W=7.9; X=[(.88,1.92),(2.68,3.72),(4.45,5.5),(6.25,7.3)]; P=[.38,2.3,4.08,5.88,7.55]
    for i,(a,b) in enumerate(X): (f.vitrine(a-.1,b+.12,.3,3.72,bois='#4b2a1e') if i<3 else f.porte(a-.05,b+.1,.15,3.7,imposte=.9,verre=True,bois='#5a3020')); f.fen(a,b,5.0,6.3,0,1,2,3,appui=False); m.inst('relief%d'%(1+i%3),(a+b)/2,4.0,.02,s_=(1.18,1.45,1.6),col='#c2b69d')
    for i,x in enumerate(P): m.box(x-.27,x+.27,0,6.3,0,.22,BLEUE,G,'alr'); m.box(x-.30,x+.30,0,1.1,0,.27,BLEUE,G,'alrh'); f.boite_moul(x,.54,1.12,.24,.22,0,[(0,0),(.04,.03),(.04,.12),(.01,.2),(0,.24)],OR,ORJ); (m.inst('cariatide',x,4.75,.32,s_=(1.75,1.62,2.0),col='#a9a090') if 0<i<4 else None)
    f.corniche(4.72,0,W,band(.18,.14)); f.corniche(6.32,0,W,corn(.52,.85)); m.box(0,W,6.84,6.92,0,.85,PIERRE,T,'h')
    for i,(a,b) in enumerate([(0.55,2.0),(2.6,3.8),(4.35,5.6),(6.15,7.3)]): f.balustrade(a,b,6.9,7.88,.70,.2,'balustre_or',col=G)
    for x in P: m.box(x-.28,x+.28,6.9,7.92,.58,.84,BLEUE,G,'avlrh')
    for a,b in X: f.fen(a,b,7.95,11.8,.66,1,3,(4,8),appui=False); f.fen(a-.08,b-.1,13.35,16.7,.64,1,3,(4,7),appui=False)
    for i,x in enumerate(P):
        x=x-.2; m.box(x-.26,x+.26,6.95,11.9,0,.12,PIERRE,T,'alr'); m.inst('cul',x,8.05,.10,s_=(.62,.72,.55),col='#c2b69d'); m.inst(['st_f','st_c','st_a','st_e','st_c'][i],x,8.75,.36,s_=2.42,col='#cdc5b4'); f.boite_moul(x,.52,11.72,.22,.12,0,[(0,0),(.02,.03),(.05,.12),(.07,.15),(.07,.22),(0,.22)],OR,ORJ)
    f.corniche(11.95,0,W,band(.18,.16)); [m.inst('rinceau',.6+1.12*i,12.3,.03,s_=(1.2,2.1,1.5)) for i in range(7)]; f.corniche(12.88,0,W,corn(.36,.36)); 
    c=3.9; [m.relief(poly([(c+.10*np.cos(a-.12),12.62+.10*np.sin(a-.12)),(c+.42*np.cos(a),12.62+.42*np.sin(a)),(c+.10*np.cos(a+.12),12.62+.10*np.sin(a+.12))]),.10,.16,OR,ORJ) for a in np.linspace(0,2*pi,17)[:-1]]; m.inst('boule_or',c,12.45,.12,s_=.34)
    for i,x in enumerate((.32,2.12,3.88,5.65,7.35)):
        m.box(x-.25,x+.25,13.24,16.95,0,.10,PIERRE,T,'alr')
        if i!=2: m.inst('cariatide',x,14.1,.12,s_=(1.55,2.55,1.8),col='#cdc5b4'); m.inst('chute',x,13.45,.22,s_=(.8,1.35,1.2)); m.inst('chap_ion',x,16.6,.0,s_=(.5,.30,.34))
        else: m.inst('chute',x,14.2,.12,s_=(1.35,2.55,2.)); m.inst('chap_cor',x,16.55,0,s_=(.55,.42,.34)); m.inst('cartouche',x,13.4,.10,s_=(.55,.55,1))
    f.corniche(16.98,0,W,band(.16,.14)); [m.inst('rinceau',.5+.98*i,17.18,.03,s_=(1.02,1.35,1.2)) for i in range(8) if i not in (3,)]; f.corniche(17.5,0,W,corn(.34,.40)); [chiffre(m,ch,3.55+.2*i,17.18,.06,.27) for i,ch in enumerate('1699')]
    # pignon
    L=courbe([(1.05,17.8),(1.05,20.35),('b',(1.45,20.4),(1.62,20.9),(1.62,21.6)),(1.62,21.9)]); f.sil=union(rect(0,W,0,18),poly(np.r_[[(1.05,17.5)],L,miroir(L,c+.1),[(2*c+.2-1.05,17.5)]]),rect(.05,1.05,17.5,19.9),rect(6.95,W-.05,17.5,19.9)); c=4.0; f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0)
    f.fen(c-.55,c+.55,19.3,21.85,0,1,2,6,ap=1,cham=.16,bois='#4b2a1e'); [f.fen(c+s*2.6-.33,c+s*2.6+.33,19.05,19.85,0,0,3,3,ap=1,cham=.14,bois='#4b2a1e') for s in (-1,1)]; [m.inst('relief2',c+s*2.6,18.25,.02,s_=(1.35,1.45,1.6),col='#d1b985') for s in (-1,1)]; f.corniche(18.95,0,W,band(.12,.10))
    for s in (-1,1): m.inst('chute',c+s*1.75,19.85,.03,s_=(.9,1.35,1.2)); [m.inst('cartouche',c+s*1.05,y,.02,s_=(.36,.42,.8)) for y in (19.2,20.5)]; x=.42 if s<0 else 7.35; f.corniche(19.85,x-.4,x+.4,band(.16,.10)); m.box(x+s*-.15-.2,x+s*-.15+.2,20.0,20.9,-.3,.06,PIERRE,T,'avlrh'); m.inst('candelabre',x-s*.15,20.9,-.12,s_=(1.5,1.5,1.5)); volute(f,c+s*3.3,19.45,.3,s,.10)
    f.corniche(21.85,c-2.7,c+2.7,band(.22,.24)); H=surbaisse(c-2.62,c+2.62,22.05,1.42,14); f.sil=union(f.sil,poly(np.r_[[(c-2.62,22.0)],H,[(c+2.62,22.0)]])); f.pignon(H,0,prof=[(.20,-.35),(.20,.30),(.12,.36),(.03,.20),(0,0)]); m.moulure(ARCHI(.12,.12),ogive(c-1.0,c+1.0,21.9,.95,8),'xy',0,PIERRE,T,bouts=False); m.inst('cartouche',c,22.12,.10,s_=(1.35,1.0,1.4)); m.plaque(disque(c,22.52,.26),.24,PIERRE,'#2c5a78'); [volute(f,c+s*1.35,23.35,.26,s,.12) for s in (-1,1)]
    m.tour([(.95,23.3),(.95,23.6),(.80,23.7),(.55,24.3),(.60,24.45),(.60,24.6),(0,24.6)],x=c,z=-.25,n=4,facettes=True,phase=pi/4,mat=PIERRE,col='#a9a99c'); m.inst('feston',c,24.1,.12,s_=(.9,.9,1.)); m.inst('st_eveque',c,24.6,-.25,s_=2.55); f.fini(); toit(m,.4,W-.4,17.6,22.6,-.5,-14,tm='#6e4a3e'); m.quad((0,0,0),(0,0,-14),(0,17.7,-14),(0,17.7,0),BRIQUE,'#7a4b3c'); return W
def cornet(m):
    T='#c4b59a'; f=Facade(m,None,T,graine=6); W=6.1; X=[(.82,1.92),(2.5,3.58),(4.4,5.52)]; P=[.38,2.2,4.0,5.75]; c=3.03; d0=(len(m.V),len(m.I))
    for i,(a,b) in enumerate(X):
        (f.vitrine(a,b,1.05,3.15,bois='#5a3020',alle=.12,imp=.45) if i<2 else f.porte(a,b,.2,3.1,imposte=.7,verre=True,bois='#5a3020')); f.fen(a+.05,b-.08,4.65,5.9,0,1,2,3,appui=False); f.fen(a,b,7.42,11.3,0,0,5,11,appui=False,bois='#6a3a24'); f.fen(a,b,12.9,15.15,0,1,2,6,ap=.32,bois='#6a3a24'); f.disq((a+b)/2,15.85,.48,rx=.60,cham=.13)
        (f.balustrade(a+.03,b-.05,3.82,4.55,.0,.2) if i!=1 else m.inst('cartouche',(a+b)/2,3.75,.02,s_=(1.1,.95,1.2)))
    for x in P:
        for k in range(11): m.box(x-.36,x+.36,.05+.55*k,.55+.55*k,0,.12,PIERRE,T,'alrhb',grain=9)
        m.box(x-.24,x+.24,7.4,11.4,0,.13,PIERRE,T,'alr'); f.boite_moul(x,.48,11.36,.26,.13,0,[(0,0),(.02,.04),(.06,.16),(.08,.18),(.08,.26),(0,.26)],OR,ORJ); m.inst('urne_or',x,7.85,.30,s_=(1.1,1.15,1.1)); m.inst('buste',x,8.95,.30,s_=.75,col='#a9a294'); m.inst('cul',x,7.3,.16,s_=(.42,.5,.4),col=T); m.inst('chute',x,13.05,.05,s_=(1.35,3.1,1.8))
    f.corniche(3.35,0,W,band(.16,.12)); f.corniche(6.0,0,W,band(.18,.12),mat=OR,col=ORJ); f.corniche(6.35,0,W,corn(.55,.50)); f.corniche(11.62,0,W,corn(.62,.52)); f.corniche(12.35,0,W,band(.14,.12)); f.corniche(16.6,0,W,corn(.62,.55)); f.corniche(17.25,0,W,band(.12,.42)); 
    # la poupe du navire
    for i in range(4): x=1.85+.78*i; f.fen(x-.25,x+.25,17.95,19.65,0,0,2,5,ap=1,cham=.08,bois='#6a3a24'); m.tour([(.09,17.8),(.07,19.4),(.11,19.5)],x=x-.39,z=.10,n=8,mat=PIERRE,col=T) if i else None
    m.inst('st_assise',.95,17.35,.35,s_=(1.75,2.6,1.6),col='#cbc1ac'); m.inst('st_assise',5.1,17.35,.35,s_=(-1.75,2.6,1.6),col='#cbc1ac'); m.inst('amour',2.95,17.35,.45,s_=(1.1,1.35,1.1),col='#cbc1ac'); m.inst('lion',1.75,17.35,.42,s_=(1.3,1.2,1.2),col='#cbc1ac'); m.inst('lion',4.25,17.35,.42,s_=(-1.3,1.2,1.2),col='#cbc1ac')
    [m.inst('tete',.55+.92*i,19.72,.10,s_=(.42,.55,.9),col='#cbb27a') for i in range(6)]; f.corniche(20.2,-.02,W+.02,corn(.34,.62)); m.box(0,W,20.5,20.56,0,.62,PIERRE,T,'h'); f.balustrade(.1,W-.1,20.52,21.4,.48,.24); [m.box(x-.12,x+.12,20.52,21.42,.36,.62,PIERRE,T,'avlrh') for x in (.12,W-.12)]
    for i in range(4): x=1.72+.90*i; f.fen(x-.31,x+.31,21.2,22.72,0,0,1,1,ap=.7,cham=.10,bois='#6a3a24',typ=.5); [m.box(x-.27,x+.27,21.25+.09*k,21.31+.09*k,-.2,-.14,BOIS,'#6a3a24','ah',grain=9) for k in range(15)]
    f.corniche(22.85,.1,W-.1,corn(.34,.42)); L=courbe([(.18,23.1),('b',(.75,23.3),(1.05,24.0),(1.18,25.2)),(1.32,26.1)]); f.sil=union(rect(0,W,0,21.0),rect(.35,W-.35,20.9,23.1),poly(np.r_[L,miroir(L,c)])); f.pignon(L,0,prof=[(.12,-.4),(.12,.14),(.07,.18),(0,.06),(0,0)]); f.pignon(miroir(L,c),0,prof=[(.12,-.4),(.12,.14),(.07,.18),(0,.06),(0,0)]); f.corniche(26.0,1.05,W-1.09,corn(.34,.34))
    m.moulure(ARCHI(.13,.12),ellipse(c-.08,24.2,.34,.50,26)[::-1][:-1],'xy',0,OR,ORJ,ferme=True); m.inst('buste',c-.08,23.78,.03,s_=(.55,.85,.7),col='#cbc1ac')
    for s in (-1,1): m.inst('trophee',c+s*.95-.08,23.45,-.08,s_=(1.25,1.5,1.2),col='#cbc1ac'); m.inst('st_d',c+s*1.85-.08,23.55,.12,s_=(2.0*s,2.05,2.0),col='#c5bca9'); m.relief(ligne([(c+s*1.45,23.05),(c+s*.75,23.5)],.10),0,.14,OR,ORJ,.02); m.relief(ligne([(c+s*1.0,25.0),(c+s*1.35,25.6)],.14),0,.14,OR,ORJ,.02); m.inst('lion',c+s*1.0-.08,26.36,.0,s_=(s*1.75,1.75,1.5),col=ORJ)
    m.inst('cartouche',c-.08,26.3,.05,s_=(1.0,1.45,1.4)); m.plaque(poly(ellipse(c-.08,26.95,.26,.34)[:-1]),.24,PIERRE,'#8e2f2a'); m.tour([(.30,27.4),(.34,27.55),(.36,27.7),(.20,27.85),(.06,27.95),(0,28.0)],x=c-.08,z=.1,n=8,mat=OR,col=ORJ)
    f.fini(); 
    # la façade ondule : le milieu est en creux
    def onde_(x): return .50*np.cos(np.clip((x-W/2)/(W/2),-1,1)*pi)*-.5-.25+.0
    R=np.linalg.inv(m.r)
    for i in range(d0[0],len(m.V)): V=np.c_[m.V[i],np.ones(len(m.V[i]))]@R.T; w=np.clip((V[:,2]+1.2)/1.0,0,1); V[:,2]+=onde_(V[:,0])*w*(V[:,1]>5.8); m.V[i]=((V@m.r.T)[:,:3]).astype(F)
    for i in range(d0[1],len(m.I)):
        n,M,cc=m.I[i]; L_=R@M
        if L_[1,3]>5.8: L_[2,3]+=onde_(L_[0,3]); m.I[i]=(n,m.r@L_,cc)
    toit(m,.2,W-.2,20.5,26.2,-.6,-14); return W
def louve(m):
    T='#cbbd9f'; f=Facade(m,None,T,graine=5); W=8.95; X=[(1.1,2.75),(3.68,5.35),(6.2,7.9)]; P=[.5,3.17,5.77,8.42]; c=4.47
    for i in (0,2): a,b=X[i]; f.vitrine(a+.1,b-.05,.3,3.45,bois='#2c2f33',alle=.9,imp=.0); m.box(a+.1,b-.05,3.85,4.75,.0,.10,BOIS,'#22584a','alrhb'); [m.moulure([(.03,0),(.03,.05),(-.03,.05),(-.03,0)],arc(a+.85,1.9,r,0,360,20)[:-1],'xy',-.24,FER,'#23262b',ferme=True) for r in (.30,.55)]; [m.box(a+.1+.19*k,a+.13+.19*k,.35,3.4,-.26,-.22,FER,'#23262b','alr',grain=9) for k in range(9)]
    f.porte(c-.65,c+.65,.75,3.32,ap=1,cham=.28,bois='#6e3a22'); m.box(c-1.05,c+1.05,0,.25,0,.75,BLEUE,MEN,'alrh'); m.box(c-.95,c+.95,.25,.5,0,.5,BLEUE,MEN,'alrh'); m.box(c-.85,c+.85,.5,.75,0,.25,BLEUE,MEN,'alrh'); m.inst('relief3',c,3.85,.02,s_=(1.75,2.1,2.),col='#a9967c')
    for x in P: [m.box(x-.46,x+.46,.05+.56*k,.55+.56*k,0,.16,PIERRE,T,'alrhb',grain=9) for k in range(8)]; m.inst('console',x,4.5,.10,s_=(.9,.78,1.1),col='#cdb98c')
    for x in (3.17,5.77): m.inst('buste',x,3.9,.28,s_=(.75,1.0,.8),col='#b7a88c')
    f.corniche(5.08,0,W,corn(.5,.85)); m.box(0,W,5.55,5.6,0,.85,PIERRE,T,'h')
    for a,b in ((.9,2.8),(3.5,5.45),(6.1,8.05)): f.balustrade(a,b,5.58,6.5,.70,.22,'balustre_or')
    for x in P: m.box(x-.36,x+.36,5.58,6.55,.56,.86,PIERRE,T,'avlrh'); m.inst('cartouche',x,5.68,.86,s_=(.45,.75,.7))
    for a,b in X: f.fen(a,b,6.55,10.12,.64,1,3,(4,8),appui=False,croix=.13); f.fen(a-.05,b-.1,11.95,15.2,.66,1,3,(4,7),appui=False,croix=.13); [f.fen(q,q+.72,16.95,19.05,.76,0,2,(1,4),ap=.0,appui=False) for q in (a-.05,a+.85)]; [m.moulure(ARCHI(.07,.06),surbaisse(q,q+.72,18.95,.14,5),'xy',0,PIERRE,T,bouts=False) for q in (a-.05,a+.85)]
    for x in P:
        f.pilastre(x,.62,6.5,10.55,.14,base=.34,chap='dor',ch=.26,canne=(6.95,8.1,True)); m.box(x-.28,x+.28,11.85,15.3,0,.10,PIERRE,T,'alr'); m.box(x-.34,x+.34,11.85,12.2,0,.55,PIERRE,T,'alrh'); f.boite_moul(x,.56,15.12,.24,.10,0,[(0,0),(.03,.04),(.05,.14),(.07,.16),(.07,.24),(0,.24)],OR,ORJ); m.box(x-.30,x+.30,16.9,19.55,0,.12,PIERRE,T,'alr'); m.inst('chute',x,17.05,.10,s_=(1.25,1.6,1.4)); m.moulure(ARCHI(.09,.09),ellipse(x,19.05,.24,.30,18)[::-1][:-1],'xy',.12,PIERRE,T,ferme=True); m.inst('tete',x,18.80,.12,s_=(.42,.50,.6),col='#d3b06a')
    for i,x in enumerate(P): m.inst(['st_c','st_f','st_a','st_e'][i],x,12.2,.30,s_=2.1,col='#c9c0b0')
    f.corniche(10.62,0,W,band(.2,.18)); f.corniche(11.42,0,W,corn(.4,.38)); [m.relief(rect(x-.14,x+.14,10.95,11.27),.0,.04,PIERRE,'#7c3f2c',.02) for x in np.linspace(.45,W-.45,17)]; f.corniche(15.4,0,W,band(.16,.14)); f.corniche(16.42,0,W,corn(.42,.40)); lettres(m,'QVOD ANTE FVMVS SVPERSTRVXIT',.75,15.86,.02,.32,W-1.5)
    f.corniche(19.62,0,W,band(.2,.16)); f.denticules(19.85,.18,0,W,.02,.22,.36,T); f.corniche(20.02,-.15,W+.15,corn(.30,.5)); f.fronton(-.4,W+.4,20.4,2.0,.5,base=False); m.inst('lion',c-.35,20.55,.12,s_=(2.6,2.2,1.5),col='#bdb29b'); m.inst('st_assise',c+1.8,20.45,.12,s_=(-1.5,1.3,1.3),col='#bdb29b')
    # attique et phénix
    PL='#9aa79b'; L=courbe([(1.35,20.6),('b',(1.9,21.0),(2.15,21.8),(2.15,23.5))]); Q=np.r_[L,miroir(L,c)]; m.relief(poly(Q),-1.3,-.35,PIERRE,PL,.03); f.corniche(23.4,1.95,W-1.96,corn(.34,.30),z=-.35,fond=1.0,col=PL); m.box(2.0,W-2.0,23.7,23.76,-1.3,-.05,PIERRE,PL,'h'); H=surbaisse(c-1.25,c+1.25,23.72,.55,10); m.relief(poly(H),-1.1,-.2,PLOMB,'#6d7a7a',.02); [m.inst('chute',c+s*1.95,21.75,-.33,s_=(1.8,1.75,1.6)) for s in (-1,1)]; m.inst('feston',c-.6,23.75,-.15,s_=(1.2,1.0,1.2)); m.inst('feston',c+.6,23.75,-.15,s_=(1.2,1.0,1.2)); m.inst('phenix',c-.05,24.2,-.55,s_=(2.0,1.75,1.6)); lettres(m,'COMBVSTA INSIGNIOR',c-1.5,22.55,-.35,.26,3.0)
    for s in (-1,1): x=.42 if s<0 else W-.5; m.box(x-.40,x+.40,20.5,21.95,-.7,.05,PIERRE,T,'avlr'); f.corniche(21.85,x-.40,x+.40,band(.2,.12),z=.05,fond=.75); m.box(x-.4,x+.4,22.05,22.1,-.7,.1,PIERRE,T,'h'); m.inst('urne_or',x,22.1,-.3,s_=(1.1,1.15,1.1))
    f.sil=rect(0,W,0,20.4); f.fini(); toit(m,.4,W-.4,20.1,24.3,-1.2,-14); cheminee(m,W-.35,-4,20,24.2,.8); return W
ALPH={'H':[[(0,0),(0,1)],[(.6,0),(.6,1)],[(0,.5),(.6,.5)]],'A':[[(0,0),(.35,1),(.7,0)],[(.15,.35),(.55,.35)]],'B':[[(0,0),(0,1),(.45,.95),(.45,.58),(0,.52),(.55,.45),(.55,.05),(0,0)]],'C':[[(.6,.85),(.3,1),(.02,.7),(.02,.3),(.3,0),(.6,.15)]],'D':[[(0,0),(0,1),(.4,.9),(.6,.5),(.4,.1),(0,0)]],'E':[[(.5,1),(0,1),(0,0),(.5,0)],[(0,.5),(.4,.5)]],'F':[[(.5,1),(0,1),(0,0)],[(0,.5),(.4,.5)]],'G':[[(.6,.85),(.3,1),(.02,.7),(.02,.3),(.3,0),(.6,.12),(.6,.45),(.35,.45)]],'I':[[(.1,0),(.1,1)]],'L':[[(0,1),(0,0),(.5,0)]],'M':[[(0,0),(.08,1),(.4,.3),(.72,1),(.8,0)]],'N':[[(0,0),(0,1),(.6,0),(.6,1)]],'O':[[(.32,0),(.02,.3),(.02,.7),(.32,1),(.62,.7),(.62,.3),(.32,0)]],'P':[[(0,0),(0,1),(.5,.92),(.5,.55),(0,.48)]],'Q':[[(.32,0),(.02,.3),(.02,.7),(.32,1),(.62,.7),(.62,.3),(.32,0)],[(.35,.25),(.68,-.1)]],'R':[[(0,0),(0,1),(.5,.92),(.5,.58),(0,.5),(.55,0)]],'S':[[(.52,.85),(.28,1),(.04,.78),(.28,.52),(.54,.26),(.28,0),(.02,.15)]],'T':[[(0,1),(.64,1)],[(.32,1),(.32,0)]],'U':[[(0,1),(0,.2),(.3,0),(.6,.2),(.6,1)]],'V':[[(0,1),(.33,0),(.66,1)]],'X':[[(0,0),(.6,1)],[(0,1),(.6,0)]]}
def lettres(m,txt,x,y,z,h,larg,mat=OR,col=ORJ,e=.13):
    w=[(.35 if c==' ' else max(p[0] for t in ALPH[c] for p in t)+.26) for c in txt]; k=larg/(sum(w)*h); q=x
    for c,l in zip(txt,w):
        if c!=' ': m.relief(union([ligne([(q+a*h*k,y+b*h) for a,b in t],h*e) for t in ALPH[c]]),z-.01,z+.02,mat,col,0,grain=9)
        q+=l*h*k
def sac(m):
    T='#cdbfa1'; G='#9a9d9c'; f=Facade(m,None,T,graine=4); W=7.45; X=[(.45,1.78),(2.28,3.6),(4.08,5.4),(5.85,7.15)]; P=[.18,2.03,3.84,5.62,7.3]; c=3.75
    for i,(a,b) in enumerate(X): (f.vitrine(a-.02,b+.05,.3,3.9,bois='#4b2a1e',alle=.6,imp=.7) if i<3 else f.porte(a,b,.15,3.9,imposte=1.,verre=True,bois='#7a4326')); f.fen(a,b,5.82,8.42,.62,1,3,(3,6),appui=False); f.fen(a,b,9.92,12.55,.62,1,3,(3,6),appui=False); f.fen(a,b,13.92,16.15,.55,1,3,(4,5),appui=False); f.balustrade(a-.05,b+.05,4.82,5.72,.10,.17,'balustre_or',col=G,mat=BLEUE); f.balustrade(a-.05,b+.05,8.85,9.75,.10,.17,'balustre_or',col=G,mat=BLEUE)
    for x in P:
        m.tour([(.24,.0),(.24,1.0),(.20,1.1),(.19,3.7)],x=x,z=.12,n=12,mat=BLEUE,col=G); m.inst('chap_cor_p',x,3.65,0,s_=(.52,.62,.5),col='#b7ad98'); 
        for y0,y1 in ((4.75,5.72),(8.8,9.76)): m.box(x-.19,x+.19,y0,y1,0,.26,PIERRE,T,'alrh'); m.inst('chute',x,y0+.06,.25,s_=(1.1,.82,.9))
        for y0,y1 in ((5.75,8.62),(9.78,12.7)): m.tour([(.15,y0),(.15,y0+.12),(.115,y0+.2),(.115,y0+1.2),(.095,y1-.3)],x=x,z=.13,n=10,mat=BLEUE,col=G,cols=[(OR,ORJ),(OR,ORJ)]); m.inst('chap_cor',x,y1-.34,.0,s_=(.36,.36,.42))
        m.inst('cariatide',x,14.35,.14,s_=(1.35,2.05,1.7),col='#cfc6b3'); m.inst('chute',x,13.95,.20,s_=(.9,1.15,1.2)); m.box(x-.18,x+.18,13.85,16.45,0,.12,PIERRE,T,'alr')
    f.corniche(4.3,0,W,corn(.42,.36)); f.corniche(8.62,0,W,band(.18,.30)); f.corniche(12.68,0,W,band(.16,.24)); f.corniche(13.68,0,W,band(.18,.26)); m.box(0,W,12.85,13.68,0,.06,PIERRE,'#b3ab98','a')
    for i,(a,b) in enumerate(X): m.inst('cartouche_p',(a+b)/2,12.86,.05,s_=(1.15,.95,1.3),col='#b9b6ab'); [m.inst('cartouche',(a+b)/2+s*.55,12.95,.08,s_=(.42,.7,.9)) for s in (-1,1)]
    for x in P: m.inst('cartouche',x,12.9,.10,s_=(.42,.85,1.))
    f.corniche(16.4,0,W,corn(.34,.36)); 
    # pignon à trois étages
    L=courbe([(.25,16.7),(.25,18.55),('b',(.9,18.6),(1.05,19.0),(1.05,19.75)),(1.5,19.85),(1.5,20.3),('b',(1.95,20.4),(2.0,20.9),(2.0,21.3)),(2.0,21.45),('b',(2.3,21.7),(2.75,21.9),(2.75,22.5)),(2.75,23.1),('b',(3.0,23.45),(3.3,23.55),(3.75,23.55))]); f.sil=union(rect(0,W,0,16.9),poly(np.r_[[(.25,16.4)],L,miroir(L,c)[1:],[(2*c-.25,16.4)]])); f.pignon(L[1:],0,prof=[(.09,-.35),(.09,.10),(.05,.13),(0,.05),(0,0)]); f.pignon(miroir(L[1:],c),0,prof=[(.09,-.35),(.09,.10),(.05,.13),(0,.05),(0,0)])
    for s in (-1,1):
        x=c+s*.90; f.fen(x-.54,x+.54,17.55,19.35,0,1,2,5,ap=1,cham=.13); f.balustrade(x-.56,x+.56,16.75,17.55,.05,.17,'balustre_t',colb='#8d98a0'); f.disq(c+s*2.75,17.95,.36,rx=.5,cham=.12); m.inst('cartouche',c+s*2.75,16.75,.02,s_=(1.25,.98,1.1)); m.moulure([(.14,0),(.14,.24),(.08,.28),(.02,.12),(0,0)],surbaisse(x-.72,x+.72,19.42,.34,8),'xy',0,PIERRE,T); f.fen(x-.42,x+.42,20.3,21.0,0,0,3,2); m.inst('feston',x,19.85,.12,s_=(1.35,1.25,1.4)); m.inst('candelabre',c+s*3.1,18.6,-.05,s_=(1.4,1.3,1.4)); m.inst('candelabre',c+s*2.0,21.5,-.05,s_=(1.1,.95,1.1))
    for x in (c-1.75,c,c+1.75): m.inst('chute',x,16.8,.06,s_=(.95,2.9,1.3)); m.inst('cartouche',x,19.55,.10,s_=(.4,.6,1))
    f.corniche(19.72,1.0,W-.95,band(.18,.16)); f.corniche(21.25,1.75,W-1.7,band(.18,.16)); f.disq(c,21.75,.23,rx=.33,cham=.12); [chiffre(m,ch,c-.42+.2*i,22.4,.03,.30) for i,ch in enumerate('1697')]; f.corniche(23.0,2.55,W-2.5,band(.16,.14)); m.box(c-.3,c+.3,23.5,23.85,-.3,.1,PIERRE,T,'avlrh'); m.inst('urne_or',c,23.85,-.1,s_=(.95,1.0,.95))
    f.fini(); toit(m,.3,W-.3,16.6,22.4,-.4,-14); return W
def brouette(m):
    T='#cbbda0'; f=Facade(m,None,T,graine=3); W=7.6; X=[(.62,1.92),(2.42,3.7),(4.15,5.45),(5.88,7.15)]; P=[.33,2.17,3.93,5.67,7.38]; c=3.88
    for i,(a,b) in enumerate(X): (f.vitrine(a-.02,b+.05,.3,3.7,bois='#4b2a1e',alle=.7,imp=.7) if i else f.porte(a,b,.15,3.7,imposte=1.,verre=True,bois='#5a3020')); f.fen(a,b,5.72,8.72,.62,1,3,(3,6),appui=False); f.fen(a,b,10.0,12.45,.58,1,3,(3,5),appui=False); f.fen(a,b,13.72,16.12,.60,1,3,(3,5),appui=False); m.inst('blason',(a+b)/2,4.42,.02,s_=(1.55,1.12,1.3),col='#6f8f86'); m.inst('cartouche_p',(a+b)/2,8.92,.02,s_=(1.25,1.0,1.2),col='#c9b690'); m.relief(poly(ellipse((a+b)/2,9.32,.24,.16)[:-1]),.1,.16,PIERRE,'#9a3f33'); m.inst('rinceau',(a+b)/2,13.12,.03,s_=(1.3,1.6,1.4))
    for x in P:
        [m.box(x-.24,x+.24,.05+.5*k,.5+.5*k,0,.14,PIERRE,T,'alrhb',grain=9) for k in range(8)]; m.inst('chute',x,4.4,.10,s_=(1.5,1.0,1.4)); m.box(x-.20,x+.20,5.55,8.85,0,.12,PIERRE,T,'alr'); f.boite_moul(x,.40,8.6,.22,.12,0,[(0,0),(.02,.03),(.05,.12),(.07,.14),(.07,.22),(0,.22)],OR,ORJ); m.inst('chute',x,5.75,.12,s_=(1.2,1.25,1.1)); m.box(x-.20,x+.20,8.88,9.85,0,.16,PIERRE,T,'alrh')
        k=22; y=np.linspace(9.95,12.35,k)          # colonnes torses dorées
        torse(m,x,.18,9.95,12.35,.105,.030); m.inst('chap_cor',x,12.3,.02,s_=(.42,.36,.42)); f.pilastre(x,.38,13.6,16.32,.10,base=0,chap='cor',ch=.42,canne=(13.75,14.85,True))
    f.corniche(3.95,0,W,corn(.4,.32)); f.corniche(5.42,0,W,band(.18,.24)); f.corniche(8.82,0,W,band(.16,.2)); f.corniche(9.78,0,W,band(.16,.24)); f.corniche(12.68,0,W,corn(.34,.34)); f.corniche(13.5,0,W,band(.12,.14)); f.corniche(16.45,0,W,corn(.44,.40)); [m.inst('rinceau',x,17.15,.03,s_=(1.05,1.5,1.4)) for x in (1.05,2.9,4.7,6.45)]; f.corniche(17.55,0,W,band(.12,.10))
    L=courbe([(.28,17.0),(.28,18.35),('b',(.75,18.4),(1.35,18.9),(1.5,20.3)),(1.5,20.55)]); f.sil=union(rect(0,W,0,17.1),poly(np.r_[[(.28,16.8)],L,miroir(L,c),[(2*c-.28,16.8)]])); f.pignon(L[1:],0); f.pignon(miroir(L[1:],c),0)
    for s in (-1,1): x=c+s*.92; f.fen(x-.62,x+.62,17.78,19.95,0,1,3,6,appui=True); m.inst('chute',c+s*1.75,17.95,.04,s_=(1.0,1.75,1.4)); m.inst('feston',c+s*2.65,18.15,.03,s_=(1.45,1.7,1.5),rz=s*.55); q=c+s*3.35; m.box(q-.28,q+.28,17.0,18.95,-.35,.06,PIERRE,T,'avlr'); f.corniche(18.9,q-.28,q+.28,band(.16,.1),z=.06); m.box(q-.28,q+.28,19.06,19.1,-.35,.1,PIERRE,T,'h'); m.inst('candelabre',q,19.1,-.12,s_=(1.7,1.7,1.7)); m.box(c+s*2.3-.25,c+s*2.3+.25,20.8,21.05,-.35,.1,PIERRE,T,'avlrh'); m.inst('candelabre',c+s*2.3,21.05,-.12,s_=(1.8,1.8,1.8))
    m.inst('chute',c,17.95,.04,s_=(1.0,1.75,1.4)); PL='#b9bba6'; f.corniche(20.45,1.2,W-1.05,corn(.40,.36))
    N=baie(c-.55,c+.55,21.15,22.75,ogive(c-.55,c+.55,22.75,1.,8)); B=courbe([(c-1.3,20.85),(c-1.3,22.3),('b',(c-1.35,23.3),(c-.7,23.9),(c,23.95))]); BQ=poly(np.r_[B,miroir(B,c)[1:]]); m.relief(BQ.difference(N),-.55,.05,PIERRE,PL,.02,dos=True); m.plaque(N,-.5,PIERRE,PL); m.ruban(np.array(sg.polygon.orient(N,-1.).exterior.coords)[:-1],-.5,.05,PIERRE,PL,True); m.inst('st_a',c,21.15,-.18,s_=1.75,col='#d5cebf'); f.pignon(B[1:],0.,prof=[(.14,-.5),(.14,.2),(.08,.24),(0,.05),(0,0)],col=PL); f.pignon(miroir(B[1:],c),0.,prof=[(.14,-.5),(.14,.2),(.08,.24),(0,.05),(0,0)],col=PL)
    for s in (-1,1): a=poly([(c+s*1.3,20.85),(c+s*2.05,20.85),(c+s*1.45,22.05),(c+s*1.3,22.2)]); m.relief(a,-.5,-.02,PIERRE,PL,.02,dos=True); [m.inst('chute',c+s*(.55+.32*i),23.55-.28*i,.1,s_=(1.6,.75,1.8),rz=-s*(1.35-.25*i)) for i in range(3)]
    m.inst('coquille',c,23.75,.0,s_=(1.25,1.25,1.2)); f.fini(); toit(m,.35,W-.35,16.8,22.4,-.6,-14); cheminee(m,W-1.0,-3,18.5,22.4,.7); return W
def torse(m,x,z,y0,y1,r,a,tours=5,mat=OR,col=ORJ,n=8,k=34):
    y=np.linspace(y0,y1,k); u=np.linspace(0,2*pi,n+1); V=[];N=[];T=[]
    for i in range(k): t=(y[i]-y0)/(y1-y0)*tours*2*pi; V+=[(x+a*np.cos(t)+r*np.cos(q),y[i],z+a*np.sin(t)+r*np.sin(q)) for q in u]; N+=[(np.cos(q),.25*np.sin(q-t),np.sin(q)) for q in u]
    for i in range(k-1):
        for j in range(n): p,q=i*(n+1)+j,i*(n+1)+j+1; T+=[[p,p+n+1,q],[q,p+n+1,q+n+1]]
    m.add(V,N,T,mat,col)
def espagne(m):
    T='#cdc2ad'; f=Facade(m,None,T,graine=1); W=14.7; o=37.95; X=[(38.9-o,40.12-o),(40.75-o,42.02-o),(42.6-o,43.85-o),(44.42-o,46.4-o),(47.0-o,48.22-o),(48.82-o,50.05-o),(50.62-o,51.88-o)]; P=[38.6-o,40.42-o,42.28-o,44.13-o,46.7-o,48.52-o,50.33-o,52.2-o]; c=45.42-o
    for i,(a,b) in enumerate(X):
        if i==3: f.porte(c-.85,c+.85,.1,4.05,ap=1,cham=.24,verre=True,bois='#2e2622'); m.inst('feston',c,4.05,.12,s_=(2.0,1.2,1.5),rz=pi); m.inst('buste',c,4.85,.25,s_=1.25,col=ORJ); m.box(c-.3,c+.3,4.6,4.86,0,.4,OR,ORJ,'alrhb')
        else: f.vitrine(a-.05,b+.05,.3,4.35,bois='#5a3020',alle=.8,imp=.9); store(m,a-.05,b+.05,4.2,.42,.62,.05,'#a8433b','#5f4d3a','#1f5a45')
        f.fen(a,b,5.0,5.72,0,2,2,2,appui=False); f.fen(a,b,7.5,11.1,.64,1 if i!=3 else 2,3 if i!=3 else 3,(4,7),appui=False)
        if i in (1,5,3): f.balustrade(a,b,6.4,7.32,.0,.2)
        else: m.moulure(ARCHI(.06,.05),arc((a+b)/2,6.88,.28,0,360,20)[::-1][:-1],'xy',0,PIERRE,T,ferme=True); m.inst('buste',(a+b)/2,6.65,-.02,s_=(.5,.5,.4),col='#cdb27a')
        if i!=3: f.fen(a,b,12.7,16.1,.62,1,3,(4,7),appui=False)
    for i,x in enumerate(P):
        [m.box(x-.27,x+.27,.05+.52*k,.52+.52*k,0,.14,PIERRE,T,'alrhb',grain=9) for k in range(9)]; f.boite_moul(x,.54,4.55,.20,.14,0,[(0,0),(.03,.04),(.05,.12),(.05,.2),(0,.2)],OR,ORJ); m.inst('console',x,4.8,.06,s_=(.95,.98,.95),col='#cdb98c' if i%2 else '#c5b9a2'); f.pilastre(x,.50,7.42,11.25,.13,base=.22,chap='dor',ch=.26); f.pilastre(x,.50,12.6,16.28,.13,base=.22,chap='cor',ch=.55); m.box(x-.25,x+.25,6.3,7.42,0,.13,PIERRE,T,'alrh')
    f.corniche(4.42,0,W,band(.16,.12)); f.corniche(5.78,0,W,corn(.52,.42)); f.corniche(11.3,0,W,band(.12,.12)); f.corniche(11.95,0,W,corn(.44,.42)); lettres(m,'HAEC STATVIT PISTOR VICTRICIA SIGNA TROPHAEI',.8,11.55,.02,.26,W-1.6); f.corniche(16.34,0,W,band(.2,.14)); f.denticules(16.72,.12,0,W,.02,.12,.15); f.corniche(16.84,0,W,corn(.44,.55)); m.box(0,W,17.28,17.34,-2,.5,PIERRE,T,'h')
    m.inst('trophee',c,12.45,-.02,s_=(3.6,3.75,3.0),col='#c9bfae'); m.box(c-1.2,c+1.2,12.4,12.75,0,.4,PIERRE,T,'alrh'); f.trous.append(rect(0,.001,0,.001))
    for i in range(8):
        x=P[i]; m.box(x-.30,x+.30,17.3,18.3,-.32,.14,PIERRE,T,'avlrh')
        if i<7: f.balustrade(x+.30,P[i+1]-.30,17.32,18.24,-.08,.2,'balustre_or')
    for i in (0,1,2,5,6,7): m.inst(['st_a','st_c','st_f','','','st_d','st_e','st_b'][i],P[i],18.3,-.09,s_=1.85,col='#a9a396')
    # lanterne octogonale et dôme
    B='#a9b7c2'; R=2.72; z=-3.0; cx=44.72-o+.0; cx=c-.75
    with m.pose(cx,0,z):
        m.tour([(R,17.4),(R,18.35),(R-.08,18.4),(R-.08,22.05)],n=8,facettes=True,phase=pi/8,mat=ENDUIT,col=B)
        for k in range(8):
            with m.pose(0,0,0,k*pi/4):
                a=(R-.08)*np.cos(pi/8); g=Facade(m,None,B,ENDUIT,a+.02,bleue=B,graine=k); w=.62; g.fen(-w,w,18.55,20.85,0,1,2,5,appui=False,prof=.02,trous=False,bois='#5a3020',col=B); m.box(-w-.05,w+.05,20.95,21.55,a,a+.03,ENDUIT,'#98a8b4','a'); [m.box(-w+.12*q,-w+.06+.12*q,20.98,21.5,a+.03,a+.07,ENDUIT,B,'alr',grain=9) for q in range(11)]
            an=k*pi/4+pi/8; r=R-.02; 
            with m.pose(r*np.sin(an),0,r*np.cos(an),an): m.box(-.17,.17,18.3,21.35,-.05,.08,ENDUIT,B,'alr'); m.inst('chap_ion',0,21.3,-.05,s_=(.40,.34,.26))
        m.tour([(R-.05,21.95),(R+.02,22.05),(R+.12,22.1),(R+.35,22.35),(R+.38,22.45),(R+.38,22.55),(R+.05,22.6)],n=8,facettes=True,phase=pi/8,mat=ENDUIT,col=B)
        D_=[(R+.05,22.55),(R-.02,23.0),(R-.35,23.8),(R-.95,24.5),(R-1.75,25.0),(R-2.35,25.2),(.32,25.35)]; m.tour(D_,n=8,facettes=True,phase=pi/8,mat=ARDOISE,col='#41434a')
        for k in range(8):
            an=k*pi/4+pi/8; t=[(np.sin(an)*(r+.03),y,np.cos(an)*(r+.03)) for r,y in D_]
            for p,q in zip(t[:-1],t[1:]): tige(m,p,q,.075,OR,ORJ)
            [m.inst('boule_or',np.sin(an)*(r+.05),y-.05,np.cos(an)*(r+.05),s_=.26) for r,y in ((R+.03,22.85),(R-.17,23.4),(R-.6,24.1),(R-1.3,24.72))]; m.inst('candelabre',np.sin(an)*(R+.25),22.6,np.cos(an)*(R+.25),s_=(1.3,.95,1.3))
        for k in range(0,8,2):
            with m.pose(0,0,0,k*pi/4): m.moulure(ARCHI(.12,.16),ellipse(0,23.35,.36,.40,20)[::-1][:-1],'xy',R-.42,OR,ORJ,ferme=True); m.relief(disque(0,23.35,.36),1.2,R-.40,VERRE,(.2,.2,.0)); m.inst('coquille',0,23.8,R-.55,s_=.45)
        m.tour([(.34,25.3),(.34,25.45),(.16,25.55),(.14,25.7),(.30,25.95),(.30,26.1),(.10,26.3),(0,26.32)],n=12,mat=OR,col=ORJ); m.inst('st_renom',0,26.2,0,ry=.2,s_=2.25)
    f.sil=rect(0,W,0,17.3); f.fini(); m.quad((0,17.3,-12),(0,17.3,-2),(0,19.0,-7),(0,19.0,-7),BRIQUE,'#7a4b3c'); m.quad((0,17.6,-1.4),(W,17.6,-1.4),(W,19.3,-6),(0,19.3,-6),PLOMB,'#8b97a0',grain=2); m.quad((0,0,0),(0,0,-14),(0,17.3,-14),(0,17.3,0),PIERRE,T); m.quad((W,0,-14),(W,0,0),(W,17.3,0),(W,17.3,-14),PIERRE,T,grain=1.4); [cheminee(m,x,-4.5,17.5,20.2,1.0) for x in (1.0,W-3.8,W-1.6)]; return W
def tige(m,p,q,r,mat,col,n=5):
    p,q=np.array(p,float),np.array(q,float); d=q-p; L=np.linalg.norm(d); d/=L; a=np.array([0,1.,0]) if abs(d[1])<.9 else np.array([1.,0,0]); u=np.cross(a,d); u/=np.linalg.norm(u); v=np.cross(d,u); t=np.linspace(0,2*pi,n+1); N=np.cos(t)[:,None]*u+np.sin(t)[:,None]*v; V=np.concatenate([p+N*r,q+N*r]); T=[]
    for i in range(n): T+=[[i,i+1,n+1+i+1],[i,n+1+i+1,n+1+i]]
    m.add(V,np.concatenate([N,N]),T,mat,col)
RANG=[('renard',renard,0,7.9),('cornet',cornet,7.9,14.0),('louve',louve,14.0,22.95),('sac',sac,22.95,30.4),('brouette',brouette,30.4,38.0),('espagne',espagne,38.0,52.7)]
