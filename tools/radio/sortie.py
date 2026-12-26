"""Annonces de l'info trafic : découpe, son d'autoradio, niveau égal.  Usage : python3 sortie.py fr (ou fr2, fr3… pour un lot de phrases refaites, frc pour les consignes)"""
import json,sys,subprocess,os
l=sys.argv[1]; L=l[:2]; O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../www/audio/radio/'); os.makedirs(O,exist_ok=True); tot=0
F='highpass=f=230,highpass=f=230,lowpass=f=4800,equalizer=f=1900:t=q:w=1:g=4,acompressor=threshold=-24dB:ratio=5:attack=4:release=90:makeup=4'
if l[2:3]=='c': F='highpass=f=90,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-22dB:ratio=3:attack=5:release=120:makeup=2'   # consignes (frc) : voix claire, sans l'effet autoradio
def I(f,extra=''):
    p=subprocess.run(['ffmpeg','-hide_banner','-nostats',*f,'-af',extra+'ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr; return float([q for q in p.splitlines() if ' I:' in q][-1].split(':')[1].split()[0])
for id,a,b in json.load(open(l+'_coupes.json')):
    a=max(0,a-.06); d=b+.14-a; s=['-ss','%.3f'%a,'-t','%.3f'%d,'-i',l+'.mp3']; fd='afade=t=in:d=0.03,afade=t=out:st=%.3f:d=0.1,'%(d-.1); g=-15-I(s,F+',')
    o=O+L+'-'+id+'.mp3'; subprocess.run(['ffmpeg','-v','error','-y',*s,'-af',fd+F+',volume=%.2fdB,alimiter=limit=0.8:level=0'%g,'-ac','1','-ar','32000','-b:a','72k','-map_metadata','-1',o],check=True); tot+=os.path.getsize(o); print(id,'%.1f'%I(['-i',o]),end=' ')
print('\n',tot//1024,'Ko')
