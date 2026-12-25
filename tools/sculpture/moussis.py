from sculpt import *
def figure():
    f=Figure('moussis'); BL='#ffffff'; PE='#efc09c'; I=np.eye(3,dtype=F); C=(0,1.72,.05)
    perso(f,(0,.92,0),(0,1.36,0),C,.200,0,[((-.12,.88,0),(-.15,.50,.05),(-.15,.10,-.04),(-.2,0,1)),((.12,.88,0),(.17,.52,.14),(.17,.12,.16),(.2,0,1))],[((-.24,1.40,.02),(-.52,1.30,.18),(-.62,1.05,.40)),((.24,1.40,.02),(.54,1.52,.06),(.70,1.80,.16))],peau=PE,haut=BL,bas=BL,soulier='#f1efe8',coiffure=None,bouche='rire',q=1.,g=1.15)
    pli=lambda x,y,z: .040*np.sin(np.arctan2(x,z)*11)*np.clip((1.45-y)/.75,0,1)
    ca=un(cone((0,1.03,-.02),.42,.64,.24,.05),ell((0,1.42,-.01),(.33,.16,.24)),k=.10); ca=onde(ca,pli); ouv=reg(lambda x,y,z: np.maximum(np.abs(x)-.03-(1.42-y)*.18,-z)); inte=onde(un(cone((0,1.00,-.02),.45,.60,.20,.05),k=0),pli)
    for s in (-1,1): ca=un(ca,cap((s*.24,1.44,.02),(s*.50,1.34 if s<0 else 1.50,.14 if s<0 else .06),.13,.12),k=.10)
    f.part(moins(ca,un(inter(ouv,reg(lambda x,y,z: y-1.40)),inter(inte,reg(lambda x,y,z: y-.80)),k=.0),k=.02),BL,MATTE,2000,h=.02,B=1.6,centre=(0,1.05,0),teinte=lambda v,n,c: c*(.95+.05*np.clip(n[:,1:2]+.5,0,1)))
    ho=un(ell((0,1.74,-.02),(.285,.30,.275)),cap((0,1.92,-.06),(0,2.33,-.20),.17,.015),cone((0,1.47,0),.08,.27,.20,.03),k=.09); f.part(moins(ho,ell((0,1.715,.24),(.185,.225,.25)),k=.03),BL,MATTE,1100,h=.017,B=1.1,centre=(0,1.8,0))
    f.part(chain([(0,1.70,.21),(0,1.695,.45),(0,1.67,.66),(0,1.70,.80)],[.070,.052,.032,.012],k=.02),'#d3222b',PAINT,280,h=.013,B=.9,centre=(0,1.7,.5))
    for y,z in ((1.46,.285),(1.29,.32)): noeud(f,(0,y,z),BL,.95)
    # vessies gonflées au bout d'un bâton
    b0,b1=A((.70,1.72,.20)),A((.86,2.16,.24)); tige(f,[tuple(b0-A((.05,.14,.012))),tuple(b1)],.016,'#a9743c',l=0)
    for d,r in (((.02,.10,.02),.13),((-.15,.02,.05),.115),((.15,-.06,-.02),.11)): c=tuple(b1+A(d)); f.part(ell(c,(r*.86,r*1.18,r*.86),rot(0,0,-d[0]*4)),'#e6cfa8',PAINT,170,B=.6,centre=c,teinte=lambda v,n,c: c*(.88+.16*np.clip(n[:,1:2],-1,1)))
    rnd=np.random.default_rng(2)                                            # confettis
    for i in range(26): p=A((-.72,1.02,.50))+A((rnd.normal()*.12-.06,rnd.normal()*.18+.12,rnd.normal()*.10+.10)); u=rnd.normal(size=3); u/=np.linalg.norm(u); w=np.cross(u,[.3,.8,.5]); w/=np.linalg.norm(w); u,w=A(u)*.020,A(w)*.020; m,t=quads([[p-u-w,p+u-w,p+u+w,p-u+w]],[('#ff4d6d','#ffd23f','#2f9be0','#46b85c')[i%4]]); f.brut(m,'#ffffff',MATTE,t)
    f.echelle((0,0),(0,0,0),1.02); f.bilan(); return f.cuire(force=.8)
