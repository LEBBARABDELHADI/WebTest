# montage final : plans rendus + fondus + textes + générique + grain → vidéo ; assembler.py <debut s> <fin s> <sortie> [l h] [args ffmpeg…]
# (par tronçons, pour travailler sur plusieurs cœurs ; les tronçons sont recollés ensuite)
import sys,json,subprocess,os,numpy as np,cv2
from habillage import *
from plans import IPS,LG,HT
F=json.load(open(f"film_{os.environ['PARTIE']}.json")); G=json.load(open('generique.json')); cv2.setNumThreads(1)
class Plan:
    def __init__(s,q): s.q=q; s.p=None; s.i=-1; s.x=None
    def image(s,t):
        if s.q['type']=='noir': return np.zeros((HT,LG,3),np.float32)
        i=max(0,int(round(t*IPS)))
        if s.p is None:
            f=f"rendu/{s.q['id']}.mp4"; s.n=int(np.ceil(s.q['d']*IPS))+2; s.i=max(0,i-1)-1
            s.p=subprocess.Popen(['ffmpeg','-loglevel','error','-threads','1','-i',f,'-vf',f"select='gte(n,{s.i+1})',scale=in_color_matrix=bt709:in_range=tv",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb48le','-'],stdout=subprocess.PIPE)
        while s.i<min(i,s.n-1):
            b=s.p.stdout.read(LG*HT*6); s.i+=1
            if len(b)<LG*HT*6: assert s.x is not None,s.q['id']; break
            s.x=b
        return np.frombuffer(s.x,np.uint16).reshape(HT,LG,3).astype(np.float32)/65535
    def fin(s):
        if s.p: s.p.stdout.close(); s.p.kill(); s.p.wait(); s.p=None; s.x=None
P=[Plan(q) for q in F['plans']]; R=np.random.default_rng(11)
# grain de pellicule : huit plaques, tirées et décalées au hasard
GR=[]
for _ in range(8):
    g=cv2.GaussianBlur(R.normal(0,1,(HT+128,LG+128)).astype(np.float32),(0,0),.85); GR.append(g/g.std())
def image(n):
    t=n/IPS; A=None
    for p in P:
        q=p.q
        if t>=q['fin']+.05: p.fin(); continue
        if t<q['debut']: break
        u=t-q['debut']; x=q.get('x',0); a=min(1,u/x) if x>0 else 1.; a=a*a*(3-2*a); B=p.image(u) if a>0 else None
        if B is None: continue
        if A is None or a>=1: A=B
        else: A=np.sqrt(np.maximum(A*A*(1-a)+B*B*a,0)) # fondu en lumière
    A=np.array(A,np.float32,copy=True) if A is not None else np.zeros((HT,LG,3),np.float32)
    for o in F['textes']: texte(A,o,t)
    g=F['generique'] or dict(debut=1e9)
    if t>=g['debut']: generique(A,t,g,G)
    rn=np.random.default_rng(n); k=GR[rn.integers(8)]; i,j=rn.integers(0,128,2); L=A.mean(2); A+=(k[i:i+HT,j:j+LG]*(.0030+.0065*np.clip(L*4,0,1)*(1-.55*L)))[...,None]*(L>.004)[...,None] if t<g['debut'] else 0
    e=F['fin']-t
    if e<1.: A*=max(0,e)
    return np.clip(A,0,1)
if __name__=='__main__':
    t0,t1=float(sys.argv[1]),float(sys.argv[2]); sortie=sys.argv[3]; n0,n1=int(round(t0*IPS)),int(round(t1*IPS)); e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb48le','-s',f'{LG}x{HT}','-r',str(IPS),'-i','-',*sys.argv[4:],sortie],stdin=subprocess.PIPE)
    for n in range(n0,n1): e.stdin.write((image(n)*65535).astype(np.uint16).tobytes())
    e.stdin.close(); e.wait(); print('FINI',sortie,n1-n0,flush=True)
