import { useEffect, useState, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Verrou from './components/Verrou'
import Pastille from './components/timer/Pastille'
import { foyerDeLEspace } from './lib/foyers'
import { enregistrerVisite } from './lib/recents'
import './App.css'

// Chaque outil est un fichier à part, chargé seulement quand on l'ouvre :
// l'accueil s'affiche plus vite. Après une mise à jour du site, un onglet
// resté ouvert peut demander un ancien fichier qui n'existe plus : on
// recharge alors la page une fois pour prendre la nouvelle version.
function charger(importer) {
  return lazy(() => importer().catch(err => {
    const clé = 'react-blocs-rechargement-module'
    if (!sessionStorage.getItem(clé)) {
      sessionStorage.setItem(clé, '1')
      window.location.reload()
      return new Promise(() => {})
    }
    throw err
  }).then(m => { sessionStorage.removeItem('react-blocs-rechargement-module'); return m }))
}
const PAGES = {
  NotionPage: () => import('./pages/NotionPage'),
  Taches: () => import('./pages/Taches'),
  Notes: () => import('./pages/Notes'),
  Memoriser: () => import('./pages/Memoriser'),
  Timer: () => import('./pages/Timer'),
  Graph: () => import('./pages/Graph'),
  Habitudes: () => import('./pages/Habitudes'),
  Agenda: () => import('./pages/Agenda'),
  Tableau: () => import('./pages/Tableau'),
  Prepa: () => import('./pages/Prepa'),
  CoursLivret: () => import('./pages/CoursLivret'),
  SetQuestions: () => import('./pages/SetQuestions'),
  OutilsDevops: () => import('./pages/OutilsDevops'),
  ALire: () => import('./pages/ALire'),
  MaJournee: () => import('./pages/MaJournee'),
  RevueSemaine: () => import('./pages/RevueSemaine'),
  ObjectifsAnnee: () => import('./pages/ObjectifsAnnee'),
  Livret2026: () => import('./pages/Livret2026'),
  Ansible: () => import('./pages/Ansible'),
  Jenkins: () => import('./pages/Jenkins'),
  Akamai: () => import('./pages/Akamai'),
  JenkinsBasics: () => import('./pages/JenkinsBasics'),
  PipelinesProjets: () => import('./pages/PipelinesProjets'),
  LabJenkinsAnsible: () => import('./pages/LabJenkinsAnsible'),
  PreparationCertification: () => import('./pages/PreparationCertification'),
  Planification: () => import('./pages/Planification'),
  Atelier: () => import('./pages/Atelier'),
  Courses: () => import('./pages/Courses'),
  Papiers: () => import('./pages/Papiers'),
  SuisJePret: () => import('./pages/SuisJePret'),
  Jeux: () => import('./pages/Jeux'),
  SuperPlombier: () => import('./pages/SuperPlombier'),
  Tarzan: () => import('./pages/Tarzan'),
  MotsSecrets: () => import('./pages/MotsSecrets'),
  Course: () => import('./pages/Course'),
  Kart: () => import('./pages/Kart'),
}
const NotionPage = charger(PAGES.NotionPage)
const Taches = charger(PAGES.Taches)
const Notes = charger(PAGES.Notes)
const Memoriser = charger(PAGES.Memoriser)
const Timer = charger(PAGES.Timer)
const Graph = charger(PAGES.Graph)
const Habitudes = charger(PAGES.Habitudes)
const Agenda = charger(PAGES.Agenda)
const Tableau = charger(PAGES.Tableau)
const Prepa = charger(PAGES.Prepa)
const CoursLivret = charger(PAGES.CoursLivret)
const SetQuestions = charger(PAGES.SetQuestions)
const OutilsDevops = charger(PAGES.OutilsDevops)
const ALire = charger(PAGES.ALire)
const MaJournee = charger(PAGES.MaJournee)
const RevueSemaine = charger(PAGES.RevueSemaine)
const ObjectifsAnnee = charger(PAGES.ObjectifsAnnee)
const Livret2026 = charger(PAGES.Livret2026)
const Ansible = charger(PAGES.Ansible)
const Jenkins = charger(PAGES.Jenkins)
const Akamai = charger(PAGES.Akamai)
const JenkinsBasics = charger(PAGES.JenkinsBasics)
const PipelinesProjets = charger(PAGES.PipelinesProjets)
const LabJenkinsAnsible = charger(PAGES.LabJenkinsAnsible)
const PreparationCertification = charger(PAGES.PreparationCertification)
const Planification = charger(PAGES.Planification)
const Atelier = charger(PAGES.Atelier)
const Courses = charger(PAGES.Courses)
const Papiers = charger(PAGES.Papiers)
const SuisJePret = charger(PAGES.SuisJePret)
const Jeux = charger(PAGES.Jeux)
const SuperPlombier = charger(PAGES.SuperPlombier)
const Tarzan = charger(PAGES.Tarzan)
const MotsSecrets = charger(PAGES.MotsSecrets)
const Course = charger(PAGES.Course)
const Kart = charger(PAGES.Kart)

// Une fois la page affichée, les autres outils sont préchargés en douceur
// (ouverture instantanée ensuite, et disponibles hors ligne).
function Préchargement() {
  useEffect(() => {
    const lancer = () => Object.values(PAGES).forEach(p => p().catch(() => {}))
    // Après 2,5 s, quand le navigateur n'a rien d'autre à faire.
    let idle = null
    const minuteur = setTimeout(() => {
      idle = 'requestIdleCallback' in window ? window.requestIdleCallback(lancer, { timeout: 4000 }) : null
      if (idle === null) lancer()
    }, 2500)
    return () => { clearTimeout(minuteur); if (idle !== null) window.cancelIdleCallback?.(idle) }
  }, [])
  return null
}

function Chargement() {
  return (
    <div role="status" aria-label="Chargement" style={{ minHeight: '60dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '34px', height: '34px', borderRadius: '50%', border: '3px solid rgba(240,168,57,.25)', borderTopColor: '#f0a839', animation: 'tourner .8s linear infinite' }} />
      <style>{'@keyframes tourner { to { transform: rotate(360deg) } }'}</style>
    </div>
  )
}

// key = foyers : sans ça, React réutiliserait le même verrou (déjà ouvert)
// en passant d'un foyer à l'autre, et l'autre mot de passe serait sauté.
function Protégé({ foyers, children }) {
  return <Verrou key={foyers.join(',')} foyers={foyers}>{children}</Verrou>
}

function VersPrépa() {
  const { examen } = useParams()
  return <Navigate to={`/prepa/${examen}/perso`} replace />
}

function EspaceRoute({ Page }) {
  const { espace } = useParams()
  // key={espace} force un remontage complet du composant au changement
  // d'espace, pour repartir avec un état et une source GitHub propres.
  return (
    <Protégé foyers={[foyerDeLEspace(espace)]}>
      <Page key={espace} />
    </Protégé>
  )
}

// Messages globaux (ex. « Mis à jour avec les changements d'un autre appareil »).
function Annonces() {
  const [texte, setTexte] = useState(null)
  useEffect(() => {
    let minuteur
    const surAnnonce = e => { setTexte(e.detail); clearTimeout(minuteur); minuteur = setTimeout(() => setTexte(null), 4000) }
    window.addEventListener('react-blocs-annonce', surAnnonce)
    return () => { window.removeEventListener('react-blocs-annonce', surAnnonce); clearTimeout(minuteur) }
  }, [])
  if (!texte) return null
  return (
    <div role="status" style={{
      position: 'fixed', left: '50%', transform: 'translateX(-50%)', bottom: 'calc(max(18px, env(safe-area-inset-bottom)) + var(--pastille, 0px))', zIndex: 2000,
      maxWidth: 'calc(100vw - 32px)', padding: '11px 16px', borderRadius: '12px', fontSize: '14px', fontFamily: 'system-ui, sans-serif',
      background: '#2f7d4f', color: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,.35)',
    }}>🔄 {texte}</div>
  )
}

// Note chaque page ouverte pour la liste « Reprendre » de l'accueil.
function SuiviRécents() {
  const { pathname } = useLocation()
  useEffect(() => { enregistrerVisite(pathname) }, [pathname])
  return null
}

function App() {
  return (
    <>
    <SuiviRécents />
    <Annonces />
    <Pastille />
    <Préchargement />
    <Suspense fallback={<Chargement />}>
    <Routes>
      <Route path="/" element={<Protégé foyers={['lebbar']}><Home key="lebbar" foyerId="lebbar" /></Protégé>} />
      <Route path="/idrissi" element={<Protégé foyers={['idrissi']}><Home key="idrissi" foyerId="idrissi" /></Protégé>} />
      <Route path="/notion/:id" element={<Protégé foyers={['lebbar', 'idrissi']}><NotionPage /></Protégé>} />
      <Route path="/timer" element={<Protégé foyers={['lebbar', 'idrissi']}><Timer /></Protégé>} />
      <Route path="/taches" element={<Navigate to="/taches/perso" replace />} />
      <Route path="/taches/:espace" element={<EspaceRoute Page={Taches} />} />
      <Route path="/atelier" element={<Navigate to="/atelier/perso" replace />} />
      <Route path="/atelier/:espace" element={<EspaceRoute Page={Atelier} />} />
      <Route path="/notes" element={<Navigate to="/notes/perso" replace />} />
      <Route path="/notes/:espace" element={<EspaceRoute Page={Notes} />} />
      <Route path="/memoriser" element={<Navigate to="/memoriser/perso" replace />} />
      <Route path="/memoriser/:espace" element={<EspaceRoute Page={Memoriser} />} />
      <Route path="/graph" element={<Navigate to="/graph/perso" replace />} />
      <Route path="/graph/:espace" element={<EspaceRoute Page={Graph} />} />
      <Route path="/habitudes" element={<Navigate to="/habitudes/perso" replace />} />
      <Route path="/habitudes/:espace" element={<EspaceRoute Page={Habitudes} />} />
      <Route path="/agenda" element={<Navigate to="/agenda/perso" replace />} />
      <Route path="/agenda/:espace" element={<EspaceRoute Page={Agenda} />} />
      <Route path="/tableau" element={<Navigate to="/tableau/perso" replace />} />
      <Route path="/tableau/:espace" element={<EspaceRoute Page={Tableau} />} />
      <Route path="/prepa/:examen" element={<VersPrépa />} />
      <Route path="/prepa/:examen/:espace" element={<EspaceRoute Page={Prepa} />} />
      <Route path="/cours/livret" element={<Navigate to="/cours/livret/perso" replace />} />
      <Route path="/cours/livret/:espace" element={<EspaceRoute Page={CoursLivret} />} />
      <Route path="/set/soa-c03" element={<Navigate to="/set/soa-c03/perso" replace />} />
      <Route path="/set/soa-c03/:espace" element={<EspaceRoute Page={SetQuestions} />} />
      <Route path="/outils" element={<Navigate to="/outils/perso" replace />} />
      <Route path="/outils/:espace" element={<EspaceRoute Page={OutilsDevops} />} />
      <Route path="/lire" element={<Navigate to="/lire/perso" replace />} />
      <Route path="/lire/:espace" element={<EspaceRoute Page={ALire} />} />
      <Route path="/journee" element={<Navigate to="/journee/perso" replace />} />
      <Route path="/journee/:espace" element={<EspaceRoute Page={MaJournee} />} />
      <Route path="/semaine" element={<Navigate to="/semaine/perso" replace />} />
      <Route path="/semaine/:espace" element={<EspaceRoute Page={RevueSemaine} />} />
      <Route path="/annee" element={<Navigate to="/annee/perso" replace />} />
      <Route path="/annee/:espace" element={<EspaceRoute Page={ObjectifsAnnee} />} />
      <Route path="/livret2026" element={<Navigate to="/livret2026/perso" replace />} />
      <Route path="/livret2026/:espace" element={<EspaceRoute Page={Livret2026} />} />
      <Route path="/ansible" element={<Navigate to="/ansible/perso" replace />} />
      <Route path="/ansible/:espace" element={<EspaceRoute Page={Ansible} />} />
      <Route path="/jenkins" element={<Navigate to="/jenkins/perso" replace />} />
      <Route path="/jenkins/:espace" element={<EspaceRoute Page={Jenkins} />} />
      <Route path="/akamai" element={<Navigate to="/akamai/perso" replace />} />
      <Route path="/akamai/:espace" element={<EspaceRoute Page={Akamai} />} />
      <Route path="/jenkins-basics" element={<Navigate to="/jenkins-basics/perso" replace />} />
      <Route path="/jenkins-basics/:espace" element={<EspaceRoute Page={JenkinsBasics} />} />
      <Route path="/pipelines" element={<Navigate to="/pipelines/perso" replace />} />
      <Route path="/pipelines/:espace" element={<EspaceRoute Page={PipelinesProjets} />} />
      <Route path="/lab-jenkins-ansible" element={<Navigate to="/lab-jenkins-ansible/perso" replace />} />
      <Route path="/lab-jenkins-ansible/:espace" element={<EspaceRoute Page={LabJenkinsAnsible} />} />
      <Route path="/certification" element={<Navigate to="/certification/perso" replace />} />
      <Route path="/certification/:espace" element={<EspaceRoute Page={PreparationCertification} />} />
      <Route path="/courses" element={<Navigate to="/courses/perso" replace />} />
      <Route path="/courses/:espace" element={<EspaceRoute Page={Courses} />} />
      <Route path="/papiers" element={<Navigate to="/papiers/perso" replace />} />
      <Route path="/papiers/:espace" element={<EspaceRoute Page={Papiers} />} />
      <Route path="/pret" element={<Navigate to="/pret/perso" replace />} />
      <Route path="/pret/:espace" element={<EspaceRoute Page={SuisJePret} />} />
      <Route path="/plan" element={<Navigate to="/plan/perso" replace />} />
      <Route path="/plan/:espace" element={<EspaceRoute Page={Planification} />} />
      <Route path="/jeux" element={<Navigate to="/jeux/perso" replace />} />
      <Route path="/jeux/:espace" element={<EspaceRoute Page={Jeux} />} />
      <Route path="/jeux/:espace/plombier" element={<EspaceRoute Page={SuperPlombier} />} />
      <Route path="/jeux/:espace/mots" element={<EspaceRoute Page={MotsSecrets} />} />
      <Route path="/jeux/:espace/course" element={<EspaceRoute Page={Course} />} />
      <Route path="/jeux/:espace/kart" element={<EspaceRoute Page={Kart} />} />
      <Route path="/tarzan" element={<Navigate to="/tarzan/perso" replace />} />
      <Route path="/tarzan/:espace" element={<EspaceRoute Page={Tarzan} />} />
    </Routes>
    </Suspense>
    </>
  )
}

export default App
