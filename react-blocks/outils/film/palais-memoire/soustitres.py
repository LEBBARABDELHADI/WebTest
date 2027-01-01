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
C=[]; M=json.load(open('mots.json')); import unicodedata,difflib
net=lambda x:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',x.lower()).encode('ascii','ignore').decode())
for q in F['voix']:
    # chaque sous-titre commence sur son premier mot : lettres du texte alignées sur les mots prononcés
    L=couper(q['texte']); W=[(a,a+b,net(m)) for a,b,m in M[q['cle']] if net(m)]; A=''.join(net(x) for x in L); B=''.join(w for *_,w in W); T=[a+(b-a)*k/len(w) for a,b,w in W for k in range(len(w))]+[W[-1][1]]; FI=[a+(b-a)*(k+1)/len(w) for a,b,w in W for k in range(len(w))]
    bl=[m for m in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks() if m.size>1]; pa=[0]+[m.a+k for m in bl for k in range(m.size)]+[len(A)]; pb=[0]+[m.b+k for m in bl for k in range(m.size)]+[len(B)]
    def ou(k):
        import bisect; n=bisect.bisect_left(pa,k)
        if n<len(pa) and pa[n]==k: return pb[n]
        x0,x1,y0,y1=pa[n-1],pa[n],pb[n-1],pb[n]; return int(y0+(y1-y0)*(k-x0)/(x1-x0))
    k=0
    for x in L:
        n=len(net(x)); C.append([q['t']+T[min(ou(k),len(B)-1)],q['t']+FI[min(max(ou(k+n)-1,0),len(B)-1)]+.35,x]); k+=n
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
