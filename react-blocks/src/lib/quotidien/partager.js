// Donner un fichier de calendrier au téléphone : la feuille de partage sur mobile, un téléchargement sinon.
// Rend 'partagé', 'téléchargé' ou 'annulé'.
export async function donnerCalendrier(nom, contenu) {
  const fichier = new File([contenu], nom, { type: 'text/calendar' })
  if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [fichier] })) {
    try { await navigator.share({ files: [fichier] }); return 'partagé' } catch (e) { if (e.name === 'AbortError') return 'annulé' }
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(fichier); a.download = nom
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
  return 'téléchargé'
}
