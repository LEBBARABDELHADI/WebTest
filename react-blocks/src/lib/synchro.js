import { useState, useEffect, useRef } from 'react'
import { TOKEN_KEY, lireDepuisGitHub, écrireVersGitHub } from './githubSync'
import { fusionner, réconcilier, copieDe, annoncer } from './fusion'

// Données d'un espace, enregistrées sur l'appareil et synchronisées avec
// leur fichier JSON du dépôt GitHub : lecture à l'ouverture (sans token,
// le dépôt est public), écriture différée après chaque modification si un
// token est connecté. Même fonctionnement que Programme, Notes, Mémoriser.
// Quand on revient sur l'app (onglet ou appli remis au premier plan), appelle
// `relire` — au plus une fois toutes les 20 s. Quand le réseau revient, aussi.
export function useRelectureAuRetour(relire, délai = 20000) {
  const dernierRef = useRef(Date.now())
  const fonctionRef = useRef(relire)
  fonctionRef.current = relire
  useEffect(() => {
    const auRetour = () => {
      if (document.visibilityState !== 'visible' || Date.now() - dernierRef.current < délai) return
      dernierRef.current = Date.now()
      fonctionRef.current()
    }
    const réseau = () => { dernierRef.current = Date.now(); fonctionRef.current() }
    document.addEventListener('visibilitychange', auRetour)
    window.addEventListener('focus', auRetour)
    window.addEventListener('online', réseau)
    return () => {
      document.removeEventListener('visibilitychange', auRetour)
      window.removeEventListener('focus', auRetour)
      window.removeEventListener('online', réseau)
    }
  }, [délai])
}

// Une autre partie de l'app (le minuteur, à la fin d'une séance) ajoute quelque chose à ces données pendant que la page est
// ouverte dessus : c'est la page qui l'écrit, sinon elle l'effacerait en enregistrant sa propre copie. Quand le minuteur a écrit
// lui-même en ligne, la page relit. Voir timer/envois.js.
export function useModificationsExternes(stockage, donnéesRef, setDonnées, setRelecture, prêtRef) {
  useEffect(() => {
    const modifier = e => {
      if (e.detail.stockage !== stockage) return
      e.preventDefault()
      const { fn, suivi } = e.detail, avant = donnéesRef.current
      if (!prêtRef.current) { suivi(avant, avant, false); return } // encore en chargement : le minuteur écrira en ligne, puis on relira
      suivi(avant, fn(avant))
      setDonnées(d => fn(d))
    }
    const relire = e => { if (e.detail.stockage === stockage) { e.preventDefault(); setRelecture(r => r + 1) } }
    window.addEventListener('react-blocs-modifier', modifier)
    window.addEventListener('react-blocs-relire', relire)
    return () => { window.removeEventListener('react-blocs-modifier', modifier); window.removeEventListener('react-blocs-relire', relire) }
  }, [stockage, donnéesRef, setDonnées, setRelecture, prêtRef])
}

export function useDonnéesSynchronisées(config, compléter) {
  const [data, setData] = useState(() => {
    try {
      const brut = localStorage.getItem(config.stockage)
      if (brut) return compléter(JSON.parse(brut))
    } catch { /* ignore */ }
    return compléter(config.données)
  })
  const [copie] = useState(() => copieDe(config.stockage, data))
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [statut, setStatut] = useState(token ? 'chargement' : 'lecture')
  const [erreur, setErreur] = useState('')
  const shaRef = useRef(null)
  const délaiRef = useRef(null)
  const ignorerÉcritureRef = useRef(false)
  const prêtRef = useRef(false)
  const dernierEnvoiRef = useRef(null)
  // Après une erreur passagère, nouvel essai automatique (sans attendre une
  // autre modification).
  const [relance, setRelance] = useState(0)
  // Relecture de GitHub au retour sur l'app, seulement si tout est envoyé
  // (pour ne jamais écraser une modification pas encore partie).
  const [relecture, setRelecture] = useState(0)
  const dataRef = useRef(null)
  useRelectureAuRetour(() => {
    if (!prêtRef.current) return
    if (JSON.stringify(dataRef.current) === (dernierEnvoiRef.current ?? copie.base)) setRelecture(r => r + 1)
    else setRelance(r => r + 1)
  })

  dataRef.current = data
  useModificationsExternes(config.stockage, dataRef, setData, setRelecture, prêtRef)
  // Copie locale écrite un court instant après la dernière modification
  // (pas à chaque mouvement), et tout de suite si on quitte la page.
  useEffect(() => {
    const écrire = () => copie.garder(dataRef.current, dernierEnvoiRef.current ?? copie.base)
    const minuteur = setTimeout(écrire, 300)
    window.addEventListener('pagehide', écrire)
    return () => { clearTimeout(minuteur); window.removeEventListener('pagehide', écrire) }
  }, [data, copie])

  useEffect(() => {
    let annulé = false
    setStatut(s => (s === 'erreur' ? s : token ? 'chargement' : 'lecture'))
    lireDepuisGitHub(token, config.chemin)
      .then(({ data: distant, sha, périmé }) => {
        if (annulé) return
        // Ancienne version servie en retard par GitHub (juste après un de
        // nos enregistrements) : on garde ce qu'on a, et on relit bientôt.
        if (périmé) setTimeout(() => { if (!annulé) setRelecture(r => r + 1) }, 3000)
        if (périmé && (shaRef.current || copie.là)) { setStatut(token ? 'connecté' : 'lecture-seule'); return }
        shaRef.current = sha
        const distantComplet = compléter(distant)
        // Modifications pas encore envoyées : fusionnées, pas écrasées.
        const { données, àEnvoyer } = réconcilier({ distant: distantComplet, local: dataRef.current, base: dernierEnvoiRef.current ?? copie.base })
        dernierEnvoiRef.current = JSON.stringify(distantComplet)
        if (!àEnvoyer) ignorerÉcritureRef.current = données !== dataRef.current // rien ne change : le prochain changement sera de toi
        dataRef.current = données
        copie.garder(données, dernierEnvoiRef.current, true)
        setData(données)
        // la fusion peut rendre le même objet qu'avant : on déclenche l'envoi explicitement
        if (àEnvoyer) { annoncer('Modifications faites hors ligne ajoutées à la version en ligne'); setRelance(r => r + 1) }
        setStatut(token ? 'connecté' : 'lecture-seule')
      })
      .catch(err => {
        if (annulé) return
        // Fichier pas encore créé (nouvel outil, `créerSiAbsent`) : on part d'un fichier vide ; ce qui est déjà
        // sur l'appareil est gardé et envoyé, et la première écriture crée le fichier.
        if (err.statut === 404 && token && config.créerSiAbsent) {
          shaRef.current = null
          const vide = compléter(config.données)
          // rien en ligne : tout ce qui est sur l'appareil compte comme nouveau (jamais remplacé par du vide)
          const { données, àEnvoyer } = réconcilier({ distant: vide, local: dataRef.current, base: JSON.stringify(vide) })
          dernierEnvoiRef.current = JSON.stringify(vide)
          dataRef.current = données
          copie.garder(données, dernierEnvoiRef.current, true)
          if (!àEnvoyer) ignorerÉcritureRef.current = true
          setData(données)
          if (àEnvoyer) setRelance(r => r + 1)
          setStatut('connecté')
          return
        }
        setStatut('erreur')
        setErreur(err.message)
      })
      .finally(() => { prêtRef.current = true })
    return () => { annulé = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, config.chemin, relecture])

  // Envoi vers GitHub (utilisé par le minuteur et en quittant la page).
  const tokenRef = useRef(token)
  tokenRef.current = token
  const montéRef = useRef(true)
  const enCoursRef = useRef(null)
  const envoyerRef = useRef(null)
  envoyerRef.current = () => {
    clearTimeout(délaiRef.current)
    const t = tokenRef.current
    if (!t || !prêtRef.current) return
    const données = dataRef.current
    const contenu = JSON.stringify(données)
    // Page ouverte sans réseau : la version en ligne n'a pas été lue. On part de la dernière connue de cet appareil, et l'envoi réunira
    // les deux au lieu de remplacer ce qui a été fait ailleurs entre-temps.
    const réf = dernierEnvoiRef.current ?? copie.base
    if (contenu === réf || contenu === enCoursRef.current) return
    enCoursRef.current = contenu
    if (montéRef.current) setStatut('synchronisation')
    écrireVersGitHub(données, t, shaRef.current, config.chemin, JSON.parse(réf))
      .then(({ sha, données: écrites, fusionné }) => {
        shaRef.current = sha
        dernierEnvoiRef.current = fusionné ? JSON.stringify(écrites) : contenu
        if (fusionné) dataRef.current = fusionner(données, dataRef.current, écrites)
        copie.garder(dataRef.current, dernierEnvoiRef.current, true)
        if (!montéRef.current) return
        if (fusionné) {
          setData(courant => fusionner(données, courant, écrites))
          annoncer('Mis à jour avec les changements d\'un autre appareil')
        }
        setStatut('connecté')
      })
      .catch(err => {
        if (!montéRef.current) return
        setStatut('erreur')
        setErreur(err.passagère ? `${err.message} Nouvel essai automatique dans 10 s.` : err.message)
        if (err.passagère) setTimeout(() => setRelance(r => r + 1), 10000)
      })
      .finally(() => { if (enCoursRef.current === contenu) enCoursRef.current = null })
  }

  useEffect(() => {
    if (!token || !prêtRef.current) return
    if (ignorerÉcritureRef.current) { ignorerÉcritureRef.current = false; return }
    if (JSON.stringify(data) === (dernierEnvoiRef.current ?? copie.base)) return
    clearTimeout(délaiRef.current)
    délaiRef.current = setTimeout(() => envoyerRef.current(), 1500)
    return () => clearTimeout(délaiRef.current)
  }, [data, token, config.chemin, relance, copie])

  // En quittant (autre page de l'app, onglet caché, fermeture) : copie
  // locale et envoi tout de suite, sans attendre le minuteur.
  useEffect(() => {
    montéRef.current = true
    const partir = () => {
      copie.garder(dataRef.current, dernierEnvoiRef.current ?? copie.base)
      envoyerRef.current()
    }
    const caché = () => { if (document.visibilityState === 'hidden') partir() }
    document.addEventListener('visibilitychange', caché)
    window.addEventListener('pagehide', partir)
    return () => {
      document.removeEventListener('visibilitychange', caché)
      window.removeEventListener('pagehide', partir)
      montéRef.current = false
      partir()
    }
  }, [copie, config.chemin])

  const connecter = t => {
    const propre = t.trim()
    if (!propre) return
    localStorage.setItem(TOKEN_KEY, propre)
    setToken(propre)
  }
  const déconnecter = () => {
    localStorage.removeItem(TOKEN_KEY)
    shaRef.current = null
    setToken('')
  }

  return { data, setData, token, statut, erreur, connecter, déconnecter }
}

// Pour les pages qui gèrent leur synchro elles-mêmes (Programme, Notes,
// Mémoriser) : en quittant la page, l'onglet ou l'appli, la copie locale et
// l'envoi vers GitHub partent tout de suite au lieu d'attendre le minuteur
// (qui serait annulé). Tous les champs sont des refs, sauf token, chemin, copie et setDonnées.
export function useEnvoiEnPartant(options) {
  const optionsRef = useRef(options)
  optionsRef.current = options
  useEffect(() => {
    let enCours = null
    const partir = () => {
      const { donnéesRef, setDonnées, token, prêtRef, shaRef, dernierEnvoiRef, minuteurRef, chemin, copie } = optionsRef.current
      const données = donnéesRef.current
      const contenu = JSON.stringify(données)
      const réf = dernierEnvoiRef.current ?? copie.base // jamais sans référence : voir plus haut
      copie.garder(données, réf)
      if (!token || !prêtRef.current || contenu === réf || contenu === enCours) return
      clearTimeout(minuteurRef.current)
      enCours = contenu
      écrireVersGitHub(données, token, shaRef.current, chemin, JSON.parse(réf))
        .then(({ sha, données: écrites, fusionné }) => {
          shaRef.current = sha
          dernierEnvoiRef.current = fusionné ? JSON.stringify(écrites) : contenu
          const réunir = courant => (fusionné ? fusionner(données, courant, écrites) : courant)
          copie.garder(réunir(donnéesRef.current), dernierEnvoiRef.current, true)
          // L'app est peut-être seulement cachée : au retour, la page doit connaître ce qu'un autre appareil avait ajouté, sinon son
          // prochain envoi l'enlèverait.
          if (fusionné) setDonnées(réunir)
        })
        .catch(() => { /* la copie locale sera réconciliée à la prochaine ouverture */ })
        .finally(() => { if (enCours === contenu) enCours = null })
    }
    const caché = () => { if (document.visibilityState === 'hidden') partir() }
    document.addEventListener('visibilitychange', caché)
    window.addEventListener('pagehide', partir)
    return () => {
      document.removeEventListener('visibilitychange', caché)
      window.removeEventListener('pagehide', partir)
      partir()
    }
  }, [])
}
