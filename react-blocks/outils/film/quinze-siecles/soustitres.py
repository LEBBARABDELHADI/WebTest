# sous-titres (VTT) et chapitres pour le site, calés sur les respirations de la voix
import json,re,sys,os
F=json.load(open(f"film_{os.environ['PARTIE']}.json")); P=json.load(open('pauses.json')); sortie=sys.argv[1]
def couper(t):
    M=re.findall(r'[^.!?;:,]+[.!?;:,]+(?:\s|$)|[^.!?;:,]+$',t); L=[]
    for m in M:
        fort=L and re.search(r'[.!?]\s*$',L[-1])
        if L and len(L[-1])+len(m)<=(46 if fort else 80): L[-1]+=m
        else: L.append(m)
    R=[]
    for x in L:
        x=x.strip()
        while len(x)>84: k=x.rfind(' ',0,len(x)//2+12); R.append(x[:k]); x=x[k+1:]
        R.append(x)
    return R
def deux(x):
    if len(x)<=44: return x
    k=min((abs(m.start()-len(x)/2)-(6 if x[m.start()-1] in ',.;:' else 0),m.start()) for m in re.finditer(' ',x) if x[m.start()+1] not in '?!:;'); return x[:k[1]]+'\n'+x[k[1]+1:]
h=lambda t:f"{int(t//3600):02}:{int(t//60%60):02}:{t%60:06.3f}"
C=[]
for q in F['voix']:
    # coupes posées sur les respirations : le meilleur ensemble (durées proches du nombre de lettres), et non coupe par coupe
    L=couper(q['texte']); n=sum(map(len,L)); d=q['d']; libres=list(P.get(q['cle'],[])); A=[len(x)/n*d for x in L]; E=[(0.,0.,[0.])]; t=0
    for k,x in enumerate(L):
        t+=A[k]; fin=k==len(L)-1; cand=[(d,0.)] if fin else [(t,.35)]+[(p,0.) for p in libres if abs(p-t)<1.7]; N=[]
        for c,pen in cand:
            m=min(((co+(c-a-A[k])**2/max(A[k],.3)+pen,B) for a,co,B in E if c>a+.35),default=None,key=lambda v:v[0])
            if m: N.append((c,m[0],m[1]+[c]))
        E=N
    B=min(E,key=lambda v:v[1])[2]; B[-1]+=.25
    for x,a,b in zip(L,B,B[1:]): C.append([q['t']+a,q['t']+b,x])
for a,b in zip(C,C[1:]): a[1]=min(a[1],b[0]-.02)
# le temps de lire : un sous-titre trop bref déborde un peu sur le silence ou sur le suivant
for k,a in enumerate(C):
    manque=max(1.1,len(a[2])/20)-(a[1]-a[0]); suiv=C[k+1] if k+1<len(C) else None
    if manque<=0: continue
    libre=suiv[0]-.02-a[1] if suiv else 9; g=min(manque,max(libre,0)); a[1]+=g; manque-=g
    if manque>0 and suiv:
        r=min(manque,.7,max(0,(suiv[1]-suiv[0])-max(1.1,len(suiv[2])/20))); a[1]+=r; suiv[0]+=r; manque-=r
    if manque>0 and k and a[0]-C[k-1][1]<.1:
        r=min(manque,.35,max(0,(C[k-1][1]-C[k-1][0])-max(1.1,len(C[k-1][2])/20))); C[k-1][1]-=r; a[0]-=r
    elif manque>0: a[0]-=min(manque,.3)
V='WEBVTT\n\n'+'\n\n'.join(f"{h(a)} --> {h(b)} line:88%\n{deux(x)}" for a,b,x in C)+'\n'
open(sortie,'w').write(V); print(len(C),'sous-titres ; plus courts',sorted(round(b-a,2) for a,b,_ in C)[:5],'; caractères/s maxi',round(max(len(x)/(b-a) for a,b,x in C),1))
