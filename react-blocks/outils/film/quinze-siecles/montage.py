# Montage du second film, en deux parties : python montage.py 1 | 2 → film_1.json | film_2.json
import json,hashlib,sys,os
W=os.path.dirname(os.path.abspath(__file__)); D=json.load(open(W+'/durees.json')); sys.path.insert(0,W)
from textes import T as TX
from cartes import *
PARTIE=int(sys.argv[1]) if len(sys.argv)>1 else 1
VX={k:(v,p,t) for k,v,p,t in TX}
plans=[];voix=[];textes=[];sons=[];musiques=[];chapitres=[];t=0.;V0=0.
def s(d):
    global t; t+=d
def p(ty,off=0.,x=.5,ancre=None,**k): plans.append(dict(debut=round((t if ancre is None else ancre)+off,3),x=x,type=ty,k=k))
def v(cle,apres=.55):
    global t,V0; V0=t; voix.append(dict(cle=cle,t=round(t,3),d=D[cle])); t+=D[cle]+apres
def pv(off,ty,x=.5,**k): p(ty,off=off,x=x,ancre=V0,**k)
def tx(off,d,genre,txt,**k): textes.append(dict(debut=round(t+off,3),d=d,genre=genre,texte=txt,**k))
def tv(off,d,genre,txt,**k): textes.append(dict(debut=round(V0+off,3),d=d,genre=genre,texte=txt,**k))
def fx(nom,off=0.,gain=0.,v0=False,**k): sons.append(dict(nom=nom,t=round((V0 if v0 else t)+off,3),gain=gain,**k))
def fv(off,nom,gain=0.,**k): fx(nom,off,gain,v0=True,**k)
def mus(f,off=0.,de=0.,gain=0.,entree=1.5,v0=False,**k): musiques.append(dict(f=f,t=round((V0 if v0 else t)+off,3),de=de,gain=gain,entree=entree,**k))
def ch(num,titre,sous,off=.6,d=4.2,livret=False): chapitres.append(dict(t=round(t,3),num=num,titre=titre,sous=sous,livret=livret)); tx(off,d,'chapitre',titre,num=num,sous=sous)
# tableau, scène, archive : position absolue (ta, sc, ar) ou relative à la dernière phrase (tb, sv, av)
ta=lambda off,k,a,b,x=.5,**q: p('tableau',off=off,x=x,k=k,a=a,b=b,**q)
tb=lambda off,k,a,b,x=.5,**q: pv(off,'tableau',x=x,k=k,a=a,b=b,**q)
sc=lambda off,c,cy=.45,x=.4,**q: p('scene',off=off,x=x,c=c,cy=cy,**q)
sv=lambda off,c,cy=.45,x=.4,**q: pv(off,'scene',x=x,c=c,cy=cy,**q)
ar=lambda off,f,deb,x=.4,**q: p('archive',off=off,x=x,film=f,debut=deb,**q)
av=lambda off,f,deb,x=.4,**q: pv(off,'archive',x=x,film=f,debut=deb,**q)
def zn(chemin,dessins=(),**k): return {**dict(nom='soir',ciel='zenith',look='alpes',nuages=0.,brume=.000006,fov=(54,54),expo=.72,vig=.5,chemin=chemin,dessins=list(dessins)),**k}
def li(n,lo,la,a,b,ta=32,al='t',dy=-40): return ('lieu',n,lo,la,a,b,ta,al,dy)
AR=dict(rogne=(.13,.02,.87,.98)); AMM=dict(rogne=(.03,.03,.97,.95)); PA=dict(rogne=(.03,.04,.97,.96)); SG=dict(rogne=(.04,.04,.96,.96))
exec(compile(open(W+f'/partie{PARTIE}.py').read(),f'partie{PARTIE}.py','exec'))
fin=round(t,3)
plans.sort(key=lambda q:q['debut'])
for a,b in zip(plans,plans[1:]+[dict(debut=fin,x=0)]): a['fin']=round(b['debut']+b['x'],3); a['d']=round(a['fin']-a['debut'],3)
for i,q in enumerate(plans): q['n']=i; q['id']=f"{q['type']}_"+hashlib.md5(json.dumps([q['type'],q['k'],q['d']],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:10]
if __name__=='__main__':
    json.dump(dict(fin=fin,plans=plans,voix=[{**q,'qui':VX[q['cle']][0],'pages':VX[q['cle']][1],'texte':VX[q['cle']][2]} for q in voix],textes=textes,sons=sons,musiques=musiques,chapitres=chapitres,generique=generique),open(W+f'/film_{PARTIE}.json','w'),ensure_ascii=False,indent=0)
    from collections import Counter; c=Counter(); n=Counter()
    for q in plans: c[q['type']]+=q['d']; n[q['type']]+=1
    print('durée',round(fin/60,2),'min',fin,';',len(plans),'plans ;',{k:(n[k],round(z)) for k,z in c.items()}); print('courts',[(q['n'],q['d'],q['k'].get('k') or q['k'].get('c')) for q in plans if q['d']<1.6]); print('longs',[(q['n'],q['d'],q['type'],q['k'].get('k') or q['k'].get('c')) for q in plans if q['d']>8.5]); print([(round(q['t']),q['titre']) for q in chapitres]); print('manquantes',[k for k in VX if k not in {q['cle'] for q in voix} and ((k[0] in 'ogcmnklhj')==(PARTIE==1))])
    for q in plans:
        if q['type']=='tableau' and not os.path.exists(f"{W}/images/o_{q['k']['k']}.jpg"): print('IMAGE ?',q['k']['k'])
        if q['type']=='scene' and not os.path.exists(f"{W}/films/c_{q['k']['c']}.mp4"): print('scène ?',q['k']['c'],end=' ')
        if q['type']=='archive' and not os.path.exists(f"{W}/films/{q['k']['film']}"): print('ARCHIVE ?',q['k']['film'])
    print()
