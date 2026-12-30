// Vidéo complète de Learning Akamai (chargée à la demande).
import VideoComplete from './VideoComplete'
import { VIDEO_AKAMAI } from '../../lib/videos/akamaiComplete'

export default function VideoAkamai({ T, S }) {
  return <VideoComplete id="learning-akamai" scénario={VIDEO_AKAMAI} T={T} S={S} titre="Learning Akamai — la vidéo complète"
    intro="Le Lab 0 et les 13 modules résumés pour être compris, avec les vraies sorties du labo du cours : le trajet d'une requête, les règles, le cache, les purges, l'origine, les certificats, la sécurité, le code à l'edge, les API, Terraform et le dépannage. Puis six situations de production." />
}
