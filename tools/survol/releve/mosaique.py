from PIL import Image; import numpy as np, math, glob
D='/tmp/claude-tool-results/5ee564d1-75c6-5bfc-b36d-0147a3c4d83d/mcp-remote-browser-blob-'
F=['1798573344719-xr6w8m-0edc8b9f','1798573344720-9eyt2a-248a804c','1798573344721-0nhrg4-bee0a4f5','1798573344722-p61kwm-9a0e1b29','1798573352899-06niuv-a016cf8d','1798573352900-eeknws-36ea7b14','1798573352900-z8az4c-c115e2c9','1798573352901-2ci3w9-a50f25d9']
C=[(51.3456,3.4964),(51.3456,5.5124),(50.7977,3.4964),(50.7977,5.5124),(50.2424,3.4964),(50.2424,5.5124),(49.6805,3.4964),(49.6805,5.5124)]
n=256*1024
X=lambda lon:(lon+180)/360*n
Y=lambda lat:(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0=round(X(C[0][1])-760); y0=round(Y(C[0][0])-417.5)
W=round(X(C[1][1])-760)-x0+1520; H=round(Y(C[6][0])-417.5)-y0+780
M=np.zeros((H,W,3),np.uint8); V=np.zeros((H,W),bool); pos=[]
zones=lambda a:(slice(108,748),slice(4,1476))
for f,c in zip(F,C):
    a=np.array(Image.open(D+f+'.png').convert('RGB')); ox=round(X(c[1])-760)-x0; oy=round(Y(c[0])-417.5)-y0
    m=np.ones((780,1520),bool); m[:56]=0; m[56:106,:351]=0; m[60:420,1478:]=0; m[738:,:92]=0; m[760:,1080:]=0
    # recale sur ce qui est deja pose
    best=(1e9,0,0)
    if V.any():
        for dy in range(-3,4):
            for dx in range(-3,4):
                Y0,X0=oy+dy,ox+dx
                if Y0<0 or X0<0 or Y0+780>H or X0+1520>W: continue
                z=V[Y0:Y0+780,X0:X0+1520]&m
                if z.sum()<2000: continue
                e=np.abs(M[Y0:Y0+780,X0:X0+1520].astype(int)-a)[z].mean()
                if e<best[0]: best=(e,dy,dx)
    dy,dx=best[1:]; pos.append((f[:16],ox,oy,best)); Y0,X0=oy+dy,ox+dx
    ys=slice(max(0,-Y0),780-max(0,Y0+780-H)); xs=slice(max(0,-X0),1520-max(0,X0+1520-W))
    s=(slice(Y0+ys.start,Y0+ys.stop),slice(X0+xs.start,X0+xs.stop)); w=m[ys,xs]&~V[s]; M[s][w]=a[ys,xs][w]; V[s]|=w
for p in pos: print(p)
Image.fromarray(M).save('belgique.png'); np.save('ref.npy',np.array([x0,y0])); print(W,H,V.mean())
