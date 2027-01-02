# Dernières retouches, sur film_1.json et film_2.json déjà montés (sans refaire le montage ni le calcul des plans) :
# une légende ne déborde plus sur une autre image, deux légendes ne se superposent plus, et l'Algérie est montrée par l'Algérie.
# Usage : retouches.py ; écrit aussi reprises.json : les passages à réassembler, par partie.
import json,hashlib,os,shutil
CAL={1:{('lieu','Le coq'):(65.2,68.25),('lieu','Le Mont-Saint-Michel'):(83.9,87.1),('lieu','L’édit de Nantes'):(117.35,119.8),('lieu','Le musée du Louvre'):(283.4,286.35),('lieu','La Monarchie de Juillet'):(427.3,430.0),
        ('visage','Victor Hugo'):(468.5,471.0),('visage','Jules Ferry'):(558.3,560.35),('repere','1815'):(398.1,400.8)},
     2:{('visage','Charles de Gaulle'):(71.3,74.1),('repere','MAI 1968'):(None,105.0),('lieu','Daniel Cohn-Bendit'):(105.0,None),('repere','2011'):(None,230.5)}}
REP={}
for p in(1,2):
    f=f'film_{p}.json'; a=f'film_{p}.avant.json'
    if not os.path.exists(a): shutil.copy(f,a)
    F=json.load(open(a)); rep=[]; T=F['textes']
    def change(t,d,b):
        d0,b0=t['debut'],t['debut']+t['d']; d=d0 if d is None else d; b=b0 if b is None else b; t['debut']=round(d,3); t['d']=round(b-d,3); rep.append((min(d0,d),max(b0,b))); print(p,t['genre'],repr(t['texte']),f'{d0:.2f}→{b0:.2f} devient {d:.2f}→{b:.2f}')
    for (g,s),(d,b) in CAL[p].items():
        x=[t for t in T if t['genre']==g and str(t['texte']).startswith(s)]; assert x,(p,g,s); t=min(x,key=lambda t:abs(t['debut']-(d or b))); change(t,d,b)
    O=sorted([t for t in T if t['genre'] in('lieu','visage','repere','noeud')],key=lambda t:t['debut'])
    for i,t in enumerate(O):
        for u in O[i+1:]:
            if t['debut']+t['d']>u['debut']+.06: change(t,None,u['debut']+.05)
    if p==2:
        P={q['n']:q for q in F['plans']}; A,B,C=P[7],P[8],P[9]; assert A['k']['k']=='na_indochine' and C['k']['k']=='na_indochine8' and 'algerie' in B['k']['film']; x0,x1,f9=A['debut'],A['fin'],C['fin']; dc=C['fin']-C['debut']
        # Diên Biên Phu, puis Hanoï (octobre 1954) pendant « L'Indochine » ; l'Algérie pendant « L'Algérie »
        C['debut']=round(x1-dc,4); C['fin']=x1; C['x']=.5; A['fin']=round(C['debut']+.5,4); B['fin']=f9; B['k']['debut']=14.9; B['k']['rogne']=[.06,.05,.96,.96]; B['d']=round(B['fin']-B['debut'],4)
        B['id']=f"{B['type']}_"+hashlib.md5(json.dumps([B['type'],B['k'],B['d']],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:10]
        L=F['plans']; i=L.index(B); j=L.index(C); L[i],L[j]=C,B; rep.append((x1-dc,f9)); print('plans',[(q['n'],q['k'].get('k') or q['k'].get('film'),q['debut'],q['fin'],q['x'],q['id']) for q in L[i-1:j+2]])
    json.dump(F,open(f,'w'),ensure_ascii=False,indent=0); rep.sort(); M=[]
    for a_,b_ in rep:
        if M and a_-.3<=M[-1][1]: M[-1][1]=max(M[-1][1],b_)
        else: M.append([a_,b_])
    REP[p]=M; print('partie',p,len(M),'passages',round(sum(b-a for a,b in M),1),'s')
json.dump(REP,open('reprises.json','w'))
