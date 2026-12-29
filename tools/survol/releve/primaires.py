import json; from masques import *; from skimage.morphology import skeletonize; from PIL import ImageDraw; import networkx as nx
R=json.load(open('reseau.json')); H,W=prim.shape; from trace import rdp
m=nd.binary_closing(np.pad(prim|trunk,4),iterations=2)[4:-4,4:-4]|prim|trunk
im=Image.new('L',(W,H)); d=ImageDraw.Draw(im)
for L in R['nationales'].values(): d.line([px(*p) for p in L],fill=255,width=2)
m|=np.array(im)>0; lab,k=nd.label(m,np.ones((3,3))); t=nd.sum(m,lab,range(k+1)); m&=t[lab]>=14; s=skeletonize(m)
# le squelette en graphe
P=set(map(tuple,np.argwhere(s))); V8=[(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
vo=lambda p:[(p[0]+a,p[1]+b) for a,b in V8 if (p[0]+a,p[1]+b) in P]
noeud={p for p in P if len(vo(p))!=2}; vus=set(); L=[]
for n_ in noeud:
    for v in vo(n_):
        if (n_,v) in vus: continue
        c=[n_,v]
        while c[-1] not in noeud:
            q=[x for x in vo(c[-1]) if x!=c[-2]]; q=[x for x in q if x not in c[-3:]]
            if not q: break
            c.append(q[0])
        vus.add((c[0],c[1])); vus.add((c[-1],c[-2])); L.append(c)
G=nx.MultiGraph()
gr={}                                                  # les noeuds colles les uns aux autres n'en font qu'un
ns=np.zeros((H,W),bool)
for p in noeud: ns[p]=1
nl,_=nd.label(ns,np.ones((3,3)))
for c in L:
    a,b=nl[c[0]],nl[c[-1]]
    if a==b and len(c)<12: continue
    G.add_edge(a,b,c=c)
for _ in range(3):                                     # les petites epines
    for u_ in [n for n in list(G) if G.degree(n)==1]:
        if u_ not in G: continue
        for a,b,k_,q in list(G.edges(u_,keys=True,data=True)):
            if len(q['c'])<9: G.remove_edge(a,b,k_)
    # les noeuds devenus de simples points de passage
    for n in list(G):
        if G.degree(n)==2:
            e=list(G.edges(n,keys=True,data=True))
            if len(e)!=2 or e[0][1]==n or e[1][1]==n: continue
            (a,b1,k1,q1),(a2,b2,k2,q2)=e; c1=q1['c'] if nl[q1['c'][-1]]==n else q1['c'][::-1]; c2=q2['c'] if nl[q2['c'][0]]==n else q2['c'][::-1]
            G.remove_node(n); G.add_edge(b1,b2,c=c1+c2)
# les bouts coupes par une etiquette : on rejoint celui d'en face
def dirn(c): a=np.array(c[0]); b=np.array(c[min(12,len(c)-1)]); v=a-b; return v/max(1e-6,np.hypot(*v))
T=[q['c'] for *_,q in G.edges(data=True)]; B=[]
for i,c in enumerate(T):
    for f in (0,1):
        q=c if f==0 else c[::-1]
        if G.degree(nl[q[0]])==1: B.append((i,f,np.array(q[0],float),dirn(q)))
C=[]
for x in range(len(B)):
    for y in range(x):
        d_=B[y][2]-B[x][2]; D=np.hypot(*d_)
        if D<1 or D>62 or B[x][0]==B[y][0]: continue
        a,b=(B[x][3]*d_).sum()/D,-(B[y][3]*d_).sum()/D
        if a>.72 and b>.72: C.append((D*(3-a-b),x,y))
C.sort(); pris=set(); J=[]
for _,x,y in C:
    if x in pris or y in pris: continue
    pris|={x,y}; J.append([tuple(B[x][2]),tuple(B[y][2])])
O=[]
for c in T+J:
    Q=np.array(c,float)
    if len(Q)>8: e=Q[[0,-1]].copy(); Q=nd.gaussian_filter1d(Q,1.6,axis=0,mode='nearest'); Q[[0,-1]]=e
    O.append(rdp(Q,.6))
R['primaires']=[[[round(v,5) for v in ll(b,a)] for a,b in q] for q in O]; json.dump(R,open('reseau2.json','w'))
print(len(O),'troncons,',sum(map(len,O)),'points,',len(J),'raccords')
im=Image.fromarray(M.astype(np.uint8)); im=Image.blend(im,Image.new('RGB',im.size,(255,255,255)),.6); d=ImageDraw.Draw(im)
for q in O: d.line([(b,a) for a,b in q],fill=(230,120,0),width=2)
for q in J: d.line([(b,a) for a,b in q],fill=(0,140,0),width=3)
for L_ in R['autoroutes'].values(): d.line([px(*p) for p in L_],fill=(190,0,50),width=3)
im.save('prim.png'); im.resize((1494,1343),Image.LANCZOS).save('p1.png')
