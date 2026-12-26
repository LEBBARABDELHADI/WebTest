// Le haut d'un panneau : retour, titre, détail, et une commande à droite. Le titre reçoit le focus quand le panneau change.
export default function Tete({ titre, detail, retour, nomRetour = 'Revenir au jour', titreRef, children }) {
  return (
    <div className="at-tete">
      {retour && <button type="button" className="at-btn petit" aria-label={nomRetour} onClick={retour}>‹</button>}
      <div className="at-tete-texte">
        <h2 ref={titreRef} tabIndex={-1}>{titre}</h2>
        {detail && <p className="at-doux">{detail}</p>}
      </div>
      {children}
    </div>
  )
}

export function Corbeille({ taille = 20 }) {
  return <svg viewBox="0 0 24 24" width={taille} height={taille} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16M10 3.5h4M6 7l1 12.5a1 1 0 0 0 1 .9h8a1 1 0 0 0 1-.9L18 7M10 11v6M14 11v6" /></svg>
}
