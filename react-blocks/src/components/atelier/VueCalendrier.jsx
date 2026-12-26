// Étape 3 : le calendrier en haut et, juste dessous, un seul panneau qui montre une chose à la fois : un jour, une séance ou
// un objectif. On touche et c'est fait tout de suite ; « Annuler » défait. Logique : lib/atelier (calendrier, seances, series).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { FOYERS, foyerDeLEspace } from '../../lib/foyers'
import { lireLocal } from '../../lib/donneesFoyer'
import { construireIndex } from '../../lib/agendaIndex'
import { ajouter, capacité, dateCourte, écart, heures, jour, lundi, nouvelleTâche, réaliséDe } from '../../lib/plan/moteur'
import { libre, météo, poser, poserDevant, réglerJour, répartir, resteÀPoser, séancesLe } from '../../lib/atelier/calendrier'
import { chevauche, cocher, débordeDe, enleverObjectif, enleverTâche, heureFr, poserIci, poserNouvelle, viderJours } from '../../lib/atelier/seances'
import { changerRythme, décalerAu, estRépétée, finirLe, jourHabituel, prolonger, prolongerJusquà, poserSautés, raccourcir, ramener, régler, répéter, répétitionDe, rythmeEnMots, suite as suivantes, suitesDe, supprimerSéance, voisine } from '../../lib/atelier/series'
import { fusionner } from '../../lib/fusion'
import { aplatir, avecAccord, couleurDe, jourLong, moisCourt, majuscule, nomDuJour, phrase, pluriel } from './outils'
import Grille from './Grille'
import PanneauJour from './PanneauJour'
import { PanneauDeplacer, PanneauSeance, PanneauSupprimer } from './PanneauSeance'
import { PanneauObjectif, PanneauRemplir } from './PanneauObjectif'
import Tete, { Corbeille } from './Tete'
import MonRythme from './MonRythme'
import Reinitialiser from './Reinitialiser'

const NOMS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
const SUR_SÉANCE = ['séance', 'déplacer', 'supprimer']
const finie = t => t.statut === 'terminée' || t.statut === 'abandonnée'
// la tâche en cours qui porte déjà ce nom (celles d'une certification appartiennent à Mon plan)
const TOUS = [1, 2, 3, 4, 5, 6, 0]
const tâcheNommée = (plan, titre) => plan.tâches.find(t => !finie(t) && aplatir(t.titre) === aplatir(titre) && plan.objectifs.find(o => o.id === t.objectifId)?.type !== 'certification')

// Glisser une séance ou une tâche jusqu'à un jour, à la souris seulement : au doigt, on touche (« Déplacer », pastilles).
function useGlisser(déposer) {
  const [vol, setVol] = useState(null)              // { quoi, x, y, jour }
  const suivi = useRef(null), glissé = useRef(false)
  const jourSous = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-jour]')?.dataset.jour || null
  const finir = () => { suivi.current = null; setVol(null) }
  const poignée = quoi => ({
    onPointerDown: e => { glissé.current = false; if (e.pointerType === 'mouse' && !e.button) { e.currentTarget.setPointerCapture(e.pointerId); suivi.current = { quoi, x: e.clientX, y: e.clientY } } },
    onPointerMove: e => {
      const s = suivi.current
      if (!s || (!glissé.current && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6)) return
      glissé.current = true
      setVol({ quoi, x: e.clientX, y: e.clientY, jour: jourSous(e) })
    },
    onPointerUp: e => { const s = suivi.current, d = glissé.current ? jourSous(e) : null; finir(); setTimeout(() => { glissé.current = false }, 0); if (s && d) déposer(quoi, d) },
    onPointerCancel: finir,
    onClickCapture: e => { if (glissé.current) { glissé.current = false; e.stopPropagation(); e.preventDefault() } },
  })
  return [vol, poignée]
}

export default function VueCalendrier({ ctx }) {
  const { atelier, plan, espace, auj, toutes, agir, annoncer, lire, aller } = ctx
  // ce que montre le panneau : { type: 'jour' | 'séance' | 'déplacer' | 'supprimer' | 'plusieurs' | 'objectif' | 'remplir', id… }
  const [panneau, setPanneau] = useState(() => (ctx.objectifÀOuvrir != null ? { type: 'objectif', id: ctx.objectifÀOuvrir } : { type: 'jour' }))
  const [choisi, setChoisi] = useState(auj), [repère, setRepère] = useState(auj), [vue, setVue] = useState('cinq')
  const [proposition, setSuite] = useState(null)     // proposé après une action : { id, sorte, bouton, agir, jeton… }
  // elle n'a de sens que juste après : annulée ou suivie d'une autre action, elle disparaît
  const suite = proposition?.jeton === ctx.jeton ? proposition : null
  const [réglages, setRéglages] = useState(false), [remise, setRemise] = useState(null)
  const racine = useRef(null), ligneMois = useRef(null), cadre = useRef(null), titre = useRef(null), àFaire = useRef(null), ouvreur = useRef(null), verrou = useRef(0), inerteJusquà = useRef(0), touchée = useRef(-1000)
  // Quand le panneau change, un autre bouton arrive sous le doigt : pendant un instant, il ne répond pas. Un double toucher
  // ne peut donc ni supprimer la ligne du dessous, ni répondre à une question qu'on n'a pas lue.
  const figer = durée => {
    const e = cadre.current
    if (!e) return
    clearTimeout(verrou.current); e.style.pointerEvents = 'none'
    verrou.current = setTimeout(() => { e.style.pointerEvents = '' }, durée); inerteJusquà.current = performance.now() + durée
  }
  // Un téléphone lent peut traiter ce second toucher après le délai : c'est l'heure où il a été fait qui compte. Au clavier
  // (`detail` à 0), rien n'est retenu.
  const retenir = e => { if (e.detail && e.timeStamp < inerteJusquà.current) { e.preventDefault(); e.stopPropagation() } }
  useEffect(() => () => clearTimeout(verrou.current), [])

  // ---------- ce qui est montré ----------
  const tâches = useMemo(() => new Map(plan.tâches.map(t => [t.id, t])), [plan.tâches])
  const là = p => p.état !== 'manqué' && tâches.has(p.tâcheId), séancesDuJour = d => séancesLe(plan, d)
  // la séance ouverte se retrouve par son identifiant ; disparue (raccourcie, supprimée ailleurs), la plus proche de la même répétition
  const trouvée = SUR_SÉANCE.includes(panneau.type) ? plan.placements.find(p => p.id === panneau.id && là(p)) : null
  const séance = trouvée || (SUR_SÉANCE.includes(panneau.type) ? voisine(plan, panneau.série, panneau.date, auj) : null)
  const objectif = plan.objectifs.find(o => o.id === panneau.id), surObjectif = panneau.type === 'objectif' || panneau.type === 'remplir'
  const type = SUR_SÉANCE.includes(panneau.type) ? (trouvée ? panneau.type : séance ? 'séance' : 'jour') : surObjectif && panneau.id && !objectif ? 'jour' : panneau.type
  const jourMontré = type === 'jour' || !séance ? choisi : séance.date, surObj = type === 'objectif' || type === 'remplir'
  const t = séance && tâches.get(séance.tâcheId), répétée = !!séance && estRépétée(plan, séance), certif = !!t && plan.objectifs.find(o => o.id === t.objectifId)?.type === 'certification'
  const proposé = useMemo(() => (panneau.type === 'remplir' ? répartir(plan, panneau.id, { rythme: panneau.rythme, devant: panneau.devant, semaine: atelier.rythme, auj }) : null), [panneau, plan, atelier.rythme, auj])

  // cinq semaines à partir de celle-ci : pour planifier, c'est la suite qui compte, pas le début du mois
  const cinq = vue === 'cinq', début = lundi(repère), dates = Array.from({ length: cinq ? 35 : 7 }, (_, k) => ajouter(début, k))
  const répétition = type === 'séance' && répétée && !certif ? répétitionDe(plan, séance.série, auj) : null
  const plus = new Set(répétition ? suitesDe(plan, séance.série, dates.at(-1), auj) : [])
  const [m1, m2] = [moisCourt(dates[0]), moisCourt(dates.at(-1))]

  // Programme de cet espace : échéances et tâches planifiées, en lecture seule
  const ailleurs = useMemo(() => {
    const nom = espace.endsWith('pro') ? 'Pro' : 'Perso', m = new Map()
    try { for (const [d, l] of construireIndex(lireLocal, FOYERS[foyerDeLEspace(espace)], auj)) { const x = l.filter(e => e.espace === nom && e.lien.startsWith('/taches') && e.type !== 'quotidienne'); if (x.length) m.set(d, x) } } catch { /* données illisibles : calendrier sans elles */ }
    return m
  }, [espace, auj])

  // ---------- focus et défilement après un changement de panneau ----------
  // Seulement en ouvrant quelque chose, jamais en touchant un jour : on défile de ce qui manque au panneau, au plus jusqu'à ce
  // que la ligne du mois touche les étapes ; et si la page avait défilé, la grille revient. On la voit donc toujours entière.
  useLayoutEffect(() => { figer(type === 'supprimer' ? 600 : 400) }, [type, panneau.id])
  useEffect(() => {
    const f = àFaire.current
    if (!f) return
    àFaire.current = null
    if (f.focus !== false) {
      const cible = f.focus instanceof Element ? f.focus : f.focus ? racine.current?.querySelector(f.focus) : titre.current
      cible?.focus({ preventScroll: true })
      if (!cible || document.activeElement !== cible) titre.current?.focus({ preventScroll: true })
    }
    if (!f.voir) return
    const étapes = document.querySelector('.at-etapes'), haut = étapes ? étapes.offsetHeight + (parseFloat(getComputedStyle(étapes).top) || 0) : 0
    const place = ligneMois.current.getBoundingClientRect().top - haut, manque = cadre.current.getBoundingClientRect().bottom + 12 - window.innerHeight
    const large = window.innerWidth >= 960      // le panneau est à côté de la grille : il n'y a qu'à la ramener si elle est partie
    const y = place < 0 ? place : large ? 0 : f.voir === 'haut' ? place : Math.max(0, Math.min(manque, place))
    if (Math.abs(y) > 2) window.scrollBy({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  })
  const montrer = d => { if (!dates.includes(d)) setRepère(d) }
  // après « Répéter » ou « + », il reste toujours une rangée sous la nouvelle fin : les « + » y attendent, au même endroit
  const montrerFin = d => { if (d && !(cinq ? dates.slice(0, 28) : dates).includes(d)) setRepère(cinq ? ajouter(lundi(d), -21) : d) }
  const ouvrirJour = (d, focus) => { setPanneau({ type: 'jour' }); setChoisi(d); setSuite(null); montrer(d); if (focus) àFaire.current = { focus } }
  const ouvrirSéance = p => { setPanneau({ type: 'séance', id: p.id, série: p.série, date: p.date }); setChoisi(p.date); setSuite(null); montrer(p.date); àFaire.current = { voir: 'panneau' } }
  const ouvrirObjectif = id => { ctx.choisirObjectif(id); setPanneau({ type: 'objectif', id }); setSuite(null); àFaire.current = { voir: 'haut' } }
  const revenir = () => {
    if (type === 'déplacer' || (type === 'supprimer' && panneau.retour === 'séance')) { setPanneau(q => ({ ...q, type: 'séance' })); àFaire.current = {} }
    else if (type === 'remplir') { setPanneau({ type: 'objectif', id: panneau.id }); if (panneau.repère) setRepère(panneau.repère); àFaire.current = {} }
    else ouvrirJour(jourMontré, séance ? `[data-seance="${séance.id}"] .at-nu` : surObj ? `[data-objectif="${panneau.id}"]` : '.at-plusieurs')
  }
  const ouvrirFenêtre = f => { ouvreur.current = document.activeElement; f() }
  const fermerFenêtre = f => { f(); àFaire.current = { focus: ouvreur.current } }
  useEffect(() => {
    if (type === 'jour' || réglages || remise != null) return
    const k = e => { if (e.key === 'Escape' && !e.defaultPrevented) revenir() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  // ---------- proposer la suite ----------
  // « Pareil pour les suivantes » : un essai à blanc sur le plan d'avant dit combien suivraient vraiment. L'appliquer repart
  // d'avant ces changements, et un seul « Annuler » les défait tous. Une séance passée n'entraîne pas celles à venir.
  // `déjà` : la proposition précédente, quand ce changement s'y ajoute. `sans(plan)` : ce plan, moins ces changements.
  const proposerPareil = (p, r, { déjà, champs, refaire, bouton, dire }) => {
    const sansCeluiCi = cur => fusionner(r.plan, r.avant, cur), sans = déjà ? cur => déjà.sans(sansCeluiCi(cur)) : sansCeluiCi
    const essai = p.date >= auj && estRépétée(r.avant, p) ? refaire(sans(r.plan)) : null, n = essai && !essai.raison ? essai.nombre - 1 : 0
    setSuite(n < 1 ? null : { id: p.id, sorte: 'pareil', jeton: r.jeton, sans, champs, bouton: bouton(n), agir: () => { if (!agir(cur => refaire(sans(cur)), x => dire(x.nombre), { depuis: sans }).raison) { setSuite(null); àFaire.current = {} } } })
  }
  const jours = l => l.map(dateCourte).join(', '), ajoutées = r => `${pluriel(r.ajoutées.length, 'séance ajoutée', 'séances ajoutées')}, ${phrase(`jusqu'au ${dateCourte(r.ajoutées.at(-1))}`)}${etSautés(r)}`
  const etSautés = r => (r.sautés?.length ? ` ${pluriel(r.sautés.length, 'jour sauté', 'jours sautés')}, faute de place.` : '')
  // jours pleins : sautés et dits ; on peut les poser quand même
  const proposerPleins = (p, série, r) => setSuite(!r.sautés?.length ? null : {
    id: p.id, sorte: 'pleins', jeton: r.jeton, bouton: 'Poser quand même',
    texte: `${r.sautés.length > 1 ? 'Sautés' : 'Sauté'}, faute de place : ${jours(r.sautés.slice(0, 4))}${r.sautés.length > 4 ? '…' : ''}`,
    agir: () => { const finDe = x => répétitionDe(x.plan, série, auj).fin, q = agir(cur => poserSautés(cur, série, r.sautés, auj), x => `${pluriel(x.ajoutées.length, 'séance ajoutée', 'séances ajoutées')}, ${phrase(`jusqu'au ${dateCourte(finDe(x))}`)}`); if (!q.raison) { setSuite(null); montrerFin(finDe(q)); àFaire.current = {} } },
  })

  // ---------- gestes ----------
  const heureDe = tâcheId => toutes.find(i => i.tâcheId === tâcheId)?.heure || undefined     // « à 18h30 » écrit dans l'idée
  const direPose = d => r => `${phrase(`${avecAccord(r.minutes, 'posée')} le ${dateCourte(d)}`)}${r.gêne ? ` Attention : ${r.gêne}` : r.déborde ? ` Ce jour déborde de ${heures(r.déborde)}.` : r.reste ? ` Il reste ${heures(r.reste)} à poser.` : ''}`
  const poserAu = (d, calcul) => { const r = agir(calcul, direPose(d)); if (!r.raison) ouvrirSéance({ id: r.id, date: d }) }
  // heure et durée changées l'une après l'autre : « Pareil pour les suivantes » vaut pour les deux
  const changer = (p, champs, dire) => {
    const déjà = suite?.sorte === 'pareil' && suite.id === p.id && suite.champs ? suite : null, tous = { ...déjà?.champs, ...champs }
    const r = agir(cur => régler(cur, p.id, champs, 'une', auj), dire)
    if (r.raison) return
    proposerPareil(p, r, {
      déjà, champs: tous, refaire: cur => régler(cur, p.id, tous, 'suite', auj), bouton: n => (n > 1 ? `Pareil pour les ${n} suivantes` : 'Pareil pour la suivante'),
      dire: n => `${pluriel(n, 'séance')}${tous.minutes ? ` de ${heures(tous.minutes)}` : ''}${tous.heure ? ` à ${heureFr(tous.heure)}` : tous.heure === '' ? ' sans heure' : ''}.`,
    })
  }
  // l'aperçu doit se voir : la grille va à sa première séance si aucune n'est à l'écran
  const montrerAperçu = (id, rythme, devant) => { const l = répartir(plan, id, { rythme, devant, semaine: atelier.rythme, auj }).séances; if (l.length && !l.some(x => dates.includes(x.date))) setRepère(l[0].date) }
  const gestes = {
    revenir, ouvrir: ouvrirSéance,
    poser: (tâcheId, d = choisi) => poserAu(d, p => poserIci(p, tâcheId, d, { heure: heureDe(tâcheId), auj })),
    // écrit dans un jour : une tâche du même nom reçoit une séance de plus, sinon la tâche est créée avec sa séance
    ajouter: v => poserAu(v.date, p => { const même = tâcheNommée(p, v.titre); return même ? poserIci(p, même.id, v.date, { minutes: v.minutes, heure: v.heure, auj }) : poserNouvelle(p, v) }),
    // dans la liste des retards, la ligne s'en va et la suivante remonte sous le doigt
    cocher: p => { agir(cur => { const x = cocher(cur, p.id, auj); return { plan: x, m: réaliséDe(x, p.tâcheId) - réaliséDe(cur, p.tâcheId) } }, x => (x.m ? `${avecAccord(x.m, 'enregistrée')}.` : 'Séance faite : ton temps était déjà compté.')); if (p.date !== choisi) figer(400); àFaire.current = {} },
    changerHeure: (p, heure) => { changer(p, { heure }, x => { const g = heure && chevauche(x.plan, x.plan.placements.find(y => y.id === p.id)); return heure ? `${phrase(`Le ${dateCourte(p.date)} à ${heureFr(heure)}`)}${g ? ` En même temps que « ${g} ».` : ''}` : 'Heure enlevée.' }) },
    changerDurée: (p, minutes) => changer(p, { minutes }, () => `Durée : ${heures(minutes)}.`),
    déplacer: () => { setPanneau(q => ({ ...q, type: 'déplacer', id: séance.id })); setSuite(null); àFaire.current = { voir: 'panneau' } },
    déplacerAu: (d, p = séance) => {
      if (d === p.date) { revenir(); return }
      const r = agir(cur => { const x = décalerAu(cur, p.id, d, 'une', auj); return x.raison ? x : { ...x, déborde: débordeDe(x.plan, d) } }, x => `${phrase(`Déplacée au ${dateCourte(d)}`)}${x.déborde ? ` Ce jour déborde de ${heures(x.déborde)}.` : ''}`)
      const avecSuite = cur => décalerAu(cur, p.id, d, 'suite', auj), habituel = jourHabituel(plan, p), déplacées = n => `${pluriel(n, 'séance déplacée', 'séances déplacées')}.`
      if (r.raison) {
        // la place est prise par la répétition elle-même (la semaine d'après, toujours) : proposer de décaler aussi la suite
        const essai = p.date >= auj && p.série ? avecSuite(plan) : null, n = essai?.nombre - 1, autres = n > 1 ? `les ${n} suivantes` : 'la suivante', semaines = écart(habituel, d) / 7
        setSuite(!(n > 0) ? null : { id: p.id, sorte: 'tout', jeton: r.jeton, bouton: semaines === 1 ? `Décaler d'une semaine, avec ${autres}` : `Décaler celle-ci et ${autres}`, agir: () => { if (!agir(avecSuite, x => déplacées(x.nombre)).raison) ouvrirSéance({ id: p.id, série: p.série, date: d }) } })
        return
      }
      ouvrirSéance({ id: p.id, série: p.série, date: d })
      // revenue à son jour, ou partie loin : c'est une exception, les autres ne suivent pas
      if (d === habituel || Math.abs(écart(habituel, d)) > 7) return
      const entière = jour(d).getDay() === jour(habituel).getDay(), nom = nomDuJour(habituel)
      proposerPareil(p, r, { refaire: avecSuite, bouton: n => (entière ? (n > 1 ? `Décaler aussi les ${n} suivantes` : 'Décaler aussi la suivante') : n > 1 ? `Décaler aussi les ${n} ${nom}s suivants` : `Décaler aussi le ${nom} suivant`), dire: déplacées })
    },
    // une séance en retard revient à aujourd'hui ; on reste sur la liste pour traiter la suivante
    ramener: p => { agir(cur => { const x = ramener(cur, p.id, auj); return x.raison ? x : { ...x, déborde: débordeDe(x.plan, auj) } }, x => `Ramenée à aujourd'hui.${x.déborde ? ` Ce jour déborde de ${heures(x.déborde)}.` : ''}`); figer(400); àFaire.current = {} },
    // chaque semaine ; ou chaque jour, jusqu'à la date `jusquau`
    répéter: (p, jusquau, déborder = false) => {
      const r = agir(cur => répéter(cur, p.id, { déborder, ...(jusquau ? { jours: TOUS, jusquau } : {}) }, auj), x => `Chaque ${jusquau ? 'jour' : nomDuJour(p.date)}, ${phrase(`jusqu'au ${dateCourte(x.ajoutées.at(-1))}`)}${etSautés(x)}`)
      if (r.raison) { setSuite(r.sautés.length ? { id: p.id, sorte: 'pleins', jeton: r.jeton, texte: r.raison, bouton: 'Poser quand même', agir: () => gestes.répéter(p, jusquau, true) } : null); return }
      setPanneau({ type: 'séance', id: p.id, série: r.série, date: p.date }); montrerFin(r.ajoutées.at(-1)); proposerPleins(p, r.série, r); àFaire.current = { voir: 'panneau' }
    },
    finirLe: (p, d) => {
      const r = agir(cur => finirLe(cur, p.série, d, auj), x => (x.retirées.length ? `${pluriel(x.retirées.length, 'séance supprimée', 'séances supprimées')}. ${phrase(`Fin le ${dateCourte(répétitionDe(x.plan, p.série, auj).fin)}`)}` : ajoutées(x)))
      if (!r.raison) montrerFin(r.ajoutées.at(-1) || répétitionDe(r.plan, p.série, auj).fin)
      proposerPleins(p, p.série, r)
    },
    prolonger: (p, semaines) => {
      const r = agir(cur => prolonger(cur, p.série, { semaines }, auj), ajoutées)
      if (!r.raison) montrerFin(r.ajoutées.at(-1))
      proposerPleins(p, p.série, r)
    },
    prolongerIci: (p, d) => { const r = agir(cur => prolongerJusquà(cur, p.série, d, auj), ajoutées); if (!r.raison) { montrerFin(d); proposerPleins(p, p.série, r) } },
    raccourcir: (p, semaines) => {
      const r = agir(cur => { const x = raccourcir(cur, p.série, { semaines }, auj); return x.raison ? x : { ...x, fin: répétitionDe(x.plan, p.série, auj).fin } }, x => `${pluriel(x.retirées.length, 'séance supprimée', 'séances supprimées')}. ${phrase(`Fin le ${dateCourte(x.fin)}`)}`)
      setSuite(null); if (!r.raison) montrerFin(r.fin)
    },
    changerJours: (p, liste, j) => {
      const r = agir(cur => changerRythme(cur, p.série, { jours: liste }, {}, auj), x => (liste.includes(j) ? `${NOMS[j]} ajouté : ${pluriel(x.ajoutées.length, 'séance')}.${etSautés(x)}` : `${NOMS[j]} supprimé : ${pluriel(x.retirées.length, 'séance')}.`))
      proposerPleins(p, p.série, r)
    },
    changerIntervalle: (p, v) => {
      const r = agir(cur => changerRythme(cur, p.série, { toutes: v }, { garder: p.créneau || p.date }, auj), x => `${majuscule(rythmeEnMots(répétitionDe(x.plan, p.série, auj)))} : ${x.ajoutées.length ? pluriel(x.ajoutées.length, 'séance ajoutée', 'séances ajoutées') : pluriel(x.retirées.length, 'séance supprimée', 'séances supprimées')}.${etSautés(x)}`)
      proposerPleins(p, p.série, r)
    },
    // une seule question, et seulement s'il y a le choix
    supprimer: p => {
      if (estRépétée(plan, p) && suivantes(plan, p.id, 'toutes', auj).some(x => x.id !== p.id)) { setPanneau({ type: 'supprimer', id: p.id, série: p.série, date: p.date, retour: type === 'séance' ? 'séance' : 'jour' }); setSuite(null); àFaire.current = { voir: 'panneau' } } else gestes.supprimerSéance(p, 'une')
    },
    supprimerSéance: (p, portée) => {
      const nom = tâches.get(p.tâcheId)?.titre, voisins = séancesDuJour(p.date).filter(x => x.id !== p.id && !x.fait)
      const r = agir(cur => {
        const x = supprimerSéance(cur, p.id, portée, auj)
        return x.raison ? x : { ...x, reste: répétitionDe(x.plan, p.série, auj) }
      }, x => {
        if (x.tâcheFinie) return `${pluriel(x.nombre, 'séance supprimée', 'séances supprimées')}. « ${nom} » est finie : son temps reste compté.`
        if (x.tâcheAussi) return x.nombre > 1 ? `${x.nombre} séances et leur tâche supprimées.` : 'Séance et tâche supprimées.'
        const t = x.plan.tâches.find(y => y.id === p.tâcheId), n = x.reste?.futures.length || 0, faites = x.reste?.faites || 0, revient = t && !finie(t) && resteÀPoser(x.plan, t, auj) > 0 ? ` « ${nom} » est de nouveau à poser.` : ''
        if (portée === 'toutes') return `${pluriel(x.nombre, 'séance supprimée', 'séances supprimées')}.${faites ? (faites > 1 ? ` Les ${faites} faites restent.` : ' La séance faite reste.') : revient}`
        if (portée === 'suite') return `${pluriel(x.nombre, 'séance supprimée', 'séances supprimées')}. ${phrase(`Fin le ${dateCourte(x.reste.fin)}`)}`
        return `Séance supprimée.${x.manquée ? ' Elle compte comme manquée.' : !p.épinglé ? ' Mon plan pourra la replacer.' : n > 1 ? ` Les ${n} autres restent.` : n === 1 ? ' L\'autre reste.' : revient}`
      })
      if (r.raison) return
      figer(400)
      ouvrirJour(p.date, voisins.length ? `[data-seance="${voisins[0].id}"] .at-nu` : '.at-tete h2')
    },
    viderJours: () => { const r = agir(cur => viderJours(cur, panneau.jours, auj), x => `${pluriel(x.nombre, 'séance supprimée', 'séances supprimées')}.${x.restent ? ' Celles de Mon plan restent.' : ''}`); if (!r.raison) ouvrirJour(choisi, '.at-plusieurs') },
    remplir: id => { const rythme = plan.objectifs.find(o => o.id === id)?.échéance ? 'régulier' : 'sprint'; setPanneau({ type: 'remplir', id, rythme, devant: false, repère }); montrerAperçu(id, rythme, false); àFaire.current = { voir: 'haut' } },
    choisirRythme: rythme => { setPanneau(q => ({ ...q, rythme, devant: false })); montrerAperçu(panneau.id, rythme, false) },
    passerDevant: () => { setPanneau(q => ({ ...q, devant: true })); montrerAperçu(panneau.id, panneau.rythme, true) }, ouvrirRythme: () => ouvrirFenêtre(() => setRéglages(true)),
    poserProposé: x => {
      const séances = x.séances.map(s => ({ ...s, heure: heureDe(s.tâcheId) })), n = séances.length
      const r = agir(cur => ({ plan: panneau.devant ? poserDevant(cur, séances, auj) : poser(cur, séances, auj) }), () => `${pluriel(n, 'séance posée', 'séances posées')}, ${phrase(`du ${dateCourte(séances[0].date)} au ${dateCourte(séances.at(-1).date)}`)}`)
      if (!r.raison) ouvrirJour(séances[0].date, '.at-tete h2')
    },
    renommer: (t, v) => agir(cur => ({ plan: { ...cur, tâches: cur.tâches.map(x => (x.id === t.id ? { ...x, titre: v } : x)) } }), () => `Renommée : « ${v} ».`),
    ajouterTâche: (objectifId, v) => {
      const o = plan.objectifs.find(x => x.id === objectifId)
      agir(cur => ({ plan: { ...cur, tâches: [...cur.tâches, nouvelleTâche({ objectifId, titre: v.titre, estimation: v.minutes, échéance: v.échéance, fractionnable: v.minutes > 45, horizon: o?.horizon || 'court', ...(v.impact ? { valeur: v.impact, importance: v.impact } : {}), source: { type: 'atelier' } })] } }), () => `« ${v.titre} » ajoutée : ${heures(v.minutes)} à poser.`)
    },
    supprimerTâche: t => {
      const n = plan.placements.filter(p => p.tâcheId === t.id && !p.fait && p.état !== 'manqué' && p.date >= auj).length
      const r = agir((cur, a) => ({ ...enleverTâche(cur, t.id, auj), ...(a.idées.some(i => i.tâcheId === t.id) ? { atelier: { ...a, idées: a.idées.map(i => (i.tâcheId === t.id ? { ...i, tâcheId: null } : i)) } } : {}) }), x => `Tâche supprimée${n ? `, avec ${pluriel(n, 'séance')}` : ''}.${x.gardée ? ' Le temps déjà fait reste compté.' : ''}`)
      if (!r.raison) { figer(400); àFaire.current = {} }
    },
    supprimerObjectif: o => { const r = agir((cur, a) => enleverObjectif(cur, a, o.id, auj), x => `« ${o.titre} » supprimé${x.gardées ? '. Le temps déjà fait reste compté.' : '.'}`); if (!r.raison) { ctx.choisirObjectif(''); ouvrirJour(choisi, '.at-tete h2') } },
    réinitialiser: id => ouvrirFenêtre(() => setRemise(id)),
    tempsDuJour: (d, m) => { agir(cur => ({ plan: réglerJour(cur, d, m) }), x => `${phrase(`${majuscule(dateCourte(d))} : ${m == null ? 'temps habituel' : capacité(x.plan.dispo, d) ? heures(capacité(x.plan.dispo, d)) : 'repos'}`)}`) },
  }
  const [vol, poignée] = useGlisser((quoi, d) => {
    if (quoi.tâcheId) { setChoisi(d); gestes.poser(quoi.tâcheId, d) } else { const p = plan.placements.find(x => x.id === quoi.séanceId); if (p && p.date !== d) gestes.déplacerAu(d, p) }
  })

  const toucher = (d, quand) => {
    if (quand - touchée.current < 400) return      // second toucher d'un double : il ouvrirait le jour, et ce qui est proposé serait perdu
    if (type === 'déplacer') { if (d < auj) annoncer('Ce jour est passé.'); else { touchée.current = quand; gestes.déplacerAu(d) } return }
    if (type === 'plusieurs') { if (d < auj) annoncer('Ce jour est passé.'); else { const l = panneau.jours.includes(d) ? panneau.jours.filter(x => x !== d) : [...panneau.jours, d]; setPanneau(q => ({ ...q, jours: l })); lire(`${majuscule(jourLong(d))} ${l.includes(d) ? 'à vider' : 'gardé'}, ${pluriel(viderJours(plan, l, auj).nombre, 'séance')} à supprimer`) } return }
    if (plus.has(d)) { touchée.current = quand; gestes.prolongerIci(séance, d); return }
    ouvrirJour(d); lire(`${majuscule(jourLong(d))}, ${séancesDuJour(d).length ? pluriel(séancesDuJour(d).length, 'séance') : 'rien de posé'}`)
  }

  // ---------- une case ----------
  const sansElle = type === 'déplacer' ? { ...plan, placements: plan.placements.filter(p => p.id !== séance.id) } : plan
  const caseDe = d => {
    const cap = capacité(plan.dispo, d), siennes = séancesDuJour(d).filter(p => !(panneau.devant && type === 'remplir' && !p.épinglé && !p.fait)), passé = d < auj
    // pâle = pas concerné : ce que Mon plan a calculé, ou tout sauf ce qui est ouvert
    const concernée = p => (type === 'séance' || type === 'déplacer' || type === 'supprimer' ? p.id === séance.id || (!!p.série && p.série === séance.série) : surObj ? (tâches.get(p.tâcheId).objectifId || '') === panneau.id : p.épinglé || p.fait)
    const couches = [
      ...siennes.map(p => ({ id: p.id, minutes: p.minutes, titre: tâches.get(p.tâcheId).titre, couleur: couleurDe(plan, tâches.get(p.tâcheId).objectifId), fait: p.fait, pâle: !concernée(p) })),
      ...(type === 'remplir' ? proposé.séances.filter(s => s.date === d).map((s, k) => ({ id: `a${k}`, minutes: s.minutes, titre: tâches.get(s.tâcheId)?.titre, couleur: couleurDe(plan, panneau.id), fantôme: true })) : []),
    ]
    const pris = couches.reduce((n, c) => n + c.minutes, 0), arrivées = plan.objectifs.filter(o => o.échéance === d), autres = ailleurs.get(d) || [], place = libre(sansElle, d)
    const réservé = atelier.rythme[jour(d).getDay()]?.objectifId, vidé = type === 'plusieurs' ? panneau.jours.includes(d) : undefined
    const fin = répétition && d === répétition.fin, dedans = !!séance && type !== 'jour' && siennes.some(p => p.id === séance.id || (p.série && p.série === séance.série))
    const marque = type === 'plusieurs' ? (vidé ? '✕' : '') : type === 'déplacer' ? (passé || d === séance.date ? '' : dedans ? '—' : place ? heures(place).replace(' min', '′') : 'plein') : plus.has(d) ? '+' : fin ? 'fin' : ''
    const nomRéservé = plan.objectifs.find(o => o.id === réservé)?.titre
    const étiquette = [majuscule(jourLong(d)), d === auj && 'aujourd\'hui', pris ? avecAccord(pris, 'posée') : '', pris > cap && !passé ? `déborde de ${heures(pris - cap)}` : cap ? avecAccord(libre(plan, d), 'libre') : 'repos', nomRéservé && `réservé à ${nomRéservé}`,
      dedans && t.titre, fin && 'fin de la répétition', plus.has(d) && 'prolonger jusqu\'ici', type === 'déplacer' && !passé && !dedans && 'déplacer ici', vidé && 'à vider',
      arrivées.length && `arrivée de ${arrivées.map(o => o.titre).join(' et ')}`, autres.length && `${autres.length} dans Programme`].filter(Boolean).join(', ')
    return {
      cap, pris, couches, étiquette, marque, plus: plus.has(d), vidé, points: autres.length, signe: arrivées.length ? '🏁' : atelier.jours[d]?.emoji || '',
      réservé: nomRéservé ? couleurDe(plan, réservé) : null, interdit: (passé && (type === 'déplacer' || type === 'plusieurs')) || (type === 'déplacer' && dedans && d !== séance.date),
      classes: `${passé ? 'passe ' : ''}${d === auj ? 'auj ' : ''}${!cap && !pris ? 'repos ' : ''}${pris > cap && !passé ? 'plein-a-bord ' : ''}${dedans ? 'anneau ' : ''}${plus.has(d) ? 'suite ' : ''}${vidé ? 'vide ' : ''}`,
    }
  }

  // ---------- écran ----------
  const compte = type === 'plusieurs' ? viderJours(plan, panneau.jours, auj) : null
  const sansObjectif = plan.tâches.some(x => !x.objectifId && !finie(x)), lignes = [...plan.objectifs.map(o => o.id), ...(sansObjectif ? [''] : [])]
  const avancer = n => setRepère(ajouter(repère, (cinq ? 28 : 7) * n))
  return (
    <div className="at-cal" ref={racine}>
      <section className="at-calendrier" aria-label="Calendrier">
        <div className="at-mois-ligne" ref={ligneMois}>
          <button className="at-btn petit" aria-label={cinq ? '4 semaines avant' : 'Semaine d\'avant'} onClick={() => avancer(-1)}>‹</button>
          <h2 aria-live="polite" className={cinq ? undefined : 'serre'}>{cinq ? majuscule(m1 === m2 ? m1 : `${m1} – ${m2}`) : `${jour(dates[0]).getDate()}${m1 === m2 ? '' : ` ${m1}`} – ${jour(dates.at(-1)).getDate()} ${m2}`}</h2>
          <button className="at-btn petit" aria-label={cinq ? '4 semaines après' : 'Semaine d\'après'} onClick={() => avancer(1)}>›</button>
          <button className="at-btn petit" onClick={() => { setRepère(auj); if (type === 'jour') setChoisi(auj) }}>Aujourd'hui</button>
          <button className="at-btn petit at-plusieurs" aria-label="Supprimer plusieurs séances" aria-pressed={type === 'plusieurs'} onClick={() => { if (type === 'plusieurs') { revenir(); return } setSuite(null); setPanneau({ type: 'plusieurs', jours: [] }); àFaire.current = { voir: 'panneau' } }}><Corbeille /></button>
        </div>
        <Grille dates={dates} vue={vue} auj={auj} choisi={type === 'plusieurs' || surObj ? null : jourMontré} rythme={atelier.rythme} caseDe={caseDe} toucher={toucher} montrer={setRepère} survol={vol?.jour} />
      </section>

      <section ref={cadre} onClickCapture={retenir} className="at-carte at-panneau" data-panneau={type} aria-label={type === 'jour' ? 'Jour' : type === 'plusieurs' ? 'Supprimer plusieurs séances' : surObj ? 'Objectif' : 'Séance'}>
        {type === 'jour' && <PanneauJour key={jourMontré} ctx={ctx} date={jourMontré} séances={séancesDuJour(jourMontré)} autres={ailleurs.get(jourMontré) || []} tâcheNommée={x => tâcheNommée(plan, x)} gestes={gestes} poignée={poignée} titreRef={titre} />}
        {type === 'séance' && <PanneauSeance key={panneau.id} ctx={ctx} p={séance} t={t} répétée={répétée} suite={suite} enVue={plus.size > 0} gestes={gestes} titreRef={titre} />}
        {type === 'déplacer' && <PanneauDeplacer ctx={ctx} p={séance} t={t} suite={suite} gestes={gestes} titreRef={titre} />}
        {type === 'supprimer' && <PanneauSupprimer ctx={ctx} p={séance} t={t} gestes={gestes} titreRef={titre} />}
        {type === 'objectif' && <PanneauObjectif key={panneau.id} ctx={ctx} objectifId={panneau.id} gestes={gestes} titreRef={titre} />}
        {type === 'remplir' && <PanneauRemplir ctx={ctx} objectifId={panneau.id} rythme={panneau.rythme} devant={panneau.devant} proposé={proposé} gestes={gestes} titreRef={titre} />}
        {type === 'plusieurs' && (
          <>
            <Tete titreRef={titre} titre="Supprimer plusieurs séances" detail="Touche les jours à vider." />
            {compte.restent > 0 && <p className="at-doux">Les séances de Mon plan restent : il les replacerait.</p>}
            <div className="at-ligne">
              <button className="at-btn danger rempli" disabled={!compte.nombre} onClick={gestes.viderJours}>Supprimer{compte.nombre ? ` ${pluriel(compte.nombre, 'séance')}` : ''}</button>
              <button className="at-btn" onClick={revenir}>Garder</button>
              <button className="at-btn nu" onClick={() => gestes.réinitialiser('*')}>Tout réinitialiser…</button>
            </div>
          </>
        )}
      </section>

      <div className="at-dessous">
        <section aria-label="Mes objectifs">
          <h2>Mes objectifs</h2>
          {lignes.length ? (
            <ul className="at-objectifs">
              {lignes.map(id => {
                const o = plan.objectifs.find(x => x.id === id), m = météo(plan, id, { semaine: atelier.rythme, auj })
                return (
                  <li key={id}>
                    <button data-objectif={id} aria-current={surObj && panneau.id === id ? 'true' : undefined} onClick={() => ouvrirObjectif(id)}>
                      <i className="at-point" style={{ background: couleurDe(plan, id) }} />
                      <span><b>{m.emoji} {o?.titre || 'Tâches perso'}</b><span className="at-doux">{[o?.type === 'certification' ? `${heures(m.fait)} sur ${heures(m.total)}` : m.id === 'fini' ? 'tout est fait' : m.àPoser ? `${heures(m.àPoser)} à poser` : m.total ? 'tout est posé' : 'aucune tâche', m.jours > 0 && `arrivée dans ${pluriel(m.jours, 'jour')}`].filter(Boolean).join(' · ')}</span></span>
                      <span aria-hidden="true">›</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="at-ligne at-entre"><p className="at-doux">Pas encore d'objectif.</p><button className="at-btn" onClick={() => aller(ctx.idées.length ? 'tri' : 'idees')}>{ctx.idées.length ? 'Trier' : 'Noter'} mes idées →</button></div>
          )}
        </section>
        <div className="at-outils">
          <button className="at-btn" onClick={gestes.ouvrirRythme}>Mon rythme</button>
          <button className="at-btn" onClick={() => gestes.réinitialiser('*')}>Réinitialiser</button>
          <button className="at-btn" onClick={() => { setVue(cinq ? 'semaine' : 'cinq'); setRepère(dates.includes(jourMontré) ? jourMontré : dates[0]); àFaire.current = { focus: false, voir: 'haut' } }}>{cinq ? 'Voir une semaine' : 'Voir 5 semaines'}</button>
          <button className="at-btn" disabled={!ctx.défaire} onClick={() => ctx.défaire.faire()}>↶ Annuler</button>
        </div>
        {ctx.défaire && <p className="at-doux">« ↶ Annuler » défait : {ctx.défaire.texte}</p>}
        <p className="at-doux">Plus un jour est rempli, moins il reste de temps. En pâle, les séances de Mon plan.{ailleurs.size ? ' Les points, tes échéances de Programme.' : ''}</p>
      </div>

      {vol && <div className="at-vole" style={{ left: vol.x, top: vol.y }}>{vol.quoi.titre}{vol.jour ? ` → ${dateCourte(vol.jour)}` : ''}</div>}
      {réglages && <MonRythme ctx={ctx} fermer={() => fermerFenêtre(() => setRéglages(false))} />}
      {remise != null && <Reinitialiser ctx={ctx} objectifId={remise} fermer={fait => { if (fait) { setRemise(null); ouvrirJour(auj, '.at-tete h2') } else fermerFenêtre(() => setRemise(null)) }} />}
    </div>
  )
}
