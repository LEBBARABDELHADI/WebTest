// Vidéo complète de Jenkins Basics (chargée à la demande).
import VideoComplete from './VideoComplete'
import { VIDEO_BASICS } from '../../lib/videos/basicsComplete'

export default function VideoBasics({ T, S }) {
  return <VideoComplete id="jenkins-basics" scénario={VIDEO_BASICS} T={T} S={S} titre="Jenkins Basics — la vidéo complète"
    intro="Toute la formation en une vidéo : à quoi sert Jenkins, l'installer, se repérer, un job Freestyle, un pipeline, Git et les webhooks, les tests et les artefacts, les secrets. Puis cinq situations réelles de production, pour comprendre ce qui casse vraiment et comment on le répare." />
}
