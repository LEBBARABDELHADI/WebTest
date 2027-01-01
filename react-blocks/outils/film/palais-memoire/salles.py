# Les salles du palais : tableaux accrochés (travée, côté 0 gauche | 1 droite) : (image, cadrage, date, légende) ; les rappels sont à gauche
import os
W=os.path.dirname(os.path.abspath(__file__))
def image(k):
    for d in ('images','../film2/images','../film/images'):
        f=f'{W}/{d}/o_{k}.jpg'
        if os.path.exists(f): return f
    raise FileNotFoundError(k)
from textes import RAPPELS
C=dict()   # cadrages : (centre x, centre y, zoom)
def z(cx=.5,cy=.5,z=1.): return dict(cx=cx,cy=cy,z=z)
IM={} # clé de rappel → (image, cadrage)
DROITE={}; LUM={}
exec(open(W+'/images_salles.py').read())
SALLES={}
for s,R in RAPPELS.items():
    if s not in DROITE: continue
    T={}
    for i,(k,im,q,r,d,l,p) in enumerate(R): n,c=IM[k]; T[(i,0)]=(n,c,d,l)
    for i,(n,c) in enumerate(DROITE[s]): T[(i,1)]=(n,c)
    SALLES[s]=dict(T=T,G=LUM.get(s,{}))
_T={(i,0):(b(k),z(cx,cy,zz),da,le) for i,(k,da,le,cx,cy,zz) in enumerate(FRISE)}; _T.update({(i,1):(b(k),z(.5,.44,1.08)) if isinstance(k,str) else (b(k[0]),z(*k[1:])) for i,k in enumerate(FRISE_D)}); _T[(-1,0)]=(b('hugo'),z(.5,.4,1.1)); _T[(-1,1)]=(b('henri4'),z(.5,.3,1.2)); SALLES['F']=dict(T=_T,G={})
