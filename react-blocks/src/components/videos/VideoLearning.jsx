// Vidéo complète de Learning Jenkins (chargée à la demande).
import VideoComplete from './VideoComplete'
import { VIDEO_LEARNING } from '../../lib/videos/learningComplete'

export default function VideoLearning({ T, S }) {
  return <VideoComplete id="learning-jenkins" scénario={VIDEO_LEARNING} T={T} S={S} titre="Learning Jenkins — la vidéo complète"
    intro="Le Lab 0 et les 13 modules résumés pour être compris, avec les vraies sorties du labo du cours : installation, interface, pipelines, Git, CI, Docker, Kubernetes, sécurité, outils DevOps, exploitation et projet final. Puis six situations de production vues par celui qui exploite Jenkins." />
}
