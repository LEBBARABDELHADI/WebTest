# Entrer dans une image : profondeur estimée (Depth-Anything V2), puis caméra en vraie perspective (lancer de rayons sur la profondeur),
# flou de mise au point, brume qui passe derrière les premiers plans, poussières et braises.
import numpy as np, cv2, os, math, sys
from numba import njit, prange
W=os.path.dirname(os.path.abspath(__file__)); _m=None
def profondeur(f):
    c=f'{W}/prof/'+os.path.basename(f).rsplit('.',1)[0]+'.npy'
    if os.path.exists(c): return np.load(c)
    global _m; import torch; from transformers import AutoModelForDepthEstimation
    if _m is None: torch.set_num_threads(int(os.environ.get("FILS","4"))); _m=AutoModelForDepthEstimation.from_pretrained(W+'/modele').eval()
    im=cv2.imread(f)[...,::-1]; h,l=im.shape[:2]; k=700/min(h,l); H,L=[max(14,int(round(v*k/14))*14) for v in (h,l)]
    x=cv2.resize(im,(L,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255; x=(x-[.485,.456,.406])/[.229,.224,.225]
    with torch.no_grad(): d=_m(pixel_values=torch.from_numpy(x.transpose(2,0,1)[None]).float()).predicted_depth[0].numpy()
    d=(d-np.percentile(d,.5))/(np.percentile(d,99.5)-np.percentile(d,.5)); d=np.clip(d,0,1).astype(np.float32); os.makedirs(W+'/prof',exist_ok=True); np.save(c,d); return d
@njit(fastmath=True)
def b1(A,x,y):
    h,l=A.shape; x=min(max(x,0.),l-1.001); y=min(max(y,0.),h-1.001); i=int(x); j=int(y); fx=x-i; fy=y-j
    return (A[j,i]*(1-fx)+A[j,i+1]*fx)*(1-fy)+(A[j+1,i]*(1-fx)+A[j+1,i+1]*fx)*fy
@njit(fastmath=True)
def b3(A,x,y,o):
    h,l,_=A.shape; x=min(max(x,0.),l-1.001); y=min(max(y,0.),h-1.001); i=int(x); j=int(y); fx=x-i; fy=y-j
    a=(1-fx)*(1-fy); b=fx*(1-fy); c=(1-fx)*fy; d=fx*fy
    for k in range(3): o[k]=A[j,i,k]*a+A[j,i+1,k]*b+A[j+1,i,k]*c+A[j+1,i+1,k]*d
@njit(parallel=True,fastmath=True)
def projeter(out,pr,D,kd,I0,I1,I2,I3,ki,cx,cy,w,tx,ty,tz,rel,foc,net,bru,couleur,N,nx,ny,roul,M):
    # source en unités « largeur d'image = 1 » ; Z de 1 (loin) à 1-rel (près)
    h,l,_=out.shape; zn=1-rel; mh,ml=M.shape; co=math.cos(roul); si=math.sin(roul)
    for j in prange(h):
        a=np.zeros(3,np.float32); b=np.zeros(3,np.float32)
        for i in range(l):
            u0=(i-l*.5+.5)/l*w; v0=(j-h*.5+.5)/l*w; u=u0*co-v0*si; v=u0*si+v0*co
            # rayon depuis la caméra (tx,ty,tz) : au plan Z, la position source vaut (t + r Zc)/Z
            z=zn; dz=rel/26; hit=False; zp=z; k0=0
            # le rayon reste dans une petite zone de la profondeur : on saute les pas dont on sait qu'ils sont devant tout le relief de cette zone
            xa=(cx+(tx+u*(zn-tz))/zn)*kd; xb=(cx+(tx+u*(1+dz-tz))/(1+dz))*kd; ya=(cy+(ty+v*(zn-tz))/zn)*kd; yb=(cy+(ty+v*(1+dz-tz))/(1+dz))*kd
            if abs(xa-xb)<14 and abs(ya-yb)<14:
                mj=min(max(int((ya+yb)*.5/16),0),mh-1); mi=min(max(int((xa+xb)*.5/16),0),ml-1); k0=max(int((rel-rel*M[mj,mi])/dz)-2,0); z=zn+k0*dz; zp=z
            for k in range(k0,28):
                zc=z-tz; X=(tx+u*zc)/z; Y=(ty+v*zc)/z; d=b1(D,(cx+X)*kd,(cy+Y)*kd); zs=1-rel*d
                if z>=zs: hit=True; break
                zp=z; z+=dz
            if hit:
                lo=zp; hi=z
                for k in range(6):
                    m=(lo+hi)*.5; zc=m-tz; X=(tx+u*zc)/m; Y=(ty+v*zc)/m; d=b1(D,(cx+X)*kd,(cy+Y)*kd)
                    if m>=1-rel*d: hi=m
                    else: lo=m
                z=hi; zc=z-tz; X=(tx+u*zc)/z; Y=(ty+v*zc)/z; d=b1(D,(cx+X)*kd,(cy+Y)*kd)
            else: z=1.; X=tx+u*(1-tz); Y=ty+v*(1-tz); d=0.
            x=(cx+X)*ki; y=(cy+Y)*ki; L=max(math.log2(max(w*ki/l,1e-3)),0.)+min(abs(d-foc)*net,3.)
            L=min(L,2.999); n=int(L); f=L-n
            if n==0: b3(I0,x,y,a); b3(I1,x*.5-.25,y*.5-.25,b)
            elif n==1: b3(I1,x*.5-.25,y*.5-.25,a); b3(I2,x*.25-.375,y*.25-.375,b)
            else: b3(I2,x*.25-.375,y*.25-.375,a); b3(I3,x*.125-.4375,y*.125-.4375,b)
            g=0.
            if bru>0:
                nn=N.shape[0]; p=.5*N[int((v*1100+ny*(.6+d)))%nn,int((u*900+nx*(.6+d)))%nn]+.5*N[int((v*520+ny*.4+200))%nn,int((u*430-nx*.5+90))%nn]
                g=min(max((p-.36)*1.9,0.),1.)*bru*(1-.85*d)
            for k in range(3): out[j,i,k]=(a[k]*(1-f)+b[k]*f)*(1-g)+couleur[k]*g
            pr[j,i]=d
def lin(x): return np.clip(x,0,1)**2.2
class Tableau:
    def __init__(s,f,grand=3400,rogne=None,net=0.,inverse=False):
        im=cv2.imread(f); 
        if rogne: a,b,c,d=rogne; h,l=im.shape[:2]; im=im[int(b*h):int(d*h),int(a*l):int(c*l)]; f2=f.rsplit('.',1)[0]+'_r%d%d%d%d.png'%tuple(int(v*100) for v in rogne); cv2.imwrite(f2,im); f=f2
        h,l=im.shape[:2]; D=profondeur(f)
        k=min(grand/max(h,l),1. if max(h,l)>2600 else 2.)
        if k!=1: im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_LANCZOS4)
        if k>1.15: im=np.clip(cv2.addWeighted(im,1.55,cv2.GaussianBlur(im,(0,0),k*.9),-.55,0),0,255)
        s.h,s.l=im.shape[:2]; I=lin(im[...,::-1].astype(np.float32)/255).astype(np.float32); s.I=[I]
        for _ in range(3): s.I.append(cv2.resize(s.I[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
        # premiers plans un peu élargis : les bords qui s'étirent restent dans le décor
        D=cv2.resize(D,(1000,int(1000*s.h/s.l)),interpolation=cv2.INTER_CUBIC); D=cv2.dilate(D,np.ones((5,5))); s.D=np.clip(cv2.bilateralFilter(D.astype(np.float32),7,.08,4),0,1)
        if inverse: s.D=1-s.D
        a,b=s.D.shape; P=np.zeros(((a+15)//16*16,(b+15)//16*16),np.float32); P[:a,:b]=s.D; s.M=cv2.dilate(P.reshape(P.shape[0]//16,16,-1,16).max((1,3)),np.ones((3,3)))
        s.r=s.h/s.l; from relief import bruit; s.N=bruit(1024,5)
    def image(s,cx=.5,cy=.5,w=1.,tx=0.,ty=0.,tz=0.,rel=.35,foc=.5,net=0.,bru=0.,couleur=(.5,.5,.55),t=0.,roul=0.,l=1920,h=804):
        # cx, cy : centre visé (0 à 1 de la largeur, de la hauteur) ; w : largeur vue ; t* : déplacement de la caméra
        m=w/2*(1-max(tz,0)*.0); mh=m*h/l; cx=min(max(cx,m),1-m) if w<1 else .5; cyl=min(max(cy*s.r,mh),s.r-mh) if 2*mh<s.r else s.r/2
        o=np.zeros((h,l,3),np.float32); p=np.zeros((h,l),np.float32)
        projeter(o,p,s.D,1000.,s.I[0],s.I[1],s.I[2],s.I[3],float(s.l),cx,cyl,float(w),float(tx),float(ty),float(tz),float(rel),float(foc),float(net),float(bru),np.array(couleur,np.float32),s.N,t*26.,t*7.,float(roul),s.M); s.p=p; return o
