import json,os,sys,time; os.environ.setdefault('OMP_NUM_THREADS','2')
import tableau as T
K=[]
for p in (1,2):
    for q in json.load(open(f'film_{p}.json'))['plans']:
        k=q['k'].get('k')
        if q['type']=='tableau' and k not in K and q['k'].get('rel',1)!=0.: K.append(k)
import cv2,numpy as np
for k in K:
    f=f'prof/o_{k}.npy'
    if os.path.exists(f):
        a=np.load(f,mmap_mode='r').shape; b=cv2.imread(f'images/o_{k}.jpg',cv2.IMREAD_REDUCED_COLOR_8).shape
        if abs(a[0]/a[1]/(b[0]/b[1])-1)>.03: print('périmée',k,a,b); os.remove(f)
K=[k for k in K if not os.path.exists(f'prof/o_{k}.npy')]; print(len(K),'à faire',flush=True)
for k in K:
    a=time.time()
    try: T.profondeur(f'{T.W}/images/o_{k}.jpg'); print(k,round(time.time()-a,1),flush=True)
    except Exception as e: print(k,repr(e)[:200],flush=True)
print('FINI',flush=True)
