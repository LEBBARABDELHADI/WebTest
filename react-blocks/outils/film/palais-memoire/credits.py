# Crédits du troisième film : générique de fin (generique.json) et page du site (credits-film3.json)
import json,glob,re
S='/tmp/claude-0/s/548948674965/scratchpad/'; K=json.load(open('pc/utiles.json')); F=[json.load(open(f'film_{p}.json')) for p in (1,2)]
def dic(f,a,b,O):
    s=open(f).read(); i=s.index(a); j=s.index(b); exec(s[i:j],dict(O=O) if 'update' in a else O); return O
ns={}; dic(S+'film/credits.py','O=dict(','SRC={',ns); O=ns['O']; dic(S+'film2/credits.py','O.update(','# gravures de',O)
D={}
for f in sorted(glob.glob(S+'film/images/credits*.json')): D.update(json.load(open(f)))
W=json.load(open(S+'film2/wa_src.json')); W.update(couture=W.get('couture'),sedan=W.get('sedan'))
X={}
for f in sorted(glob.glob('nav/credits_na*.json')+glob.glob('mus/credits*.json')): X.update(json.load(open(f)))
X['lc_haymarket']=dict(src='Library of Congress',url='https://www.loc.gov/pictures/related/?&pk=2006677961') if 'lc_haymarket' not in X else X['lc_haymarket']
base={'voltaire_l':'voltaire','hugo_l':'hugo','petain_l':'petain2','veil_l':'veil_b'}
LC='Library of Congress, Washington (aucune restriction connue)'; NA='Nationaal Archief, Pays-Bas (domaine public ou CC0)'; RK='Rijksmuseum, Amsterdam (domaine public)'; AI='Art Institute of Chicago (CC0)'; CL='Cleveland Museum of Art (CC0)'; US='U.S. National Archives (domaine public)'; WE='Wellcome Collection, Londres (domaine public)'
ph='photographie'
O.update(michel_b=('Le Mont-Saint-Michel','photochrome','vers 1890'),avignon_b=('Avignon vu de la Barthelasse','photochrome','vers 1890'),jeanne_met=('Jeanne d’Arc','Jules Bastien-Lepage','1879'),guise_d=('L’Assassinat du duc de Guise','Paul Delaroche','1834'),louis16=('Louis XVI','Louis Legoux, d’après Joseph Boze','1793'),louisphilippe=('Louis-Philippe','Franz Xaver Winterhalter','1841'),hugo=('Victor Hugo',ph,'vers 1870-1885'),gambetta=('Léon Gambetta',ph,'vers 1870'),reims=('La cathédrale de Reims','photochrome','vers 1890'),clemenceau_manet=('Georges Clemenceau','Édouard Manet','1879'),degaulle43=('Le général de Gaulle à Tunis',ph,'1943'),merdeglace=('La Mer de Glace, Chamonix','photochrome','vers 1890'),armistice_a=('La foule aux Champs-Élysées, 11 novembre 1918',ph,'1918'),friedland=('1807, Friedland','Ernest Meissonier','1861-1875'),glaneuses=('Des glaneuses','Jean-François Millet','1857'),angelus=('L’Angélus','Jean-François Millet','1857-1859'),seine_monet=('La Seine à Giverny','Claude Monet','1897'),clemenceau=('Georges Clemenceau',ph,'vers 1915'),champs1944=('Les Champs-Élysées, août 1944',ph,'1944'),clichy=('La Barrière de Clichy','Horace Vernet','1820'),vendange=('La Fête de l’ouverture des vendanges à Mâcon','William Turner','1803'))
N=dict(
rk_coq=('Un coq, des poules et des poussins','École néerlandaise','',RK),rk_moliere=('Molière','gravure','',RK),rk_condorcet=('Condorcet','gravure','',RK),rk_montesq=('Montesquieu','gravure','',RK),rk_lafayette=('La Fayette','gravure','',RK),rk_robespierre2=('Robespierre','gravure','',RK),rk_adieux=('Les adieux de Louis XVI à sa famille','gravure','',RK),rk_marianne=('Allégorie de la Liberté','gravure','',RK),rk_louis18=('Louis XVIII','gravure','',RK),rk_trone=('Charles X','gravure','',RK),rk_waterloo=('La Bataille de Waterloo','Jan Willem Pieneman','1824',RK),rk_charles10=('Charles X','lithographie de Ducarme','1830','Bibliothèque universitaire de Leipzig (domaine public)'),
w_traite=('La traite sur la côte d’Afrique','gravure de Rollet, d’après George Morland','',WE),w_navire=('Navires négriers','gravure de Smyth','1858',WE),w_frontispice=('Frontispice de l’Encyclopédie','Benoît-Louis Prévost, d’après Charles-Nicolas Cochin','1772',WE),w_encyclo=('Page de titre de l’Encyclopédie','','',WE),
lc_federation=('Fédération générale faite à Paris, le 14 juillet 1790','gravure','',LC),lc_varennes=('Arrestation de Louis Capet à Varennes','gravure','',LC),lc_aout10=('Dix août 1792, siège et prise du château des Tuileries','gravure','',LC),lc_ferry=('Jules Ferry',ph,'avant 1893',LC),lc_haymarket=('Haymarket Square, Chicago','dessin de presse','1886',LC),lc_briand=('Aristide Briand','photographie Harris & Ewing','',LC),lc_glaces=('La galerie des Glaces, Versailles','carte postale','1919',LC),lc_juillet19=('Le 14 juillet 1919 à l’Arc de triomphe','vue stéréoscopique','1919',LC),lc_debussy=('Claude Debussy','photographie Bain News Service, d’après un portrait peint','',LC),
cl_rouget=('Médaille de Rouget de Lisle','Alfred Borrel','1911',CL),cl_muguet=('Brin de muguet','Maison Fabergé','vers 1885-1915',CL),cl_carpeaux=('Pourquoi naître esclave ?','Jean-Baptiste Carpeaux','1867',CL),cl_beethoven=('Tête de Beethoven','Antoine Bourdelle','1891',CL),cl_sand=('Profil de femme (George Sand)','David d’Angers','1833',CL),cl_baudelaire=('Charles Baudelaire','Nadar','1856-1858',CL),cl_penseur=('Le Penseur','Auguste Rodin','1880-1881',CL),cl_valadon=('Le Cirque','Suzanne Valadon','1889',CL),
ai_callot=('Vue du Louvre','Jacques Callot','1630-1635',AI),ai_affranchi=('L’Affranchi','John Quincy Adams Ward','1862-1863',AI),ai_captif=('Le Captif (Ira Aldridge)','John Philip Simpson','1827',AI),ai_buhot=('Le 14 Juillet à Montmartre','Félix Buhot','1892',AI),ai_marteleur=('Le Marteleur','Constantin Meunier','1884',AI),ai_jatte=('Un dimanche après-midi à l’île de la Grande Jatte','Georges Seurat','1884-1886',AI),ai_pipe=('Vieil homme allumant une pipe','Johann Carl Loth','vers 1660',AI),ai_enfant=('Nicolle endormie','Mary Cassatt','vers 1900',AI),ai_kandinsky=('Tableau au centre vert','Vassily Kandinsky','1913',AI),ai_volcan=('L’Éruption du Vésuve','Pierre-Jacques Volaire','1771',AI),ai_nympheas=('Nymphéas','Claude Monet','1906',AI),ai_soeurs=('Les Deux Sœurs (Sur la terrasse)','Auguste Renoir','1881',AI),ai_pommes=('La Corbeille de pommes','Paul Cézanne','vers 1893',AI),ai_marmite=('Nature morte aux œufs et au gigot','École française','1780-1790',AI),ai_repas=('Vin, fromage et fruits','John F. Francis','1857',AI),ai_rameurs=('Le Déjeuner des rameurs','Auguste Renoir','1875',AI),ai_bain=('Le Bain de l’enfant','Mary Cassatt','1893',AI),
us_drapeau=('Le drapeau français, visite d’État de François Hollande',ph,'2014',US),us_hollande=('François Hollande',ph,'2014',US),us_sarkozy=('Nicolas Sarkozy à Camp David',ph,'2008',US),us_chirac=('Jacques Chirac, Premier ministre, à la Maison-Blanche',ph,'1987',US),us_macron02=('Emmanuel Macron au siège de la NASA','photographie NASA / Keegan Barber','2022','NASA (domaine public)'),us_mayotte=('Mayotte vue de l’espace (ISS071-E-345427)','photographie NASA','2024','NASA (domaine public)'),us_arc45=('La foule à l’Arc de triomphe, libération de Paris',ph,'1944',US),us_onu=('La signature de la Charte des Nations unies, San Francisco',ph,'1945',US),us_elysee=('Le Haut Conseil de l’Union française à l’Élysée',ph,'',US),us_omaha9=('Troupes américaines débarquant en Normandie',ph,'1944',US),
rep5_dg=('L’investiture du général de Gaulle, image du film « Fifth Republic »','Universal Newsreel','1959',US))
na=dict(na_presse=('Vendeur de journaux à la sortie du métro, Paris','1924'),na_presse1=('Vendeur de journaux masqué, Paris','1929'),na_garin3=('Le premier Tour de France','1903'),na_garin=('Maurice Garin, vainqueur du Tour','1903'),na_curie=('Marie Curie',''),na_curielabo=('Pierre et Marie Curie dans leur laboratoire',''),na_obus=('Ouvrières dans une usine de munitions','1915'),na_jo24=('Les Jeux de Paris, stade de Colombes','1924'),na_petain=('Le maréchal Pétain passe des troupes en revue','Occupation'),na_birkenau=('Les rails d’Auschwitz-Birkenau',''),na_dg44=('De Gaulle aux Champs-Élysées','1944'),na_journal44=('« France libre » annonce la 2e DB à Paris','1944'),na_indochine=('Diên Biên Phu','1954'),na_indochine8=('Hanoï, le drapeau du Viêt-minh','1954'),na_dg5=('De Gaulle en visite aux Pays-Bas','1963'),na_dg=('De Gaulle en visite aux Pays-Bas','1963'),na_dg1=('De Gaulle en visite aux Pays-Bas','1963'),na_pompidou=('Georges Pompidou à La Haye',''),na_giscard=('Valéry Giscard d’Estaing, ministre des Finances',''),na_giscard2=('Valéry Giscard d’Estaing, ministre des Finances',''),na_mitterrand=('François Mitterrand aux Pays-Bas','1976'),na_cohn=('Daniel Cohn-Bendit à Amsterdam','23 mai 1968'),na_cohn1=('Daniel Cohn-Bendit à Amsterdam','23 mai 1968'),na_cohn4=('Daniel Cohn-Bendit à Amsterdam','23 mai 1968'),na_pilule=('Une plaquette de pilules',''),na_veil=('Simone Veil aux Pays-Bas',''),na_guillotine=('La guillotine d’un musée parisien','1931'),na_guillotine1=('Montage d’une guillotine pour une mise en scène, Cayenne','1939'),na_ronde16=('Ronde d’enfants aux Pays-Bas','1916'),na_berceau=('Une famille et son nouveau-né','années 1950'),na_schuman=('Robert Schuman',''),na_rome=('La signature du traité de Rome','25 mars 1957'),na_rome2=('Maurice Faure et Konrad Adenauer à Rome','25 mars 1957'),na_rome3=('La signature du traité de Rome','25 mars 1957'),na_ceca=('Jean Monnet, président de la Haute Autorité de la CECA',''),na_strasbourg=('Strasbourg pavoisée','1949'),na_baker=('Joséphine Baker',''),na_baker2=('Joséphine Baker à Amsterdam',''),na_makeba=('Miriam Makeba','1969'),na_kandinsky=('Vassily Kandinsky',''),na_garnier2=('L’Opéra Garnier','1965'),na_yourcenar=('Marguerite Yourcenar','1983'),na_caire5=('Le Caire, mosquée du Sultan Hassan',''),na_casares=('Maria Casarès dans « Les Dames du bois de Boulogne »','1945'),na_moustaki=('Georges Moustaki','1974'),na_moustaki2=('Georges Moustaki',''),na_piaf=('Édith Piaf à Rotterdam',''),na_flamme=('Cérémonie à la tombe du Soldat inconnu',''),na_flamme3=('Cérémonie à la tombe du Soldat inconnu',''),na_flamme4=('Sonnerie à la tombe du Soldat inconnu',''),na_feu14=('Feu d’artifice au Trocadéro, vingt ans de la Libération','1965'),na_tour=('Le Tour de France dans les Pyrénées','1933'),na_classe=('Une salle de classe','vers 1932'),na_sdn=('Une séance de la Société des Nations, Genève',''))
for k,(t,a) in na.items(): N[k]=(t,ph,a,NA)
N['curie_buste']=('Marie Curie',ph,'vers 1900',LC); X['curie_buste']=dict(url='http://www.loc.gov/item/2014687674/')
SRC={'WikiArt':'WikiArt (domaine public)','National Gallery of Art, Washington':'National Gallery of Art, Washington (CC0)','The Metropolitan Museum of Art':'The Metropolitan Museum of Art, New York (CC0)','Library of Congress':LC}
oeuvres=[]; vus=set()
for k in K:
    if k.startswith('s_'): continue
    b=re.sub('_l$','',k) if re.sub('_l$','',k) in N else k
    if b in N: t,a,an,s=N[b]; x=X.get(b) or {}; u=x.get('url') or x.get('lien') or (x.get('objet') or '') or ('https://catalog.archives.gov/search?q=5th%20Republic' if b=='rep5_dg' else '')
    else:
        t,a,an=O[k]; c=D.get(base.get(k,k)); w=W.get(k)
        if c: u=c[0].split(' ')[0]; s=SRC[c[4]]
        else: assert w,k; u=w['lien']; s=SRC['WikiArt'] if 'wikiart' in u else 'Wikimedia Commons (domaine public)'
    if (t,a) in vus: continue
    vus.add((t,a)); oeuvres.append(dict(titre=t,auteur=a,annee=an,source=s,lien=u if str(u).startswith('http') else ''))
    if not str(u).startswith('http'): print('sans lien',k)
L={}
for f in ('l_a.txt','l_b.txt'):
    for l in open(S+'film2/'+f):
        if '|' in l: n,x=[v.strip() for v in l.split('|')[:2]]; L[n]=re.match(r'[a-z]{3}',x).group()
M=dict(joa=('Joan the Woman','Cecil B. DeMille',1916,'jeanne-d-arc-joan-the-woman-1916-muet'),orp=('Orphans of the Storm','D. W. Griffith',1921,'Orphans3'),sca=('Scaramouche','Rex Ingram',1923,'scaramouche-1923-tmdb97716'),fau=('Faust','F. W. Murnau',1926,'Faust1926_201706'),vik=('The Viking','Roy William Neill',1928,'the-viking_1928_202505'),iro=('The Iron Mask','Allan Dwan',1929,'1929-the-iron-mask_202506'))
L.setdefault('t_sacre','joa'); us={L[q['k']['c']] for f in F for q in f['plans'] if q['type']=='scene'}; assert us<=set(M),us; muets=[dict(titre=M[k][0],auteur=M[k][1],annee=str(M[k][2]),source='domaine public',lien='https://archive.org/details/'+M[k][3]) for k in M if k in us]
ARN='U.S. National Archives, domaine public'
AR={'expo1900':('Films de l’Exposition universelle de Paris, 1900','the-paris-e-xposition-universelle-1900-www.-etoile.-app','domaine public'),'arras':('The Battle of Arras, 1917 (111-M-99)','111-m-99-r1_HD_2Mbps',ARN),'armistice':('L’armistice à Paris, 1918 (111-M-61)','111-m-61-r1',ARN),'div':('Divide and Conquer, Frank Capra et Anatole Litvak, 1943','DivideAndConquer','U.S. War Department, domaine public'),'dday':('D-Day, 1944 (ARC 39013)','gov.archives.arc.39013',ARN),'paris_dg':('Paris, août 1944 (111-ADC-2219)','111-adc-2219',ARN),'rep5':('Fifth Republic, 12 janvier 1959, Universal Newsreel','1959-01-12_5th_Republic',ARN),'algerie':('Algeria, 17 novembre 1960, Universal Newsreel','1960-11-17_Algeria',ARN)}
arch=[q['k']['film'] for f in F for q in f['plans'] if q['type']=='archive']; va=[]
for f in arch:
    k=next(k for k in sorted(AR,key=len,reverse=True) if k in f)
    if k not in va: va.append(k)
films=[dict(titre=AR[k][0],source=AR[k][2],lien='https://archive.org/details/'+AR[k][1]) for k in va]
joli=lambda n:{'light_in_dark_places':'Light in Dark Places','age_of_wonder':'Age of Wonder','echoes_of_home':'Echoes of Home','shoulders_of_giants':'Shoulders of Giants','phoenix_2026':'Phoenix (2026)'}.get(n,n.replace('_',' ').title())
mus=[]
for f in F:
    for q in f['musiques']:
        if joli(q['f']) not in mus: mus.append(joli(q['f']))
donnees=[('La galerie','voûtes, colonnes, cadres et lumières sont fabriqués par ordinateur ; lumière calculée avec Blender ; pierres et marbre : textures Poly Haven (CC0)','https://polyhaven.com'),('Les signes gravés','textes, étoiles, anneaux, urne et euro : dessinés pour le film, quand aucune image libre n’existait',''),('Mise en couleur','DDColor (licence Apache 2.0) : les couleurs des scènes de films muets sont calculées, ce ne sont pas celles d’origine','https://huggingface.co/piddnad/ddcolor_modelscope'),('Netteté','Real-ESRGAN general x4v3 (licence BSD 3)','https://huggingface.co/CoderViking/realesr-general-x4v3-onnx'),('Carte de l’Europe','Natural Earth, domaine public ; frontières actuelles','https://www.naturalearthdata.com'),('Polices','Cinzel et Cormorant Garamond, SIL Open Font License','https://fonts.google.com')]
json.dump(dict(muets=muets,oeuvres=oeuvres,films=films,musiques=mus,donnees=[dict(quoi=a,source=b,lien=c) for a,b,c in donnees]),open('credits-film3.json','w'),ensure_ascii=False,indent=1)
# ─── générique déroulant : les noms ; la liste complète, œuvre par œuvre, est sur la page du film ───
R=[]; A=lambda g,t,h:R.append((g,t,h))
def paquets(xs,n,sep=' · '):
    o=[]
    for x in xs:
        if o and len(o[-1])+len(x)+3<=n: o[-1]+=sep+x
        else: o.append(x)
    return o
A('t','LE PALAIS DE LA MÉMOIRE',80); A('i','le Livret du citoyen, événement par événement',100)
A('r','D’APRÈS',44); A('n','le Livret du citoyen 2026',46); A('p','Film indépendant, réalisé pour un usage personnel. Ce n’est pas une publication officielle.',96)
A('r','NARRATION',44); A('n','Deux voix de synthèse',96)
A('r','MUSIQUE',44); A('n','Scott Buckley',50)
for x in paquets(mus,86): A('i',x,38)
A('p','Released under CC-BY 4.0 · www.scottbuckley.com.au · extraits raccourcis et mixés',96)
A('r','SCÈNES DE FILMS MUETS, MISES EN COULEUR PAR ORDINATEUR',44)
for x in paquets([f"{x['titre']}, {x['auteur']}, {x['annee']}" for x in muets],92): A('p',x,34)
A('',"",60)
A('r','PEINTRES, GRAVEURS ET SCULPTEURS',48); hors=re.compile(r'photo|gravure|litho|photochrome|carte postale|stéréo|École|dessin|Universal|^$|Fabergé|d’après',re.I); noms=[]
for w in oeuvres:
    if not hors.search(w['auteur']) and w['auteur'] not in noms: noms.append(w['auteur'])
noms.sort(key=lambda n:re.sub(r'^(d’|de )','',n.split()[-1].lower()))
for x in paquets(noms,100): A('p',x,34)
A('',"",60)
A('r','IMAGES LIBRES DE DROITS',48)
for x in ('Nationaal Archief, Pays-Bas · Library of Congress · U.S. National Archives · NASA','Rijksmuseum · Art Institute of Chicago · Cleveland Museum of Art · National Gallery of Art','The Metropolitan Museum of Art · Wellcome Collection · Wikimedia Commons · WikiArt'): A('i',x,38)
A('',"",58)
A('r','FILMS D’ARCHIVES',48)
for x in paquets([x['titre'] for x in films],96): A('p',x,34)
A('',"",60)
A('r','LA GALERIE',44); A('p','Décor fabriqué par ordinateur · Blender · textures Poly Haven · cartes Natural Earth',90)
A('p','Aucun visage n’a été modifié ; seul le fond de quelques portraits a été élargi.',36); A('p','La liste complète des œuvres est sur la page du film.',110)
json.dump(R,open('generique.json','w'),ensure_ascii=False); H=sum(x[2] for x in R); g=F[1]['generique']; print(len(oeuvres),'œuvres',len(muets),'films muets',len(films),'archives',len(mus),'musiques',mus); print('hauteur',H,'→',round((H+804)/g['d'],1),'px/s ; ligne la plus longue',max(len(x[1]) for x in R)); print(sorted({w['source'] for w in oeuvres}))
