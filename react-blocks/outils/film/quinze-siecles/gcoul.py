# gravures mises en couleur : tailles adoucies pour la lecture des formes, couleurs DDColor atténuées, traits d'origine gardés
import sys,cv2,numpy as np; from couleur import ab_de
for n in sys.argv[1:]:
    x=cv2.imread(f'images/o_g_{n}.jpg'); k=min(1,2400/max(x.shape[:2])); x=cv2.resize(x,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) if k<1 else x
    g=cv2.cvtColor(x,6).astype(np.float32)/255; h,l=g.shape; s=l/1900; d=cv2.GaussianBlur(g,(0,0),6.5*s); d=(d-np.percentile(d,1))/(np.percentile(d,99)-np.percentile(d,1)); d=np.clip(d,0,1)**.85
    ab=cv2.GaussianBlur(ab_de(d,l,h),(0,0),5*s); tr=cv2.GaussianBlur(g,(0,0),1.1*s); L=np.clip(.60*d+.52*tr-.06,0,1); L=L*L*(3-2*L)*.5+L*.5
    b=ab[...,1]; a=ab[...,0]; m=np.clip((-b-4)/20,0,1)*np.clip((a-2)/14,0,1); ab[...,0]=a*(1-.6*m)*.80+1; ab[...,1]=b*(1-.5*m)*.80+4
    y=cv2.cvtColor(np.concatenate([(L*100)[...,None],ab],2).astype(np.float32),cv2.COLOR_Lab2BGR); cv2.imwrite(f'images/o_gc_{n}.jpg',np.clip(y*255,0,255).astype(np.uint8),[1,93])
