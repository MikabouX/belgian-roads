import subprocess,numpy as np,json,re,sys
l=sys.argv[1]; T=json.load(open(l+'.json')); SR=44100
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',l+'.mp3','-f','f32le','-ac','1','-ar','44100','-'],capture_output=True).stdout,np.float32)
h=441; e=20*np.log10(np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1))+1e-7); v=e>-42; S=[];i=0
while i<len(v):
    if v[i]:
        j=i;q=0
        while j<len(v) and q<25: q=0 if v[j] else q+1; j+=1
        if (j-q)-i>4: S.append((i/100,(j-q)/100))
        i=j
    else: i+=1
N={'1997':'dix-neuf cent nonante-sept'.replace('-',''),'2041':'deux mille quarante et un','40':'quarante','19':'dixneuf',"km/h":"kilometresalheure",'60':'soixante'}
def poids(t):
    for a,b in N.items(): t=t.replace(a,b)
    return len(re.sub(r'\W','',t))+3*len(re.findall(r'[,:]',t))+7*max(0,len(re.findall(r'[.!?]',t))-1)
W=[poids(t) for _,t in T]; tot=sum(b-a for a,b in S); k=(S[-1][1]-S[0][0]-.7*(len(T)-1))/sum(W)
n,m=len(S),len(T); D=np.full((m+1,n+1),1e9); D[0,0]=0; B={}
for a in range(1,m+1):
    for j in range(a,n+1):
        for i in range(max(a-1,j-5),j):
            d=S[j-1][1]-S[i][0]; g=sum(max(0,S[q+1][0]-S[q][1]-.3) for q in range(i,j-1)); c=D[a-1,i]+((d-W[a-1]*k)/(W[a-1]*k))**2*3+g*2-(S[i][0]-S[i-1][1] if i else 0)*2
            if c<D[a,j]: D[a,j]=c; B[a,j]=i
j=n; R=[]
for a in range(m,0,-1): i=B[a,j]; R.append((i,j)); j=i
R=R[::-1]; ph=[len(re.findall(r'[.!?](?=\s|$)',t)) for _,t in T]
for (i,j),(id,t),w,p in zip(R,T,W,ph): print('%-7s %6.2f-%6.2f %.2fs attendu %.2f morceaux %d phrases %d avant %.2f | %s'%(id,S[i][0],S[j-1][1],S[j-1][1]-S[i][0],w*k,j-i,p,S[i][0]-(S[i-1][1] if i else 0),t[:50]))
json.dump([[id,S[i][0],S[j-1][1]] for (i,j),(id,_) in zip(R,T)],open(l+'_coupes.json','w'))
