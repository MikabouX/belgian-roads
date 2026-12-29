import numpy as np, math; from PIL import Image; from scipy import ndimage as nd
M=np.array(Image.open('belgique.png')).astype(int); R,G,B=M[...,0],M[...,1],M[...,2]; x0,y0=np.load('ref.npy'); n=256*1024
def px(lon,lat): return ((lon+180)/360*n-x0, (1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-y0)
def ll(x,y): return ((x+x0)/n*360-180, math.degrees(math.atan(math.sinh(math.pi*(1-2*(y+y0)/n)))))
auto=(R>195)&(G<165)&(B<185)&(B-G>8)&(R-G>70)&(R-B>40)
trunk=(R>225)&(G>=120)&(G<185)&(B<165)&(G-B>8)&(R-G>62)
prim=(R>225)&(G>=168)&(G<215)&(B<165)&(G-B>35)&(R-G>22)&~trunk
eau=(np.abs(R-170)<16)&(np.abs(G-211)<14)&(np.abs(B-223)<14)
eauf=(B-R>20)&(G-R>12)&(B>195)&(G>185)&(R<215)            # filet d'eau, meme melange
foret=(np.abs(R-173)<9)&(np.abs(G-209)<8)&(np.abs(B-158)<12)
gris=(np.abs(R-G)<5)&(np.abs(G-B)<7)&(R>=194)&(R<=224)
