# rendu des plans en 1920×804, 24 i/s, 10 bits ; un fichier par plan, gardé tant que le plan ne change pas — rendre.py <processus> <sur> <types>
import sys,json,subprocess,os,time,warnings; warnings.filterwarnings('ignore'); import numpy as np
n,ty=int(sys.argv[1]),sys.argv[2].split(","); from plans import *
os.makedirs('rendu',exist_ok=True); F=json.load(open('film.json')); L=[q for q in F['plans'] if q['type'] in ty]; L.sort(key=lambda q:-q['d']); M=L
for q in M:
    f=f"rendu/{q['id']}.mp4"
    if os.path.exists(f): continue
    try: os.close(os.open(f+'.pris',os.O_CREAT|os.O_EXCL))
    except FileExistsError: continue
    a=time.time(); g=TYPES[q['type']](**q['k']); nb=int(np.ceil(q['d']*IPS))+2; t_=f+f'.{n}.tmp.mp4'
    e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb48le','-s',f'{LG}x{HT}','-r',str(IPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le','-c:v','libx264','-preset','veryfast','-crf','13','-threads','2','-colorspace','bt709',t_],stdin=subprocess.PIPE)
    for i in range(nb): x=g(min(i/IPS,q['d']),q['d']); e.stdin.write((np.clip(x,0,1)*65535).astype(np.uint16).tobytes())
    e.stdin.close(); e.wait(); os.replace(t_,f); os.remove(f+'.pris'); s=time.time()-a; print(q['n'],q['type'],q['k'].get('k') or q['k'].get('nom') or '',nb,'images',round(s),'s',round(s/nb,2),'s/image',flush=True)
print('FINI',n,ty,flush=True)
