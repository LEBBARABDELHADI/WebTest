# Crédits du film : sert au générique de fin (generique.json) et à la page du site (credits-film.json)
import json,glob
D={}
for f in sorted(glob.glob('images/credits*.json')): D.update(json.load(open(f)))
F=json.load(open('film.json'))
base={'voltaire_l':'voltaire','hugo_l':'hugo','petain_l':'petain2','veil_l':'veil_b'}
# titre français, auteur, année
O=dict(
louis14_rhin=('Louis XIV traverse le Rhin à Lobith','Adam Frans van der Meulen','1690'),liberte=('La Liberté guidant le peuple','Eugène Delacroix','1830'),raisins=('Nature morte aux raisins et à l’œillet','Henri Fantin-Latour','vers 1880'),
vendange_sevres=('Les Vendanges à Sèvres','Camille Corot','1865'),clovis=('Le Baptême de Clovis','Maître de saint Gilles','vers 1500'),michel_a=('Le Mont-Saint-Michel','photochrome','vers 1890'),avignon_a=('Le palais des Papes, Avignon','photochrome','vers 1890'),
jeanne4=('Jeanne d’Arc : le tumulte du combat','Louis Maurice Boutet de Monvel','vers 1909-1913'),jeanne=('Jeanne d’Arc','Jules Bastien-Lepage','1879'),jeanne6=('Jeanne d’Arc : le procès','Louis Maurice Boutet de Monvel','vers 1909-1910'),
reims_lepere=('Cathédrale de Reims','Auguste Lepère','1911'),jeanne5=('Jeanne d’Arc : le sacre du dauphin à Reims','Louis Maurice Boutet de Monvel','1907'),louis14_cheval=('Louis XIV à cheval','Charles Le Brun','XVIIe siècle'),
guise=('L’Assassinat du duc de Guise','Paul Delaroche','1834'),tempete=('La Nuit : un port au clair de lune','Claude Joseph Vernet','1748'),henri4_paris=('Entrée d’Henri IV à Paris','François Gérard','1817'),glaces=('La galerie des Glaces, Versailles','photochrome','vers 1890'),
versailles_chantier=('La Construction du château de Versailles','Adam Frans van der Meulen','1669'),louis14moliere=('Louis XIV et Molière','Jean-Léon Gérôme','1862'),negrier=('Le Négrier','William Turner','1840'),voltaire_l=('Étude pour le portrait de Voltaire','Maurice Quentin de La Tour','XVIIIe siècle'),
rousseau=('Jean-Jacques Rousseau','Maurice Quentin de La Tour','XVIIIe siècle'),diderot=('Diderot','Thomas Ryder','XVIIIe siècle'),bastille=('Prise de la Bastille, le 14 juillet 1789','Charles Thévenin','vers 1790'),jeudepaume=('Le Serment du Jeu de paume','Jacques-Louis David','1791'),
fontaine10a=('La Fontaine de la Régénération (fête du 10 août 1793)','Antoine-Jean Duclos, d’après Charles Monnet','1796'),valmy=('La Bataille de Valmy','Horace Vernet','1835'),mort_louis16=('Mort de Louis XVI','estampe anonyme',''),marat=('La Mort de Marat','Jacques-Louis David','1793'),
trompettes=('Trompettes à cheval de la Garde impériale','Théodore Géricault','1813-1814'),arcole=('Bonaparte au pont d’Arcole','Antoine-Jean Gros','1796'),alpes_david=('Bonaparte franchissant le Grand-Saint-Bernard','Jacques-Louis David','1800-1801'),
sacre=('Le Sacre de Napoléon','Jacques-Louis David','1807'),napo_etude=('Napoléon dans son cabinet de travail','Jacques-Louis David','1812'),napoleon_trone=('Napoléon Ier sur le trône impérial','Jean-Auguste-Dominique Ingres','1806'),friedland_met=('1807, Friedland','Ernest Meissonier','vers 1861-1875'),
campagne1814=('1814, campagne de France','Ernest Meissonier','1860-1864'),raffet=('La Retraite à Waterloo','Auguste Raffet','1835'),dernier_grenadier=('Le Dernier Grenadier de Waterloo','Horace Vernet','1818'),versailles=('Le château de Versailles','photochrome','vers 1890'),
juillet1830=('Scène de juillet 1830','Léon Cogniet','1830'),barricade1848=('Barricade rue Soufflot, 25 juin 1848','Horace Vernet','1848-1849'),madeleine=('Portrait d’une femme noire (Madeleine)','Marie-Guillemine Benoist','1800'),hugo_l=('Victor Hugo','photographie','vers 1870'),
napoleon3=('Napoléon III','Franz Xaver Winterhalter','1855'),siege1870=('Le Siège de Paris','Ernest Meissonier','1884'),ecole=('La Petite Maîtresse d’école','Jean Siméon Chardin','après 1740'),ecolieres=('Gamines sortant de l’école','Théophile Alexandre Steinlen','1911'),
ruehavre=('Paris, rue du Havre','Jean Béraud','vers 1882'),chateau_seine=('Le Pont-Neuf, Paris','Auguste Renoir','1872'),tour1889=('La tour Eiffel vue de la Seine','photographie','1889'),expo=('Exposition universelle','photochrome','1900'),curie_a=('Marie Curie','photographie','vers 1900'),
notredame_v=('Notre-Dame de Paris','Robert William Vonnoh','vers 1890'),petain_l=('Philippe Pétain','photographie Harris & Ewing','années 1930'),baker=('Joséphine Baker','photographie de Carl Van Vechten','1949'),giscard=('Valéry Giscard d’Estaing','photographie de Bernard Gotfryd','1978'),veil_l=('Simone Veil','photographie de Bernard Gotfryd','1980'))
SRC={'WikiArt':'WikiArt (domaine public)','National Gallery of Art, Washington':'National Gallery of Art, Washington (CC0)','The Metropolitan Museum of Art':'The Metropolitan Museum of Art, New York (CC0)','Library of Congress':'Library of Congress, Washington (aucune restriction connue)'}
ordre=[]
for q in F['plans']:
    k=q['k'].get('k')
    if q['type']=='tableau' and k not in ordre: ordre.append(k)
assert set(ordre)<=set(O),set(ordre)-set(O)
oeuvres=[]
for k in ordre:
    c=D[base.get(k,k)]; t,a,an=O[k]; u=c[0] if c[0].startswith('http') else ''; u=u.split(' ')[0]; oeuvres.append(dict(titre=t,auteur=a,annee=an,source=SRC[c[4]],lien=u))
films=[('Films Lumière, 1895-1897','lumiere-films-1895-1897','domaine public','la plage, montrée pour l’été 1914'),('Jeanne d’Arc, Georges Méliès, 1900','joan-of-arc-1900-jeanne-d-arc-directed-by-georges-melies-1','domaine public',''),
('The Battle of Arras, 1917 (111-M-99)','111-m-99-r1_HD_2Mbps','U.S. National Archives, domaine public','troupes britanniques dans le nord de la France'),('L’armistice à Paris, 1918 (111-M-61)','111-m-61-r1','U.S. National Archives, domaine public',''),
('Divide and Conquer, Frank Capra et Anatole Litvak, 1943','DivideAndConquer','U.S. War Department, domaine public','images d’actualité et de montage'),('D-Day, 1944 (ARC 39013)','gov.archives.arc.39013','U.S. National Archives, domaine public',''),
('Paris, août 1944 (111-ADC-2219)','111-adc-2219','U.S. National Archives, domaine public',''),('Paris (111-ADC-2231)','111-adc-2231','U.S. National Archives, domaine public',''),('Paris (111-ADC-10444)','111-adc-10444','U.S. National Archives, domaine public',''),
('Fifth Republic, 12 janvier 1959, Universal Newsreel','1959-01-12_5th_Republic','U.S. National Archives, domaine public',''),('Algeria, 17 novembre 1960, Universal Newsreel','1960-11-17_Algeria','U.S. National Archives, domaine public','')]
noms=dict(the_great_sea='The Great Sea',shadows_and_dust='Shadows and Dust',passage_of_time='Passage of Time',victor_lux='Victor Lux',echoes='Echoes',clarion='Clarion',uprising='Uprising',legionnaire_2022_remaster='Legionnaire (2022 Remaster)',hunted='Hunted',inflection='Inflection',freedom='Freedom',desperation='Desperation',i_walk_with_ghosts='I Walk With Ghosts',decoherence='Decoherence',light_in_dark_places='Light in Dark Places',titan='Titan',shoulders_of_giants='Shoulders Of Giants',where_stars_fall='Where Stars Fall')
mus=[]
for q in F['musiques']:
    n=q['f']
    if n!='marseillaise' and n not in mus: mus.append(n)
donnees=[('Relief','Terrain Tiles (Tilezen / Mapzen), avec SRTM, GMTED2010, ETOPO1 et EU-DEM (produit à partir de données Copernicus, financé par l’Union européenne)','https://registry.opendata.aws/terrain-tiles/'),
('Images satellite','Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0, couleurs modifiées','https://s2maps.eu'),
('La Terre de jour et de nuit','NASA EOSDIS GIBS : Blue Marble et Black Marble','https://www.earthdata.nasa.gov/gibs'),('Côtes, fleuves et frontières','Natural Earth, domaine public','https://www.naturalearthdata.com'),
('Silhouettes de la grotte','PhyloPic : Andy Wilson, Zimices, Steven Traver, Ferran Sayol (CC0), Mariana Ruiz Villarreal (domaine public). La grotte du film est une évocation, pas une copie de Lascaux','https://www.phylopic.org'),
('Polices','Cinzel et Cormorant Garamond, SIL Open Font License','https://fonts.google.com')]
json.dump(dict(oeuvres=oeuvres,films=[dict(titre=t,source=s,note=n,lien='https://archive.org/details/'+i) for t,i,s,n in films],musiques=[noms[n] for n in mus],marseillaise='La Marseillaise, enregistrement de 1904 (Library of Congress, National Jukebox, domaine public)',donnees=[dict(quoi=a,source=b,lien=c) for a,b,c in donnees]),open('credits-film.json','w'),ensure_ascii=False,indent=1)
# ─── générique déroulant ───
L=[]; A=lambda g,t,h:L.append((g,t,h))
A('t','FRANCE',84); A('i','une terre, une histoire',110)
A('r','D’APRÈS',46); A('n','le Livret du citoyen 2026',50); A('p','Film indépendant, réalisé pour un usage personnel.',40); A('p','Ce n’est pas une publication officielle.',110)
A('r','NARRATION',46); A('n','Deux voix de synthèse',110)
A('r','MUSIQUE',46); A('n','Scott Buckley',52)
ms=[noms[n] for n in mus]; M=[]
for m in ms:
    if M and len(M[-1])+len(m)<62: M[-1]+=' · '+m
    else: M.append(m)
for m in M: A('i',m,42)
A('p','Released under CC-BY 4.0 · www.scottbuckley.com.au',40); A('p','Extraits raccourcis et mixés',58)
A('n','La Marseillaise',50); A('p','enregistrement de 1904, Library of Congress, National Jukebox',110)
A('r','PEINTURES, ESTAMPES ET PHOTOGRAPHIES',54)
for w in oeuvres: A('p',f"{w['titre']}  –  {w['auteur']}",38)
A('',"",14); A('i','National Gallery of Art, Washington · The Metropolitan Museum of Art',42); A('i','Library of Congress · WikiArt',110)
A('r','FILMS D’ARCHIVES',54)
for t,i,s,n in films: A('p',t+(f'  –  {n}' if n else ''),38)
A('',"",14); A('i','U.S. National Archives · Internet Archive',110)
A('r','CARTES ET IMAGES DE LA TERRE',54)
for t in ('NASA EOSDIS GIBS, Blue Marble et Black Marble','Sentinel-2 cloudless – s2maps.eu by EOX IT Services GmbH','(Contains modified Copernicus Sentinel data 2016 & 2017), CC BY 4.0','Terrain Tiles (Tilezen) : SRTM, GMTED2010, ETOPO1, EU-DEM Copernicus','Natural Earth'): A('p',t,38)
A('',"",70)
A('r','GROTTE',50); A('p','évocation libre, d’après des silhouettes PhyloPic :',38); A('p','Andy Wilson, Zimices, Steven Traver, Ferran Sayol, Mariana Ruiz Villarreal',110)
A('p','Les portraits et les tableaux sont animés par un mouvement de caméra :',38); A('p','aucun visage n’a été modifié.',120)
json.dump(L,open('generique.json','w'),ensure_ascii=False); print(len(oeuvres),'œuvres',len(films),'films',len(mus),'musiques','hauteur',sum(x[2] for x in L),'px → défilement',round((sum(x[2] for x in L)+804)/F['generique']['d'],1),'px/s')
