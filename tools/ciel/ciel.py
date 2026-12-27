"""Fabrique www/img/nuages.webp et www/img/nuages_pluie.webp (rouge : lumière du haut, vert : clarté du ciel, bleu : soleil bas en face, transparence : couverture).
Usage : python3 tools/ciel/ciel.py   (quelques minutes de calcul)"""
import numpy as np, subprocess, sys, os, cv2
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); I=os.path.join(D,'../../www/img'); W,H=4096,1024
def lance(genre,graine,sp): subprocess.run(['gcc','-O3','-march=native','-ffast-math','-o','/tmp/nuages',D+'/nuages.c','-lm','-lpthread'],check=True); subprocess.run(['/tmp/nuages',genre,str(W),str(H),str(sp),f'/tmp/{genre}.raw',str(graine)],check=True)
def pose(genre,nom):
    a=np.fromfile(f'/tmp/{genre}.raw',np.float32).reshape(H,W,4); A=np.clip(a[...,3],0,1); c=a[...,:3]/np.maximum(A,1e-3)[...,None]; w=np.where(A>.02,A,0)
    # la couleur déborde sous la transparence, sinon les bords seraient cernés de noir
    n,d=c*w[...,None],w.copy(); out=c.copy(); m=A>.02
    for s in (3,9,27,81):
        k=(s*2+1,s*2+1); bn=cv2.blur(np.concatenate([n[:,-200:],n,n[:,:200]],1),k)[:,200:-200]; bd=cv2.blur(np.concatenate([d[:,-200:],d,d[:,:200]],1),k)[:,200:-200]; q=~m&(bd>1e-5); out[q]=bn[q]/bd[q][:,None]; m|=q
    out[~m]=.8; im=np.concatenate([np.clip(out,0,1)*255,A[...,None]*255],2).round().astype(np.uint8); Image.fromarray(im,'RGBA').save(os.path.join(I,nom),quality=74,alpha_quality=82,method=6,exact=True); print(nom,os.path.getsize(os.path.join(I,nom))//1024,'Ko')
if __name__=='__main__':
    if 'pose' not in sys.argv: lance('beau',2,2); lance('gris',1,2)
    pose('beau','nuages.webp'); pose('gris','nuages_pluie.webp')
