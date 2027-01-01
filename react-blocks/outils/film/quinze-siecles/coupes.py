# changements de plan cachés dans les scènes muettes : pour chaque scène utilisée, les coupes qui tombent dans la durée montrée (écart à 5 images : les scènes ont des images intercalées)
import json,cv2,numpy as np,os,subprocess
os.makedirs('coupes',exist_ok=True)
def coupes(c):
    f_=f'films/c_{c}.mp4'; v=cv2.VideoCapture(f_); f=v.get(5); n=int(v.get(7)); v.release(); t=f'coupes/{c}.npy'
    if not os.path.exists(t) or os.path.getmtime(t)<os.path.getmtime(f_):
        b=subprocess.run(['ffmpeg','-loglevel','error','-threads','1','-i',f_,'-vf','scale=48:36:flags=area,format=gray','-fps_mode','passthrough','-f','rawvideo','-'],capture_output=True).stdout; np.save(t,np.frombuffer(b,np.uint8).reshape(-1,36,48))
    X=np.load(t).astype(np.float32); X=(X-X.mean((1,2),keepdims=True))/(X.std((1,2),keepdims=True)+4); k=5; D=np.zeros(len(X)); D[k:]=1-(X[k:]*X[:-k]).mean((1,2)); L=[]
    for i in range(k,len(D)):
        z=D[max(0,i-3):i+4]; w=np.r_[D[max(k,i-22):max(k,i-9)],D[i+9:i+22]]
        if D[i]>.45 and D[i]==z.max() and (not len(w) or D[i]>1.9*np.median(w)) and (not L or i-L[-1]>6): L.append(i-2)
    return f,n,L
M={}
for p in (1,2):
    for i,q in enumerate(json.load(open(f'film_{p}.json'))['plans']):
        if q['type']!='scene': continue
        k=q['k']; c=k['c']
        if c not in M: M[c]=coupes(c)
        f,n,L=M[c]; n0=int(k.get('debut',0)*f); dur=(n-n0-1.5)/f; d=q['d']; vit=k.get('vit',.78); v=vit if dur/vit>=d+.1 else max(.35,dur/(d+.1)); fin=n0+d*v*f
        R=[x for x in L if n0<x<fin]
        if R: print(p,i,c,f'{d:.1f}s montré {n0/f:.2f}→{fin/f:.2f} coupes',[round(x/f,2) for x in R],'écran',[round((x-n0)/f/v,1) for x in R],f'total {n/f:.1f}',flush=True)
print('FIN reine',[round(x/M['reine'][0],2) for x in M['reine'][2]])
