"""Les deux monuments gothiques : la Maison du Roi et l'Hôtel de Ville."""
from maisons_no import *
from ornements import fleche, petit
def reseau(x0,x1,ys,ap,z0,z1,m,mat,col,n=2,e=.09):
    """remplage de fenêtre : lancettes et quatre-feuilles sous un arc brisé"""
    w=x1-x0; H=ogive(x0,x1,ys,ap,9); D=poly(H); L=[]; k=w/n; r=k/2
    for i in range(n): L.append(ligne(ogive(x0+k*i,x0+k*(i+1),ys-r*.15,1.25,6),e))
    c=(x0+x1)/2; yy=ys+w/2*ap*.52; L+=[ligne(arc(c,yy,w*.17,0,360,12),e)]+[ligne([(c+w*.17*np.cos(a),yy+w*.17*np.sin(a)),(c+w*.05*np.cos(a),yy+w*.05*np.sin(a))],e*.7) for a in np.arange(4)*pi/2+pi/4]
    m.relief(union(L).intersection(D.buffer(.01)),z0,z1,mat,col,0,grain=9)
def baie_g(f,x0,x1,y0,ys,ap=1.4,prof=.4,men=1,tr=(),res=True,typ=.25,cham=.16,cd=.10,col=None,pas=(.16,.2),cro=0,fleur=0,trous=True,ouvert=False,e=.10):
    """fenêtre gothique : arc brisé, remplage, vitraux à losanges ; crochets et fleuron sur l'arc"""
    m=f.m; z=f.z; col=col or f.t; w=x1-x0; H=ogive(x0,x1,ys,ap,9); P=baie(x0,x1,y0,ys,H); 
    if trous: f.trous.append(P)
    m.ruban(np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1],z-prof,z,f.mat,col,True,grain=1.5)
    if cham: m.moulure(ARCHI(cham,cd),[(x0,y0)]+list(map(tuple,H))+[(x1,y0)],'xy',z,f.mat,col,bouts=False)
    G=[rect(x0+w*(i+1)/(men+1)-e/2,x0+w*(i+1)/(men+1)+e/2,y0,ys+.05) for i in range(men)]+[rect(x0,x1,t-e/2,t+e/2) for t in tr]
    if G: m.relief(union(G).intersection(P),z-prof,z-prof+.14,f.mat,col,0,grain=2,dos=ouvert)
    if res: reseau(x0,x1,ys,ap,z-prof,z-prof+.14,m,f.mat,col,men+1,e*.8)
    if not ouvert: f.verre(P,x0,y0,pas[0],pas[1],z-prof+.03,typ)
    if cro or fleur: arc_fleuri(f,x0-cham,x1+cham,ys,ap,cro,fleur,col)
    return P
def arc_fleuri(f,x0,x1,ys,ap,cro=5,fleur=.8,col=None,z=None):
    m=f.m; z=f.z if z is None else z; H=ogive(x0,x1,ys,ap,9); n=len(H); c=(x0+x1)/2; L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(H,axis=0),axis=1))]
    for s in range(2*cro):
        u=(s+.5)/(2*cro)
        if .43<u<.57: continue
        q=u*L[-1]; i=np.searchsorted(L,q)-1; t=(q-L[i])/(L[i+1]-L[i]); p=H[i]*(1-t)+H[i+1]*t; d=H[i+1]-H[i]; a=np.arctan2(d[1],d[0]); m.inst('crochet',p[0],p[1],z+.02,rz=a+0,s_=.27,col=col or f.t)
    if fleur: m.inst('fleuron',c,H[n//2][1]-.02,z+.10,s_=(fleur*.75,fleur,fleur*.75),col=col or f.t)
def niche(m,x,z,ys,h,k,col,cs,dais=0.,cul=True,l=1.):
    """statue sur sa console, dais au-dessus"""
    n=['st_a','st_b','st_c','st_d','st_e','st_f'][k%6]; m.inst(n,x,ys,z+.14,ry=((k*37)%7-3)*.05,s_=(h*(1 if k%2 else -1)*l,h*(1+.03*((k*13)%5-2)/2),h),col=cs)
    if cul: m.inst('cul',x,ys-.34,z,s_=(.46,.36,.40),col=col)
    if dais: m.inst('dais',x,ys+h*1.02,z+.02,s_=(dais*.72,dais,dais*.72) if dais<3 else dais,col=col)
def parapet(m,x0,x1,y0,h,z,pas,col,kind='dentelle_d',ep=.14,main=True,socle=.10):
    n=max(1,int(round((x1-x0)/pas))); w=(x1-x0)/n; b=socle; m.box(x0,x1,y0,y0+b,z-ep*.7,z+ep*.7,PIERRE,col,'avhb',grain=2)
    for i in range(n): m.inst(kind,x0+w*i,y0+b,z-ep/2 if kind!='crenelage' else z,s_=(w,h-b-(.12 if main else 0),ep/.10 if kind!='crenelage' else ep/.12),col=col); (m.box(x0+w*i-.05,x0+w*i+.05,y0,y0+h,z-ep*.75,z+ep*.75,PIERRE,col,'avlr') if kind!='crenelage' else None)
    if main: m.moulure([(0,0),(.05,.04),(.07,.12),(-.05-ep*1.2,.12),(-ep*1.4-.02,.04),(-ep*1.4,0)],[(x0,z+ep*.7),(x1,z+ep*.7)],'xz',y0+h-.12,PIERRE,col)
def tourelle(m,x,z,r,niv,col,n=8,fl=None,cro=7,vane=True,ph=None):
    """tourelle à pans : niv = [(y0,y1,rayon)…], galeries entre les étages ; fl=(hauteur, rayon de base) pour la flèche"""
    ph=pi/n if ph is None else ph
    for k,(y0,y1,q) in enumerate(niv):
        m.tour([(q,y0),(q,y1)],x=x,z=z,n=n,facettes=True,phase=ph,mat=PIERRE,col=col,grain=1.6)
        for i in range(n): a=ph+i*2*pi/n; m.tour([(.055,y0),(.055,y1)],x=x+q*np.sin(a),z=z+q*np.cos(a),n=4,mat=PIERRE,col=col)
        g=1.32*q; m.tour([(q,y1-.75),(q*1.08,y1-.5),(q*1.12,y1-.38),(q*1.26,y1-.12),(g,y1-.05),(g,y1+.08),(q*.6,y1+.08)],x=x,z=z,n=n,facettes=True,phase=ph,mat=PIERRE,col=col)
        for i in range(n):      # garde-corps à jour
            a=ph+(i+.5)*2*pi/n; w=2*g*np.sin(pi/n); ap=g*np.cos(pi/n)
            with m.pose(x,0,z,a): k2=max(1,int(round(w/.42))); [m.inst('trefle_d',-w/2+w*j/k2,y1+.08,ap-.13,s_=(w/k2,.86,1.2),col=col) for j in range(k2)]; m.box(-w/2-.02,w/2+.02,y1+.94,y1+1.06,ap-.17,ap+.03,PIERRE,col,'avhb',grain=9)
            b=ph+i*2*pi/n; m.tour([(.075,y1),(.075,y1+1.12),(.0,y1+1.3)],x=x+g*np.sin(b),z=z+g*np.cos(b),n=4,mat=PIERRE,col=col)
    y=niv[-1][1]+.08; q=niv[-1][2]
    if fl:
        h,rb=fl; m.tour([(rb,y),(rb,y+.75),(rb*1.12,y+.85)],x=x,z=z,n=n,facettes=True,phase=ph,mat=PIERRE,col=col)
        with m.pose(x,0,z): fleche(m,y+.85,y+h,rb*1.1,.05,n,cro,PIERRE,col,ph,1.15)
        m.inst('fleuron',x,y+h-.15,z,s_=.75,col=col)
        if vane: m.tour([(.03,y+h+.4),(.02,y+h+3.2),(0,y+h+3.3)],x=x,z=z,n=5,mat=FER,col='#3a3a38'); [m.inst('boule_or',x,y+h+q_,z,s_=.22) for q_ in (.7,1.5,2.2)]; m.box(x,x+.75,y+h+2.55,y+h+2.95,z-.015,z+.015,OR,ORJ,'av'); m.box(x-.3,x,y+h+2.68,y+h+2.82,z-.015,z+.015,OR,ORJ,'av')
# ====================================================================== la Maison du Roi
def roi(m):
    G='#ada498'; C='#c3b59d'; F0='#8d8375'; f=Facade(m,None,G,graine=33); W=30.4; c=15.2; PX=[.3,3.6,6.86,10.12,13.4,17.0,20.28,23.54,26.8,30.1]; Z1=-3.3; Z2=-1.9
    # sol de la galerie, marches
    m.box(0,W,0,.55,-3.3,.35,BLEUE,'#85837d','ah',grain=1.4); [m.box(13.6,16.8,0,.18*(3-k),.35+.32*k,.35+.32*(k+1),BLEUE,'#85837d','alrh') for k in range(3)]
    for j in range(9):
        a,b=PX[j],PX[j+1]; mil=j==4; x0,x1=a+.27,b-.27; w=x1-x0; cx=(a+b)/2
        # arcade du rez : anse de panier sous une accolade
        A=surbaisse(x0,x1,4.95,w*.32,14); B=baie(x0,x1,.5,4.95,A); f.trous.append(B); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],-.55,0,PIERRE,G,True); m.moulure(ARCHI(.17,.14),A,'xy',0,PIERRE,C,bouts=False)
        q=courbe([(x0-.1,5.05),('b',(x0+.1,6.0),(cx-.55,6.15),(cx-.25,6.55)),('b',(cx-.10,6.75),(cx-.05,6.95),(cx,7.2))],9); Q=np.r_[q,miroir(q,cx)[1:]]; m.moulure([(.13,0),(.13,.18),(.07,.24),(0,.18),(0,0)],Q,'xy',0,PIERRE,C,bouts=False); m.inst('fleuron',cx,7.1,.14,s_=(.45,.65,.45),col=C)
        for u in (.12,.2,.3,.4): 
            for s in (-1,1): i=int(u*len(Q)); p=Q[i] if s<0 else Q[-1-i]; m.inst('crochet',p[0],p[1],.12,rz=-s*.7,s_=.24,col=C)
        n=4 if not mil else 4; [m.inst('dentelle',x0-.02+(w+.04)*i/n,6.05,.005,s_=((w+.04)/n,1.35,1.1),col=C) for i in range(n)]; m.box(a,b,7.42,7.5,0,.12,PIERRE,C,'ahb')
        if not mil: parapet(m,x0,x1,.55,.95,-.22,.62,G)
        # loggia de l'étage : deux petits arcs par travée (un grand au milieu)
        E=[(x0,cx-.12),(cx+.12,x1)] if not mil else [(x0,x1)]
        for u,v in E:
            h=(v-u)*.42 if not mil else 1.25; y=10.95 if not mil else 10.95; A=surbaisse(u,v,y,h,10); B=baie(u,v,7.85,y,A); f.trous.append(B); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],-.5,0,PIERRE,G,True); m.moulure(ARCHI(.12,.12),A,'xy',0,PIERRE,C,bouts=False); H=ogive(u-.1,v+.1,y+h*.55,1.25,6); m.moulure([(.07,0),(.07,.12),(0,.12),(0,0)],H,'xy',0,PIERRE,C,bouts=False)
        n=4; [m.inst('dentelle',x0-.02+(w+.04)*i/n,11.95 if not mil else 12.35,.005,s_=((w+.04)/n,1.35 if not mil else .95,1.1),col=C) for i in range(n)]; [m.inst('trefle',x0+w*i/8,11.35,.004,s_=(w/8,.6,.7),col=C) for i in range(8)] if not mil else m.inst('relief2',cx,12.0,.02,s_=(1.4,1.1,1.6),col=C)
        # piles et colonnettes
        if not mil: m.tour([(.13,7.75),(.13,8.0),(.10,8.1),(.10,10.75),(.17,10.95),(.17,11.02)],x=cx,z=-.14,n=10,mat=PIERRE,col=G)
        # murs du fond, fenêtres sombres
        g=Facade(m,rect(a,b,.5,7.4),F0,z=Z1,graine=j); (g.porte(cx-.95,cx+.95,.55,3.7,bois='#4a3426',pan=(4,4),imposte=0) if mil else g.fen(cx-1.15,cx+1.15,1.1,3.9,.62,3 if j%2 else 2,2,(3,5),appui=False,typ=.25,col=F0)); g.fen(cx-1.15,cx+1.15,4.15,5.6,0,3,2,4,ap=.5,appui=False,typ=.25,col=F0); g.fini(1.8)
        g=Facade(m,rect(a,b,7.75,11.6 if not mil else 12.7),F0,z=Z1,graine=j+20); [g.fen(cx+s*.75-.55,cx+s*.75+.55,8.3,11.1,.55,1,2,(4,4),ap=.8,appui=False,typ=.25,col=F0) for s in (-1,1)]; g.fini(1.8)
        m.quad((a,6.1,Z1),(a,6.1,-.5),(cx,6.9,-.5),(cx,6.9,Z1),ENDUIT,'#a58f6b'); m.quad((cx,6.9,Z1),(cx,6.9,-.5),(b,6.1,-.5),(b,6.1,Z1),ENDUIT,'#a58f6b')
    f.sil=rect(0,W,.5,13.5); m.box(0,W,7.6,7.8,Z1,-.4,PIERRE,G,'h',grain=2); [m.quad((q0,yy,-.5),(q1,yy,-.5),(q1,yy,Z1),(q0,yy,Z1),ENDUIT,'#8d7a5c',grain=2.5) for q0,q1,yy in ((0,13.4,11.7),(17,W,11.7),(13.4,17,12.65))]; [m.box(q-.05,q+.05,11.7,12.65,Z1,-.5,ENDUIT,'#8d7a5c','lr') for q in (13.4,17.0)]
    f.corniche(7.5,0,W,band(.26,.24),res=[(x-.25,x+.25,.14) for x in PX[1:-1]]); f.corniche(13.35,0,W,corn(.32,.32),res=[(x-.25,x+.25,.14) for x in PX[1:-1]]); m.box(0,W,13.62,13.7,Z2,.3,PIERRE,G,'h',grain=2)
    for i,x in enumerate(PX):
        r=.26 if i not in (4,5) else .34; m.tour([(r*1.55,.0),(r*1.55,.6),(r*1.25,.75),(r*1.25,1.15),(r*1.05,1.3),(r,1.4),(r,4.35),(r*1.15,4.45),(r*1.55,4.72),(r*1.6,4.9),(r*1.6,5.0)],x=x,z=.02,n=8,facettes=True,phase=pi/8,mat=PIERRE,col='#a39b8f'); m.inst('chap_cor_p',x,4.42,-.1,s_=(r*3.1,.5,r*2.2),col=C)
        for y0,y1 in ((5.0,7.5),(7.8,13.35)): m.box(x-.17,x+.17,y0,y1,0,.20,PIERRE,G,'alr'); m.tour([(.075,y0),(.075,y1)],x=x,z=.24,n=6,mat=PIERRE,col='#a39b8f')
        m.inst('pinacle',x,6.2,.22,s_=(1.4,1.3,1.4),col=C); m.inst('chap_cor_p',x,10.75,.0,s_=(.55,.32,.45),col=C); m.inst('pinacle',x,12.1,.22,s_=(1.3,1.2,1.3),col=C)
    V='#5f9a80'
    for x in (13.4,17.0): m.inst('cul',x,5.55,.16,s_=(.6,.5,.55),col=C); m.inst('st_b' if x<15 else 'st_c',x,6.05,.42,s_=1.35,col=V); m.inst('cul',x,11.85,.16,s_=(.6,.5,.55),col=C); m.inst('st_e' if x<15 else 'st_d',x,12.35,.42,s_=1.45,col=V)
    # deuxième étage, en retrait
    g=Facade(m,rect(.7,W-.7,13.5,17.1),G,z=Z2,graine=5)
    for s in (-1,1):
        for i in range(8): x=c+s*(2.75+1.5*i); (g.fen(x-.56,x+.56,13.95,16.25,.45,1,2,(4,3),ap=1.,appui=False,typ=.25,col=G) if abs(x-c)<14 else None); m.moulure(ARCHI(.10,.10),ogive(x-.62,x+.62,15.7,1.05,7),'xy',Z2,PIERRE,C,bouts=False); m.tour([(.09,13.7),(.075,13.9),(.075,15.6),(.13,15.75)],x=x+s*.75,z=Z2+.12,n=8,mat=PIERRE,col='#a39b8f')
    g.fini(); g.corniche(16.55,.5,W-.5,corn(.62,.75)); [m.inst('modillon',x,16.45,Z2+.05,s_=(.16,.4,.5),col=C) for x in np.linspace(1,W-1,34) if abs(x-c)>2.2]; parapet(m,.35,13.1,17.22,1.12,Z2+.62,1.52,C); parapet(m,17.3,W-.35,17.22,1.12,Z2+.62,1.52,C)
    # toit, crête, lucarnes
    TO='#6e6153'; zr=-7.5; [m.quad((x0,17.3,Z2),(x1,17.3,Z2),(x1,22.7,zr),(x0,22.7,zr),ARDOISE,TO,grain=1.1) for x0,x1 in ((.9,W-.9),)]; m.quad((W-.9,17.3,-13),(.9,17.3,-13),(.9,22.7,zr),(W-.9,22.7,zr),ARDOISE,TO,grain=2.5); m.box(.9,W-.9,22.6,22.85,zr-.12,zr+.12,PLOMB,'#8d9ba0','avh',grain=3)
    for i in range(94):
        x=1.1+(W-2.2)*i/93
        if abs(x-c)>2: m.box(x-.02,x+.02,22.85,23.3+(.35 if i%9==0 else 0),zr-.02,zr+.02,FER,'#6f8288','avlr',grain=9); m.box(x-.1,x+.1,23.05,23.1,zr-.02,zr+.02,FER,'#6f8288','avhb',grain=9)
    for k,x in enumerate((3.2,6.1,9.1,12.1,18.4,21.35,24.35,27.25)):
        z=Z2-.35; h=Facade(m,union(baie(x-.72,x+.72,17.4,19.0,ogive(x-.72,x+.72,19.0,1.,8)),poly([(x-.78,19.0),(x+.78,19.0),(x,21.2)])),C,z=z,graine=k); h.fen(x-.46,x+.46,17.95,19.45,.45,1,2,(3,2),ap=1.,appui=False,typ=.25,col=C); h.fini(1.2); m.moulure([(.10,-.3),(.10,.12),(.04,.16),(0,.05),(0,0)],[(x-.80,19.0),(x,21.2),(x+.80,19.0)],'xy',z,PIERRE,C); [m.box(x+s*.72-.08,x+s*.72+.08,17.4,19.6,z-.2,z+.12,PIERRE,C,'avlr') for s in (-1,1)]; [m.inst('pinacle',x+s*.72,19.4,z,s_=(1.1,1.5,1.1),col=C) for s in (-1,1)]; m.inst(['st_d','st_b'][k%2],x,21.15,z+.05,s_=1.25,col=V); m.box(x-.72,x+.72,17.4,19.2,z-2.2,z,PIERRE,G,'lr'); [m.inst('crochet',x+s*(.72-.12*q),19.35+.33*q,z+.05,rz=-s*.6,s_=.2,col=C) for s in (-1,1) for q in range(5)]
    for r_,y in ((0,19.6),(1,21.2)):
        for x in np.arange(4.65 if r_==0 else 3.6,W-2,2.98):
            if abs(x-c)<2.6: continue
            u=(y-17.3)/5.4; z=Z2+(zr-Z2)*u; m.box(x-.2,x+.2,y,y+.62,z-.8,z+.18,BOIS,'#4a4038','alr'); m.quad((x-.3,y+.6,z+.28),(x+.3,y+.6,z+.28),(x,y+1.25,z-.2),(x,y+1.25,z-.2),PLOMB,'#5d6366'); m.tour([(.03,y+1.1),(.0,y+1.7)],x=x,z=z-.1,n=4,mat=PLOMB,col='#5d6366')
    # la tour du milieu, en avant-corps
    zt=.12; t=Facade(m,rect(13.15,17.25,13.5,24.0),G,z=zt,graine=9); P=baie(14.05,16.35,13.75,15.9,ogive(14.05,16.35,15.9,1.05,10)); t.trous.append(P); m.ruban(np.array(sg.polygon.orient(P,-1.).exterior.coords)[:-1],zt-.6,zt,PIERRE,G,True); m.moulure(ARCHI(.22,.16),[(14.05,13.75)]+list(map(tuple,ogive(14.05,16.35,15.9,1.05,10)))+[(16.35,13.75)],'xy',zt,PIERRE,C,bouts=False); m.relief(union(rect(c-.08,c+.08,13.75,16.),*[ligne(ogive(a,a+1.13,15.55,1.,7),.10) for a in (14.06,15.21)]).intersection(P),zt-.35,zt-.2,PIERRE,C,0); m.quad((13.2,13.7,-2.4),(17.2,13.7,-2.4),(17.2,17.2,-2.4),(13.2,17.2,-2.4),VERRE,(.2,.25,.25),uv=((0,0),(4,0),(4,3.5),(0,3.5))); 
    baie_g(t,14.15,16.25,19.35,21.35,1.2,.45,1,(20.6,),True,.25,.22,.16,C,cro=5,fleur=.9); [m.inst('dentelle',13.95+.625*i,22.75,zt,s_=(.625,1.0,1.1),col=C) for i in range(4)]; t.fini(); m.box(13.15,17.25,13.5,24.0,-3.9,zt,PIERRE,G,'lrv',grain=1.5)
    for s in (-1,1):
        x=c+s*2.05; m.box(x-.28,x+.28,13.5,24.0,zt-.3,zt+.30,PIERRE,G,'alr'); m.tour([(.09,13.6),(.09,23.8)],x=x,z=zt+.36,n=6,mat=PIERRE,col='#a39b8f'); [m.inst('pinacle',x,y,zt+.34,s_=(1.5,1.9,1.5),col=C) for y in (15.0,20.8)]; niche(m,x,zt+.30,14.2 if 0 else 21.2,1.0,int(s+3),C,V,0,True)
        with m.pose(c+s*2.05,0,-1.9,s*pi/2): u=Facade(m,rect(-1.9,1.9,17.3,24),G,graine=int(s+4)); baie_g(u,-.95,.95,19.35,21.35,1.2,.45,1,(20.6,),True,.25,.2,.14,C); u.z=.02; u.fini()
    m_c=lambda y,p,o: [f.corniche(y,13.15,17.25,p,z=zt+.3,fond=4.3,col=C)]; m_c(17.0,corn(.6,.45),0); m_c(23.75,corn(.62,.55),0)
    for y,q in ((17.62,.55),(24.35,.62)):
        for (xa,za,xb,zb) in ((13.0-q*.3,zt+.3+q*.6,17.4+q*.3,zt+.3+q*.6),):
            parapet(m,xa,xb,y,1.15,za-.1,(xb-xa)/(3 if y<20 else 2),C); [m.box(x-.14,x+.14,y,y+1.35,za-.24,za+.06,PIERRE,C,'avlrh') for x in (xa,xb)]
            for s in (-1,1):
                with m.pose(xa if s<0 else xb,0,za-.1,s*pi/2): parapet(m,-(0 if s>0 else 4.2),(4.2 if s>0 else 0),y,1.15,0,2.1,C)
    for s in (-1,1): m.tour([(.16,24.3),(.16,25.4),(.10,25.5),(.10,26.3),(.2,26.4),(0,26.5)],x=c+s*2.42,z=.62,n=8,mat=PIERRE,col=C); m.inst('st_d',c+s*2.42,26.4,.62,s_=1.0,col=V)
    zc=-1.85; octogone(m,c,zc,1.62,25.0,28.35,C,ouv=.72,ys=.62)
    m.tour([(1.62,28.3),(1.72,28.4),(1.95,28.6),(1.95,28.75),(1.5,28.8)],x=c,z=zc,n=8,facettes=True,phase=pi/8,mat=PIERRE,col=C); [m.inst('pinacle',c+1.8*np.sin(a),28.7,zc+1.8*np.cos(a),s_=(1.3,1.25,1.3),col=C) for a in pi/8+np.arange(8)*pi/4]
    m.tour([(1.45,28.75),(1.15,29.5),(1.0,30.0),(.82,30.3),(1.05,30.7),(1.08,31.1),(.85,31.5),(.5,31.9),(.48,32.1),(.62,32.15),(.42,32.25)],x=c,z=zc,n=8,facettes=True,phase=pi/8,mat=ARDOISE,col='#5b554c'); octogone(m,c,zc,.46,32.2,33.1,'#5b554c',ouv=.6,ys=.5); m.tour([(.62,33.1),(.66,33.2),(.50,33.5),(.18,33.75),(.12,34.0),(.03,34.2),(.02,37.0),(0,37.1)],x=c,z=zc,n=8,mat=PLOMB,col='#4a4c4c'); [petit(m,c+1.08*np.sin(a),y,zc+1.08*np.cos(a),a,.28,PLOMB,'#5b554c') for a in pi/8+np.arange(8)*pi/4 for y in (30.8,29.4)]; m.box(c-.02,c+.6,36.0,36.35,zc-.01,zc+.01,FER,'#3a3a38','av'); [m.box(c-.28,c+.28,y,y+.05,zc-.02,zc+.02,FER,'#3a3a38','avhb') for y in (34.6,35.2)]
    # tourelles d'angle
    for s in (-1,1):
        x=c+s*13.75; m.tour([(.95,16.6),(.95,17.2)],x=x,z=-.75,n=8,facettes=True,phase=pi/8,mat=PIERRE,col=G); tourelle(m,x,-.85,1,[(13.6,17.3,.95),(17.3,21.4,.66),(21.4,23.8,.52)],C,fl=(3.0,.36),cro=6,vane=False); tourelle(m,c+s*12.75,-4.0,1,[(17.3,23.6,.62),(23.6,25.2,.50)],C,fl=(2.9,.34),cro=6,vane=False)
    # flancs dans les petites rues
    for s in (-1,1):
        X=0 if s<0 else W
        with m.pose(X,0,0 if s>0 else -14,s*pi/2):
            L=14; u0,u1=(0,L-1.9) if s<0 else (1.9,L); h=Facade(m,union(rect(0,L,0,13.6),rect(u0,u1,13.5,17.2)),G,graine=40+s); xs=[1.9,5.0,8.1,11.2]
            for x in xs: h.fen(x-1.1,x+1.1,1.0,5.4,.7,3,2,(4,6),ap=.45,typ=.25,col=G); h.fen(x-.95,x+.95,8.2,11.6,.6,1,3,(4,5),ap=.9,typ=.25,col=G); (h.fen(x-.8,x+.8,13.9,16.3,.5,1,3,(3,3),ap=1.,typ=.25,col=G) if u0+.9<x<u1-.9 else None); [m.box(x+1.55-.2,x+1.55+.2,0,13.3,0,.35,PIERRE,G,'alr')]; m.inst('st_%s'%'abcdef'[int(x)%6],x+1.55,12.0,.55,s_=1.4,col=V); m.inst('cul',x+1.55,11.55,.3,s_=(.6,.5,.5),col=C)
            h.corniche(7.5,0,L,band(.26,.3)); h.corniche(13.35,0,L,corn(.32,.32)); h.corniche(16.6,u0,u1,corn(.6,.55)); h.fini(1.6); parapet(m,u0,u1,17.22,1.1,.3,1.4,C)
        z=.9 if s<0 else W-.9; V_=[(z,17.3,Z2),(z,22.7,zr),(z,17.3,-13)]; m.quad(V_[2],V_[0],V_[1],V_[1],PIERRE,G,grain=1.3) if s<0 else m.quad(V_[0],V_[2],V_[1],V_[1],PIERRE,G,grain=1.3)
    f.fini(); return W
def octogone(m,x,z,r,y0,y1,col,ouv=.62,ys=.68,ap=1.3,men=0,tr=(),n=8,ph=None,ep=.28,res=False):
    """étage à claire-voie : n pans percés d'une baie, visibles des deux côtés"""
    ph=pi/n if ph is None else ph; w=2*r*np.sin(pi/n); a_=r*np.cos(pi/n); o=w*ouv/2
    for i in range(n):
        with m.pose(x,0,z,ph+(i+.5)*2*pi/n):
            s=y0+(y1-y0)*ys; B=baie(-o,o,y0+(y1-y0)*.06,s,ogive(-o,o,s,ap,7)); P=rect(-w/2,w/2,y0,y1).difference(B); m.plaque(P,a_,PIERRE,col); m.plaque(P,a_-ep,PIERRE,col,2.,dos=True); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],a_-ep,a_,PIERRE,col,True,grain=2)
            m.moulure(ARCHI(min(.14,w*.09),.08),[(-o,y0+(y1-y0)*.06)]+list(map(tuple,ogive(-o,o,s,ap,7)))+[(o,y0+(y1-y0)*.06)],'xy',a_,PIERRE,col,bouts=False)
            if men: m.relief(union([rect(-o+2*o*(j+1)/(men+1)-.05,-o+2*o*(j+1)/(men+1)+.05,y0,s+.05) for j in range(men)]+[rect(-o,o,t-.05,t+.05) for t in tr]).intersection(B),a_-ep*.7,a_-ep*.7+.12,PIERRE,col,0,dos=True,grain=3)
            if res: reseau(-o,o,s,ap,a_-ep*.7,a_-ep*.7+.12,m,PIERRE,col,men+1,.08)
    for i in range(n): a=ph+i*2*pi/n; m.tour([(r*.07,y0),(r*.07,y1)],x=x+r*np.sin(a),z=z+r*np.cos(a),n=6,mat=PIERRE,col=col)
# ====================================================================== l'Hôtel de Ville
def hotel(m):
    T='#bcb19d'; S='#c9ba97'; D='#aba08c'; f=Facade(m,None,T,graine=50); W=58.6; ZM=-1.75; ZF=-4.4; al=random.Random(7)
    # ---------- galeries du rez-de-chaussée ----------
    AG=[1.72,4.32,6.93,9.55,12.15,14.72,17.32,19.92,22.5,25.08,27.62]; AD=[39.15,42.42,45.72,49.05,52.32,55.55]
    m.box(0,28.7,0,.16,ZF,.12,BLEUE,'#8d8a83','ah',grain=1.3); m.box(37.5,W,0,.16,ZF,.12,BLEUE,'#8d8a83','ah',grain=1.3)
    for k,(L,d,ys,ap,xa,xb) in enumerate(((AG,1.0,2.45,1.32,.1,28.75),(AD,1.28,2.55,1.32,37.55,W-1.6))):
        g=Facade(m,rect(xa,xb,.0,5.1),T,z=0,graine=60+k)
        for i,x in enumerate(L):
            H=ogive(x-d,x+d,ys,ap,10); B=baie(x-d,x+d,.12,ys,H)
            if not(k==0 and i==0): g.trous.append(B); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],-.62,0,PIERRE,T,True)
            else: gg=Facade(m,B,T,z=-.35,graine=3); gg.fen(x-.28,x+.28,2.3,3.0,0,0,2,3,typ=.25); gg.porte(x-.5,x+.5,.12,1.75,ap=1.); gg.fini(); g.trous.append(B); m.ruban(np.array(sg.polygon.orient(B,-1.).exterior.coords)[:-1],-.35,0,PIERRE,T,True)
            m.moulure(ARCHI(.24,.16),list(map(tuple,H)),'xy',0,PIERRE,T,bouts=False); arc_fleuri(g,x-d-.24,x+d+.24,ys,ap,5,.72,T)
            # fond de la galerie et voûte
            b=Facade(m,rect(x-1.32*d,x+1.32*d,.1,4.8),D,z=ZF,graine=i+70*k); (b.porte(x-.7,x+.7,.16,3.0,ap=1.2,bois='#4e3a2a') if i%3==1 else baie_g(b,x-.62*d,x+.62*d,.9,2.7,1.3,.3,1,(1.9,),k==1,.25,.12,.06,D)); b.fini(1.6)
            for s in (-1,1): m.quad((x,4.55,ZF),(x,4.55,-.6),(x+s*1.32*d,3.3,-.6),(x+s*1.32*d,3.3,ZF),PIERRE,D,grain=1.2) if s>0 else m.quad((x+s*1.32*d,3.3,ZF),(x+s*1.32*d,3.3,-.6),(x,4.55,-.6),(x,4.55,ZF),PIERRE,D,grain=1.2)
        Pp=[(a+b)/2 for a,b in zip(L[:-1],L[1:])]+[L[0]-(L[1]-L[0])/2+.05,L[-1]+(L[-1]-L[-2])/2-.05]
        for i,x in enumerate(Pp):
            if k==0: m.box(x-.17,x+.17,.0,2.55,0,.16,PIERRE,T,'alr'); m.box(x-.24,x+.24,0,.5,0,.24,PIERRE,T,'alrh')
            else: m.tour([(.34,0),(.34,.35),(.24,.5),(.24,2.0),(.28,2.1),(.36,2.4),(.38,2.55)],x=x,z=-.2,n=8,facettes=True,phase=pi/8,mat=PIERRE,col=T); m.inst('chap_cor_p',x,2.05,-.12,s_=(.7,.5,.5),col=T)
            niche(m,x,.12,2.95,1.22,i+k*3,T,S,1.35); 
        m.plaque(g.sil.difference(union(g.trous)),-.62,PIERRE,T,1.2,dos=True); g.fini(); g.corniche(4.92,xa,xb,band(.22,.22)); m.box(xa,xb,5.1,6.2,-.28,.04,PIERRE,T,'avh',grain=1.6); n=int((xb-xa)/.44); [m.inst('trefle',xa+(xb-xa)*i/n,5.14,.04,s_=((xb-xa)/n,1.02,.8),col=T) for i in range(n)]; g.corniche(6.16,xa,xb,band(.18,.16),z=.04); m.box(xa,xb,6.0,6.05,ZM,-.2,PIERRE,D,'h',grain=2); [m.box(x-.12,x+.12,5.1,6.2,.04,.18,PIERRE,T,'alr') for x in Pp]
    for x,c in ((28.72,'l'),(37.52,'r'),(.12,'r'),(W-1.4,'l')): m.box(x-.05,x+.05,0,5.05,ZF-.15,-.3,PIERRE,D,c,grain=1.2)   # les bouts des galeries
    for xa,xb in ((0,28.75),(37.5,W-1.35)): m.quad((xa,4.85,ZF-.1),(xb,4.85,ZF-.1),(xb,4.85,-.55),(xa,4.85,-.55),PIERRE,D,grain=1.4)
    m.quad((0,0,ZF-.55),(W-1.3,0,ZF-.55),(W-1.3,5.3,ZF-.55),(0,5.3,ZF-.55),FER,'#15120f',grain=4)
    # ---------- aile gauche (la plus ancienne) ----------
    g=Facade(m,rect(3.6,28.7,5.0,21.0),T,z=ZM,graine=80); X=[5.6,7.9,10.6,12.9,15.55,17.85,20.5,22.75,25.35,27.55]; DB=[9.25,14.2,19.15,24.05]; SB=[6.75,11.75,16.7,21.62,26.45,28.4]; q=0
    for x in X:
        g.fen(x-.63,x+.63,6.5,9.75,.70,1,4,(3,8),appui=True,typ=.25,cham=.14,cd=.08,col=T,croix=.13,bois='#26342f'); g.fen(x-.63,x+.63,14.1,17.4,.68,1,4,(3,8),appui=True,typ=.25,col=T,croix=.13,bois='#26342f'); H=ogive(x-.80,x+.80,17.62,1.5,10); TY=poly(H); m.plaque(TY,ZM-.12,PIERRE,T,.8); g.trous.append(TY); m.ruban(np.array(sg.polygon.orient(TY,-1.).exterior.coords)[:-1],ZM-.12,ZM,PIERRE,T,True); m.moulure(ARCHI(.24,.16),[(x-.80,14.0)]+list(map(tuple,H))+[(x+.80,14.0)],'xy',ZM,PIERRE,T,bouts=False); arc_fleuri(g,x-1.02,x+1.02,17.62,1.45,5,1.0,T)
        for a in (-1,0,1): m.moulure([(.05,0),(.05,.06),(-.03,.06),(-.03,0)],arc(x+a*.30,17.98+(.24 if a==0 else 0),.26,(-40 if a==1 else 140 if a==0 else 100),(80 if a==1 else 40 if a==0 else 220),7) if a else arc(x,18.28,.27,-30,210,9),'xy',ZM-.12,PIERRE,T,bouts=False)
    def pil(x,w=.42,d=.30): m.box(x-w/2,x+w/2,5.1,20.6,ZM,ZM+d,PIERRE,T,'alr',grain=1.4); m.tour([(.06,5.2),(.06,20.5)],x=x,z=ZM+d+.02,n=6,mat=PIERRE,col=T)
    for x in DB:
        pil(x)
        for s in (-1,1): niche(m,x+s*.33,ZM+.10,7.95,1.62,q,T,S,0); m.inst('dais',x+s*.33,9.62,ZM+.14,s_=(.95,1.0,.95),col=T); niche(m,x+s*.33,ZM+.10,15.4,1.62,q+3,T,S,2.55); q+=1
    for x in SB+[4.12]: m.box(x-.13,x+.13,5.1,20.6,ZM,ZM+.14,PIERRE,T,'alr',grain=1.4); niche(m,x,ZM+.10,7.95,1.62,q,T,S,0); m.inst('dais',x,9.62,ZM+.14,s_=(.95,1.0,.95),col=T); niche(m,x,ZM+.10,15.4,1.62,q+1,T,S,2.55); q+=5
    galerie(m,g,3.9,28.55,ZM,T,S,DB,q); g.corniche(20.55,3.6,28.7,corn(.45,.42)); g.fini(); parapet(m,3.9,28.6,20.98,1.75,ZM+.22,.62,T,'crenelage',.16,False); [m.box(x-.22,x+.22,20.9,23.0,ZM+.02,ZM+.44,PIERRE,T,'avlrh') for x in DB]; [m.inst('gargouille',x,20.7,ZM+.35,s_=.9,col=D) for x in DB]
    # ---------- aile droite ----------
    g=Facade(m,rect(37.5,55.6,5.0,21.0),T,z=ZM,graine=81); X=[40.3,42.25,44.6,46.5,48.5,50.85,52.8]
    for x in X+[38.35,54.65]:
        w=.60 if x in X else .34
        for y0,ys,trs in ((6.7,10.45,(9.45,)),(14.35,17.55,(16.75,))): baie_g(g,x-w,x+w,y0,ys,1.65 if w>.5 else 2.0,.42,1 if w>.5 else 0,trs,w>.5,.25,.20,.14,T,cro=5 if w>.5 else 0,fleur=1.0 if w>.5 else 0,e=.11)
    for i,x in enumerate((39.32,41.28,45.55,47.5,51.85,53.75)): m.box(x-.13,x+.13,5.1,20.6,ZM,ZM+.14,PIERRE,T,'alr',grain=1.4); niche(m,x,ZM+.1,8.15,1.62,i,T,S,2.2); niche(m,x,ZM+.1,15.45,1.62,i+2,T,S,2.45)
    for j,x in enumerate((43.45,49.7)):
        pil(x)
        for s in (-1,1): niche(m,x+s*.33,ZM+.10,8.15,1.62,j*2+s,T,S,2.2); niche(m,x+s*.33,ZM+.10,15.45,1.62,j*3+s+1,T,S,2.45)
    g.corniche(13.95,37.5,55.6,band(.24,.26)); n=36; [m.inst('trefle',37.7+17.7*i/n,12.95,ZM,s_=(17.7/n,.98,.7),col=T) for i in range(n)]; g.corniche(20.55,37.5,55.6,corn(.45,.42)); g.fini(); parapet(m,37.8,55.2,20.98,1.6,ZM+.22,.62,T,'crenelage',.16,False); [m.box(x-.22,x+.22,20.9,22.9,ZM+.02,ZM+.44,PIERRE,T,'avlrh') for x in (43.45,49.7)]
    # ---------- toits ----------
    AR='#5c5a57'; yr=31.0; zr=-8.4
    for x0,x1 in ((3.2,28.9),(37.6,55.8)):
        m.quad((x0,21.0,ZM-.1),(x1,21.0,ZM-.1),(x1,yr,zr),(x0,yr,zr),ARDOISE,AR,grain=1.1); m.quad((x1,21.0,-15.2),(x0,21.0,-15.2),(x0,yr,zr),(x1,yr,zr),ARDOISE,AR,grain=3); m.box(x0,x1,yr-.05,yr+.12,zr-.1,zr+.1,PLOMB,'#70757a','avh',grain=3); n=int((x1-x0-1.2)/2.35)
        for r_ in range(4):
            y=23.1+1.95*r_
            for i in range(n):
                x=x0+1.6+2.35*i+(.35 if r_%2 else 0)+(.2*r_ if x0<10 else 0)
                if x>x1-.9: continue
                u=(y-21)/(yr-21); z=ZM-.1+(zr-ZM+.1)*u; h=.80 if r_==0 else .62; w=.36 if r_==0 else .27; m.box(x-w,x+w,y,y+h,z-1.1,z+.38,BOIS,'#a59a86','a'); m.box(x-w,x+w,y,y+h,z-1.1,z+.38,ARDOISE,'#5f5d59','lr'); m.quad((x-w+.08,y+.1,z+.385),(x+w-.08,y+.1,z+.385),(x+w-.08,y+h-.08,z+.385),(x-w+.08,y+h-.08,z+.385),VERRE if r_==0 else BOIS,(.3,.3,.5) if r_==0 else '#3b352e',uv=((0,0),(.6,0),(.6,.8),(0,.8)) if r_==0 else None); [m.quad((x+s*(w+.12),y+h-.06,z+.52),(x,y+h+.34,z+.52),(x,y+h+.34,z-1.5),(x+s*(w+.12),y+h-.06,z-1.1),ARDOISE,'#62605b') if s>0 else m.quad((x,y+h+.34,z+.52),(x-(w+.12),y+h-.06,z+.52),(x-(w+.12),y+h-.06,z-1.1),(x,y+h+.34,z-1.5),ARDOISE,'#62605b') for s in (-1,1)]; m.quad((x-w-.1,y+h-.08,z+.4),(x+w+.1,y+h-.08,z+.4),(x,y+h+.32,z+.4),(x,y+h+.32,z+.4),ARDOISE,'#62605b')
    # ---------- tourelles d'angle ----------
    for x in (2.05,56.6):
        z=-1.55; tourelle(m,x,z,1,[(0,21.0,1.98),(21.0,28.4,1.52),(28.4,34.5,1.28)],T,fl=(6.6,.78),cro=9)
        for i in range(-2,3):
            a=i*pi/4
            with m.pose(x,0,z,a+(0)): ap=1.98*np.cos(pi/8); (niche(m,0,ap,8.0,1.55,i+3,T,S,2.4) if x>10 else None); niche(m,.62 if x<10 else 0,ap-.05,15.6,1.6,i+5,T,S,2.6); ff=Facade(m,rect(-.3,.3,1,1.01),T,z=ap); (ff.fen(-.2,.2,9.35,10.15,0,0,1,2,typ=.25,trous=False,prof=.02) if i==0 and x<10 else None); m.box(-.10,.10,23.7,24.5,1.52*np.cos(pi/8)-.2,1.52*np.cos(pi/8)+.01,VERRE,(.3,.3,.5),'a'); [m.moulure([(.05,0),(.05,.05),(-.03,.05),(-.03,0)],ogive(-.55,.55,y,1.2,6),'xy',1.52*np.cos(pi/8) if y<30 else 1.28*np.cos(pi/8),PIERRE,T,bouts=False) for y in (26.4,)]
    # horloge
    with m.pose(2.05,0,-1.55,0): ap=1.98*np.cos(pi/8); m.tour([(0,0),(.98,0),(1.02,.05),(1.02,.12),(.92,.14),(0,.14)],n=32,mat=PIERRE,col='#8a7a4a') if 0 else None; m.moulure(ARCHI(.10,.14),arc(0,13.6,.88,0,360,32)[::-1][:-1],'xy',ap,PIERRE,'#b09a62',ferme=True); m.plaque(disque(0,13.6,.88,32),ap+.06,FER,'#26241f'); [m.relief(ligne([(.62*np.sin(a),13.6+.62*np.cos(a)),(.80*np.sin(a),13.6+.80*np.cos(a))],.07),ap+.06,ap+.08,OR,ORJ,grain=9) for a in np.arange(12)*pi/6]; [m.relief(ligne([(0,13.6),(l*np.sin(a),13.6+l*np.cos(a))],e),ap+.09,ap+.11,OR,ORJ,grain=9) for l,a,e in ((.42,4.9,.09),(.64,.62,.06))]
    m.box(28.6,38.1,4.9,20.8,-1.95,-.02,PIERRE,T,'lr',grain=1.4)   # les flancs du bas de la tour
    # ---------- la tour carrée ----------
    tour_hotel(m,T,S,D)
    # ---------- pignons à redents, dans les rues ----------
    for s in (-1,1):
        X0=.35 if s<0 else W-.35
        with m.pose(X0,0,-15 if s<0 else 0,s*pi/2):
            L=15.; P=[(0,0),(0,21.2),(1.6,21.2),(1.6,24.4),(3.2,24.4),(3.2,27.6),(4.8,27.6),(4.8,30.6),(6.2,30.6),(6.2,33.6),(8.8,33.6),(8.8,30.6),(10.2,30.6),(10.2,27.6),(11.8,27.6),(11.8,24.4),(13.4,24.4),(13.4,21.2),(L,21.2),(L,0)]; h=Facade(m,poly(P),T,graine=90+s); m.plaque(poly(P),-.6,PIERRE,T,3.,dos=True); m.flancs(poly(P),-.6,0,PIERRE,T,grain=3)
            for x in (3.4,6.1,8.9,11.6): baie_g(h,x-.6,x+.6,6.7,10.4,1.6,.4,1,(9.4,),True,.25,.2,.14,T); baie_g(h,x-.6,x+.6,14.3,17.5,1.6,.4,1,(16.7,),True,.25,.2,.14,T); [niche(m,x+1.35,.1,y,1.6,int(x+y),T,S,2.3) for y in (8.1,15.4)]; h.fen(x-.7,x+.7,1.,3.6,.6,1,3,(3,5),typ=.25,col=T)
            for x,y in ((2.4,21.6),(4.0,24.8),(5.5,27.8),(7.5,30.6),(9.5,27.8),(11.,24.8),(12.6,21.6)): hh=2.2; m.moulure(ARCHI(.12,.08),[(x-.45,y)]+list(map(tuple,ogive(x-.45,x+.45,y+hh-.7,1.3,6)))+[(x+.45,y)],'xy',0,PIERRE,T,bouts=False); m.quad((x-.45,y,.01),(x+.45,y,.01),(x+.45,y+hh-.7,.01),(x-.45,y+hh-.7,.01),PIERRE,D)
            h.corniche(5.0,0,L,band(.25,.2)); h.corniche(13.95,0,L,band(.24,.26)); h.corniche(20.55,0,L,corn(.45,.42)); h.fini(1.6)
        tourelle(m,2.05 if s<0 else W-2.05,-13.4,1,[(0,21.0,1.75),(21.0,27.6,1.3),(27.6,32.5,1.1)],T,fl=(5.2,.65),cro=7)
    return W
def galerie(m,g,xa,xb,z,T,S,DB,q,y=10.55):
    """la galerie des statues : consoles, ducs et duchesses, dais serrés"""
    g.corniche(y-.38,xa,xb,band(.16,.18)); n=int(round((xb-xa)/.565)); 
    for i in range(n):
        x=xa+(xb-xa)*(i+.5)/n; m.inst('cul',x,y-.30,z,s_=(.44,.32,.34),col=T); m.inst('dais',x,y+1.62,z+.02,s_=(1.30,1.92,1.25),col=T)
        if (i*7+3)%23: m.inst(['st_a','st_b','st_c','st_d','st_e','st_f'][(i*5+q)%6],x,y+.02,z+.13,ry=((i*37)%7-3)*.05,s_=(1.5*(1 if i%2 else -1),1.52+.05*((i*13)%3-1),1.5),col=[S,'#c2b189','#cfc2a2','#b9aa8a'][(i*3)%4])
        m.box(x+(xb-xa)/n/2-.035,x+(xb-xa)/n/2+.035,y-.05,y+2.6,z,z+.12,PIERRE,T,'alr',grain=2)
def tour_hotel(m,T,S,D):
    x0,x1=28.65,38.05; c=33.35; R=4.7; cz=-R; ST=lambda y: 40+(y-40)*1.22
    faces=[(0,1),(1,0),(2,0),(3,0)]
    for k,avant in faces:
        with m.pose(c,0,cz,k*pi/2):
            g=Facade(m,rect(-R,R,0 if k==0 else 20,39.0),T,z=R,graine=100+k)
            if avant:
                # portail
                H=ogive(-2.55,1.75+.0,0,1,3); a,b=-3.05,1.65; cx=(a+b)/2; w=(b-a)/2; H=ogive(a,b,2.9,1.28,14); P=baie(a,b,0,2.9,H); g.trous.append(P)
                for i in range(4): e=.17*i; Hi=ogive(a+e,b-e,2.9,1.28,14); m.moulure([(.0,-.16),(.0,.06),(-.06,.10),(-.17,.02),(-.17,-.16)],[(a+e,0)]+list(map(tuple,Hi))+[(b-e,0)],'xy',R-.17*i,PIERRE,T,bouts=False); [m.inst('amour' if q_%2 else 'tete',*p,R-.17*i-.02,s_=.30,col=S) for q_,p in enumerate(map(tuple,Hi[2:-2:3]))] if i in (1,) else None
                e=.68; Hi=ogive(a+e,b-e,2.9,1.28,14); LI=surbaisse(a+e,b-e,2.55,.45,8); TY=poly(np.r_[Hi,LI[::-1]]); m.plaque(TY,R-.75,PIERRE,D); m.ruban(np.r_[[(a+e,0)],Hi,[(b-e,0)]],R-.95,R-.55,PIERRE,D); m.box(a,b,0,.17,R-2.65,R+.1,BLEUE,'#8d8a83','ah',grain=.8); [m.inst(n_,cx+dx,yy,R-.72,s_=h_,col=S) for n_,dx,yy,h_ in (('st_a',-1.05,3.02,1.25),('st_d',-.45,3.02,1.65),('st_e',.05,3.05,1.9),('st_f',.55,3.02,1.6),('st_c',1.1,3.02,1.2))]; m.moulure(ARCHI(.14,.12),LI,'xy',R-.75,PIERRE,T,bouts=False)
                q=baie(a+e,b-e,0,2.55,LI); m.plaque(q,R-2.6,FER,'#17130f'); m.ruban(np.array(sg.polygon.orient(q,-1.).exterior.coords)[:-1],R-2.6,R-.75,PIERRE,D,True); [m.box(u0,u1,v0,v1,R-1.0,R-.96,PIERRE,D,'a',grain=2) for u0,u1,v0,v1 in ((a-1.4,b+1.4,3.02,7.6),(a-1.4,a+.62,0,3.02),(b-.62,b+1.4,0,3.02))]; arc_fleuri(g,a-.1,b+.1,2.9,1.26,7,1.2,T); 
                for s in (-1,1): xp=cx+s*(w+.42); m.box(xp-.18,xp+.18,0,5.4,R,R+.30,PIERRE,T,'alr'); m.inst('pinacle',xp,5.2,R+.12,s_=(2.0,2.9,2.0),col=T); niche(m,xp,R+.22,2.3,1.25,int(s+5),T,S,1.6)
                g.corniche(6.55,a-.2,b+.2,band(.22,.2)); n=11; [m.inst('trefle',a+(b-a)*i/n,5.95,R,s_=((b-a)/n,.6,.6),col=T) for i in range(n)] if 0 else None
                for x in (-1.72,1.28): g.fen(x-.63,x+.63,6.95,9.85,.70,1,4,(3,7),typ=.25,cham=.14,cd=.08,col=T,croix=.13,bois='#26342f'); g.fen(x-.63,x+.63,14.7,17.45,.66,1,4,(3,7),typ=.25,col=T,croix=.13,bois='#26342f'); H=ogive(x-.80,x+.80,17.62,1.5,10); m.moulure(ARCHI(.24,.16),[(x-.80,14.6)]+list(map(tuple,H))+[(x+.80,14.6)],'xy',R,PIERRE,T,bouts=False); arc_fleuri(g,x-1.02,x+1.02,17.62,1.45,5,1.0,T)
                xm=-.22; [niche(m,xm+dx,R+.10+(.12 if dx==0 else 0),7.75,1.6,int(dx*5+8),T,S,1.3) for dx in (-.42,0,.42)]; m.inst('cul',xm,6.7,R,s_=(1.3,1.0,.9),col=T)
                for x in (-2.95,2.52): niche(m,x,R+.05,8.1,1.6,int(x+9),T,S,1.7); niche(m,x,R+.05,15.4,1.62,int(x+10),T,S,2.6)
                [niche(m,xm+dx,R+.10+(.12 if dx==0 else 0),15.4,1.62,int(dx*7+9),T,S,2.6) for dx in (-.42,0,.42)]; galerie(m,g,-3.35,2.95,R,T,S,[],4); g.corniche(20.75,-R,R,band(.26,.24))
            for x in (-1.72,1.28): X=x if avant else x+.22; baie_g(g,X-.62,X+.62,21.6,25.9,1.65,.5,1,(24.2,22.45),True,.25,.22,.16,T,fleur=1.1,cro=0,e=.12); baie_g(g,X-.62,X+.62,29.9,34.4,1.65,.5,1,(32.6,30.75),True,.25,.22,.16,T,fleur=1.1,cro=0,e=.12)
            g.fini(1.3); xm=-.22 if avant else 0; m.box(xm-.30,xm+.30,20 if not avant else 6.6,37.6,R,R+.28,PIERRE,T,'alr',grain=1.6); [m.tour([(.07,20 if not avant else 13.9),(.07,37.5)],x=xm+dx,z=R+.30,n=6,mat=PIERRE,col=T) for dx in (-.3,.3)]; g.corniche(29.2,-R,R,band(.24,.24)); g.corniche(37.6,-R,R,corn(.9,.75)); m.box(-R-.6,R+.6,38.4,38.55,0,R+.7,PIERRE,T,'h',grain=2); parapet(m,-R-.2,R+.2,38.5,1.45,R+.62,.80,T); [m.box(x-.09,x+.09,31.6,32.6,R-.05,R+.01,FER,'#211d18','a') for x in (-2.75,2.75)]; [m.box(x-.06,x+.06,23.1,24.1,R-.05,R+.01,FER,'#211d18','a') for x in (-2.75,2.75)]
    # contreforts d'angle octogonaux, posés sur des culs-de-lampe
    for k in range(4):
        a=pi/4+k*pi/2; r=R*np.sqrt(2)-.35; x,z=c+r*np.sin(a),cz+r*np.cos(a); y0=10.6 if z>cz else 20
        m.tour([(.15,y0-1.7),(.55,y0-1.1),(.85,y0-.5),(1.08,y0-.15),(1.08,y0),(.98,y0+.05),(.98,37.4),(1.1,37.7),(1.35,38.2),(1.42,38.4),(1.42,38.55)],x=x,z=z,n=8,facettes=True,phase=pi/8,mat=PIERRE,col=T,grain=1.8); [m.tour([(.06,y0),(.06,37.4)],x=x+.98*np.sin(b),z=z+.98*np.cos(b),n=4,mat=PIERRE,col=T) for b in pi/8+np.arange(8)*pi/4]
        for i in range(8):
            b=(i+.5)*pi/4-pi/8
            with m.pose(x,0,z,b): ap=.98*np.cos(pi/8); (niche(m,0,ap-.02,15.4,1.6,i+k,T,S,2.6) if z>cz and np.cos(b)>-.1 else None); (niche(m,0,ap-.02,10.62,1.5,i+k+2,T,S,2.5,cul=False) if z>cz and np.cos(b)>-.1 else None); g_=1.42; w=2*g_*np.sin(pi/8); [m.inst('trefle_d',-w/2+w*j/2,38.55,g_*np.cos(pi/8)-.13,s_=(w/2,1.25,1.2),col=T) for j in range(2)]; m.box(-w/2,w/2,39.8,39.95,g_*np.cos(pi/8)-.17,g_*np.cos(pi/8)+.04,PIERRE,T,'avhb')
        tourelle(m,x,z,1,[(38.6,45.4,.72),(45.4,51.6,.64)],T,fl=(6.2,.44),cro=8)
        # arc-boutant vers l'octogone
        for y in (47.4,): xi,zi=c+(3.1)*np.sin(a),cz+(3.1)*np.cos(a); tige(m,(x,y-1.4,z),(xi,y+.6,zi),.16,PIERRE,T,6); tige(m,(x,y-.6,z),(xi,y+.9,zi),.09,PIERRE,T,5)
    # l'octogone à claire-voie, trois étages, puis la flèche
    et=[(39.0,ST(51.2),3.42,3.2,(.62,.70)),(ST(51.2),ST(61.6),3.0,2.8,(.60,.66)),(ST(61.6),ST(69.6),2.62,2.5,(.56,.62))]
    for j,(y0,y1,r,_,(o,ys)) in enumerate(et):
        h=y1-y0; octogone(m,c,cz,r,y0,y1,T,ouv=o,ys=ys if j<2 else .60,ap=1.7,men=1,tr=(y0+h*.38,) if j<2 else (),ph=0,ep=.45,res=True)
        for i in range(8):
            a=i*pi/4; k=[.44,.34,.26][j]; m.tour([(k,y0),(k,y1-h*.12),(k*1.2,y1-h*.09),(k*1.35,y1-h*.07)],x=c+(r+.12)*np.sin(a),z=cz+(r+.12)*np.cos(a),n=8,facettes=True,phase=pi/8+a,mat=PIERRE,col=T,grain=2.4); m.inst('pinacle',c+(r+.14)*np.sin(a),y1-h*.07,cz+(r+.14)*np.cos(a),ry=a,s_=(k*5.2,[4.6,3.6,3.0][j],k*5.2),col=T)
            with m.pose(c,0,cz,a+pi/8):
                w=2*r*np.sin(pi/8); ap=r*np.cos(pi/8); ff=Facade(m,rect(0,.01,0,.01),T,z=ap); arc_fleuri(ff,-w*o/2-.16,w*o/2+.16,y0+h*(ys if j<2 else .60),1.62,4,1.1,T); [m.inst('trefle',-w/2+w*q/3,y1-h*.115,ap,s_=(w/3,h*.10,.9),col=T) for q in range(3)]; n=2; [m.inst('dentelle_d',-w/2+w*q/n,y1+.02,ap+.18,s_=(w/n,1.15,1.4),col=T) for q in range(n)]; m.box(-w/2-.1,w/2+.1,y1+1.17,y1+1.3,ap+.12,ap+.36,PIERRE,T,'avhb',grain=3); m.inst('gargouille',0,y1-.15,ap+.2,s_=1.1,col=D) if j else None
        m.tour([(r+.02,y1-.5),(r+.25,y1-.2),(r+.38,y1-.1),(r+.38,y1+.04),(r*.5,y1+.04)],x=c,z=cz,n=8,facettes=True,mat=PIERRE,col=T)
    y0=ST(69.6); y1=91.0; r0=2.18; r1=.34
    for i in range(8):        # la flèche ajourée : huit arêtes, des panneaux percés, des crochets dorés
        a=i*pi/4; p=lambda u,q=0.: (c+(r0+(r1-r0)*u+q)*np.sin(a),y0+(y1-y0)*u,cz+(r0+(r1-r0)*u+q)*np.cos(a)); [tige(m,p(u/6),p((u+1)/6),.20-.017*u,PIERRE,T,6) for u in range(6)]
        for q in range(11): u=(q+.7)/11.8; P=p(u,.18); m.inst('crochet',*P,ry=a,s_=.42-.18*u,col=ORJ if q%2 else '#b98f3c')
        with m.pose(c,0,cz,a+pi/8):
            t=np.tan(pi/8); W0=2*r0*np.sin(pi/8); ap0=r0*np.cos(pi/8); ap1=r1*np.cos(pi/8); L=np.hypot(y1-y0,ap0-ap1); inc=np.arctan2(ap0-ap1,y1-y0); W1=2*r1*np.sin(pi/8); wd=lambda v: W0+(W1-W0)*v/L
            with m.pose(0,y0,ap0,0,-inc):
                Pn=poly([(-W0/2,0),(W0/2,0),(W1/2,L),(-W1/2,L)]); B=[]; v=.5
                while v<L*.86: h=min(3.6,L*.9-v)*(.9); w=wd(v+h)*.32; B.append(baie(-w,w,v,v+h*.8,ogive(-w,w,v+h*.8,1.6,4))) if w>.07 else None; v+=h+.45
                Pn=Pn.difference(union(B)); m.plaque(Pn,0,PIERRE,T,2.); m.plaque(Pn,-.12,PIERRE,T,3.,dos=True); m.flancs(Pn,-.12,0,PIERRE,T,grain=3,dehors=False); [m.box(-.035,.035,b.bounds[1],b.bounds[3]-.2,-.09,-.02,PIERRE,T,'avlr') for b in B if b.bounds[2]>.22]
    m.tour([(.36,90.6),(.62,90.9),(.66,91.05),(.66,91.35),(.45,91.45),(.30,91.6),(.26,91.75)],x=c,z=cz,n=8,facettes=True,mat=PIERRE,col='#8d877c'); m.inst('st_michel',c,91.7,cz,s_=4.0)
RANG=[('roi',roi,0,30.4),('hotel',hotel,40,98.6)]
