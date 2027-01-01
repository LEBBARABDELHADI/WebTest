# Le montage : narration, plans, textes, musique, bruitages → un calendrier unique (film.json) qui sert à tout le reste
import json,hashlib,sys,os
W=os.path.dirname(os.path.abspath(__file__)); D=json.load(open(W+'/durees.json')); sys.path.insert(0,W)
from textes import T as TX
VX={k:(v,p,t) for k,v,p,t in TX}
plans=[];voix=[];textes=[];sons=[];musiques=[];chapitres=[];t=0.;V0=0.
def s(d):
    global t; t+=d
def p(ty,off=0.,x=.9,ancre=None,**k): plans.append(dict(debut=round((t if ancre is None else ancre)+off,3),x=x,type=ty,k=k))
def v(cle,apres=.55):
    # pose une phrase ; les plans et textes qui suivent peuvent se caler dessus avec pv() et tv()
    global t,V0; V0=t; voix.append(dict(cle=cle,t=round(t,3),d=D[cle])); t+=D[cle]+apres
def pv(off,ty,x=.9,**k): p(ty,off=off,x=x,ancre=V0,**k)
def tx(off,d,genre,txt,**k): textes.append(dict(debut=round(t+off,3),d=d,genre=genre,texte=txt,**k))
def tv(off,d,genre,txt,**k): textes.append(dict(debut=round(V0+off,3),d=d,genre=genre,texte=txt,**k))
def fx(nom,off=0.,gain=0.,v0=False,**k): sons.append(dict(nom=nom,t=round((V0 if v0 else t)+off,3),gain=gain,**k))
def mus(f,off=0.,de=0.,gain=0.,entree=1.5,v0=False,**k): musiques.append(dict(f=f,t=round((V0 if v0 else t)+off,3),de=de,gain=gain,entree=entree,**k))
def ch(num,titre,off=.9,d=4.2): chapitres.append(dict(t=round(t,3),num=num,titre=titre)); tx(off,d,'chapitre',titre,num=num)
tab=lambda off,k,a,b,x=.9,**q: p('tableau',off=off,x=x,k=k,a=a,b=b,**q)
tbv=lambda off,k,a,b,x=.9,**q: pv(off,'tableau',x=x,k=k,a=a,b=b,**q)
ar=lambda off,f,deb,x=.5,**q: p('archive',off=off,x=x,film=f,debut=deb,**q)
arv=lambda off,f,deb,x=.5,**q: pv(off,'archive',x=x,film=f,debut=deb,**q)
AR=dict(rogne=(.13,.02,.87,.98)); AMM=dict(rogne=(.03,.03,.97,.95)); PA=dict(rogne=(.03,.04,.97,.96))
MO=[(0,(1.6,40.9,2350),(1.7,46.5,0)),(1,(2.2,40.3,2700),(2.0,46.75,0))]
# ═══ OUVERTURE ═══
chapitres.append(dict(t=0.,num='',titre='Ouverture')); p('noir',x=0)
mus('the_great_sea',off=.6,de=0,gain=-3,entree=2.5)
tx(1.2,4.2,'carton','d’après le\nLivret du citoyen 2026'); fx('grave',5.2,-6); s(5.4)
p('globe',x=.6,a=(-46,30,3.5,-.10,0),b=(-8,44,2.25,-.04,0),sol=((78,4),(74,10)),noirdebut=3.,expo=.98); s(2.6)
v('o1',.9)
tbv(4.9,'louis14_rhin',(.64,.58,.50),(.68,.60,.36),x=1.1,look='dore',expo=.98); v('o2',1.5)
tbv(2.15,'liberte',(.58,.25,.80),(.60,.22,.60),x=.5,look='sang',part='braises',trem=.5); arv(4.55,'arras.mp4',216,x=.5,vit=.62,look='nbchaud',cy=.42,**AR); fx('canon',4.55,-9,v0=True)
p('relief',off=-.5,x=1.0,nom='soir',chemin=[(0,(9.7,44.1,54),(6.5,46.2,0)),(1,(8.5,44.65,43),(6.0,46.5,0))],nuages=.40,brume=.00030,fov=(38,41)); v('o3',.5)
tx(.2,6.2,'titre','FRANCE',sous='une terre, une histoire'); fx('grave',.1,-3); s(6.6)
# ═══ I. UNE TERRE ═══
p('relief',x=1.4,nom='soir',ciel='zenith',look='alpes',chemin=MO,nuages=0.,brume=.000004,fov=(56,56),expo=.80,vig=.55,dessins=[('cotes',3.6,7.2,(.55,.85,1.),.8),('lieu','MANCHE',-2.4,49.95,7.9,14.5,46,'i',0),('lieu','MER DU NORD',2.7,51.72,9.2,14.5,46,'i',0),('lieu','OCÉAN ATLANTIQUE',-7.2,46.2,10.4,14.5,46,'i',0),('lieu','MÉDITERRANÉE',4.7,42.15,11.5,14.5,46,'i',0)])
fx('mer',-.4,-13,d=16); ch('I','Une terre',.6,3.4); s(4.1)
v('g1',1.1); tv(1.4,4.6,'donnee','5 500 km',sous='de côtes')
p('relief',off=-.5,x=1.,nom='soir',chemin=[(0,(2.0,41.75,23),(.7,42.95,0)),(1,(1.0,41.75,19),(-.3,43.1,0))],nuages=.36,brume=.00034,fov=(40,38),expo=.62,dessins=[('lieu','PYRÉNÉES',.35,42.72,2.,6.,46,'t',-74)]); v('g2',1.5)
pv(4.3,'relief',x=.9,nom='soir',chemin=[(0,(8.9,44.5,33),(6.4,45.9,0)),(1,(8.2,44.9,29),(6.2,46.3,0))],nuages=.38,brume=.00032,fov=(38,38),expo=.62,dessins=[('lieu','ALPES',6.75,45.35,1.1,4.9,46,'t',-84)]); fx('vent',-.5,-15,d=18,v0=True)
p('relief',off=-.5,x=1.1,nom='mb',ciel='aube',chemin=[(0,(6.50,45.66,5.6),(6.865,45.833,3.9)),(1,(6.62,45.68,5.1),(6.865,45.833,4.15))],nuages=.0,brume=.00010,fov=(44,37),look='alpes',expo=.25,contraste=1.15,dessins=[('lieu','MONT-BLANC',6.865,45.833,3.3,9.3,46,'t',-100)]); v('g3',1.6); tv(2.5,5.4,'donnee','4 810 m',sous='le plus haut sommet de France et d’Europe')
B=(.35,.72,1.)
p('relief',off=-.5,x=1.1,nom='soir',ciel='zenith',look='alpes',chemin=[(0,(1.2,41.4,1850),(1.3,46.8,0)),(.45,(1.6,40.9,1950),(1.6,46.3,0)),(1,(3.4,41.0,2000),(3.4,46.5,0))],nuages=.0,brume=.000006,fov=(56,56),expo=.80,vig=.5,dessins=[('fleuve','loire',2.6,6.0,B),('lieu','LA LOIRE',-0.3,46.6,3.6,8.2,46,'i',0),('fleuve','seine',6.1,8.8,B),('lieu','LA SEINE',5.4,48.85,6.7,11.2,46,'i',0),('fleuve','garonne',9.1,12.2,B),('lieu','LA GARONNE',2.5,44.4,9.7,15.6,46,'i',0),('fleuve','rhone',13.2,15.4,B),('lieu','LE RHÔNE',6.9,44.1,13.8,19.4,46,'i',0),('fleuve','rhin',15.9,18.2,B),('lieu','LE RHIN',9.7,48.75,16.3,20.2,46,'i',0),('lieu','Lyon',4.84,45.76,14.6,19.4,32,'t',-34),('lieu','Paris',2.35,48.86,7.3,12.4,32,'t',-34),('lieu','Toulouse',1.44,43.6,10.9,15.6,32,'t',-34),('lieu','Bordeaux',-.58,44.84,12.4,16.6,32,'t',-34)]); v('g4',1.7)
p('relief',off=-.5,x=1.1,nom='soir',ciel='zenith',look='alpes',chemin=[(0,(2.8,40.3,2720),(2.9,46.75,0)),(1,(3.0,40.7,2600),(3.1,46.8,0))],nuages=.0,brume=.000004,fov=(56,56),expo=.80,vig=.5,dessins=[('frontieres',.4,2.8,(1.,.74,.36),.95)]+[('lieu',n,lo,la,.9+.24*i,6.2,31,'t',0) for i,(n,lo,la) in enumerate((('BELGIQUE',5.0,51.0),('LUXEMBOURG',8.5,50.05),('ALLEMAGNE',10.6,48.75),('SUISSE',8.3,46.95),('ITALIE',9.3,45.0),('MONACO',8.5,43.45),('ANDORRE',2.0,41.85),('ESPAGNE',-3.2,42.1)))]); s(2.4); v('g5',4.6)
OM=[('Saint-Pierre-et-Miquelon',-56.3,46.9,1.3,3.3,26,-6),('Saint-Martin',-63.05,18.07,1.9,4.1,-26,-26),('Saint-Barthélemy',-62.83,17.9,2.05,4.1,26,-22),('Guadeloupe',-61.55,16.25,2.2,4.1,26,8),('Martinique',-61.02,14.64,2.35,4.1,26,38),('Guyane',-53.1,4.0,2.5,4.2,26,10),('Polynésie française',-149.4,-17.6,4.5,6.4,26,4),('Wallis-et-Futuna',-176.2,-13.3,5.2,7.3,26,-12),('Nouvelle-Calédonie',165.6,-21.3,5.8,7.7,26,10),('La Réunion',55.5,-21.1,8.3,11.4,26,8),('Mayotte',45.15,-12.8,8.5,11.4,-26,-10),('Terres australes et\nantarctiques françaises',69.3,-49.3,8.8,11.4,26,10)]
pv(2.35,'globe',x=1.,a=(0,20,2.5,0,0),b=(0,20,2.5,0,0),suit=28,chemin=[(0,6,42,2.1),(2.2,-58,24,2.45),(3.3,-60,18,2.45),(5.0,-158,-14,2.5),(6.3,-184,-14,2.5),(8.7,-303,-26,2.5),(12,-310,-24,2.35)],points=OM,expo=.85); fx('souffle',2.2,-10,v0=True)
# ═══ II. LES ORIGINES ═══
p('noir',x=1.2); ch('II','Les origines',.7,3.6); mus('shadows_and_dust',off=-.3,de=6,gain=-2,entree=3); fx('goutte',1.2,-9); fx('goutte',3.0,-12); s(2.6)
p('grotte',x=2.2); fx('feu',0,-13,d=17); s(2.2)
v('a1',.9); v('a2',2.4); tv(.6,5.6,'donnee','Lascaux',sous='entre 18 000 et 15 000 ans avant Jésus-Christ')
tab(-.9,'raisins',(.40,.50,.60),(.46,.47,.50),x=1.4,look='cire',rel=.42,lueur=.03); v('a3',1.7)
tbv(3.2,'vendange_sevres',(.36,.70,.52),(.44,.66,.66),x=1.2,look='dore')
# ═══ III. LE ROYAUME ═══
p('relief',x=1.4,nom='matin',ciel='aube',chemin=[(0,(4.9,44.35,20),(6.75,45.35,2)),(1,(5.15,44.5,17.5),(6.9,45.45,2))],nuages=.78,zn=17,brume=.00050,fov=(40,38),expo=.50); mus('passage_of_time',off=-.4,de=62,gain=-2,entree=2.5); ch('III','Le royaume',.5,3.5); s(4.2)
v('m1',1.0); tv(0,3.6,'date','476'); fx('grave',0,-8,v0=True)
tab(-.5,'clovis',(.50,.42,.98),(.50,.42,.66),x=1.,look='dore',rel=.30,lueur=.03); v('m2',.9); fx('cloche',.2,-15,v0=True)
tbv(4.5,'clovis',(.36,.47,.66),(.60,.41,.62),look='dore',rel=.30,lueur=.03)
tab(-.4,'michel_a',(.50,.36,.98),(.54,.30,.76),x=1.1,look='terre',expo=.92,rel=.40,coul=(.6,.55,.45),bru=.10); v('m3',.9); fx('mer',-.2,-17,d=8,v0=True); tv(4.4,3.0,'lieu','Mont-Saint-Michel'); tv(7.9,2.9,'lieu','Avignon, palais des Papes')
tbv(7.5,'avignon_a',(.34,.52,.94),(.38,.46,.76),look='terre',expo=.86,rel=.40)
tab(-.5,'jeanne4',(.30,.50,.58),(.68,.52,.54),x=.7,look='sang',expo=.80,part='cendres',rel=.30,trem=.7); v('m4',.8); fx('bataille',-.3,-13,d=7,v0=True)
tab(-.5,'jeanne',(.54,.44,.96),(.65,.34,.50),x=1.1,look='froid',rel=.40); v('m5',1.2); tv(2.9,2.6,'lieu','Jeanne d’Arc')
p('archive',off=-.5,x=.6,film='melies.mp4',debut=371,rogne=(.17,.03,.83,.97),look='cire',cy=.55); v('m6',2.8); fx('bataille',-.6,-16,d=4,v0=True)
tbv(2.0,'jeanne6',(.58,.46,.86),(.66,.42,.54),x=.8,look='froid',rel=.3); pv(4.75,'archive',x=.8,film='melies.mp4',debut=563,rogne=(.17,.03,.83,.97),look='sang',cy=.45,part='braises'); fx('feu',4.6,-11,v0=True,d=7); tv(5.2,2.6,'date','1431',petit=1)
pv(7.5,'tableau',x=1.2,k='jeanne',a=(.66,.33,.38),b=(.665,.32,.28),look='nuit',rel=.3,part='braises')
# ═══ IV. LE TEMPS DES ROIS ═══
tab(0,'reims_lepere',(.50,.80,.96),(.50,.24,.92),x=1.4,look='gravure',expo=.86,rel=.45,dy=.02); mus('victor_lux',off=-.5,de=0,gain=-3.5,entree=2); ch('IV','Le temps des rois',.5,3.6); fx('cloche',.3,-12); s(4.3)
v('r1',.9)
tbv(2.3,'jeanne5',(.66,.42,.64),(.40,.42,.56),look='dore',rel=.28,expo=.80); tbv(4.9,'louis14_cheval',(.50,.22,1.),(.42,.19,.70),look='dore',rel=.4); 
tab(-.5,'guise',(.34,.62,.66),(.70,.66,.62),x=.8,look='nuit',rel=.35,expo=1.45,lueur=.05); v('r2',1.4); fx('grave',0,-10,v0=True)
tbv(2.5,'tempete',(.62,.58,.72),(.66,.55,.60),x=.7,look='froid',part='braises',lueur=.03); tbv(4.95,'henri4_paris',(.50,.50,.96),(.44,.44,.58),x=1.,look='dore',rel=.38); tv(5.7,4.6,'date','1598',sous='édit de Nantes',petit=1)
tab(-.5,'louis14_rhin',(.60,.58,.66),(.68,.60,.38),x=.8,look='dore',rel=.4); v('r3',.6); tv(0,2.9,'date','1643',petit=1)
tbv(3.9,'glaces',(.50,.55,.96),(.50,.56,.66),x=.8,look='dore',rel=.55,dz=(0,.16),expo=.90); tbv(6.2,'versailles_chantier',(.50,.52,.98),(.58,.56,.78),x=.7,look='dore')
tab(-.5,'louis14moliere',(.50,.52,.92),(.52,.50,.66),x=.8,look='dore',rel=.35,lueur=.03); v('r4',1.7)
tab(-.4,'negrier',(.76,.84,.38),(.50,.60,.98),x=1.3,look='nuit',rel=.32,part=None,expo=1.15); mus('echoes',off=-.8,de=8,gain=-3,entree=2.5,v0=False); v('r5',2.6); fx('mer',-.8,-11,d=12,v0=True); fx('chaines',5.0,-15,v0=True); tv(1.3,5.9,'donnee','1 200 000',sous='Africains déportés vers les colonies')
p('bougie',off=-.6,x=1.4); mus('clarion',off=-.6,de=0,gain=-3,entree=3); s(.4); v('r6',.5)
for i,n in enumerate(('Rousseau','Voltaire','Diderot','Montesquieu')): tv((1.85,2.75,3.6,4.4)[i],6.5-(1.85,2.75,3.6,4.4)[i],'nom',n,x=(.17,.34,.66,.83)[i])
tbv(6.0,'voltaire_l',(.50,.45,1.),(.52,.44,.84),x=1.1,look='cire',rel=.4,lueur=.05); tbv(8.95,'rousseau',(.50,.34,1.),(.56,.33,.82),x=.8,look='cire',rel=.4,lueur=.05); tbv(10.65,'diderot',(.50,.42,.96),(.46,.39,.78),x=.8,look='cire',rel=.35,lueur=.05)
v('r7',1.6)
# ═══ V. LA RÉVOLUTION ═══
p('noir',x=1.0); mus('uprising',off=-.2,de=72,gain=-2.5,entree=2.5); ch('V','La Révolution',.6,3.3); fx('tambour',1.5,-9,d=9); s(4.2)
v('v1',.9); tv(1.3,3.2,'date','14 juillet 1789'); fx('canon',1.35,-3,v0=True)
tab(-.35,'bastille',(.50,.60,.96),(.44,.62,.68),x=.35,look='gravure',part='braises',rel=.42,trem=.9); v('v2',1.3); fx('bataille',-.2,-10,d=11,v0=True); fx('feu',0,-13,d=10,v0=True)
tbv(2.5,'bastille',(.58,.36,.60),(.82,.46,.48),x=.5,look='gravure',part='braises',rel=.42,trem=.7); tbv(4.75,'bastille',(.28,.74,.42),(.62,.74,.44),x=.5,look='gravure',part='braises',rel=.45,trem=1.); tbv(7.2,'liberte',(.54,.34,.98),(.59,.24,.66),x=.8,look='dore',part='braises',rel=.4); fx('canon',4.8,-6,v0=True)
tab(-.5,'jeudepaume',(.50,.60,.96),(.50,.58,.62),x=1.,look='cire',rel=.35,expo=.52); s(.5); v('v3',2.9); tv(-.2,5.0,'citation','« Les hommes naissent et demeurent\nlibres et égaux en droits. »',sous='Déclaration des droits de l’homme et du citoyen, article premier')
tab(-.4,'fontaine10a',(.32,.58,.66),(.56,.56,.58),x=.8,look='gravure',expo=.74,rel=.34,part='cendres'); v('v4',4.6); tv(.1,3.4,'date','10 août 1792',petit=1); fx('canon',2.1,-9,v0=True)
tbv(4.15,'valmy',(.44,.54,.98),(.56,.56,.74),x=.8,look='dore',rel=.42,part='cendres'); tv(4.5,2.6,'lieu','Première République'); mus('marseillaise',off=7.4,de=8.2,gain=-7,entree=1.2,v0=True,d=6.9,sortie=1.8,dessus=True)
tab(-.5,'mort_louis16',(.50,.42,.94),(.46,.30,.60),x=.8,look='gravure',expo=.74,rel=.36,part='cendres'); v('v5',2.3); tv(.8,2.9,'date','1793',petit=1); fx('tambour',-.3,-10,d=3.9,v0=True); fx('lame',3.55,-8,v0=True)
tbv(4.0,'marat',(.50,.52,1.),(.36,.50,.68),x=.8,look='nuit',rel=.3,part=None,expo=1.05)
# ═══ VI. L'EMPIRE ═══
tab(0,'trompettes',(.46,.26,1.),(.44,.21,.74),x=1.2,look='sang',rel=.45,expo=1.05); mus('legionnaire_2022_remaster',off=-.4,de=0,gain=-3.5,entree=1.5); ch('VI','L’Empire',.5,3.3); s(4.0)
tab(-.4,'arcole',(.52,.27,.94),(.55,.24,.66),x=.8,look='dore',rel=.42); v('e1',.5); tv(0,2.9,'date','1799',petit=1)
tbv(3.95,'alpes_david',(.50,.25,1.),(.58,.22,.78),x=.5,look='froid',part='neige',rel=.45)
tab(-.35,'sacre',(.50,.68,.36),(.50,.56,.97),x=.6,look='dore',rel=.38,dz=(.06,0)); v('e2',2.6); fx('cloche',.1,-10,v0=True)
tab(-.5,'napo_etude',(.50,.22,1.),(.50,.19,.72),x=.9,look='dore',rel=.38); v('e3',1.5)
for i,(o,n) in enumerate(((.1,'le Code civil'),(2.2,'la Banque de France'),(4.5,'les préfets'))): tv(o,6.3-o,'liste',n,rang=i)
tbv(6.1,'napoleon_trone',(.50,.27,1.),(.50,.21,.68),x=.8,look='dore',rel=.38); tbv(8.9,'napoleon_trone',(.50,.195,.44),(.50,.19,.34),x=.5,look='nuit',rel=.3,part=None,expo=1.1); tbv(10.6,'negrier',(.80,.86,.34),(.72,.84,.40),x=.6,look='nuit',part=None,expo=1.1)
tab(-.5,'friedland_met',(.62,.54,.66),(.40,.46,.62),x=.6,look='dore',rel=.42,trem=.8); v('e4',3.0); fx('bataille',-.4,-10,d=6,v0=True); fx('chevaux',-.3,-11,d=5,v0=True)
tbv(2.7,'campagne1814',(.60,.48,.94),(.64,.46,.62),x=.8,look='froid',part='neige',rel=.40); fx('vent',2.5,-12,d=9,v0=True); tbv(4.9,'raffet',(.50,.52,.94),(.54,.44,.62),x=.8,look='gravure',part='cendres',rel=.4,expo=.95); tv(5.0,2.7,'date','1815',sous='Waterloo',petit=1); tbv(7.6,'dernier_grenadier',(.52,.44,1.),(.58,.36,.70),x=1.,look='sang',part='cendres',rel=.42)
# ═══ VII. LE SIÈCLE DES RÉVOLUTIONS ═══
tab(0,'versailles',(.50,.56,.98),(.50,.50,.72),x=1.4,look='froid',rel=.4); mus('hunted',off=-.3,de=0,gain=-3.5,entree=2); ch('VII','Le siècle des révolutions',.4,3.3); s(3.9); v('s1',.8)
tbv(1.9,'juillet1830',(.42,.44,.84),(.77,.42,.46),x=.9,look='cire',expo=.9,rel=.3)
tab(-.45,'liberte',(.52,.36,.98),(.60,.21,.56),x=.5,look='sang',part='braises',rel=.42,trem=.7); v('s2',1.5); tv(0,2.9,'date','1830',petit=1); fx('bataille',-.3,-11,d=5,v0=True); fx('canon',-.1,-7,v0=True)
tab(-.45,'barricade1848',(.50,.42,.98),(.46,.32,.60),x=.5,look='sang',part='braises',rel=.42,trem=.5); v('s3',1.0); tv(0,2.9,'date','1848',petit=1); tv(3.0,3.2,'lieu','Deuxième République')
mus('inflection',off=-1.2,de=4,gain=-3,entree=3)
tab(-.5,'barricade1848',(.66,.44,.52),(.82,.42,.44),x=.8,look='dore',part='cendres',rel=.42); v('s4',1.5); tv(.5,2.9,'donnee','1848',sous='suffrage universel masculin'); tbv(3.1,'madeleine',(.50,.245,.88),(.44,.255,.66),x=1.2,look='dore',rel=.36); tv(4.6,4.0,'donnee','Abolition de l’esclavage',sous='décret rédigé par Victor Schoelcher, 1848')
tab(-.5,'hugo_l',(.42,.37,.98),(.45,.34,.76),x=.9,look='nbchaud',rel=0.); v('s5',.9); tv(.1,3.4,'lieu','Victor Hugo')
tab(-.5,'napoleon3',(.50,.25,1.),(.49,.23,.68),x=.9,look='dore',rel=.38); v('s6',1.8); tv(1.5,2.5,'lieu','Napoléon III'); tbv(3.9,'siege1870',(.50,.44,.98),(.52,.36,.62),x=.7,look='sang',part='neige',rel=.42,trem=.6); tv(4.4,2.9,'date','1870',petit=1); fx('bataille',3.8,-11,d=4.6,v0=True); fx('canon',4.0,-7,v0=True)
arv(8.1,'paris_b.mp4',232,x=.8,look='nbchaud',cy=.40,vit=.7,**PA); tv(8.9,2.9,'lieu','La République')
# ═══ VIII. LA RÉPUBLIQUE ═══
tab(0,'ecole',(.48,.44,.98),(.49,.41,.84),x=1.3,look='dore',rel=.42); mus('freedom',off=-.5,de=14,gain=-2.5,entree=2.5); ch('VIII','La République',.4,3.5); s(4.1)
v('p1',1.2); tv(.1,5.5,'liste','l’école gratuite, laïque et obligatoire',rang=0); tv(5.9,6.0,'liste','la liberté de la presse',rang=1); tv(7.9,4.0,'liste','les syndicats et les associations',rang=2)
tbv(3.3,'ecolieres',(.46,.38,.84),(.40,.32,.62),x=.9,look='gravure',rel=.3,part=None); tbv(5.7,'ruehavre',(.52,.68,1.),(.56,.57,.90),x=.9,look='dore',rel=.5); tbv(8.9,'chateau_seine',(.44,.66,.80),(.56,.62,.70),x=.9,look='dore',rel=.5)
tab(-.5,'tour1889',(.50,.68,.96),(.50,.20,.96),x=.9,look='nbchaud',rel=.45,dy=.02); v('p2',1.9); tv(0,3.1,'date','1889',petit=1); tbv(3.2,'expo',(.50,.42,.96),(.36,.38,.68),x=.9,look='terre',expo=.90,rel=.4)
tab(-.5,'curie_a',(.46,.19,.92),(.46,.165,.68),x=.9,look='nbfroid',rel=0.); v('p3',1.3); tv(1.9,3.4,'lieu','Marie Curie')
tab(-.5,'notredame_v',(.48,.46,.98),(.48,.36,.76),x=1.,look='dore',rel=.42); v('p4',2.2); tv(.4,4.3,'date','9 décembre 1905',petit=1); fx('cloche',.2,-14,v0=True); tv(5.0,2.9,'lieu','La laïcité')
# ═══ IX. LA GRANDE GUERRE ═══
ar(0,'lumiere.mp4',60.6,x=1.4,deint=1,rogne=(.02,.03,.98,.97),look='nbchaud',cy=.44); fx('projecteur',0,-17,d=7.2); fx('mer',0,-17,d=7); ch('IX','La Grande Guerre',.5,3.2); mus('desperation',off=-.4,de=0,gain=-5,entree=3,d=8.0,sortie=.1); s(4.0)
v('w1',1.3); tv(0,2.5,'lieu','Juillet 1914')
ar(0,'arras.mp4',117,x=0,look='nb',vit=.8,cy=.55,trem=1,**AR); fx('canon',0,2); fx('canon',1.5,-4); fx('canon',3.3,-3); fx('guerre',0,-8,d=16); s(.7); mus('desperation',off=-.7,de=54,gain=-2,entree=.05)
v('w2',2.6); arv(1.2,'arras.mp4',216.3,x=.25,look='nbchaud',vit=.7,cy=.40,**AR); arv(4.1,'arras.mp4',437.5,x=.25,look='nb',vit=.8,cy=.46,**AR); s(2.3)
ar(-.2,'arras.mp4',264.5,x=.6,look='nbfroid',vit=.6,cy=.5,**AR); v('w3',3.6); tv(0,2.3,'donnee','10 000 000',sous='de morts'); tv(2.3,4.4,'donnee','1 450 000',sous='pour la France'); arv(3.2,'arras.mp4',571,x=.8,look='nbfroid',vit=.6,cy=.55,**AR)
p('noir',off=-1.1,x=1.4); s(.9); fx('cloche',-.4,-8); mus('i_walk_with_ghosts',off=-.9,de=30,gain=-3,entree=3.5)
ar(-.2,'armistice.mp4',228,x=1.4,look='nbchaud',vit=.75,cy=.40,auto=1,gamma=1.25,rogne=(.02,.02,.98,.95)); v('w4',3.4); tv(0,3.2,'date','11 novembre 1918',petit=1); arv(3.0,'armistice.mp4',364.6,x=.5,look='nbchaud',vit=.8,cy=.42,auto=1,gamma=1.25,rogne=(.02,.02,.98,.95)); fx('foule',-.3,-17,d=8,v0=True)
# ═══ X. LA NUIT, PUIS L'AUBE ═══
p('noir',off=-.3,x=1.3); mus('decoherence',off=-.8,de=18,gain=-2.5,entree=3,d=31,sortie=4); ch('X','La nuit, puis l’aube',.5,3.3); s(3.5)
ar(-.2,'seg/div1545.mp4',0,x=.9,rogne=(.04,.04,.96,.96),look='nbfroid',vit=.8); fx('avions',-.4,-9,d=6); v('n1',1.0)
arv(3.0,'seg/div1480.mp4',4.2,x=.3,rogne=(.04,.04,.96,.96),look='nbfroid',vit=.85); fx('guerre',3.0,-11,d=4.5,v0=True); arv(5.4,'seg/div1480.mp4',7.9,x=.3,rogne=(.04,.04,.96,.96),look='nbfroid',vit=.85); arv(7.5,'seg/div2005.mp4',5.1,x=.5,rogne=(.04,.04,.96,.96),look='nbfroid',vit=.75); tv(7.5,2.9,'date','1940',petit=1)
tab(-.45,'petain_l',(.44,.32,.98),(.46,.30,.78),x=.9,look='nbfroid',rel=0.,part=None,expo=.82); v('n2',1.0); tv(.2,3.9,'lieu','Vichy, le régime de Pétain')
arv(4.55,'seg/div2105.mp4',5.3,x=.9,rogne=(.04,.04,.96,.96),look='nbfroid',vit=.6,expo=.75); pv(7.3,'noir',x=1.6)
p('bougie',off=-.6,x=2.); v('n3',5.4)
p('relief',off=-1.0,x=1.8,nom='nuit',ciel='nuit',look='villes',chemin=[(0,(-1.9,52.6,64),(1.2,49.6,0)),(1,(-1.2,52.1,56),(1.9,48.9,0))],nuages=.0,brume=.00012,fov=(44,44),expo=1.5,contraste=1.15,derive=.6,dessins=[('ondes',-.12,51.5,1.7),('lieu','Londres',-.12,51.5,1.8,7.,32,'t',-40)]); mus('light_in_dark_places',off=-1.4,de=0,gain=-1.5,entree=3.5); fx('radio',-.2,-13,d=7); s(1.0); v('n4',1.0); tv(.7,3.6,'date','18 juin 1940',petit=1)
arv(5.0,'paris_d.mp4',52.8,x=1.,look='nb',vit=.7,cy=.36,**PA); tv(6.5,2.4,'lieu','Charles de Gaulle')
p('relief',off=-.5,x=1.1,nom='nuit',ciel='nuit',look='villes',chemin=[(0,(2.2,41.6,1250),(2.3,46.6,0)),(1,(2.6,42.3,1100),(2.5,46.8,0))],nuages=.0,brume=.000005,fov=(54,54),expo=1.5,contraste=1.15,vig=.5,dessins=[('reseau',.4,7.)]); v('n5',1.2); tv(2.7,4.2,'lieu','Jean Moulin')
tbv(7.1,'baker',(.52,.27,.98),(.54,.25,.74),x=.9,look='nbchaud',rel=0.); tv(7.5,3.6,'lieu','Joséphine Baker')
ar(-.5,'dday.mpeg',341.5,x=.9,look='nbfroid',cy=.62,vit=.8,**AMM); mus('titan',off=-.9,de=58,gain=-3,entree=2); fx('mer',-.4,-12,d=5); s(.3); v('n6',.9); tv(0,2.8,'date','6 juin 1944')
ar(-.3,'dday.mpeg',401,x=.3,look='nbfroid',cy=.45,vit=.8,**AMM); fx('avions',-.4,-9,d=4); s(1.5); ar(0,'dday.mpeg',508.5,x=.3,look='nbfroid',cy=.62,vit=.75,**AMM); fx('guerre',-.1,-7,d=13); fx('canon',1.0,-4); fx('canon',5.2,-3); v('n7',.6)
ar(1.0,'dday.mpeg',513.4,x=.3,look='nbfroid',cy=.55,vit=.75,**AMM); ar(3.2,'dday.mpeg',527.4,x=.3,look='nbfroid',cy=.60,vit=.75,**AMM); ar(5.6,'dday.mpeg',445,x=.4,look='nbfroid',cy=.50,vit=.9,**AMM); s(7.9)
ar(0,'paris_d.mp4',69.3,x=.6,look='nbchaud',cy=.55,vit=.9,**PA); mus('marseillaise',off=-.3,de=8.2,gain=-4,entree=1.,d=14,sortie=2.5,dessus=True); fx('cloches',-.2,-9,d=12); fx('foule',0,-11,d=20); v('n8',1.6); tv(0,3.0,'date','25 août 1944')
ar(-.5,'paris_dg.mp4',317,x=.4,look='nbchaud',cy=.42,vit=.9,**PA); ar(2.0,'paris_dg.mp4',267.4,x=.4,look='nbchaud',cy=.45,vit=.8,niveaux=(.02,.72),**PA); s(4.3)
ar(-.3,'paris_b.mp4',263,x=.5,look='nbchaud',cy=.40,vit=.8,**PA); v('n9',3.4); tv(0,3.5,'date','8 mai 1945',petit=1); arv(4.0,'paris_dg.mp4',243,x=.5,look='nbchaud',cy=.50,vit=.7,**PA); tv(4.4,5.6,'donnee','1945',sous='pour la première fois, les femmes votent')
# ═══ XI. UN MONDE NOUVEAU ═══
C6=[(2.35,48.86),(7.1,50.73),(12.5,41.9),(4.35,50.85),(4.9,52.37),(6.13,49.61)]
p('globe',x=1.3,a=(2,45,1.72,.0,0),b=(6,47.5,1.52,.0,0),sol=((-95,8),(-88,10)),expo=1.2,nuit=1.25,liens=[((2.35,48.86),c,4.6+.35*i) for i,c in enumerate(C6[1:])]); mus('clarion',off=-.6,de=58,gain=-2.5,entree=2.5); ch('XI','Un monde nouveau',.4,3.4); s(4.0); v('c1',1.2); tv(2.1,4.0,'date','9 mai 1950',petit=1)
p('globe',off=-.5,x=1.1,a=(0,20,2.3,0,0),b=(0,20,2.3,0,0),suit=34,chemin=[(0,40,24,2.2),(2.7,104,16,1.95),(4.0,104,16,1.9),(5.4,40,26,2.0)],points=[('INDOCHINE',105.8,16.5,1.7,4.1,28,0,44),],expo=.85); v('c2',1.5); arv(4.3,'seg/algerie.mp4',7.5,x=.8,rogne=(.04,.04,.96,.96),look='nb',cy=.5); tv(4.9,2.9,'lieu','Algérie')
ar(-.5,'seg/rep5.mp4',26,x=.7,rogne=(.04,.04,.96,.96),look='nb',cy=.42); v('c3',1.1); tv(0,3.0,'date','1958',petit=1); arv(3.0,'seg/rep5.mp4',44,x=.6,rogne=(.04,.04,.96,.96),look='nb',cy=.40); tv(5.5,3.6,'lieu','Cinquième République')
p('foule',off=-.5,x=.9); v('c4',1.3); tv(0,3.2,'date','Mai 1968'); fx('foule',-.5,-9,d=9,v0=True)
tab(-.5,'giscard',(.47,.36,.92),(.45,.31,.70),x=1.,look='neutre',rel=0.,part=None); v('c5',2.8)
for i,(o,n,a) in enumerate(((2.2,'la majorité à 18 ans','1974'),(4.9,'la loi Veil','1975'),(6.7,'l’abolition de la peine de mort','1981'),(9.4,'le mariage pour tous','2013'))): tv(o,13.2-o,'droit',n,rang=i,an=a)
tbv(4.7,'veil_l',(.31,.50,.98),(.33,.49,.86),x=.9,look='neutre',rel=0.,part=None); pv(6.9,'relief',x=1.4,nom='matin',ciel='aube',chemin=[(0,(4.5,42.55,27),(6.5,44.0,0)),(1,(4.9,42.7,24),(6.7,44.1,0))],nuages=.34,brume=.00034,fov=(40,40),expo=.60)
# ═══ ÉPILOGUE ═══
p('relief',x=1.3,nom='soir',chemin=[(0,(-6.4,47.0,60),(-2.0,48.4,0)),(1,(-5.4,47.3,52),(-1.4,48.5,0))],nuages=.33,brume=.00026,fov=(40,40),expo=.62); chapitres.append(dict(t=round(t,3),num='',titre='Épilogue')); mus('shoulders_of_giants',off=-.8,de=262,gain=-2.5,entree=3.5); s(2.4)
v('f1',1.0); tbv(1.55,'louis14_cheval',(.42,.19,.80),(.40,.18,.70),x=.3,look='dore',rel=.4); tbv(2.35,'liberte',(.60,.20,.60),(.60,.19,.52),x=.3,look='sang',part='braises',rel=.4); arv(3.4,'paris_b.mp4',235,x=.3,look='nbchaud',cy=.40,vit=.7,**PA); pv(5.0,'bougie',x=.5)
pv(6.0,'relief',x=1.2,nom='nuit',ciel='nuit',look='villes',chemin=[(0,(2.3,46.0,420),(2.35,48.4,0)),(.45,(2.4,42.6,900),(2.4,47.0,0)),(1,(2.5,41.4,1350),(2.4,46.6,0))],nuages=.0,brume=.000006,fov=(54,54),expo=1.5,contraste=1.12,vig=.45,derive=.5); v('f2',1.4); tv(1.4,5.0,'donnee','68 600 000',sous='habitants, en métropole et outre-mer')
v('f3',2.2); tv(1.5,6.4,'devise','Liberté',rang=0); tv(3.2,4.7,'devise','Égalité',rang=1); tv(4.95,2.95,'devise','Fraternité',rang=2)
p('globe',off=-.7,x=1.8,a=(8,44,1.9,.10,0),b=(-14,36,3.3,.02,0),sol=((70,6),(52,10)),expo=1.0); s(1.2); v('f4',3.4); fx('grave',-.6,-4); 
p('noir',x=2.2); tx(1.6,3.8,'carton','FIN',grand=1); s(6.6)
# ═══ GÉNÉRIQUE ═══
chapitres.append(dict(t=round(t,3),num='',titre='Générique')); mus('where_stars_fall',off=-1.5,de=206,gain=-3,entree=2.5); generique=dict(debut=round(t,3),d=66.); s(69.)
fin=round(t,3)
# ─── mise en forme ───
plans.sort(key=lambda q:q['debut'])
for a,b in zip(plans,plans[1:]+[dict(debut=fin,x=0)]): a['fin']=round(b['debut']+b['x'],3); a['d']=round(a['fin']-a['debut'],3)
for i,q in enumerate(plans): q['n']=i; q['id']=f"{q['type']}_"+hashlib.md5(json.dumps([q['type'],q['k'],q['d']],sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:10]
for m,n in zip(musiques,musiques[1:]+[None]): pass
if __name__=='__main__':
    json.dump(dict(fin=fin,plans=plans,voix=[{**q,'qui':VX[q['cle']][0],'pages':VX[q['cle']][1],'texte':VX[q['cle']][2]} for q in voix],textes=textes,sons=sons,musiques=musiques,chapitres=chapitres,generique=generique),open(W+'/film.json','w'),ensure_ascii=False,indent=0)
    from collections import Counter; c=Counter()
    for q in plans: c[q['type']]+=q['d']
    print('durée',round(fin/60,2),'min ;',len(plans),'plans ;',{k:round(z) for k,z in c.items()}); m=[q for q in plans if q['d']<.9]; print('courts',[(q['n'],q['d'],q['k'].get('k')) for q in m]); print([(round(q['t']),q['titre']) for q in chapitres]); print('manquantes',set(VX)-{q['cle'] for q in voix})
