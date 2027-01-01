# extrait 24 passages de 2 s répartis dans la partie → master/e<partie>.mkv (pour régler la qualité avant l'encodage complet)
import sys,json,subprocess
p=sys.argv[1]; F=json.load(open(f'film_{p}.json')); f=F['fin']; N=24
a=[]
for i in range(N): a+=['-ss',f'{(i+.5)*f/N-1:.3f}','-t','2','-i',f'master/p{p}/image.mkv']
subprocess.run(['ffmpeg','-y','-loglevel','error',*a,'-filter_complex',''.join(f'[{i}:v]' for i in range(N))+f'concat=n={N}:v=1[v]','-map','[v]','-c:v','libx264','-preset','ultrafast','-crf','5','-pix_fmt','yuv420p10le','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'master/e{p}.mkv'],check=True)
