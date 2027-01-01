# planches de contact : planches.py <partie> <de> <à> <sortie>
import sys,json,os,cv2,numpy as np
P,a,b=map(int,sys.argv[1:4]); L=[q for q in json.load(open(f'film_{P}.json'))['plans'] if a<=q['n']<b and q['type']!='noir']; C=4; H=[]
for i in range(0,len(L),C):
    R=[]
    for q in L[i:i+C]:
        f=f"vu/{P}_{q['id']}.jpg"; y=cv2.imread(f) if os.path.exists(f) else np.full((268,640,3),40,np.uint8); cv2.putText(y,f"{q['n']} {q['type'][:3]} {q['k'].get('k') or q['k'].get('c') or q['k'].get('film') or q['k'].get('salle') or ''} {q['d']:.1f}s",(6,20),0,.55,(0,0,0),4,cv2.LINE_AA); cv2.putText(y,f"{q['n']} {q['type'][:3]} {q['k'].get('k') or q['k'].get('c') or q['k'].get('film') or q['k'].get('salle') or ''} {q['d']:.1f}s",(6,20),0,.55,(90,220,255),1,cv2.LINE_AA); R.append(y)
    R+=[np.zeros((268,640,3),np.uint8)]*(C-len(R)); H.append(np.hstack(R))
y=np.vstack(H); cv2.imwrite(sys.argv[4],cv2.resize(y,None,fx=.78,fy=.78,interpolation=cv2.INTER_AREA),[1,82])
