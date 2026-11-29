// Niveaux de « Tarzan » : données pures (aucune dépendance). Repère : x vers la droite, y vers le bas, en pixels logiques (vue 640×360).
// solides  [x, y, l, h]       blocs pleins (sol, troncs)
// branches [x, y, l]          plates-formes qu'on traverse par en dessous et dont on peut redescendre (bas)
// pentes   [x0, y0, x1, y1]   troncs inclinés : on y glisse (« surf d'arbre »)
// lianes   { x, y, l }        point d'accroche et longueur
// ressorts [x, y]             feuilles élastiques (y = dessus)
// caisses  [x, y, contenu]    caisses à casser (coup de poing au sol / fruit lancé)
// points   [x, piedsY]        totems de reprise
// ennemis  [type, x, piedsY, x0, x1]
// objets   ['b'|'f'|'g'|'k'|'L'|'c', x, y, indice]   pièce (100 = 1 vie), fruit (indice = puissance 0-3), banane (soin), couteau, lettre (T-A-R-Z-A-N), morceau de croquis (0-3)

const arc = (x0, x1, y, h, n) => Array.from({ length: n }, (_, k) => { const u = n === 1 ? 0.5 : k / (n - 1); return ['b', Math.round(x0 + (x1 - x0) * u), Math.round(y - Math.sin(u * Math.PI) * h)] })
const ligne = (x0, y, n, dx = 28) => Array.from({ length: n }, (_, k) => ['b', x0 + k * dx, y])
// Tronc courbe : spline de Catmull-Rom échantillonnée en petits segments [x0,y0,x1,y1,chaîne] (la physique suit la courbe).
let chaînes = 0
const tronc = (pts, pas = 26) => {
  const id = ++chaînes, out = [], P = i => pts[Math.max(0, Math.min(pts.length - 1, i))]
  let prev = null
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), m = Math.max(2, Math.ceil((p2[0] - p1[0]) / pas))
    for (let k = (i === 0 ? 0 : 1); k <= m; k++) {
      const t = k / m, t2 = t * t, t3 = t2 * t
      const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      const q = [Math.round(f(p0[0], p1[0], p2[0], p3[0])), Math.round(f(p0[1], p1[1], p2[1], p3[1]))]
      if (prev && q[0] > prev[0]) out.push([prev[0], prev[1], q[0], q[1], id])
      if (!prev || q[0] > prev[0]) prev = q
    }
  }
  return out
}
const lettres = (...pos) => pos.map(([x, y], i) => ['L', x, y, i])
const croquis = (...pos) => pos.map(([x, y, i]) => ['c', x, y, i])

const niveau1 = {
  récit: 'Recueilli par une famille de gorilles, le petit Tarzan découvre la jungle : il doit apprendre à courir sur les troncs géants et à se balancer aux lianes.', nom: 'Bienvenue dans la jungle', sous: 'Gravis les grands troncs, glisse, balance-toi', thème: 0, jeune: true, largeur: 5700, hauteur: 820, début: [110, 720], par: 120,
  solides: [[0, 720, 560, 300], [1420, 470, 260, 400], [2300, 720, 900, 300], [2560, 684, 50, 36], [3440, 640, 300, 300], [4350, 420, 300, 500], [5040, 420, 660, 500]],
  branches: [[1000, 420, 150], [3560, 520, 140], [4800, 300, 120]],
  pentes: [...tronc([[560, 720], [820, 700], [1050, 630], [1250, 530], [1420, 470]]), ...tronc([[1680, 470], [1850, 482], [2000, 540], [2150, 640], [2300, 720]]), ...tronc([[3740, 640], [3900, 622], [4050, 545], [4200, 455], [4350, 420]])],
  lianes: [{ x: 3320, y: 400, l: 300 }],
  cordes: [[4670, 5010, 382]],
  ressorts: [],
  caisses: [[3000, 688, 'c0'], [2800, 688, 'f']],
  cachettes: [[380, 720, 'g'], [1560, 470, 'b'], [2450, 720, 'b'], [5200, 420, 'f']],
  points: [[1450, 470], [2330, 720], [3470, 640], [4380, 420]],
  ennemis: [['lémurien', 1550, 470, 1450, 1660], ['grenouille', 2420, 720, 2330, 2540], ['sanglier', 2900, 720, 2700, 3150], ['singe', 5250, 420, 5080, 5450]],
  arrivée: { x: 5450, y: 320, l: 70, h: 100 },
  objets: [
    ...ligne(200, 680, 6), ['b', 760, 660], ['b', 880, 640], ['b', 1000, 590], ['b', 1130, 530], ['b', 1250, 480], ['b', 1360, 430], ...ligne(1470, 430, 4), ...ligne(1700, 430, 3),
    ['b', 1860, 440], ['b', 1990, 500], ['b', 2100, 590], ['b', 2200, 660], ...ligne(2360, 680, 5), ...arc(2500, 2640, 640, 60, 4), ...arc(3220, 3430, 500, 90, 7), ...ligne(3480, 600, 5),
    ['b', 3830, 580], ['b', 3980, 550], ['b', 4100, 480], ['b', 4230, 400], ...ligne(4400, 380, 8), ...ligne(4690, 345, 9, 30), ...ligne(5090, 380, 5),
    ['g', 1550, 430], ['g', 3600, 480], ['f', 400, 680, 0], ['f', 1500, 430, 1], ['f', 2650, 640, 1], ['f', 5100, 380, 2],
    ...lettres([1040, 560], [1560, 410], [2000, 480], [2800, 620], [3320, 430], [4500, 340]),
    ...croquis([1700, 330, 1], [3600, 420, 2], [4800, 250, 3]),
  ],
}

const niveau2 = {
  récit: 'Pour être accepté par les siens, Tarzan veut prouver qu\'il se déplace dans les arbres aussi bien qu\'un singe.', nom: 'Être un singe', sous: 'Troncs géants, lianes et cordes', thème: 1, largeur: 6200, hauteur: 900, début: [110, 760], par: 150,
  solides: [[0, 760, 500, 300], [1600, 380, 240, 540], [2200, 420, 260, 500], [2840, 400, 200, 520], [3600, 760, 800, 300], [4700, 700, 300, 300], [5400, 500, 800, 500], [4100, 724, 50, 36]],
  branches: [[1100, 380, 150], [2520, 250, 120], [3300, 560, 120], [5100, 560, 130]],
  pentes: [...tronc([[500, 760], [800, 740], [1050, 660], [1250, 545], [1400, 450], [1600, 380]]), ...tronc([[3040, 400], [3200, 422], [3350, 500], [3480, 625], [3600, 760]]), ...tronc([[5000, 700], [5150, 690], [5260, 620], [5360, 530], [5400, 500]])],
  lianes: [{ x: 2020, y: 110, l: 380 }, { x: 4540, y: 400, l: 340 }],
  cordes: [[2480, 2790, 340]],
  ressorts: [[3900, 746]],
  caisses: [[3800, 728, 'c1']],
  cachettes: [[300, 760, 'b'], [1700, 380, 'g'], [3700, 760, 'f'], [5600, 500, 'b']],
  points: [[1630, 380], [2230, 420], [2860, 400], [3640, 760], [4730, 700]],
  ennemis: [['singe', 1700, 380, 1610, 1830], ['aigle', 2350, 300, 2200, 2460], ['sanglier', 3900, 760, 3650, 4200], ['toucan', 4000, 560, 3650, 4350], ['singe', 5600, 500, 5420, 6100], ['lémurien', 6000, 500, 5800, 6150]],
  arrivée: { x: 6050, y: 400, l: 70, h: 100 },
  objets: [
    ...ligne(200, 720, 6), ['b', 760, 700], ['b', 900, 670], ['b', 1050, 610], ['b', 1200, 520], ['b', 1330, 440], ['b', 1480, 390], ...ligne(1640, 340, 5), ...arc(1850, 2200, 280, 110, 9),
    ...ligne(2240, 380, 5), ...ligne(2500, 304, 10, 30), ...ligne(2870, 360, 4), ['b', 3090, 370], ['b', 3230, 410], ['b', 3370, 480], ['b', 3500, 580], ...ligne(3680, 720, 6), ...arc(4420, 4700, 520, 100, 8), ...ligne(4740, 660, 5),
    ['b', 5050, 650], ['b', 5190, 640], ['b', 5300, 570], ['b', 5400, 450], ...ligne(5440, 460, 8), ['g', 1680, 340], ['g', 3300, 520], ['g', 4250, 720], ['f', 450, 720, 1], ['f', 2250, 380, 2], ['f', 3700, 720, 2], ['f', 5500, 460, 3], ['k', 1150, 340],
    ...lettres([1150, 600], [1720, 330], [2020, 300], [2640, 290], [3200, 380], [4560, 520]),
    ...croquis([1100, 330, 0], [2560, 200, 2], [5150, 510, 3]),
  ],
}

const niveau3 = {
  récit: 'Une panthère rôde près de la famille. Devenu grand, Tarzan descend dans la gorge pour l\'affronter.', nom: 'La gorge de la panthère', sous: 'Dernier défi', thème: 2, largeur: 5000, hauteur: 640, début: [100, 480], par: 190,
  solides: [[0, 480, 620, 200], [740, 480, 380, 200], [1520, 620, 520, 200], [2420, 520, 300, 200], [2860, 440, 150, 300], [3330, 330, 140, 400], [3900, 540, 1100, 200]],
  branches: [[2000, 500, 100], [2740, 400, 100], [350, 380, 120], [900, 360, 120]],
  pentes: [[1120, 480, 1520, 620], [3470, 330, 3900, 540]],
  lianes: [{ x: 2160, y: 230, l: 300 }, { x: 3120, y: 100, l: 300 }],
  ressorts: [[2600, 506]],
  caisses: [[300, 448, 'b'], [1640, 588, 'f'], [1790, 588, 'g']],
  points: [[780, 480], [1560, 620], [2460, 520], [3940, 540]],
  ennemis: [['singe', 300, 480, 150, 560], ['serpent', 900, 480, 780, 1060], ['aigle', 1250, 420, 1130, 1400], ['sanglier', 1800, 620, 1580, 2000], ['aigle', 2200, 340, 2060, 2400], ['serpent', 2500, 520, 2440, 2700], ['oiseau', 3650, 300, 3480, 3850]],
  boss: { x: 4600, y: 540, x0: 3960, x1: 4900 },
  arène: { x: 3990, porte: 3930 },
  arrivée: { x: 4880, y: 440, l: 70, h: 100 },
  objets: [
    ...ligne(160, 440, 4), ...ligne(780, 440, 4), ...arc(1130, 1500, 420, 70, 8), ...ligne(1560, 580, 4), ...arc(2040, 2430, 400, 100, 10),
    ...ligne(2440, 480, 4), ...ligne(2880, 400, 3), ...arc(3020, 3320, 330, 80, 7), ...ligne(3350, 290, 3), ...arc(3480, 3880, 330, 30, 8), ...ligne(4020, 500, 4),
    ['g', 1000, 320], ['g', 3860, 480], ['f', 400, 440, 1], ['f', 1600, 580, 2], ['f', 2500, 480, 2], ['f', 3880, 500, 3], ['f', 4100, 500, 3], ['k', 780, 440],
    ...lettres([960, 330], [1330, 380], [2130, 470], [2790, 370], [3200, 330], [3560, 330]),
    ...croquis([420, 350, 0], [2940, 340, 1], [2050, 420, 2], [3560, 280, 3]),
  ],
}


const niveauRuée = {
  récit: 'Un troupeau d\'éléphants affolés dévale la piste : Tarzan doit courir plus vite que lui.', nom: 'La ruée', sous: 'Cours : le troupeau te poursuit !', thème: 1, largeur: 4600, hauteur: 640, début: [150, 480], par: 80,
  poursuite: { x0: -380, v: 3.1 },
  solides: [[0, 480, 900, 200], [1010, 480, 500, 200], [1750, 420, 500, 260], [2500, 480, 700, 200], [3320, 480, 500, 200], [3820, 440, 780, 240], [520, 444, 40, 36], [790, 432, 50, 48], [2800, 440, 40, 40], [3020, 430, 50, 50], [4060, 400, 40, 40]],
  branches: [[920, 400, 80], [3220, 410, 90]],
  pentes: [[1510, 480, 1738, 420], [2250, 420, 2500, 480]],
  lianes: [], ressorts: [], caisses: [[1300, 448, 'f']],
  points: [[1030, 480], [1780, 420], [2540, 480], [3340, 480]],
  ennemis: [],
  arrivée: { x: 4480, y: 340, l: 70, h: 100 },
  objets: [
    ...ligne(250, 440, 5), ...arc(480, 580, 380, 60, 4), ...arc(760, 880, 370, 60, 4), ...arc(900, 1020, 400, 50, 4), ...ligne(1060, 440, 6), ...ligne(1540, 430, 5, 36), ...ligne(1800, 380, 6),
    ...ligne(2300, 380, 5, 36), ...ligne(2560, 440, 5), ...arc(2780, 2900, 380, 60, 4), ...arc(2990, 3100, 370, 60, 4), ...arc(3180, 3340, 390, 70, 5), ...ligne(3380, 440, 6), ...ligne(3860, 400, 8),
    ['g', 1300, 400], ['g', 3500, 440], ['f', 400, 440, 1], ['f', 2600, 440, 2],
    ...lettres([620, 380], [1100, 420], [1630, 380], [2100, 350], [2900, 360], [3600, 400]),
    ...croquis([800, 340, 0], [2000, 300, 1], [3100, 330, 2], [4100, 340, 3]),
  ],
}

const niveauNage = {
  récit: 'Pour rejoindre l\'autre rive, Tarzan plonge dans la rivière où guettent les crocodiles.', nom: 'À la nage', sous: 'Nage entre les rochers, méfie-toi des crocodiles', thème: 3, nage: true, largeur: 3400, hauteur: 640, début: [120, 300], par: 90,
  solides: [[0, 560, 3400, 200], [0, 0, 3400, 50], [620, 400, 90, 160], [930, 50, 80, 210], [1250, 330, 100, 230], [1600, 50, 90, 250], [1900, 420, 110, 140], [2250, 50, 100, 200], [2560, 300, 100, 260], [2900, 50, 90, 230]],
  branches: [], pentes: [], lianes: [], ressorts: [], caisses: [[1100, 528, 'f'], [2400, 528, 'g']],
  points: [[1180, 480], [2200, 480]],
  ennemis: [['croco', 800, 330, 700, 1100], ['croco', 1500, 470, 1380, 1850], ['croco', 2100, 240, 1950, 2400], ['croco', 2800, 440, 2680, 3050]],
  arrivée: { x: 3290, y: 60, l: 70, h: 500 },
  objets: [
    ...ligne(200, 300, 6), ...ligne(540, 360, 4), ...arc(700, 900, 200, 60, 6), ...ligne(1020, 360, 5), ...arc(1380, 1560, 220, 70, 6), ...ligne(1720, 380, 5),
    ...ligne(2030, 260, 6), ...ligne(2370, 400, 5), ...arc(2700, 2880, 240, 60, 6), ...ligne(3000, 330, 6), ['g', 900, 480], ['g', 2500, 470], ['f', 450, 440, 1], ['f', 1800, 480, 2],
    ...lettres([520, 440], [800, 250], [1300, 270], [1850, 330], [2450, 440], [3100, 260]),
    ...croquis([760, 500, 0], [1650, 340, 1], [2200, 150, 2], [3000, 500, 3]),
  ],
}

const niveauCamp = {
  récit: 'Des chasseurs ont installé leur camp au cœur de la jungle. Tarzan s\'y faufile, une lance à la main.',
  nom: 'Le camp des chasseurs', sous: 'Chasseurs, rhinocéros et toucans', thème: 4, largeur: 4900, hauteur: 800, début: [120, 700], par: 140,
  solides: [[0, 700, 900, 300], [1000, 700, 700, 300], [1800, 700, 900, 300], [3050, 700, 800, 300], [4180, 700, 720, 300], [2450, 664, 46, 36]],
  branches: [[1500, 420, 380], [3300, 560, 120]],
  grimpes: [[1550, 420, 700]],
  pentes: [], ressorts: [],
  lianes: [{ x: 2860, y: 380, l: 300 }],
  cordes: [[3870, 4140, 600]],
  caisses: [[420, 668, 'f'], [2300, 668, 'c0'], [3600, 668, 'g']],
  cachettes: [[1250, 700, 'j'], [2000, 700, 'b'], [3200, 700, 'g']],
  points: [[1020, 700], [1820, 700], [3070, 700], [4200, 700]],
  ennemis: [['chasseur', 700, 700, 560, 890], ['grenouille', 1200, 700, 1060, 1420], ['toucan', 1300, 480, 1050, 1650], ['rhino', 2200, 700, 1860, 2420], ['chasseur', 3450, 700, 3250, 3820], ['toucan', 3300, 500, 3080, 3750], ['chasseur', 4500, 700, 4350, 4640]],
  arrivée: { x: 4760, y: 600, l: 70, h: 100 },
  objets: [
    ...ligne(200, 660, 6), ...arc(880, 1020, 600, 60, 5), ...ligne(1060, 660, 5), ...ligne(1520, 380, 10, 34), ...arc(1690, 1810, 600, 60, 4), ...ligne(1860, 660, 6), ...arc(2700, 3050, 520, 110, 9),
    ...ligne(3090, 660, 5), ...ligne(3890, 560, 8, 32), ...ligne(4220, 660, 6), ['j', 1700, 380], ['j', 3320, 520], ['g', 1300, 660], ['f', 900, 620, 1], ['f', 2600, 660, 2], ['f', 3500, 660, 3], ['k', 600, 660],
    ...lettres([760, 600], [1580, 340], [2150, 600], [2860, 480], [3360, 520], [4400, 600]),
    ...croquis([1840, 330, 1], [3000, 420, 2], [4060, 480, 3]),
  ],
}

const niveauClayton = {
  récit: 'Clayton veut capturer la famille de gorilles. Tarzan doit l\'arrêter, une bonne fois pour toutes.',
  nom: 'Face à Clayton', sous: 'Le combat final', thème: 4, largeur: 3000, hauteur: 760, début: [120, 660], par: 120,
  solides: [[0, 660, 1000, 300], [1100, 660, 1900, 300]],
  branches: [[400, 540, 120], [1900, 520, 140], [2400, 520, 140]],
  grimpes: [[760, 420, 660]], pentes: [], ressorts: [], lianes: [], cordes: [],
  caisses: [[300, 628, 'f'], [1300, 628, 'g']],
  points: [[1120, 660]],
  ennemis: [['chasseur', 700, 660, 560, 980], ['grenouille', 1250, 660, 1130, 1450]],
  boss: { type: 'clayton', x: 2500, y: 660, x0: 1560, x1: 2960 },
  arène: { x: 1560, porte: 1500 },
  arrivée: { x: 2880, y: 560, l: 70, h: 100 },
  objets: [
    ...ligne(180, 620, 5), ...ligne(420, 500, 4), ...arc(980, 1120, 580, 60, 5), ...ligne(1150, 620, 6), ...ligne(1920, 480, 4), ...ligne(2420, 480, 4), ...ligne(1600, 620, 4), ...ligne(2600, 620, 4),
    ['j', 1350, 620], ['j', 1450, 620], ['g', 1980, 480], ['g', 2480, 480], ['f', 500, 620, 2], ['f', 1200, 620, 3], ['f', 2100, 620, 3], ['k', 900, 620],
    ...lettres([460, 500], [760, 380], [1060, 560], [1700, 600], [2000, 470], [2500, 470]),
    ...croquis([780, 330, 0], [1400, 560, 1], [2200, 560, 2], [2700, 600, 3]),
  ],
}

const niveau4 = {
  récit: 'Les dessins de Jane ont tous été retrouvés : la clairière secrète s\'ouvre, pleine de pièces et de fruits.', nom: 'Clairière des croquis', sous: 'Niveau bonus : pièces et fruits à volonté', thème: 1, bonus: true, largeur: 3000, hauteur: 640, début: [100, 480], par: 70,
  solides: [[0, 480, 700, 200], [840, 480, 400, 200], [1480, 440, 360, 240], [2080, 480, 920, 200]],
  branches: [[300, 380, 120], [900, 360, 120], [1520, 330, 120], [2300, 360, 140]],
  pentes: [],
  lianes: [{ x: 780, y: 120, l: 340 }, { x: 1360, y: 110, l: 340 }, { x: 1960, y: 130, l: 340 }],
  ressorts: [[2500, 466]],
  caisses: [[500, 448, 'f'], [1000, 448, 'g'], [2200, 448, 'f']],
  points: [[880, 480], [1520, 440], [2120, 480]],
  ennemis: [],
  arrivée: { x: 2880, y: 380, l: 70, h: 100 },
  objets: [
    ...ligne(160, 440, 5), ...arc(700, 840, 400, 70, 5), ...ligne(900, 440, 6), ...arc(1230, 1480, 380, 90, 8), ...ligne(1540, 400, 6), ...arc(1840, 2080, 380, 90, 7),
    ...ligne(2120, 440, 8), ...arc(2420, 2700, 300, 100, 9), ...ligne(2740, 440, 4), ['g', 420, 340], ['g', 1230, 380], ['f', 600, 440, 3], ['f', 1700, 400, 3],
    ...lettres([330, 340], [930, 320], [1570, 290], [2330, 320], [2520, 250], [2800, 440]),
    ...croquis([1000, 400, 0], [1700, 260, 1], [2250, 400, 2], [2900, 330, 3]),
  ],
}

export const NIVEAUX = [niveau1, niveau2, niveau3, niveauRuée, niveauNage, niveauCamp, niveauClayton, niveau4]
export const COMPTE_NIVEAUX = NIVEAUX.length
export const LETTRES = ['T', 'A', 'R', 'Z', 'A', 'N']
