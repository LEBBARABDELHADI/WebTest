// Le verrou de chaque foyer.
import { FOYERS } from './foyers'

// Le dépôt est public : on n'y met jamais les mots de passe en clair,
// seulement leur empreinte SHA-256 (salée), une par foyer. C'est un verrou
// d'accès côté navigateur ; les données, elles, sont protégées par le dépôt
// privé WebTest-donnees (lisible seulement avec le token).
export const SEL = 'react-blocs:'
export const EMPREINTES = {
  lebbar: '8b3b3ef272dbec4908e0cea0c60cefdfd5b9ec1f2e4933c80104de2a57bc9515',
  idrissi: '905acc0a373e3812fa271365d0636a7587472d3445253722bea2e7062527f172',
}
export const cléAccès = foyerId => `react-blocs-acces-${foyerId}`

export function accèsMémorisé(foyerId) {
  try { return localStorage.getItem(cléAccès(foyerId)) === EMPREINTES[foyerId] } catch { return false }
}
// Les foyers ouverts sur cet appareil.
export const foyersOuverts = () => Object.values(FOYERS).filter(f => accèsMémorisé(f.id))
