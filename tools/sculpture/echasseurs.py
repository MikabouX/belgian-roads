from sculpt import *
def figure():
    f=Figure('stilts')
    for x,c,c2,s0,dos,pas in ((-.62,'#ffcf2b','#1d1c22',1,'#ffcf2b',0.),(.62,'#d8232f','#fffdf6',-1,'#d8232f',1.)):
        i0=f.ici(); bl='#fffdf6'; y0=1.20; L=s0*.05
        hp=(x+L,y0+.82,0); t=(x+L*1.6,y0+1.18,0); te=(x+L*1.9,y0+1.52,.02); J=[]; pied={}
        for s in (-1,1): lev=.10 if (s==s0 and pas) else 0; an=(x+s*.15+(s0*.10 if lev else 0),y0+.10+lev,.03+(.10 if lev else 0)); pied[s]=an; J.append(((hp[0]+s*.09,y0+.80,0),(x+s*.15+(s0*.04 if lev else 0),y0+.46+lev*.5,.10),an,(s*.2,0,1)))
        man={s:(t[0]+s*.31,y0+.84,.08) for s in (-1,1)}; bras=[((t[0]+s*.185,y0+1.20,0),(t[0]+s*.38,y0+1.00,-.04),man[s]) for s in (-1,1)]
        perso(f,hp,t,te,.162,s0*.35,J,bras,haut=bl,bas=c,soulier='#1c1c21',cheveux='#4a2f1c' if s0>0 else '#b5752f',bouche='rire' if s0>0 else 'sourire',q=.9)
        gi=un(cap((hp[0],y0+.78,0),t,.158,.172),ell((t[0],y0+1.20,0),(.210,.122,.146)),cone((hp[0],y0+.76,0),.07,.215,.165,.02),k=.05); f.part(gi,c,MATTE,420,h=.013,B=.8,centre=t); ze=lambda X,y: pose(gi,X,y,b=-.1)+.006
        f.part(peint(gi,reg(lambda X,y,z,m=t[0]: np.maximum(np.abs(X-m)-.022,-z)),.008),c2,MATTE,120,h=.010,B=.7,centre=t)
        for y in (.98,1.06,1.14,1.22): f.part(sph((t[0],y0+y,ze(t[0],y0+y)+.008),.014),c,MATTE,24,B=.3,centre=t)
        f.brut(tour([(.160,-.028),(.180,-.02),(.180,.02),(.160,.028)],18,c=(hp[0]+L*.3,y0+.86,0)),c2,MATTE); noeud(f,(hp[0],y0+.86,.185),c2,.95); f.brut(tour([(.205,-.012),(.222,-.004),(.218,.012),(.20,.012)],18,c=(hp[0],y0+.70,0)),c2,MATTE)
        for j in J: k_,a_=A(j[1]),A(j[2]); f.part(cap(tuple(k_*.62+a_*.38),tuple(a_+A((0,.02,0))),.084,.066),bl,MATTE,90,B=.6,centre=j[2])
        # chapeau à large bord
        M=rot(-.10,s0*.35); f.brut(tour([(.0,.045),(.262,.060),(.270,.072),(.260,.084),(.165,.088),(.158,.17),(.120,.215),(.0,.225)],22,c=te,M=M),c if s0<0 else c2,MATTE,sdf=vue(cyl((0,.07,0),.015,.26,.01),te,M)); f.brut(tour([(.168,.088),(.172,.095),(.166,.125),(.160,.127)],22,c=te,M=M),c2 if s0<0 else c,MATTE)
        # échasses rayées, étrier de bois
        for s in (-1,1):
            p=A(pied[s]); haut_=A(man[s])+A((0,.22,-.02)); d=(haut_-(p+A((s*.075,0,0)))); d/=np.linalg.norm(d); b=p+A((s*.075,0,0)); bas_=b-d*(b[1]/d[1]) if not(pas and s==s0) else b-d*1.12
            fut(f,tuple(bas_),tuple(haut_),.040,.034,6,18,lambda i,j,c=c,c2=c2: c if (i*1+j)%6<3 else c2); f.part(sph(tuple(haut_),.036),c2,MATTE,30,B=.3,centre=tuple(haut_)); f.part(box(tuple(p+A((s*.02,-.085,.03))),(.085,.030,.075),.015),'#8a5a2c',MATTE,60,B=.4,centre=tuple(p))
    f.bilan(); return f.cuire(force=.9)
