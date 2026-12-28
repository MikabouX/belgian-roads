"""Les images de la Grand-Place : pavés, grain de la pierre, clarté du sol, ciel et reflets. Sort dans www/img/place_*.webp"""
import numpy as np, cv2, pickle, sys, os
from PIL import Image
I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../www/img'); rng=np.random.default_rng(12); F=np.float32
def sort(a,n,q): Image.fromarray(np.clip(a,0,255).round().astype(np.uint8)).save(f'{I}/place_{n}.webp',quality=q,method=6); print(n,a.shape,os.path.getsize(f'{I}/place_{n}.webp')//1024,'Ko')
def bruit(n,f0,f1,pente=1.,sx=1.,sy=1.):
    """bruit qui se raccorde, fréquences entre f0 et f1 (tours par image)"""
    k=np.fft.fftfreq(n)*n; X,Y=np.meshgrid(k*sx,k*sy); r=np.hypot(X,Y); A=np.where((r>=f0)&(r<=f1),np.maximum(r,1)**-pente,0); z=np.fft.ifft2(np.fft.fft2(rng.standard_normal((n,n)))*A).real; return (z/z.std()).astype(F)
def paves(n=1536,taille=3.6,rangs=24):
    y,x=np.mgrid[0:n,0:n].astype(F)/n*taille; x=x+.006*bruit(n,1,5); y=y+.006*bruit(n,1,5)+.0018*bruit(n,8,30); h=taille/rangs; r=np.floor(y/h).astype(int)%rangs; v=(y/h-np.floor(y/h))
    H=np.zeros((n,n),F); C=np.zeros((n,n,3),F); jo=np.zeros((n,n),F); PAL=np.array([[118,117,118],[104,106,112],[128,124,118],[112,106,108],[96,99,104],[134,130,122],[120,114,108],[106,104,110]],F); fin=bruit(n,60,400,.4); moy=bruit(n,8,60,.8); vag=bruit(n,2,10,1.)
    for k in range(rangs):
        w=[]; 
        while sum(w)<taille-.10: w.append(rng.uniform(.13,.215))
        w=np.array(w)*taille/sum(w); e=np.r_[0,np.cumsum(w)]+rng.uniform(0,taille); m=r==k; xx=(x[m]-e[0])%taille; i=np.clip(np.searchsorted(e-e[0],xx,side='right')-1,0,len(w)-1); W=w[i]; u=(xx-(e-e[0])[i])
        hj=rng.uniform(.004,.0085,len(w))[i]; hk=rng.uniform(.004,.008,len(w))[i]; dx=np.minimum(u,W-u)-hj; dy=np.minimum(v[m],1-v[m])*h-hk; ray=rng.uniform(.018,.034,len(w))[i]; qx,qy=np.maximum(ray-dx,0),np.maximum(ray-dy,0); d=np.where((dx<ray)&(dy<ray),ray-np.hypot(qx,qy),np.minimum(dx,dy))+.0014*moy[m]+.0009*fin[m]
        bomb=np.clip(d/.030,0,1); bomb=np.sqrt(np.clip(1-(1-bomb)**2,0,1)); pen=(u/W-.5)*rng.uniform(-.0035,.0035,len(w))[i]+(v[m]-.5)*rng.uniform(-.003,.003,len(w))[i]; H[m]=bomb*.0125+pen*bomb+rng.uniform(-.002,.002,len(w))[i]*bomb+bomb*(.0006*moy[m]+.00022*fin[m]); jo[m]=np.clip(d/.006,0,1)
        t=PAL[rng.integers(0,len(PAL),len(w))][i]*rng.uniform(.84,1.14,len(w))[i][:,None]; C[m]=t*(1+.045*fin[m]+.05*moy[m])[:,None]*(.80+.24*bomb)[:,None]
    joint=np.array([66,62,56],F)*(1+.16*fin+.12*moy)[...,None]; C=joint*(1-jo[...,None])+C*jo[...,None]; C*=(1+.035*vag)[...,None]
    px=taille/n; g=cv2.GaussianBlur(np.pad(H,8,mode='wrap'),(0,0),.8)[8:-8,8:-8]; nx=(np.roll(g,1,1)-np.roll(g,-1,1))/(2*px); ny=(np.roll(g,1,0)-np.roll(g,-1,0))/(2*px); l=np.sqrt(1+nx*nx+ny*ny); lisse=np.clip(.25+.6*jo*np.clip(H/.0125,0,1)+.06*moy,0,1)
    sort(C,'paves',82); sort(np.stack([127.5+127.5*nx/l*1.,127.5+127.5*ny/l*1.,255*lisse],2),'paves_n',84)
def grain(n=512):
    pores=bruit(n,30,220,.35); trous=np.clip(bruit(n,20,120,.3)-1.7,0,2); a=127+30*pores-70*trous; b=127+46*bruit(n,2,40,1.15); c=127+46*(bruit(n,2,60,.9,1.,9.)*.75+bruit(n,1,12,1.)*.35); sort(np.stack([a,b,c],2),'grain',86)
def solclair():
    D=pickle.load(open('/tmp/gp/cuit.pkl','rb')); S=np.sqrt(np.clip(D['SOL']/4.,0,1)).astype(F); M=D['MSOL'].astype(F); s=S.copy(); w=M.copy()
    for k in (3,9,27,81,243): b=cv2.blur(s*w[...,None],(k,k)); q=cv2.blur(w,(k,k)); t=(w<.5)&(q>1e-4); s[t]=b[t]/q[t][:,None]; w[t]=1
    s=cv2.bilateralFilter(s,5,.03,1.6); sort(s*255,'sol',86)
def tone(x,e=.62): x=x*e; return np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
def ciel(src='/tmp/gp/dome4k.raw',W=4096,H=1024):
    a=np.fromfile(src,F).reshape(H,W,3); sort(np.sqrt(np.clip(a/4.,0,1))*255,'ciel',80); return a
def reflets(w=1024,h=512):
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from apercu import Scene,VERRE; G=pickle.load(open('/tmp/gp/scene.pkl','rb'))['GG']; sc=Scene(G); a=np.fromfile('/tmp/gp/dome4k.raw',F).reshape(1024,4096,3); S=np.zeros((h*w,3)); r=np.random.default_rng(4)
    for _ in range(6):
        u,v=np.meshgrid(np.arange(w)+r.random(),np.arange(h)+r.random()); az=u.ravel()/w*2*np.pi; el=(0.5-v.ravel()/h)*np.pi; d=np.stack([np.cos(az)*np.cos(el),np.sin(el),np.sin(az)*np.cos(el)],1); o=np.broadcast_to((2.,7.,2.),d.shape).copy(); R=sc.touche(o,d); k=R['primID']; c=np.zeros((len(d),3)); s=k<0; c[~s]=G['R'][k[~s]]; X=(az[s]/(2*np.pi)*4096).astype(int)%4096; Y=np.clip(((1-el[s]/(np.pi/2))*1024).astype(int),0,1023); c[s]=np.minimum(a[Y,X],6); S+=c
    sort(np.sqrt(np.clip((S/6).reshape(h,w,3)/4,0,1))*255,'reflets',84)
if __name__=='__main__':
    for n in sys.argv[1:] or ['paves','grain','solclair','ciel','reflets']: globals()[n]()
