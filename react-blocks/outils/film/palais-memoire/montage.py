# Montage du troisième film, « Le palais de la mémoire », en deux parties : python montage.py 1 | 2 → film_1.json | film_2.json
import json,hashlib,sys,os,unicodedata,re
W=os.path.dirname(os.path.abspath(__file__)); D=json.load(open(W+'/durees.json')); MO=json.load(open(W+'/mots.json')); sys.path.insert(0,W)
from textes import repliques,RAPPELS
PARTIE=int(sys.argv[1]) if len(sys.argv)>1 else 1
VX={k:(v,p,t) for k,v,p,t in repliques()}; IPS=24
plans=[];voix=[];textes=[];sons=[];musiques=[];chapitres=[];reliefs=[];index=[];t=0.;V0=0.;VC='';ERR=[]
fr=lambda x:round(x*IPS)/IPS
nu=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower().replace('œ','oe')).encode('ascii','ignore').decode())
def s(d):
    global t; t+=d
def p(ty,off=0.,x=.5,ancre=None,**k): plans.append(dict(debut=round(fr((t if ancre is None else ancre)+off),4),x=x,type=ty,k=k))
def v(cle,apres=.55):
    global t,V0,VC; V0=t; VC=cle; voix.append(dict(cle=cle,t=round(t,3),d=D[cle])); t+=D[cle]+apres
def m(mot,n=1,d=0.,cle=None):
    # instant où un mot est dit, dans la dernière phrase
    L=[o for o,_,x in MO[cle or VC] if nu(x).startswith(nu(mot))]; 
    if len(L)<n: ERR.append((cle or VC,mot,n,' '.join(x[2] for x in MO[cle or VC]))); return 0.
    return L[n-1]+d
def O(o): return o if isinstance(o,(int,float)) else m(*o) if isinstance(o,tuple) else m(o)
def pv(off,ty,x=.5,**k): p(ty,off=O(off),x=x,ancre=V0,**k)
def tx(off,d,genre,txt,**k): textes.append(dict(debut=round(t+off,3),d=d,genre=genre,texte=txt,**k))
def tv(off,d,genre,txt,**k): textes.append(dict(debut=round(V0+O(off),3),d=d,genre=genre,texte=txt,**k))
def fx(nom,off=0.,gain=0.,v0=False,**k): sons.append(dict(nom=nom,t=round((V0 if v0 else t)+off,3),gain=gain,**k))
def fv(off,nom,gain=0.,**k): fx(nom,O(off),gain,v0=True,**k)
def mus(f,off=0.,de=0.,gain=0.,entree=1.5,v0=False,**k): musiques.append(dict(f=f,t=round((V0 if v0 else t)+off,3),de=de,gain=gain,entree=entree,**k))
def niv(db,off=0.): reliefs.append((round(t+off,2),db))
def EX(k): return any(os.path.exists(f'{W}/{d}/o_{k}.jpg') for d in ('images','../film2/images','../film/images'))
MANQUE=set()
def B(*K):
    # première image disponible
    for k in K:
        if EX(k): 
            if k!=K[0]: MANQUE.add(K[0])
            return k
    MANQUE.add(K[0]); return K[-1]
def _k(k): return B(*k.split('/'))
ta=lambda off,k,a,b,x=.5,**q: p('tableau',off=off,x=x,k=_k(k),a=a,b=b,**q)
tb=lambda off,k,a,b,x=.4,**q: pv(off,'tableau',x=x,k=_k(k),a=a,b=b,**q)
sc=lambda off,c,cy=.45,x=.4,**q: p('scene',off=off,x=x,c=c,cy=cy,**q)
sv=lambda off,c,cy=.45,x=.4,**q: pv(off,'scene',x=x,c=c,cy=cy,**q)
ar=lambda off,f,deb,x=.4,**q: p('archive',off=off,x=x,film=f,debut=deb,**q)
av=lambda off,f,deb,x=.4,**q: pv(off,'archive',x=x,film=f,debut=deb,**q)
# signe ou nom gravé dans la pierre ; mots : ce qui s'allume au moment où c'est dit
def sg(off,quoi,x=.5,**k): p('signe',off=off,x=x,quoi=quoi,**k)
def sgv(off,quoi,x=.4,mots=None,**k):
    o=O(off)
    if mots is not None: k['debut']=[round(max(.12,O(w)-o),3) for w in mots]
    pv(o,'signe',x=x,quoi=quoi,**k)
# repère : la date s'allume au moment où elle est dite, et reste à l'écran
def rep(off,d,date,leg='',son=True,gain=-9):
    tv(off,d,'repere',date,sous=leg); index.append(dict(t=round(V0+O(off),2),date=date,leg=leg))
    if son: fv(O(off)-.05,'eclat',gain)
def noeud(off,d,L):
    a=O(off); tv(a,d,'noeud','',L=[(round(O(z[0])-a,3),z[1],z[2]) for z in L])
    for i,z in enumerate(L): fv(O(z[0])-.05,'eclat',-10-i)
def vis(off,d,nom,sous=''): tv(off,d,'visage',nom,sous=sous)
def mot(off,d,txt,x,y=.5,**k): tv(off,d,'mot',txt,x=x,y=y,**k)
def zn(chemin,dessins=(),**k): return {**dict(nom='soir',ciel='zenith',look='alpes',nuages=0.,brume=.000006,fov=(54,54),expo=.72,vig=.5,chemin=chemin,dessins=list(dessins)),**k}
def li(n,lo,la,a,b,ta=32,al='t',dy=-40): return ('lieu',n,lo,la,a,b,ta,al,dy)
AR=dict(rogne=(.13,.02,.87,.98)); AMM=dict(rogne=(.03,.03,.97,.95)); PA=dict(rogne=(.03,.04,.97,.96)); SG=dict(rogne=(.04,.04,.96,.96))
LOOK=dict(I='palais',II='palais_r',III='palais',IV='palais',V='palais_f',VI='palais_n',VII='palais_n',VIII='palais_f',IX='palais',X='palais')
def salle(cle,num,titre,sous,plonge=None,d=6.4,dedans=0.,**k):
    # entrée dans une salle : la galerie est noire, les lampes s'allument une à une, puis la caméra va vers un tableau (travée, côté)
    global t
    t=fr(t); L=[(.45+.40*b,b,c) for b in range(-1,8) for c in (0,1)]; e=d+.5
    if plonge is None: cam=[(0,(0.,-10.5,1.75),(0.,12,2.5),60),(d*.55,(0.,-5.,1.9),(0.,18,2.6),58),(e,(0.,2.6,2.1),(0.,26,2.5),52)]
    else:
        b,c=plonge; g=1 if c else -1; y=6.*b; cam=[(0,(0.,y-15.,1.75),(0.,y+10,2.5),60),(d*.48,(0.,y-9.6,1.95),(g*.8,y+6,2.6),57),(d*.78,(g*.2,y-3.6,2.45),(g*4.6,y+.6,2.9),52),(e,(g*1.35,y-.12,2.92),(g*4.6,y,2.98),50)]; L=[(.45+.40*i,b-2+i,c_) for i in range(0,8) for c_ in (0,1)]
    p('galerie',off=-.3,x=.7,salle=cle,cam=cam,lum=L,corniche=((0,.10),(3.2,.70)),look=LOOK[cle],poudre=.55,**k)
    chapitres.append(dict(t=round(t,3),num=num,titre=titre,sous=sous)); tx(.55,d-2.5,'chapitre',titre,num=num,sous=sous); fx('pas',0.,-15,d=min(d-1.6,4.6))
    for i in range(6): fx('lampe',.45-.3+.40*i,-13-1.5*i)
    s(d+dedans)
def rappel(cle,fin=1.0,silence=2.6):
    # le rappel : un seul mouvement devant les tableaux ; question, silence, réponse, et la date s'allume dans la pierre
    global t
    R=RAPPELS[cle]; t=fr(t); T0=t; a=1.5; Q=[]
    for i,(k,im,q,r,da,le,pg) in enumerate(R):
        tq=fr(a); tr=fr(tq+D[k+'q']+silence); Q.append((tq,tr)); a=tr+D[k+'r']+1.25
    total=fr(a+fin); lum=[(Q[i][0]-.35 if i else .25,i,0) for i in range(len(R))]+[(-1,i,1) for i in range(len(R)+2)]; dat=[(Q[i][1],i,0) for i in range(len(R))]
    Y=[(0.,-4.6)]
    for i,(tq,tr) in enumerate(Q): Y+=[(tr,6*i-.45),(tr+D[R[i][0]+'r']+.55,6*i+.55)]
    Y.append((total+.6,6*(len(R)-1)+2.6)); cam=[(round(u,3),(3.35,y-1.7,2.3),(-4.6,y+1.15,2.52),62) for u,y in Y]
    B_=[0.]+[fr(tq-.75) for tq,_ in Q[1:]]
    for i,b in enumerate(B_): p('galerie',off=b,x=.8 if i==0 else 0.,salle=cle,cam=cam,lum=lum,dat=dat,off_=0,corniche=((0,.55),),look=LOOK[cle],poudre=.55,decal=b)
    for i,(k,im,q,r,da,le,pg) in enumerate(R):
        tq,tr=Q[i]; voix.append(dict(cle=k+'q',t=round(T0+tq,3),d=D[k+'q'])); voix.append(dict(cle=k+'r',t=round(T0+tr,3),d=D[k+'r'])); textes.append(dict(debut=round(T0+tq-.1,3),d=round(tr-tq+.25,3),genre='question',texte=q.replace(' ?','\u00a0?'),fil=(round(D[k+'q']+.1,3),round(tr-tq+.05,3))))
        fx('lampe',(Q[i][0]-.35 if i else .25)-.05,-15); fx('eclat',tr-.05,-7); [fx('tic',tr-silence+.55+j*.85,-20) for j in range(2)]
    fx('pas',.4,-20,d=min(total-1,60)); index.append(dict(t=round(T0,2),rappel=cle)); mus('petrichor',off=-.5,de=1.,gain=-1.,entree=2.,motif=1); s(total)
exec(compile(open(W+f'/partie{PARTIE}.py').read(),f'partie{PARTIE}.py','exec'))
fin=round(t,3)
for e in ERR: print('ANCRE ?',*e)
import salles as _sl
SG_={a:hashlib.md5(json.dumps([[str(x),y,os.path.getsize(_sl.image(y[0]))] for x,y in b['T'].items()]+[b['G']],sort_keys=True).encode()).hexdigest()[:8] for a,b in _sl.SALLES.items()}
plans.sort(key=lambda q:q['debut'])
for a,b in zip(plans,plans[1:]+[dict(debut=fin,x=0)]): a['fin']=round(b['debut']+b['x'],4); a['d']=round(a['fin']-a['debut'],4)
def dedans(k):
    if abs(k['b'][0]-k['a'][0])>.1 and k['a'][2]>.97: k['a']=(k['a'][0],k['a'][1],.95) # la caméra part de côté : un peu de marge
    # la caméra glisse de -dx à +dx : au départ elle ne doit pas découvrir le bord du tableau (le moteur y étire le dernier pixel)
    dx=k.get('dx',.02); rel=k.get('rel',.34); z=1-rel; r0=1+max(-k.get('dz',(0.,.05))[0],0)/z; cx,cy,w=k['a']; x1,y1,w1=k['b']; g,d=max(dx,0)/z,max(-dx,0)/z
    w=min(w,.985/(r0+2*abs(dx)/z-abs(dx)) if k.get('dy') or k.get('roul') or k.get('trem') else .985/(r0+abs(dx)/z-abs(dx))); cx=min(max(cx,w/2*r0+g*w+.002),max(1-w/2*r0-d*w-.002,.5))
    k['a']=(round(cx,4),cy,round(w,4)); dz=k.get('dz',(0.,.05))[1]; r=1-dz/1.
    g,d=max(-dx,0)/z,max(dx,0)/z; x1=min(max(x1,w1/2*r+g*w1+.002),1-w1/2*r-d*w1-.002) if w1<.95 else x1; k['b']=(round(x1,4),y1,w1)
# cadrages revus sur la planche des premiers et derniers cadres : ni visage coupé, ni marge de papier (partie, image, rang : départ, arrivée[, autre image])
CADRES={(1,'rk_moliere',0):((.48,.38,.90),None),(1,'rigaud',0):((.51,.30,.975),(.47,.25,.56)),(1,'w_traite',0):((.47,.46,.90),None),(1,'w_frontispice',0):((.49,.30,.92),None),(1,'rk_condorcet',0):((.497,.27,.76),(.44,.27,.62)),
 (1,'rk_montesq',0):((.50,.33,.86),(.53,.34,.70)),(1,'w_encyclo',0):(None,(.48,.24,.82)),(1,'rk_lafayette',0):((.473,.345,.64),(.50,.352,.50)),(1,'rk_adieux',0):((.50,.48,.88),None),(1,'rk_robespierre2',0):((.497,.335,.72),(.50,.335,.60)),
 (1,'rk_marianne',0):((.5025,.34,.70),None),(1,'rk_louis18',0):((.48,.38,.92),None),(1,'rk_trone',0):((.4875,.36,.68),(.48,.35,.50)),(1,'rk_charles10',0):((.48,.335,.92),(.50,.33,.72)),(1,'rep_daumier',0):((.51,.33,.975),(.52,.235,.62)),
 (1,'napo_etude',0):((.505,.23,.80),(.5,.205,.62)),(1,'rep1848',0):((.48,.52,.93),None),(1,'rep1848',1):((.48,.52,.93),None),(1,'hugo',0):((.485,.36,.85),None),(1,'sedan',0):((.49,.50,.94),None),(1,'ai_buhot',0):((.50,.60,.84),(.56,.60,.62)),(1,'lc_ferry',0):((.50,.31,.95),(.42,.325,.74)),
 (1,'lc_briand',0):((.50,.47,.92),(.49,.47,.78),'lc_briand_l'),(1,'degaulle43',0):((.52,.45,.84),(.60,.42,.62)),(1,'degaulle43',1):((.50,.765,.74),(.50,.752,.58),'na_dg44'),
 (2,'na_indochine8',0):((.48,.50,.92),None),(2,'rk_marianne',0):((.5025,.36,.70),(.5025,.31,.56)),(2,'rk_marianne',1):((.5025,.34,.70),None),(2,'rk_marianne',2):((.5025,.34,.70),None),(2,'na_pompidou',0):((.48,.30,.90),(.40,.24,.62)),
 (2,'ai_enfant',0):((.51,.36,.975),None),(2,'cl_beethoven',0):((.51,.50,.975),(.52,.62,.66)),(2,'na_kandinsky',0):((.48,.35,.94),(.31,.42,.74)),(2,'na_baker2',0):((.51,.50,.975),(.62,.50,.56)),
 (2,'cl_baudelaire',0):((.50,.52,.90),(.48,.48,.74),'cl_baudelaire_l'),(2,'ai_soeurs',0):(None,(.50,.385,.74)),(2,'cl_penseur',0):((.51,.37,.975),(.50,.28,.74)),(2,'lc_debussy_l',0):((.50,.31,.90),(.50,.28,.72)),
 (2,'na_flamme4',0):((.51,.45,.975),(.50,.45,.72)),(2,'na_flamme',0):((.50,.50,.93),None),(2,'na_feu14',0):((.48,.38,.74),(.48,.36,.58)),(2,'na_feu14',1):((.45,.45,.66),(.48,.45,.74))}
RANG={}
for q in plans:
    if q['type']!='tableau': continue
    k=q['k']['k']; n=RANG.get(k,0); RANG[k]=n+1; c=CADRES.pop((PARTIE,k,n),None)
    if c:
        if c[0]: q['k']['a']=c[0]
        if c[1]: q['k']['b']=c[1]
        if len(c)>2: q['k']['k']=c[2]
    dedans(q['k'])
for e in CADRES:
    if e[0]==PARTIE: print('CADRE ?',e)
for i,q in enumerate(plans):
    if q['type']=='galerie': q['k'].pop('off_',None); q['k']['off']=q['k'].pop('decal',0.); q['k']['_s']=SG_[q['k']['salle']]
    q['n']=i; q['id']=f"{q['type']}_"+hashlib.md5(json.dumps([q['type'],q['k'],q['d']],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:10]
if __name__=='__main__':
    json.dump(dict(fin=fin,plans=plans,voix=[{**q,'qui':VX[q['cle']][0],'pages':VX[q['cle']][1],'texte':VX[q['cle']][2]} for q in voix],textes=textes,sons=sons,musiques=musiques,chapitres=chapitres,reliefs=reliefs,index=index,generique=generique),open(W+f'/film_{PARTIE}.json','w'),ensure_ascii=False,indent=0)
    from collections import Counter; c=Counter(); n=Counter()
    for q in plans: c[q['type']]+=q['d']; n[q['type']]+=1
    print('durée',round(fin/60,2),'min',fin,';',len(plans),'plans ;',{k:(n[k],round(z)) for k,z in c.items()}); print('courts',[(q['n'],round(q['d'],2),q['k'].get('k') or q['k'].get('c')) for q in plans if q['d']<1.5]); print('longs',[(q['n'],round(q['d'],1),q['type'],q['k'].get('k') or q['k'].get('c') or q['k'].get('nom')) for q in plans if q['d']>7.5 and q['type']!='galerie']); print([(round(q['t']),q['titre']) for q in chapitres])
    P1=lambda k:(k[0] in 'pabcde' if len(k)<4 or k[0]!='q' else k[1] in 'abcde')
    print('manquantes',[k for k in VX if k not in {q['cle'] for q in voix} and P1(k)==(PARTIE==1)]); print('images en attente',sorted(MANQUE))
    for q in plans:
        if q['type']=='scene' and not os.path.exists(f"{W}/films/c_{q['k']['c']}.mp4"): print('scène ?',q['k']['c'],end=' ')
        if q['type']=='archive' and not os.path.exists(f"{W}/films/{q['k']['film']}"): print('ARCHIVE ?',q['k']['film'])
