// Niveaux de « Tarzan » : données pures (aucune dépendance). Repère : x vers la droite, y vers le bas, en pixels logiques (vue 640×360).
// solides  [x, y, l, h]       blocs pleins (sol, troncs)
// branches [x, y, l]          plates-formes qu'on traverse par en dessous et dont on peut redescendre (bas)
// pentes   [x0, y0, x1, y1]   troncs inclinés : on y glisse (« surf d'arbre »)
// lianes   { x, y, l }        point d'accroche et longueur
// ressorts [x, y]             feuilles élastiques (y = dessus)
// caisses  [x, y, contenu]    caisses à casser (coup de poing au sol / fruit lancé)
// points   [x, piedsY]        totems de reprise
// ennemis  [type, x, piedsY, x0, x1]
// objets   ['b'|'f'|'g'|'L'|'c', x, y, indice]   banane, fruit, régime (soin), lettre (T-A-R-Z-A-N), croquis

const arc = (x0, x1, y, h, n) => Array.from({ length: n }, (_, k) => { const u = n === 1 ? 0.5 : k / (n - 1); return ['b', Math.round(x0 + (x1 - x0) * u), Math.round(y - Math.sin(u * Math.PI) * h)] })
const ligne = (x0, y, n, dx = 28) => Array.from({ length: n }, (_, k) => ['b', x0 + k * dx, y])
const lettres = (...pos) => pos.map(([x, y], i) => ['L', x, y, i])
const croquis = (...pos) => pos.map(([x, y], i) => ['c', x, y, i])

const niveau1 = {
  nom: 'Sol de la jungle', sous: 'Cours, saute, glisse', thème: 0, largeur: 4300, hauteur: 640, début: [100, 480], par: 110,
  solides: [[0, 480, 800, 200], [920, 480, 560, 200], [1480, 400, 500, 300], [2400, 560, 900, 200], [3640, 560, 660, 200]],
  branches: [[1600, 320, 140], [1760, 260, 100], [2650, 470, 120], [3150, 400, 160], [3860, 440, 100]],
  pentes: [[1980, 400, 2400, 560]],
  lianes: [{ x: 3470, y: 240, l: 300 }],
  ressorts: [[3050, 546]],
  caisses: [[1100, 448, 'b'], [1400, 368, 'c0'], [2750, 528, 'f']],
  points: [[960, 480], [2440, 560], [3680, 560]],
  ennemis: [['singe', 500, 480, 380, 760], ['serpent', 1250, 480, 1150, 1400], ['singe', 1750, 400, 1560, 1950], ['oiseau', 2700, 470, 2520, 2950], ['singe', 3000, 560, 2850, 3250], ['serpent', 3800, 560, 3700, 3950], ['singe', 4000, 560, 3850, 4200]],
  arrivée: { x: 4150, y: 460, l: 70, h: 100 },
  objets: [
    ...ligne(260, 440, 4), ...arc(790, 930, 450, 60, 5), ...ligne(1020, 440, 3), ...arc(1500, 1600, 360, 40, 3), ...ligne(1640, 270, 3),
    ...ligne(2000, 380, 5, 36), ...arc(2450, 2620, 520, 40, 4), ...arc(3300, 3640, 430, 60, 8), ...ligne(3700, 520, 4), ...ligne(4000, 520, 3),
    ['g', 2020, 340], ['g', 3760, 520], ['f', 700, 440], ['f', 1800, 360], ['f', 2900, 520], ['f', 4080, 520],
    ...lettres([1670, 285], [2150, 365], [2710, 440], [3230, 340], [3470, 420], [4230, 520]),
    ...croquis([1810, 225], [3910, 400]),
  ],
}

const niveau2 = {
  nom: 'La cime des arbres', sous: 'Lianes et troncs glissants', thème: 1, largeur: 5200, hauteur: 700, début: [100, 520], par: 150,
  solides: [[0, 520, 700, 300], [1060, 440, 180, 400], [1700, 620, 640, 200], [2340, 520, 140, 300], [2840, 460, 160, 400], [3500, 640, 700, 200], [4500, 520, 700, 300]],
  branches: [[1260, 380, 120], [2060, 520, 110], [2560, 330, 110], [3160, 330, 120], [3330, 440, 100], [4260, 440, 100], [800, 330, 100]],
  pentes: [[1240, 440, 1700, 620], [3000, 460, 3500, 640]],
  lianes: [{ x: 820, y: 160, l: 340 }, { x: 2610, y: 190, l: 330 }, { x: 4330, y: 280, l: 270 }],
  ressorts: [[2200, 606]],
  caisses: [[400, 488, 'b'], [1900, 588, 'f'], [3900, 608, 'g'], [4700, 488, 'c1']],
  points: [[1100, 440], [2380, 520], [3560, 640]],
  ennemis: [['singe', 400, 520, 250, 620], ['oiseau', 960, 280, 760, 1000], ['singe', 1130, 440, 1070, 1220], ['serpent', 1900, 620, 1780, 2100], ['oiseau', 2650, 300, 2500, 2800], ['singe', 2920, 460, 2860, 2990], ['singe', 3700, 640, 3560, 3900], ['oiseau', 4350, 380, 4220, 4480], ['serpent', 3950, 640, 3880, 4150], ['singe', 4800, 520, 4620, 5000]],
  arrivée: { x: 5050, y: 420, l: 70, h: 100 },
  objets: [
    ...ligne(200, 480, 4), ...arc(700, 1060, 380, 110, 9), ...ligne(1100, 400, 3), ...ligne(1280, 340, 3), ...ligne(1480, 430, 4, 36),
    ...arc(1740, 1860, 580, 50, 4), ...arc(2380, 2840, 330, 90, 10), ...ligne(2860, 420, 3), ...ligne(3050, 450, 4, 40), ...arc(3560, 3720, 600, 40, 4),
    ...arc(4200, 4500, 380, 90, 7), ...ligne(4540, 480, 4), ['g', 1290, 340], ['g', 2870, 420], ['g', 4520, 480],
    ['f', 450, 480], ['f', 2400, 480], ['f', 3700, 600], ['f', 4700, 480],
    ...lettres([830, 330], [2090, 490], [2590, 300], [3190, 300], [3360, 410], [4290, 410]),
    ...croquis([1290, 340 - 40], [3210, 290]),
  ],
}

const niveau3 = {
  nom: 'La gorge de la panthère', sous: 'Dernier défi', thème: 2, largeur: 5000, hauteur: 640, début: [100, 480], par: 190,
  solides: [[0, 480, 620, 200], [740, 480, 380, 200], [1520, 620, 520, 200], [2420, 520, 300, 200], [2860, 440, 150, 300], [3330, 330, 140, 400], [3900, 540, 1100, 200]],
  branches: [[2000, 500, 100], [2740, 400, 100], [350, 380, 120], [900, 360, 120]],
  pentes: [[1120, 480, 1520, 620], [3470, 330, 3900, 540]],
  lianes: [{ x: 2160, y: 230, l: 300 }, { x: 3120, y: 100, l: 300 }],
  ressorts: [[2600, 506]],
  caisses: [[300, 448, 'b'], [1640, 588, 'f'], [1790, 588, 'g']],
  points: [[780, 480], [1560, 620], [2460, 520], [3940, 540]],
  ennemis: [['singe', 300, 480, 150, 560], ['serpent', 900, 480, 780, 1060], ['oiseau', 1250, 420, 1130, 1400], ['singe', 1800, 620, 1580, 2000], ['oiseau', 2200, 340, 2060, 2400], ['serpent', 2500, 520, 2440, 2700], ['oiseau', 3650, 300, 3480, 3850]],
  boss: { x: 4600, y: 540, x0: 3960, x1: 4900 },
  arène: { x: 3990, porte: 3930 },
  arrivée: { x: 4880, y: 440, l: 70, h: 100 },
  objets: [
    ...ligne(160, 440, 4), ...ligne(780, 440, 4), ...arc(1130, 1500, 420, 70, 8), ...ligne(1560, 580, 4), ...arc(2040, 2430, 400, 100, 10),
    ...ligne(2440, 480, 4), ...ligne(2880, 400, 3), ...arc(3020, 3320, 330, 80, 7), ...ligne(3350, 290, 3), ...arc(3480, 3880, 330, 30, 8), ...ligne(4020, 500, 4),
    ['g', 1000, 320], ['g', 3860, 480], ['f', 400, 440], ['f', 1600, 580], ['f', 2500, 480], ['f', 3880, 500], ['f', 4100, 500],
    ...lettres([960, 330], [1330, 380], [2130, 470], [2790, 370], [3200, 330], [3560, 330]),
    ...croquis([420, 350], [2940, 340]),
  ],
}

export const NIVEAUX = [niveau1, niveau2, niveau3]
export const COMPTE_NIVEAUX = NIVEAUX.length
export const LETTRES = ['T', 'A', 'R', 'Z', 'A', 'N']
