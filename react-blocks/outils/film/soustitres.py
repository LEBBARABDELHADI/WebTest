# sous-titres (VTT) et chapitres pour le site, calés sur les respirations de la voix
import json,re,sys
F=json.load(open('film.json')); P=json.load(open('pauses.json')); sortie=sys.argv[1]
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
    L=couper(q['texte']); n=sum(map(len,L)); c=0; B=[0.]; libres=list(P.get(q['cle'],[]))
    for x in L[:-1]:
        c+=len(x); t=c/n*q['d']; l=[p for p in libres if p>B[-1]+.5]; p=min(l,key=lambda p:abs(p-t),default=t); B.append(p if abs(p-t)<1.3 else t)
    B.append(q['d']+.25)
    for x,a,b in zip(L,B,B[1:]): C.append([q['t']+a,q['t']+b,x])
for a,b in zip(C,C[1:]): a[1]=min(a[1],b[0]-.02)
V='WEBVTT\n\n'+'\n\n'.join(f"{h(a)} --> {h(b)} line:88%\n{deux(x)}" for a,b,x in C)+'\n'
open(sortie,'w').write(V); print(len(C),'sous-titres ; plus courts',sorted(round(b-a,2) for a,b,_ in C)[:5],'; caractères/s maxi',round(max(len(x)/(b-a) for a,b,x in C),1))
