# reprendre.py <partie> : réassemble les passages de reprises.json, et écrit master/p<partie>/entree.sh : le film complet, passages remplacés image par image, pour encoder3.sh
import json,sys,subprocess,os
from concurrent.futures import ThreadPoolExecutor as E
p=sys.argv[1]; M=f'master/p{p}'; fin=json.load(open(f'film_{p}.json'))['fin']; N=int(round(fin*24)); R=[(max(0,int(a*24)-3),min(N,int(b*24)+4)) for a,b in json.load(open('reprises.json'))[p]]
def un(i):
    a,b=R[i]; f=f'{M}/r{i}.mkv'
    x=subprocess.run(['../venv/bin/python','assembler.py',f'{a/24:.6f}',f'{b/24:.6f}',f,*'-vf scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd,format=yuv420p10le -c:v libx264 -preset veryfast -crf 9 -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709'.split()],env=dict(os.environ,PARTIE=p),capture_output=True,text=True)
    n=int(subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout or 0); assert n==b-a,(i,n,b-a,x.stdout[-300:],x.stderr[-300:])
with E(4) as e: list(e.map(un,range(len(R))))
# tronçons : gardé, repris, gardé… ; une seule lecture du film
k=len(R); S=[]; t=0  # NB : si le dernier passage va jusqu’à la fin, le dernier morceau gardé est vide : le retirer du graphe
for a,b in R: S.append((t,a)); t=b
S.append((t,N)); g=f"[0:v]split={k+1}"+''.join(f'[s{i}]' for i in range(k+1))+';'
for i,(a,b) in enumerate(S): g+=f'[s{i}]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[g{i}];'
for i in range(k): g+=f'[{i+1}:v]setpts=PTS-STARTPTS[r{i}];'
g+=''.join(f'[g{i}]'+(f'[r{i}]' if i<k else '') for i in range(k+1))+f'concat=n={2*k+1}:v=1:a=0,fps=24[film]'
open(f'{M}/entree.sh','w').write('ENTREES=('+' '.join([f'-i {M}/image.mkv']+[f'-i {M}/r{i}.mkv' for i in range(k)])+f')\nGRAPHE="{g}"\nSON={k+1}\n'); print('partie',p,k,'passages',sum(b-a for a,b in R),'images',N)
