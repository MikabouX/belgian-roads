exec(open('rendu.py').read())
import pickle
for k,b in B.items():print(k,b.off,' '.join('%d:%+.0f'%(z[0]+b.off,100*(b.get(z)[2]-z[0]-b.off)) for z in b.z))
os.makedirs('st',exist_ok=True)
class D(dict):
    def __setitem__(s,k,x):
        r=np.sqrt((x**2).mean(1));print(k,'max %.2f'%np.abs(x).max(),'rms actif %.1f'%(20*np.log10(np.sqrt((x[r>1e-4]**2).mean()))),np.isnan(x).any(),flush=True);np.save('st/%s.npy'%k,x.astype('f4'));pc.clear()
S=D()
S['piano']=piano(TR['Piano'])
S['violon']=joue(TR['Violon solo'],[('vnF','x',0,0,0)],True,lo=-17)
S['cello']=joue(TR['Violoncelle solo'],[('vc1','x',0,0,0)],True,lo=-17)
S['v1']=joue(TR['Violons I'],[('vlP','p',0,0,0),('vlF','f',0,0,0),('v1S','x',-3,2,0)])
S['v2']=joue(TR['Violons II'],[('vlP','p',0,-3,0),('vlF','f',0,-3,0),('v2S','x',-2,0,0)])
S['va']=joue(TR['Altos'],[('vaP','p',0,0,0),('vaF','f',0,0,0),('vaS','x',-4,2,0)])
S['vc']=joue(TR['Violoncelles'],[('vcP','p',0,0,0),('vcF','f',0,0,0),('vcS','x',-5,-2,0)])
S['cb']=joue(TR['Contrebasses'],[('cbP','p',-1,0,0),('cbF','f',-1,0,0),('cbS','x',-1,0,0)])
S['hrm']=joue(TR['Violons - harmoniques'],[('hrm','x',0,0,0),('vlP','x',-9,0,0)])
