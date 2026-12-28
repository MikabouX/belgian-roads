"""Aperçu rapide (lancer de rayons sur processeur) : sert à contrôler les formes et à calculer la lumière."""
import numpy as np, sys
from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
from forme import *
import ornements
F=np.float32
def deplie(m,orns=None):
    """maillage complet, exemplaires compris -> dict V T N C K (et I : numéro d'exemplaire, -1 pour le bâti)"""
    a=m.tout(); L=[a] if a else []; n=len(a['V']) if a else 0; orns=orns or ornements.tout(sorted({i[0] for i in m.I})); V=[a['V']] if a else [];N=[a['N']] if a else [];T=[a['T']] if a else [];C=[a['C']] if a else [];K=[a['K']] if a else []
    for nom,M,col in m.I:
        R=M[:3,:3]; Ri=np.linalg.inv(R); neg=np.linalg.det(R)<0
        for v,t,nn,mat,c in orns[nom]:
            c=rgb(c) if isinstance(c,str) else np.array(c,F); 
            if c.min()>.995 and col is not None: c=col
            elif mat==OR and c.min()>.995: c=rgb('#e9b23c')
            q=nn@Ri; q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9; V.append((v@R.T+M[:3,3]).astype(F)); N.append(q.astype(F)); T.append((t[:,::-1] if neg else t)+n); C.append(np.broadcast_to(c,(len(v),3)).astype(F)); K.append(np.full(len(v),mat,np.uint8)); n+=len(v)
    return dict(V=np.concatenate(V),N=np.concatenate(N),T=np.concatenate(T).astype(np.int32),C=np.concatenate(C),K=np.concatenate(K))
class Scene:
    def __init__(s,g): s.g=g; s.s=rs.EmbreeScene(); s.me=TriangleMesh(s.s,g['V'].astype(F),g['T'].astype(np.int32))
    def touche(s,o,d): return s.s.run(o.astype(F),d.astype(F),query='INTERSECT',output=1)
    def ombre(s,o,d,loin=1e30): return s.s.run(o.astype(F),d.astype(F),np.broadcast_to(np.asarray(loin,F),(len(o),)).copy(),query='OCCLUDED')
def base(n):
    a=np.where(np.abs(n[:,2:3])<.9,np.array([[0,0,1.]]),np.array([[1.,0,0]])); t=np.cross(a,n); t/=np.linalg.norm(t,axis=1,keepdims=True); return t,np.cross(n,t)
def lobe(n,rng):
    u,v=rng.random(len(n)),rng.random(len(n)); r=np.sqrt(u); f=2*pi*v; t,b=base(n); return t*(r*np.cos(f))[:,None]+b*(r*np.sin(f))[:,None]+n*np.sqrt(1-u)[:,None]
def image(g,cam,w,h,sol=True,soleil=(-.45,.62,.64),ao=10,ss=1,ortho=None,fond=(.62,.76,.92),expo=1.):
    """cam=(position, cible, champ vertical en degrés) ; ortho=(x0,x1,y0,y1,z) : vue de face"""
    sc=Scene(g); W,H=w*ss,h*ss; xs,ys=np.meshgrid((np.arange(W)+.5)/W,1-(np.arange(H)+.5)/H); xs,ys=xs.ravel(),ys.ravel()
    if ortho: x0,x1,y0,y1,z=ortho; O=np.c_[x0+(x1-x0)*xs,y0+(y1-y0)*ys,np.full(W*H,z)]; Dn=np.broadcast_to((0,0,-1.),O.shape).copy()
    else:
        p,q,fv=cam; p,q=np.array(p,float),np.array(q,float); f=q-p; f/=np.linalg.norm(f); r=np.cross(f,(0,1,0)); r/=np.linalg.norm(r); u=np.cross(r,f); k=np.tan(np.radians(fv/2)); Dn=f+r*((xs*2-1)*k*W/H)[:,None]+u*((ys*2-1)*k)[:,None]; Dn/=np.linalg.norm(Dn,axis=1,keepdims=True); O=np.broadcast_to(p,Dn.shape).copy()
    R=sc.touche(O,Dn); ok=R['primID']>=0; I=np.ones((W*H,3))*np.array(fond); i=np.flatnonzero(ok); t=g['T'][R['primID'][i]]; uu,vv=R['u'][i][:,None],R['v'][i][:,None]; lerp=lambda a: a[t[:,0]]*(1-uu-vv)+a[t[:,1]]*uu+a[t[:,2]]*vv
    P=O[i]+Dn[i]*R['tfar'][i][:,None]; N=lerp(g['N']); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; C=lerp(g['C'])**2.2; K=g['K'][t[:,0]]; s=np.array(soleil,float); s/=np.linalg.norm(s); G=np.cross(g['V'][t[:,1]]-g['V'][t[:,0]],g['V'][t[:,2]]-g['V'][t[:,0]]); G/=np.linalg.norm(G,axis=1,keepdims=True)+1e-12; dos=(G*Dn[i]).sum(1)>0
    o=P+G*np.where(dos,-1,1)[:,None]*.004; nl=np.clip(N@s,0,1); j=np.flatnonzero(nl>0); sh=np.zeros(len(i)); sh[j]=sc.ombre(o[j],np.broadcast_to(s,(len(j),3)))<0; rng=np.random.default_rng(1); a=np.zeros(len(i))
    for _ in range(ao): d=lobe(N,rng); a+=(sc.ombre(o,d,14.)<0)
    a/=max(1,ao); L=nl*sh; e=np.array([1.,.90,.74])*2.3*L[:,None]+np.array([.62,.78,1.])*.75*a[:,None]+np.array([.9,.75,.55])*.10; X=C*e; rf=Dn[i]-2*(Dn[i]*N).sum(1,keepdims=True)*N; ciel=np.array(fond)*np.clip(.55+.5*rf[:,1:2],.12,1)
    v=K==VERRE; X[v]=np.array([.018,.017,.016])+ciel[v]*(.10+.5*(1-np.abs((Dn[i][v]*N[v]).sum(1)))**4)[:,None]; q=K==OR; sp=np.clip(rf@s,0,1)[:,None]**14*sh[:,None]; X[q]=C[q]*(ciel[q]*.8*(.35+.65*a[q][:,None])+sp[q]*2.6+.9*L[q][:,None]); X[dos]=np.array([1,0,1])*.6
    I[i]=X*expo; I[i]=np.clip((I[i]*(2.51*I[i]+.03))/(I[i]*(2.43*I[i]+.59)+.14),0,1); I=np.where(ok[:,None],I**(1/2.2),I); return (I.reshape(H,W,3).reshape(h,ss,w,ss,3).mean((1,3))*255).astype(np.uint8)
