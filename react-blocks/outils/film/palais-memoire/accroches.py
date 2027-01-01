# planche des images telles qu'accrochées : accroches.py <sortie>
import sys,cv2,numpy as np; from salles import SALLES,image; import galerie as G
R=[]; TL,TH=getattr(G,'TL',1024),getattr(G,'TH',683); r=TL/TH; vu=set()
for s,S in SALLES.items():
    for (i,c),v in S['T'].items():
        k=(v[0],str(v[1]))
        if k in vu: continue
        vu.add(k); im=cv2.imread(image(v[0]),cv2.IMREAD_REDUCED_COLOR_2)
        h,l=im.shape[:2]; z=v[1]; L=min(l,h*r)/z['z']; H=L/r; x=(l-L)*z['cx']; y=(h-H)*z['cy']; c_=cv2.resize(im[int(y):int(y+H),int(x):int(x+L)],(300,int(300/r)),interpolation=cv2.INTER_AREA)
        cv2.putText(c_,f"{s}{'gd'[c]}{i} {v[0]}",(4,13),0,.42,(0,255,255),1,cv2.LINE_AA); R.append(c_)
while len(R)%8: R.append(np.zeros_like(R[0]))
n=len(R)//2//8*8; 
for j,P in enumerate((R[:n],R[n:])): cv2.imwrite(sys.argv[1]+f'{j}.jpg',np.vstack([np.hstack(P[i:i+8]) for i in range(0,len(P),8)]),[1,84])
print(len(vu),TL,TH)
