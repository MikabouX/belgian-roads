from sculpt import *
def figure():
    f=Figure('brabo'); PA='#74bda4'; SO='#3f7f6d'; y0=.92; pat=lambda v,n,c: c*(.86+.18*np.clip(n[:,1:2],-1,1))*(1+.07*np.sin(v[:,0:1]*17+v[:,1:2]*9)*np.sin(v[:,2:3]*19)); I0=f.ici()
    ro=un(ell((0,.18,0),(.86,.34,.74)),ell((-.30,.42,.10),(.40,.34,.40)),ell((.30,.40,-.05),(.44,.36,.42)),ell((0,.62,0),(.40,.30,.36)),cyl((.04,.74,-.02),.18,.46,.05),k=.12); ro=onde(ro,lambda x,y,z: .040*np.sin(x*9+1)*np.sin(y*11)*np.sin(z*10)+.018*np.sin(x*23)*np.sin(z*21)); f.part(inter(ro,plan((0,-1,0),0),k=.01),'#9aa196',MATTE,1100,h=.026,B=1.6,centre=(0,.4,0),teinte=lambda v,n,c: c*(.80+.25*np.clip(n[:,1:2],0,1)))
    # le petit château
    for x,z,h,r in ((-.52,.36,.44,.115),(-.36,.50,.58,.095)):
        f.brut(tour([(r,.30),(r*.92,.30+h),(r*1.18,.33+h),(r*1.18,.40+h),(.0,.40+h)],12,c=(x,0,z)),PA,MATTE,pat,sdf=cyl((x,.5,z),h/2,r,.01))
        for i in range(6): a=i*np.pi/3; f.part(box((x+np.cos(a)*r*1.02,.43+h,z+np.sin(a)*r*1.02),(.022,.032,.022),.004),PA,MATTE,24,B=.3,centre=(x,.43+h,z),teinte=pat)
    n0=len(f.p); H=(0,y0+.84,0); T=(.02,y0+1.24,-.05)
    J=[((-.10,y0+.80,0),(-.24,y0+.47,.17),(-.27,y0+.10,.10),(-.5,0,1)),((.10,y0+.80,0),(.24,y0+.46,-.02),(.38,y0+.11,-.20),(.7,0,.8))]
    perso(f,H,T,(-.03,y0+1.58,.0),.175,-.45,J,[((.22,y0+1.27,-.06),(.50,y0+1.36,-.18),(.53,y0+1.70,-.08)),((-.18,y0+1.25,-.02),(-.40,y0+1.18,.20),(-.62,y0+1.34,.32))],peau=PA,haut=PA,bas=PA,soulier=PA,cheveux=SO,coiffure='epis',bouche='rire',q=1.15,g=1.32,gb=1.6,yeux='#2c5c4e')
    dr=onde(un(cone((0,y0+.76,0),.13,.275,.215,.02),cap((.16,y0+.80,-.10),(.34,y0+.42,-.24),.075,.03),k=.06),lambda x,y,z: .014*np.sin(np.arctan2(x,z)*12)); f.part(dr,SO,MATTE,500,h=.013,B=.8,centre=(0,y0+.7,0))
    f.p[n0:]=[(v,t,n,o,m,te or pat) for v,t,n,o,m,te in f.p[n0:]]
    # la main du géant
    w=A((.555,y0+1.83,-.05)); M=rot(-.25,.5,-.25); OR='#e2a84e'; g=[ell((0,.10,0),(.125,.135,.060)),cap((0,-.10,0),(0,.02,0),.070,.082)]+[chain([(x,.20,0),(x*1.25,.33+.05*(1-abs(x)*9),.01),(x*1.35,.42+.05*(1-abs(x)*9),.05)],[.036,.032,.026],k=.01) for x in (-.095,-.033,.033,.095)]+[chain([(-.10,.06,.01),(-.19,.15,.03),(-.21,.24,.05)],[.040,.034,.026],k=.01)]; f.part(vue(un(*g,k=.03),tuple(w+A((0,.09,0))),M),OR,METAL,800,h=.012,B=.9,centre=tuple(w+A((0,.2,0))))
    # l'eau
    for a,r in ((-2.4,.95),(.5,.9),(1.9,.85),(-.7,.88)): d=A((np.cos(a),0,np.sin(a))); tige(f,[tuple(d*(.45+.5*r*t)+A((0,.52+.9*t-1.42*t*t,0))) for t in np.linspace(0,.98,8)],.020,'#cdeeff',GLASS,5,0)
    f.bilan(); return f.cuire(force=.95)
