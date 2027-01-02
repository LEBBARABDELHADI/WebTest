# Crédits du second film : générique de fin (generique.json) et page du site (credits-film2.json)
import json,glob,re
S='/tmp/claude-0/s/548948674965/scratchpad/film/'
src=open(S+'credits.py').read(); i=src.index('O=dict('); j=src.index('SRC={'); ns={}; exec(src[i:j],ns); O=ns['O']
D={}
for f in sorted(glob.glob(S+'images/credits*.json')): D.update(json.load(open(f)))
D['federes']=['http://www.loc.gov/item/2021669277/','','','','Library of Congress']; W=json.load(open('wa_src.json')); W.update(verc=dict(lien='https://commons.wikimedia.org/wiki/File:Lionel_Royer_-_Vercingetorix_Throwing_down_His_Weapons_at_the_feet_of_Julius_Caesar.jpg'),barbares=dict(lien='https://commons.wikimedia.org/wiki/File:Ulpiano_Checa_La_invasi%C3%B3n_de_los_b%C3%A1rbaros.jpg')); F=[json.load(open(f'film_{p}.json')) for p in (1,2)]
base={'voltaire_l':'voltaire','hugo_l':'hugo','petain_l':'petain2','veil_l':'veil_b'}
O.update(
triomphe=('Le Triomphe de la Mort','Pieter Bruegel l’Ancien','1562-1563'),soufflot=('Barricade rue Soufflot, 25 juin 1848','Horace Vernet','1848-1849'),verc=('Vercingétorix jette ses armes aux pieds de Jules César','Lionel Royer','1899'),
pontgard=('Le Pont du Gard','Hubert Robert','1787'),barbares=('L’Invasion des barbares','Ulpiano Checa','1887'),couture=('Les Romains de la décadence','Thomas Couture','1844-1847'),goths=('La Marche des Goths','Arnold Böcklin',''),
tolbiac=('La Bataille de Tolbiac','Ary Scheffer','1837'),clovis_enf=('L’Éducation des enfants de Clovis','Lawrence Alma-Tadema','1861'),fredeg=('Frédégonde au chevet de Prétextat','Lawrence Alma-Tadema',''),
charl_pader=('Charlemagne reçoit la soumission de Widukind à Paderborn','Ary Scheffer','1835'),f_roland=('Charlemagne trouve le corps de Roland à Roncevaux','Jean Fouquet','vers 1460'),f_charl_sac=('Le Couronnement de Charlemagne','Jean Fouquet','vers 1455-1460'),
charl_raph=('Le Couronnement de Charlemagne','Raphaël (atelier)','vers 1514-1517'),outremer=('Les Hôtes d’outre-mer','Nicolas Roerich','1901-1903'),f_capet=('Le Couronnement de Louis le Pieux','Jean Fouquet','vers 1455-1460'),
f_clermont=('La Prédication de la première croisade à Clermont','Jean Fouquet','vers 1455-1460'),constant=('Entrée des croisés à Constantinople','Eugène Delacroix','1840'),f_temple=('La Construction du Temple de Jérusalem','Jean Fouquet','vers 1470'),
nd_luce=('Notre-Dame','Maximilien Luce','1900'),f_phaug=('Le Couronnement de Philippe Auguste','Jean Fouquet','vers 1455-1460'),octobre=('Les Très Riches Heures du duc de Berry : octobre','Frères de Limbourg','vers 1416'),
bouvines=('Philippe Auguste à la bataille de Bouvines','Horace Vernet','1827'),f_louis8=('Le Sacre de Louis VIII et de Blanche de Castille à Reims','Jean Fouquet','vers 1455-1460'),geoles=('Louis IX ouvre les geôles du royaume','Luc-Olivier Merson',''),
f_schapelle=('Le Couronnement de Marie de Brabant à la Sainte-Chapelle','Jean Fouquet','vers 1455-1460'),calais=('Les Bourgeois de Calais','Benjamin West',''),poit56=('La Bataille de Poitiers','Eugène Delacroix','1830'),
f_jean2=('L’Entrée de Jean le Bon à Paris','Jean Fouquet','vers 1455-1460'),janvier=('Les Très Riches Heures du duc de Berry : janvier','Frères de Limbourg','vers 1416'),f_ch5=('L’Arrivée de Charles V à Paris','Jean Fouquet','vers 1460'),
f_guesclin=('La Mort de Bertrand du Guesclin','Jean Fouquet','vers 1455-1460'),ch7=('Charles VII','Jean Fouquet','vers 1445'),chambord=('Le château de Chambord','photochrome','vers 1890'),nancy=('La Bataille de Nancy','Eugène Delacroix','1831'),
f1_titien=('François Ier','Titien','1538-1539'),f1rosso=('François Ier dans l’atelier de Rosso','Jean-Honoré Fragonard',''),leonard=('La Mort de Léonard de Vinci','Jean-Auguste-Dominique Ingres','1818'),
sbarth_m=('Un huguenot, le jour de la Saint-Barthélemy','John Everett Millais','vers 1852'),henri4=('Henri IV recevant l’ambassadeur d’Espagne','Jean-Auguste-Dominique Ingres','1817'),h4_triomphe=('L’Entrée triomphale d’Henri IV à Paris','Pierre Paul Rubens','1627-1630'),
h4_mort=('La Mort d’Henri IV et la Proclamation de la régence','Pierre Paul Rubens','1622-1625'),rich_ch=('Le Cardinal de Richelieu','Philippe de Champaigne','vers 1633-1640'),rich_d=('Richelieu remontant le Rhône','Paul Delaroche','1829'),
louis14_voyage=('Louis XIV en voyage','Adam Frans van der Meulen','1664'),latone=('Le bassin de Latone, Versailles','photochrome','vers 1890'),rigaud=('Louis XIV','Hyacinthe Rigaud','1701'),conde=('Réception du Grand Condé à Versailles','Jean-Léon Gérôme','1878'),
montesquieu=('Montesquieu','Augustin de Saint-Aubin','1803'),voltaire_b=('Voltaire','Jean-Antoine Houdon','1778'),alembert=('Jean Le Rond d’Alembert','Maurice Quentin de La Tour','1753'),
etatsgen=('Ouverture des états généraux à Versailles','Antoine-Jean Duclos, d’après Charles Monnet','1793'),sphinx=('Bonaparte devant le Sphinx','Jean-Léon Gérôme','1867-1868'),austerlitz=('La Bataille d’Austerlitz','François Gérard','1810'),
borodino=('Napoléon près de Borodino','Vassili Verechtchaguine','1897'),moscou=('Dans Moscou vaincue','Vassili Verechtchaguine','1897-1898'),retraite=('Sur la grand-route. La retraite','Vassili Verechtchaguine','1887-1895'),montmirail=('La Bataille de Montmirail','Horace Vernet','1822'),
rep1848=('Proclamation de la République, 24 février 1848','Jean-Paul Laurens','1902'),famille48=('La Famille sur la barricade','Honoré Daumier','vers 1848-1854'),rep_daumier=('La République','Honoré Daumier','1848'),siege_p=('Le Siège de Paris','Ernest Meissonier','1884'),
federes=('Fédérés près de la barricade de la rue de Castiglione, place Vendôme','photographie de Bruno Braquehais','1871'),mai1871=('Une rue de Paris en mai 1871','Maximilien Luce','1903-1905'),sedan=('Reddition de Napoléon III, 2 septembre 1870','lithographie anonyme','1871'),raffet=('La Retraite du bataillon sacré à Waterloo','Auguste Raffet','1835'),mur=('Le Mur des Fédérés au Père-Lachaise','Ilia Répine','1883'),zola=('Émile Zola','Édouard Manet','1868'),verdun_v=('Verdun','Félix Vallotton','1917'),
phare=('Le Phare de Honfleur','Georges Seurat','1886'),normandie_c=('Plage en Normandie','Gustave Courbet','vers 1872-1875'),petain2=('Philippe Pétain','photographie Harris & Ewing','années 1930'),veil=('Simone Veil','photographie de Bernard Gotfryd','1980'),
f_charl_bat=('Charlemagne bâtisseur','Jean Fouquet','vers 1455-1460'),gc_godefroy=('Godefroy entre dans Jérusalem','Gustave Doré','1877'),gc_aigues=('Saint Louis quitte Aigues-Mortes','Gustave Doré','1877'))
# gravures de l'Histoire de France de Guizot, légendes d'origine traduites
G=dict(gc_louvre='Le Louvre au XIVe siècle',gc_germains='Guerriers sur un radeau',gc_brunehaut='Le supplice de Brunehaut',gc_faineants='Le roi fainéant en voyage',gc_arabes='Les Arabes ont levé le camp dans la nuit',gc_saxons='Charlemagne impose le baptême aux Saxons',gc_roland='La mort de Roland à Roncevaux',gc_ecole='Charlemagne à l’école du palais',gc_charl_pleure='Charlemagne voit venir les Normands',gc_barques='Les barques des Normands devant Paris',gc_eudes='Le comte Eudes rentre dans Paris',gc_guillaume='Guillaume passe son armée en revue',gc_edith='Édith découvre le corps d’Harold',gc_quit_fait_roi='« Qui t’a fait roi ? »',gc_croises='Les quatre chefs de la première croisade',gc_bouvines='La bataille de Bouvines',gc_montfort='La mort de Simon de Montfort',gc_chene='Saint Louis rendant la justice',gc_louis9mort='La mort de Saint Louis',gc_cles='Les clés de la porte de Paris',gc_philippa='La reine Philippa aux pieds du roi',gc_poitiers='« Père, gardez-vous à droite ! »',gc_marcel='Le meurtre des maréchaux',gc_paysans='Les paysans dans la forêt',gc_folie='La folie de Charles VI',gc_orleans='Le meurtre du duc d’Orléans',gc_riviere='« À la rivière ! »',gc_boue='L’armée française avant Azincourt',gc_porte='Le cortège passe les portes',gc_fleche='Jeanne arrache la flèche',gc_entree='L’entrée du connétable dans Paris',gc_temeraire='Le corps de Charles le Téméraire',gc_fornoue='La bataille de Fornoue',gc_vaudois='Le massacre des vaudois',gc_coligny='Henri de Guise devant le corps de Coligny',gc_navarre='La reine de Navarre et le huguenot',gc_broussel='L’arrestation de Broussel',gc_mortl14='La mort de Louis XIV')
SRC={'WikiArt':'WikiArt (domaine public)','National Gallery of Art, Washington':'National Gallery of Art, Washington (CC0)','The Metropolitan Museum of Art':'The Metropolitan Museum of Art, New York (CC0)','Library of Congress':'Library of Congress, Washington (aucune restriction connue)'}
ordre=[]; scenes=[]; arch=[]
for f in F:
    for q in f['plans']:
        k=q['k']
        if q['type']=='tableau' and k['k'] not in ordre: ordre.append(k['k'])
        if q['type']=='scene' and k['c'] not in scenes: scenes.append(k['c'])
        if q['type']=='archive' and k['film'] not in arch: arch.append(k['film'])
m=[k for k in ordre if not O.get(k) and k not in G]; 
for k in m: print('À COMPLÉTER',k,D.get(k))
oeuvres=[]; grav=[]
for k in ordre:
    if k in G: grav.append(G[k]); continue
    if not O.get(k): continue
    t,a,an=O[k]; b=base.get(k,k); c=D.get(b); w=W.get(k.replace('gc_','d_') if k.startswith('gc_') else k)
    if c: u=c[0] if c[0].startswith('http') else ''; u=u.split(' ')[0]; s=SRC[c[4]]
    else: assert w,k; u=w['lien']; s=SRC['WikiArt'] if 'wikiart' in u else 'Wikimedia Commons (domaine public)'
    oeuvres.append(dict(titre=t,auteur=a,annee=an,source=s,lien=u))
L={}
for f in ('l_a.txt','l_b.txt'):
    for l in open(f):
        if '|' in l: n,x=[v.strip() for v in l.split('|')[:2]]; L[n]=re.match(r'[a-z]{3}',x).group()
M=dict(joa=('Joan the Woman','Cecil B. DeMille',1916,'jeanne-d-arc-joan-the-woman-1916-muet'),int=('Intolerance','D. W. Griffith',1916,'INTOLERANCE_201407'),orp=('Orphans of the Storm','D. W. Griffith',1921,'Orphans3'),mou=('The Three Musketeers','Fred Niblo',1921,'The_Three_Musketeers'),rob=('Robin Hood','Allan Dwan',1922,'robin-hood-1922'),hun=('The Hunchback of Notre Dame','Wallace Worsley',1923,'The_Hunchback_of_Notre_Dame'),sca=('Scaramouche','Rex Ingram',1923,'scaramouche-1923-tmdb97716'),ben=('Ben-Hur: A Tale of the Christ','Fred Niblo',1925,'ben-hur-a-tale-of-the-christ-1925'),fau=('Faust','F. W. Murnau',1926,'Faust1926_201706'),bel=('The Beloved Rogue','Alan Crosland',1927,'the-beloved-rogue_1927'),vik=('The Viking','Roy William Neill',1928,'the-viking_1928_202505'),iro=('The Iron Mask','Allan Dwan',1929,'1929-the-iron-mask_202506'))
us={L[c] for c in scenes}; muets=[dict(titre=M[k][0],auteur=M[k][1],annee=str(M[k][2]),source='domaine public',lien='https://archive.org/details/'+M[k][3]) for k in M if k in us]
AR={'expo1900':('Films de l’Exposition universelle de Paris, 1900','the-paris-e-xposition-universelle-1900-www.-etoile.-app','domaine public'),'arras':('The Battle of Arras, 1917 (111-M-99)','111-m-99-r1_HD_2Mbps','U.S. National Archives, domaine public'),'armistice':('L’armistice à Paris, 1918 (111-M-61)','111-m-61-r1','U.S. National Archives, domaine public'),'div':('Divide and Conquer, Frank Capra et Anatole Litvak, 1943','DivideAndConquer','U.S. War Department, domaine public'),'dday':('D-Day, 1944 (ARC 39013)','gov.archives.arc.39013','U.S. National Archives, domaine public'),'paris_dg':('Paris, août 1944 (111-ADC-2219)','111-adc-2219','U.S. National Archives, domaine public'),'paris_b':('Paris (111-ADC-2231)','111-adc-2231','U.S. National Archives, domaine public'),'rep5':('Fifth Republic, 12 janvier 1959, Universal Newsreel','1959-01-12_5th_Republic','U.S. National Archives, domaine public'),'algerie':('Algeria, 17 novembre 1960, Universal Newsreel','1960-11-17_Algeria','U.S. National Archives, domaine public')}
cle=lambda f:next(k for k in sorted(AR,key=len,reverse=True) if k in f); va=[]
for f in arch:
    if cle(f) not in va: va.append(cle(f))
films=[dict(titre=AR[k][0],source=AR[k][2],lien='https://archive.org/details/'+AR[k][1]) for k in va]
joli=lambda n:{'i_walk_with_ghosts':'I Walk With Ghosts','light_in_dark_places_2019_remaster':'Light in Dark Places (2019 Remaster)','path_through_the_mountains':'Path Through the Mountains','memories_of_stone':'Memories of Stone','age_of_wonder':'Age of Wonder','passage_of_time':'Passage of Time','fate_and_fortune':'Fate and Fortune','hymn_to_the_dawn':'Hymn to the Dawn','echoes_of_home':'Echoes of Home'}.get(n,n.replace('_',' ').title())
mus=[]
for f in F:
    for q in f['musiques']:
        if joli(q['f']) not in mus: mus.append(joli(q['f']))
guizot='François Guizot, « L’Histoire de France racontée à mes petits-enfants » (édition américaine, « A Popular History of France », XIXe siècle), gravures d’après Alphonse de Neuville et d’autres dessinateurs'
donnees=[('Mise en couleur','DDColor (licence Apache 2.0) : les couleurs des scènes et des gravures sont calculées, ce ne sont pas les couleurs d’origine','https://huggingface.co/piddnad/ddcolor_modelscope'),('Netteté','Real-ESRGAN general x4v3 (licence BSD 3)','https://huggingface.co/CoderViking/realesr-general-x4v3-onnx'),
('Relief','Terrain Tiles (Tilezen / Mapzen), avec SRTM, GMTED2010, ETOPO1 et EU-DEM (produit à partir de données Copernicus, financé par l’Union européenne)','https://registry.opendata.aws/terrain-tiles/'),('Images satellite','Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0, couleurs modifiées','https://s2maps.eu'),
('La Terre','NASA EOSDIS GIBS : Blue Marble et Black Marble','https://www.earthdata.nasa.gov/gibs'),('Côtes, fleuves et frontières','Natural Earth, domaine public. Les limites anciennes sur les cartes sont simplifiées','https://www.naturalearthdata.com'),('Polices','Cinzel et Cormorant Garamond, SIL Open Font License','https://fonts.google.com')]
json.dump(dict(muets=muets,gravures=dict(source=guizot+', domaine public',liens=['https://archive.org/details/'+x for x in ('frpopularhistory01guizuoft','frpopularhistory02guizuoft','popularhisfrance05guizrich','popularhisfrance06guizrich')],titres=grav),oeuvres=oeuvres,films=films,musiques=mus,donnees=[dict(quoi=a,source=b,lien=c) for a,b,c in donnees]),open('credits-film2.json','w'),ensure_ascii=False,indent=1)
# ─── générique déroulant ───
R=[]; A=lambda g,t,h:R.append((g,t,h))
def paquets(xs,n,sep=' · '):
    o=[]
    for x in xs:
        if o and len(o[-1])+len(x)+3<=n: o[-1]+=sep+x
        else: o.append(x)
    return o
A('t','QUINZE SIÈCLES',80); A('i','de Clovis à la République',100)
A('r','D’APRÈS',44); A('n','le Livret du citoyen 2026',46); A('p','complété par l’histoire de France, dates vérifiées dans des sources publiques',38); A('p','Film indépendant, réalisé pour un usage personnel. Ce n’est pas une publication officielle.',100)
A('r','NARRATION',44); A('n','Deux voix de synthèse',100)
A('r','SCÈNES',44); A('p','tirées de films de fiction muets, domaine public, mises en couleur et nettoyées par ordinateur :',44)
for x in muets: A('p',f"{x['titre']}  –  {x['auteur']}, {x['annee']}",36)
A('',"",64)
A('r','MUSIQUE',44); A('n','Scott Buckley',50)
for x in paquets(mus,78): A('i',x,40)
A('p','Released under CC-BY 4.0 · www.scottbuckley.com.au · extraits raccourcis et mixés',100)
A('r','PEINTURES, ESTAMPES ET PHOTOGRAPHIES',50); P={}
for w in oeuvres: P.setdefault(w['auteur'],[]); w['titre'] in P[w['auteur']] or P[w['auteur']].append(w['titre'])
for a,t in P.items():
    for i,x in enumerate(paquets(t,104-len(a),' ; ')): A('p',(a[0].upper()+a[1:]+'  –  ' if i==0 else '')+x,36)
A('',"",14); A('i','WikiArt · National Gallery of Art, Washington',40); A('i','The Metropolitan Museum of Art · Library of Congress · Wikimedia Commons',100)
A('r','GRAVURES DU XIXe SIÈCLE, MISES EN COULEUR',50); A('p','François Guizot, « L’Histoire de France racontée à mes petits-enfants »,',36); A('p','d’après Alphonse de Neuville et d’autres dessinateurs · Internet Archive',100)
A('r','FILMS D’ARCHIVES, EN NOIR ET BLANC',50)
for x in films: A('p',x['titre'],36)
A('',"",14); A('i','U.S. National Archives · Internet Archive',100)
A('r','CARTES ET RELIEF',50)
for t in ('Terrain Tiles (Tilezen) : SRTM, GMTED2010, ETOPO1, EU-DEM Copernicus','Sentinel-2 cloudless – s2maps.eu by EOX IT Services GmbH','(Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0','NASA EOSDIS GIBS · Natural Earth','Mise en couleur : DDColor · Netteté : Real-ESRGAN'): A('p',t,36)
A('',"",64); A('p','Les tableaux sont animés par un mouvement de caméra : aucun visage n’a été modifié.',110)
json.dump(R,open('generique.json','w'),ensure_ascii=False); H=sum(x[2] for x in R); print(len(oeuvres),'œuvres',len(grav),'gravures',len(muets),'films muets',len(films),'archives',len(mus),'musiques ; hauteur',H,'→',round((H+804)/F[1]['generique']['d'],1),'px/s ; ligne la plus longue',max(len(x[1]) for x in R))
