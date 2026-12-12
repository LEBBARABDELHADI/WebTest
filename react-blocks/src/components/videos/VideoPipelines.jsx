// Vidéo complète de la formation Pipelines CI/CD (chargée à la demande).
import VideoComplete from './VideoComplete'
import { VIDEO_PIPELINES } from '../../lib/videos/pipelinesComplete'

export default function VideoPipelines({ T, S }) {
  return <VideoComplete id="pipelines-cicd" scénario={VIDEO_PIPELINES} T={T} S={S} titre="Pipelines CI/CD — la vidéo complète"
    intro="Toute la formation en une vidéo : les notions communes à Jenkins et GitLab CI, les 8 projets et les 3 projets complets (explication, code commenté, démo). Puis six situations de production autour du déploiement : retour arrière, test instable, déploiements concurrents, tag latest, mauvaise variable d'environnement, validation bloquée." />
}
