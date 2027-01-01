# planches de contrôle : deux images par plan (début, fin), textes compris — fixes.py <processus> <sur> [types]
import sys,json,cv2,numpy as np,os,time,warnings; warnings.filterwarnings('ignore')
import numba; n,N=int(sys.argv[1]),int(sys.argv[2]); ty=sys.argv[3].split(',') if len(sys.argv)>3 else None; no=[int(v) for v in sys.argv[4].split(',')] if len(sys.argv)>4 else None
from plans import *; from habillage import texte
F=json.load(open('film.json')); l,h=640,268; os.makedirs('fixes',exist_ok=True)
L=[q for q in F['plans'] if q['type']!='noir' and (not ty or q['type'] in ty) and (not no or q['n'] in no)]; L.sort(key=lambda q:(q['type'],q['k'].get('nom',''),q['k'].get('k',''),q['n']))
L=L[len(L)*n//N:len(L)*(n+1)//N]
for q in L:
    f=f"fixes/{q['n']:03d}_{q['id']}.jpg"
    if os.path.exists(f): continue
    import glob as G_; [os.remove(z) for z in G_.glob(f"fixes/{q['n']:03d}_*")]
    a=time.time(); g=TYPES[q['type']](**q['k']); I=[]
    for w in (.16,.84) if q['type']!='relief' else (.10,.5,.9):
        t=q['d']*w; x=np.array(g(t,q['d'],l,h),np.float32)
        for o in F['textes']: texte(x,o,q['debut']+t)
        I.append(x)
    x=(np.clip(np.hstack(I),0,1)*255).astype(np.uint8)[...,::-1].copy(); cv2.putText(x,f"{q['n']} {q['k'].get('k') or q['k'].get('film') or q['type']} {q['debut']:.0f}s d{q['d']:.1f}",(6,16),0,.45,(0,255,255),1,cv2.LINE_AA); cv2.imwrite(f,x,[1,86]); print(q['n'],round(time.time()-a,1),flush=True)
print('FINI',n)
