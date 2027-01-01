import numpy as np,json
V,M,X=np.load('mix_niveaux.npy'); F=json.load(open('film.json')); d=lambda x:20*np.log10(x+1e-6)
R=[]
for q in F['voix']:
    a,b=int(q['t']*10),int((q['t']+q['d'])*10); v=V[a:b]*1.12; k=v>v.max()*.15; fond=np.sqrt(M[a:b]**2+X[a:b]**2)[k]; R.append((d(np.sqrt((v[k]**2).mean()))-d(np.sqrt((fond**2).mean())),q['cle'],round(d(np.sqrt((X[a:b][k]**2).mean())),1),round(d(np.sqrt((M[a:b][k]**2).mean())),1)))
R.sort(); print('écart voix/fond (dB) : mini, médiane, maxi',[round(x,1) for x in (R[0][0],R[len(R)//2][0],R[-1][0])]); print([(r[1],round(r[0],1),'sons',r[2],'mus',r[3]) for r in R[:16]])
T=np.sqrt((V*1.12)**2+M**2+X**2); n=len(T)//100; print('niveau par 10 s :',[round(float(d(np.sqrt((T[i*100:i*100+100]**2).mean())))) for i in range(n)])
si=d(T)<-55; i=0
while i<len(si):
    if si[i]:
        j=i
        while j<len(si) and si[j]: j+=1
        if j-i>12: print('silence',i/10,'→',j/10)
        i=j
    i+=1
