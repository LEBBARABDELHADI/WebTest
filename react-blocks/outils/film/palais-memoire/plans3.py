# Plans du troisième film : ceux du deuxième, plus la galerie
import json,math,numpy as np,cv2
from plans import *
from plans import TYPES
import plans
W=plans.W
_g={}
def galerie(s):
    from galerie import Galerie; from salles import SALLES,image
    if s not in _g:
        _g.clear(); q=SALLES[s]; _g[s]=Galerie({(b,c):(image(v[0]),v[1] if len(v)>1 and v[1] else {},*(v[2:4] if len(v)>2 else (None,None))) for (b,c),v in q['T'].items()},**q.get('G',{}))
    return _g[s]
def _voie(K):
    from scipy.interpolate import PchipInterpolator
    T=np.array([k[0] for k in K],float); P=np.array([[*k[1],*k[2],k[3]] for k in K],float)
    if len(T)<2: return lambda t:P[0]
    f=PchipInterpolator(T,P); return lambda t:f(min(max(t,T[0]),T[-1]))
def _ligne(K,t):
    # valeur tenue entre des repères (t, v)
    return float(np.interp(t,[k[0] for k in K],[k[1] for k in K]))
def plan_galerie(salle,cam,lum=(),dat=(),off=0.,corniche=((0,1.),),aube=((0,0.),),base=.9,veille=.0,expo=1.,poudre=1.,vig=.35,eclat=1.,fin_aube=None,look='dore',ech=.70,**_):
    # cam : (t, position, cible, angle) ; lum/dat : (t, travée, côté) → s'allume à t ; off : instant du début de ce morceau dans le grand mouvement
    V=_voie(cam); L={}; D={}
    for t,b,c in lum: L[(b,c)]=t
    for t,b,c in dat: D[(b,c)]=t
    def il(t):
        def f(b,c):
            if (b,c) not in L: return veille
            u=t-L[(b,c)]
            if u<0: return veille
            # la lampe hésite puis s'établit
            return veille+(base-veille)*min(1,(u/.55))**1.5*(1-.35*math.exp(-u*5)*math.sin(u*34))
        return f
    def id_(t):
        def f(b,c):
            if (b,c) not in D: return 0.
            u=t-D[(b,c)]; return 0. if u<0 else eclat*(min(u/.28,1)**1.4*(1+1.25*math.exp(-max(u-.28,0)*1.9))) 
        return f
    def f(t,d,l=LG,h=HT):
        from galerie import developper
        G=galerie(salle); a=t+off; p=V(a); q=V(a+1/IPS); br=lambda u:np.array([.012*math.sin(u*.9)+.006*math.sin(u*2.3+1),0,.010*math.sin(u*1.15+2)+.004*math.sin(u*2.9)]); A=p[:3]+br(a); B=q[:3]+br(a+1/IPS); ca=_ligne(aube,a)
        li,hi=int(l*ech)//2*2,int(h*ech)//2*2
        x=G.image(A,p[3:6],il(a),id_(a),corniche=_ligne(corniche,a),aube=(lambda b:ca*(fin_aube[1]**max(fin_aube[0]-b,0) if fin_aube else 1.)) if ca>0 else None,l=li,h=hi,fov=float(p[6]),t=a,suivant=(B,q[3:6]),poussieres=poudre)
        y=developper(x*expo,vig=vig,halo=.22)
        if (li,hi)!=(l,h): y=cv2.resize(y,(l,h),interpolation=cv2.INTER_LANCZOS4); y=np.clip(y+.35*(y-cv2.GaussianBlur(y,(0,0),1.1)),0,1)
        y=y*y*(3-2*y)*.45+y*.55
        return np.clip(etalonner(y.astype(np.float32),look,1.,vig=.3),0,1).astype(np.float32)
    return f
TYPES['galerie']=plan_galerie
from pierre import plan_europe,plan_stele,plan_signe
TYPES['europe']=plan_europe; TYPES['stele']=plan_stele; TYPES['signe']=plan_signe
