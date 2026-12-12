// Vidéo complète de Learning Ansible (chargée à la demande).
import VideoComplete from './VideoComplete'
import { VIDEO_ANSIBLE } from '../../lib/videos/ansibleComplete'

export default function VideoAnsible({ T, S }) {
  return <VideoComplete id="learning-ansible" scénario={VIDEO_ANSIBLE} T={T} S={S} titre="Learning Ansible — la vidéo complète"
    intro="Toute la formation en une vidéo : comment Ansible fonctionne, ses mots, l'inventaire, les commandes ad hoc, le premier playbook, les modules, l'idempotence, les variables et les facts, les conditions et les boucles, les handlers, les templates, les rôles, Vault et les tests sans risque. Puis six situations réelles de production." />
}
