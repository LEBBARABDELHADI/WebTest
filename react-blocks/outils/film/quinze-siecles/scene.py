# Scène colorisée → plan de cinéma : définition reconstruite (Real-ESRGAN general x4v3, léger), ralenti par flot optique, hautes lumières adoucies, cadre 2,39
import numpy as np, cv2, math, os
from moteur import *
def _sr(x):
    import torch; from sr_amx import sr
    if torch.get_num_threads()!=1: torch.set_num_threads(1)
    return sr(x)
def plan_scene(c,debut=0.,vit=.78,cy=.42,look='film',expo=1.,zoom=(1.,1.05),cx=.5,part=None,net=.35,vig=.45,sat=1.12,trem=0.,sr=1,chaud=.0,**_):
    P=Particules(part) if part else None; E={}; LA=1680; cy,cx=[tuple(v) if isinstance(v,list) else v for v in (cy,cx)]
    def ouvrir(d):
        F=f'{W}/films/c_{c}.mp4'; v=cv2.VideoCapture(F); E['fps']=v.get(5); n=int(v.get(7)); E['n0']=int(debut*E['fps']); v.set(1,E['n0']); E['n']=n-E['n0']; dur=(E['n']-1.5)/E['fps']; E['v']=vit if dur/vit>=d+.1 else max(.35,dur/(d+.1)); E['cap']=v; E['k']=-1; E['im']={}
        l,h=int(v.get(3)),int(v.get(4)); ys=cy if isinstance(cy,tuple) else (cy,cy); hb=l/2.388; a=min(ys)*h-hb/2-.02*h; b=max(ys)*h+hb/2+.02*h; 
        if a<0: b=min(h,b-a); a=0
        if b>h: a=max(0,a-(b-h)); b=h
        E['bande']=(int(a),int(b)); E['taille']=(l,h)
    def image(k):
        k=min(k,E['n']-1)
        while E['k']<k:
            ok,x=E['cap'].read(); E['k']+=1
            if not ok: E['n']=E['k']; return image(E['k']-1) if E['im'] else None
            if E['k']<k-1: continue
            a,b=E['bande']; x=x[a:b]; h,l=x.shape[:2]; H=int(round(LA*h/l)); o=cv2.resize(x,(LA,H),interpolation=cv2.INTER_LANCZOS4)[...,::-1].astype(np.float32)/255
            if sr: y=_sr(cv2.resize(x,(420,int(round(420*h/l))),interpolation=cv2.INTER_AREA)); y=cv2.resize(y,(LA,H),interpolation=cv2.INTER_CUBIC); d_=cv2.GaussianBlur(o-y,(0,0),9); o=np.clip(y*.80+o*.20+d_*.5,0,1)
            E['im'][E['k']]=(o,cv2.cvtColor(cv2.resize(x,(420,int(round(420*h/l)))),6)); [E['im'].pop(q) for q in list(E['im']) if q<E['k']-2]
        return E['im'].get(k)
    def f(t,d,l=LG,h=HT):
        if not E: ouvrir(d)
        s=min(t*E['v']*E['fps'],E['n']-1.01); i=int(s); a=s-i; A=image(i)
        if a>.04 and i+1<E['n']:
            B=image(i+1); A=E['im'].get(i,A)
            if E.get('fk')!=i: D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); E['F']=(D.calc(A[1],B[1],None),D.calc(B[1],A[1],None)); E['fk']=i
            H,L=A[0].shape[:2]; k=L/420; f0,f1=[cv2.resize(cv2.GaussianBlur(q,(0,0),1.2),(L,H),interpolation=cv2.INTER_LINEAR)*k for q in E['F']]; yy,xx=np.mgrid[0:H,0:L].astype(np.float32)
            p=cv2.remap(A[0],xx-a*f0[...,0],yy-a*f0[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); q=cv2.remap(B[0],xx-(1-a)*f1[...,0],yy-(1-a)*f1[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); w=np.clip(1-(cv2.GaussianBlur(np.abs(p-q).mean(2),(0,0),3)-.05)/.12,0,1)[...,None]; m=p*(1-a)+q*a; x=m*w+(1-w)*(p if a<.5 else q)
        else: x=A[0]
        H,L=x.shape[:2]; l0,h0=E['taille']; u=lent(t/d); z=mel(*zoom,u); lw=L/z; lh=lw*h/l; X=cx if not isinstance(cx,tuple) else mel(*cx,u); Y=cy if not isinstance(cy,tuple) else mel(*cy,u); xx=X*L; yy=(Y*h0-E['bande'][0])*L/l0
        if trem: xx+=trem*3*(math.sin(t*7.3)+.6*math.sin(t*12.1+1)); yy+=trem*2.4*(math.sin(t*8.7+2)+.6*math.sin(t*14.3))
        xx=min(max(xx,lw/2),L-lw/2); yy=min(max(yy,lh/2),H-lh/2) if H>lh else H/2; M=np.array([[l/lw,0,l/2-xx*l/lw],[0,l/lw,h/2-yy*l/lw]],np.float32); x=cv2.warpAffine(x,M,(l,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); y=x@np.array([.3,.59,.11],np.float32)
        # tirage : blancs du film muet ramenés, ombres denses, teinte d'ensemble
        y2=y+net*(y-cv2.GaussianBlur(y,(0,0),2.)); y2=np.clip(y2,0,1); y2=.86*y2**1.12; y2=np.where(y2>.58,.58+.27*np.tanh((y2-.58)/.27),y2); c_=(x-y[...,None])*sat*np.clip(1.3-.75*y,.5,1)[...,None]; x=c_+y2[...,None]*np.array([1.+chaud+.012,1.,1.-chaud-.030],np.float32)
        x=etalonner(np.clip(x,0,1),look,expo,lumiere=.07,vig=vig)
        if P: P.sur(x,t+3)
        return np.clip(x,0,1)
    return f
