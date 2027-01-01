exec(open('rendu.py').read())
import pickle
for k,b in B.items():print(k,b.off,' '.join('%d:%+.0f'%(z[0]+b.off,100*(b.get(z)[2]-z[0]-b.off)) for z in b.z))
os.makedirs('st',exist_ok=True)
class D(dict):
    def __setitem__(s,k,x):
        r=np.sqrt((x**2).mean(1));print(k,'max %.2f'%np.abs(x).max(),'rms actif %.1f'%(20*np.log10(np.sqrt((x[r>1e-4]**2).mean()))),np.isnan(x).any(),flush=True);np.save('st/%s.npy'%k,x.astype('f4'));pc.clear()
S=D()
S['piano']=piano(TR['Piano'])
S['violon']=joue(TR['Violon solo'],[('vnF','x',0,-11,0)],True,lo=-17)
S['cello']=joue(TR['Violoncelle solo'],[('vc1','x',0,0,0)],True,lo=-17)
