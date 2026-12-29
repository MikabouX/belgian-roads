from masques import *; import gzip, json
from skimage.morphology import disk
o,c=nd.binary_opening,nd.binary_closing
# la mer : tout ce qui touche le large, textes et lignes rebouches
w=c(np.pad(eau|eauf,12,mode='edge'),disk(4))[12:-12,12:-12]; l,_=nd.label(w); X,Y=map(int,px(2.62,51.42)); mer=l==l[Y,X]; vide=(M.sum(2)==0); mer[:108,:900]|=vide[:108,:900]|(np.indices(vide.shape)[0][:108,:900]<108)&(np.indices(vide.shape)[1][:108,:900]<352)
trous,k=nd.label(~mer); t=nd.sum(~mer,trous,range(k+1)); mer|=(t[trous]<900)&(trous>0); mer=o(mer,disk(2)); l,_=nd.label(mer); mer=l==l[Y,X]
# lacs, darses, etangs
lac=o(c(eau,disk(1)),disk(1.5))&~mer; l,k=nd.label(lac); t=nd.sum(lac,l,range(k+1)); lac=lac&(t[l]>=14)
# les forets, textes et chemins rebouches
f2=((G-R>18)&(G-B>32)&(R<188)&(G<214)&(G>120)); fo=o(c(f2,disk(2.5)),disk(1.5)); 
# les zones baties
g3=(np.abs(R-G)<6)&(np.abs(G-B)<9)&(R>=190)&(R<=229); ba=o(c(g3,disk(1)),disk(1.5)); ba=c(ba,disk(3))&~mer&~fo; l,k=nd.label(ba); t=nd.sum(ba,l,range(k+1)); ba&=t[l]>=12
q=np.zeros(M.shape[:2],np.uint8); q[ba]=3; q[fo]=2; q[lac]=4; q[mer]=1
np.save('q.npy',q); H,W=q.shape
with gzip.open('belgique.gz','wb',9) as g: g.write(q.tobytes())
import os; print(W,H,os.path.getsize('belgique.gz')//1024,'Ko', [(q==i).mean().round(3) for i in range(5)])
col=np.array([(236,240,210),(120,180,215),(130,180,110),(190,120,100),(40,100,200)],np.uint8)
im=Image.fromarray(col[q]); im.save('q.png'); im.resize((1494,1343)).save('q1.png')
