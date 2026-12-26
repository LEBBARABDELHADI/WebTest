import { useNavigate } from 'react-router-dom'
import { lancerSéance, useTimerOccupé } from './timer.js'

// Les boutons ▶ du plan ouvrent le Timer, réglé et allumé pour cette séance. `occupé` : une séance tourne déjà.
export function useLancer() {
  const navigate = useNavigate(), occupé = useTimerOccupé()
  return { occupé, lancer: lien => { if (lancerSéance(lien)) navigate('/timer') } }
}
