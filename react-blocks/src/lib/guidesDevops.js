// Exemples guidés des Outils DevOps : pour chaque outil, un cas concret prêt à charger,
// les étapes à suivre et la façon de lire le résultat. `valeurs` = état initial donné à l'outil
// quand on touche « Charger l'exemple » (absent pour les outils qui ont leur propre bouton d'exemple).
import { EXEMPLE_CHART, EXEMPLE_VALUES, EXEMPLE_TEMPLATES } from './helmExemple.js'
import { EXEMPLE_DIG } from './dnsExemple.js'
import { EXEMPLE_ANALYSE } from './analyseLogsExemples.js'

const K8S = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: boutique
  namespace: demo
spec:
  replicas: 1
  selector:
    matchLabels:
      app: boutique
  template:
    metadata:
      labels:
        app: boutique
    spec:
      containers:
        - name: web
          image: nginx:latest
          ports:
            - containerPort: 80
          env:
            - name: DB_PASSWORD
              value: "secret123"
---
apiVersion: v1
kind: Service
metadata:
  name: boutique
  namespace: demo
spec:
  selector:
    app: boutique
  ports:
    - port: 80
      targetPort: 8080`

const PLAN = `Terraform will perform the following actions:

  # aws_s3_bucket.factures will be created
  + resource "aws_s3_bucket" "factures" {
      + bucket = "boutique-factures"
    }

  # aws_security_group.web will be updated in-place
  ~ resource "aws_security_group" "web" {
      ~ description = "web" -> "web public"
    }

  # aws_db_instance.boutique must be replaced
-/+ resource "aws_db_instance" "boutique" {
      ~ engine         = "mysql" -> "postgres" # forces replacement
      ~ instance_class = "db.t3.micro" -> "db.t3.small"
    }

Plan: 2 to add, 1 to change, 1 to destroy.`

const DOCKER = `FROM python
RUN apt-get update
RUN apt-get install python3-dev
COPY . .
RUN pip install -r requirements.txt
ENV API_KEY=abc123
EXPOSE 8000
CMD python app.py`

const GITLAB = `stages: [build, test, deploy]

build:
  stage: build
  image: node
  script:
    - npm ci
    - npm run build
  artifacts:
    paths: [dist/]

tests:
  stage: test
  image: node:20
  needs: [build]
  script:
    - npm test

deploy_prod:
  stage: deploy
  image: alpine:3.20
  script:
    - ./deploy.sh production
  only:
    - main`

const LOGS = `2026-12-01 10:02:11 INFO  paiement 200 POST /api/payer 120ms user=alice
2026-12-01 10:02:15 ERROR paiement 502 POST /api/payer 3010ms user=bob
2026-12-01 10:03:40 WARN  panier 404 GET /api/panier/42 8ms user=carol`

const JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0IiwibmFtZSI6IkFsaWNlIE1hcnRpbiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTczNTY4OTYwMCwiZXhwIjoxNzM1NjkzMjAwfQ.c2lnbmF0dXJlLWRlLWRlbW8'

const YAML = `service: boutique
replicas: 3
ports:
  - 80
  - 443
base:
  hote: db.interne
  ssl: true`

export const GUIDES = {
  k8s: {
    but: 'Relire un manifeste Kubernetes avant de faire kubectl apply : chaque champ est expliqué et les oublis classiques sont signalés.',
    cas: 'Un Deployment « boutique » (nginx) et son Service, écrits un peu vite.',
    exemple: K8S, langage: 'yaml',
    valeurs: { texte: K8S },
    étapes: ['Touche « Charger l\'exemple » : les deux manifestes arrivent dans la zone de texte.', 'Lis le bilan de chaque carte (Deployment puis Service) et ses alertes, rangées de la plus grave à la moins grave.', 'Déplie « Champ par champ » pour comprendre chaque ligne du YAML.'],
    lecture: ['« image sans tag fixe / latest » : on ne sait pas quelle version tournera demain. Écris par exemple nginx:1.27.', '« pas de resources.requests » et « pas de limite mémoire » : le scheduler place le pod à l\'aveugle et un pod peut consommer toute la mémoire du nœud.', '« DB_PASSWORD en clair » : mets le mot de passe dans un Secret et référence-le avec secretKeyRef.', '« targetPort 8080 non déclaré » : le Service envoie vers le port 8080 alors que le conteneur écoute sur 80 : aucune requête n\'arrivera.', '« un seul réplica » et « pas de readinessProbe » : pas de haute disponibilité, et du trafic peut arriver avant que l\'application soit prête.'],
    astuce: 'Colle plusieurs objets séparés par --- : l\'outil vérifie aussi qu\'ils vont ensemble (Service ↔ Deployment).',
  },
  helm: {
    but: 'Voir le YAML final produit par un chart Helm (comme helm template), sans installer Helm ni toucher au cluster, puis le vérifier comme un manifeste Kubernetes.',
    cas: 'Le chart « boutique » : un Deployment, un Service et un Ingress, avec un fichier _helpers.tpl, une valeur vide qui prend la valeur par défaut et une valeur oubliée.',
    exemple: EXEMPLE_VALUES, langage: 'yaml',
    valeurs: { chart: EXEMPLE_CHART, values: EXEMPLE_VALUES, templates: EXEMPLE_TEMPLATES },
    étapes: ['Touche « Charger l\'exemple » : Chart.yaml, values.yaml et les templates sont remplis (release « demo »).', 'Lis le bilan « ⎈ Rendu de « boutique » » : 3 objets rendus depuis 4 fichiers (le _helpers.tpl ne produit rien, il contient les define).', 'Déplie « YAML rendu » : c\'est exactement ce que kubectl recevrait.', 'Ajoute ingress.enabled=false dans « Surcharges --set » : l\'Ingress disparaît, comme avec helm template --set.', 'Pour ton chart : « 📁 Dossier du chart » (le dossier qui contient Chart.yaml) ou « 📦 Archive .tgz » (helm package).'],
    lecture: ['image: "nginx:1.27.0" : image.tag est vide, donc default .Chart.AppVersion prend l\'appVersion du Chart.yaml.', 'Le nom demo-boutique vient du helper boutique.fullname : printf "%s-%s" .Release.Name .Chart.Name.', '« Valeurs jamais utilisées : oubliee » : une clé de values.yaml qu\'aucun template ne lit (faute de frappe fréquente).', 'Une valeur absente (ex. .Values.image.digest) serait signalée : Helm la rendrait vide sans prévenir.', 'Les cartes ☸️ en dessous sont l\'analyse Kubernetes de chaque objet, avec le fichier source : ici, pas de resources (resources: {} dans values.yaml) et un Ingress sans TLS. L\'absence de namespace n\'est pas signalée : Helm le fixe à l\'installation (--namespace).'],
    astuce: 'Une erreur YAML après rendu vient presque toujours d\'une indentation : vérifie les nindent (le nombre doit correspondre à la colonne du bloc).',
  },
  analyse: {
    but: 'Comprendre un fichier de logs sans le lire ligne à ligne : l\'outil reconnaît le format, regroupe les messages semblables, repère les pics d\'erreurs et leur cause probable, reconnaît les problèmes classiques (base injoignable, mémoire, DNS, certificat…) et propose quoi faire.',
    cas: 'Les logs d\'une API Java pendant 30 minutes : à 10:13:50 la base de données refuse les connexions, puis des dizaines de commandes échouent jusqu\'à 10:21. Extrait autour du début de l\'incident :',
    exemple: (() => { const l = EXEMPLE_ANALYSE.split('\n'), i = l.findIndex(x => x.includes('refused')); return l.slice(i - 3, i + 9).join('\n') })(), langage: 'texte',
    valeurs: { texte: EXEMPLE_ANALYSE },
    étapes: ['Charge l\'exemple (ou touche « 📂 Ouvrir un fichier » : .log, .txt, .json, même compressé en .gz ; tu peux aussi coller du texte).', 'Lis d\'abord « 🧠 Ce qu\'il faut retenir » : période, taux d\'erreurs, pic d\'erreurs et cause probable.', 'Regarde la chronologie : la zone rosée est le pic ; touche une barre pour voir les lignes de cette minute.', 'Ouvre « 🩺 Problèmes reconnus » : explication et actions à mener, puis « Voir les lignes ».', 'Dans « 🧩 Messages regroupés », les motifs 🆕 NOUVEAU sont apparus en cours de route : ce sont souvent eux qui comptent.', 'Dans « 🔗 Requêtes en erreur », « Suivre » montre toutes les lignes d\'une même requête dans l\'ordre.', 'Essaie aussi les exemples nginx (502, scan d\'attaque, URL lente) et Kubernetes JSON (mémoire qui monte puis OOMKilled).'],
    lecture: ['Résumé : 78 erreurs sur 30 minutes, toutes entre 10:13 et 10:21, alors qu\'il n\'y en a habituellement aucune.', 'Cause probable : « Connection to db-commandes.interne:5432 refused », message qui n\'existait pas avant 10:13:50, juste au début du pic. La base de données est donc tombée (ou injoignable) et les commandes échouent ensuite.', 'Problème reconnu : connexions à la base épuisées (HikariPool : Connection is not available), avec les vérifications à faire.', 'Les motifs remplacent ce qui change (<n>, <v>, <hex>…) : 78 lignes « Échec du traitement de la commande » deviennent une seule ligne.', 'Données sensibles : un e-mail et un mot de passe ont été écrits dans les logs ; le bouton « 🙈 Masquer » les remplace avant que tu partages le texte.', '« 📋 Copier le rapport » donne un résumé Markdown à coller dans un ticket ou un post-mortem.'],
    astuce: 'Pour récupérer les logs : kubectl logs <pod> --since=1h > app.log (ajoute --previous après un redémarrage), journalctl -u <service> --since "1 hour ago" > app.log, ou docker logs <conteneur> > app.log 2>&1. Une « cause probable » est une piste, pas une preuve : vérifie-la avec les logs du service mis en cause.',
  },
  dns: {
    but: 'Comprendre la réponse d\'une commande dig : statut, drapeaux, chemin de résolution (alias CNAME puis adresses), chaque enregistrement expliqué en français et les pièges détectés.',
    cas: 'www.boutique-exemple.fr derrière un CDN : deux alias CNAME puis deux adresses IP, interrogé via le résolveur 1.1.1.1.',
    exemple: EXEMPLE_DIG, langage: 'texte',
    valeurs: { texte: EXEMPLE_DIG },
    étapes: ['Lance chez toi : dig www.ton-domaine.fr (ou dig ton-domaine.fr MX, TXT…). Ici, « Charger l\'exemple » colle une sortie réelle d\'exemple.', 'Lis le statut (✅ NOERROR) et les drapeaux : qr rd ra, sans aa.', 'Suis le « Chemin de résolution » : www → CNAME → CNAME → les adresses finales.', 'Lis les alertes, puis chaque enregistrement avec sa durée de cache (⏱ TTL).', 'Essaie les deux autres exemples de l\'outil : « NXDOMAIN » et « e-mails (MX, SPF, DMARC) ».'],
    lecture: ['Sans le drapeau aa, la réponse vient du cache du résolveur : après un changement, il faut attendre la fin du TTL (ou interroger directement le serveur de la zone avec dig @ns1… nom).', 'TTL de 20 s sur les adresses : le CDN change souvent d\'adresses ; le CNAME de 1 h, lui, est stable.', 'Deux adresses A pour le même nom : le trafic est réparti entre elles.', 'Avec l\'exemple e-mails, l\'outil signale deux enregistrements SPF (interdit : SPF échoue) et explique la politique DMARC p=quarantine.', 'Avec NXDOMAIN, le SOA de la section AUTHORITY indique pendant combien de temps l\'absence est gardée en cache (ici 5 min).'],
    astuce: 'dig +short donne seulement les valeurs ; dig +trace suit la délégation depuis la racine, pratique quand un nom marche chez certains et pas chez d\'autres.',
  },
  entrainement: {
    but: 'S\'exercer sans risque : un faux terminal Linux avec 14 exercices vérifiés automatiquement, et un quiz « quelle commande ? » sur kubectl, Docker et Terraform relié à Mémoriser.',
    cas: 'Exercice 6 du bac à sable : afficher les lignes ERROR de /var/log/app.log.',
    exemple: 'grep ERROR /var/log/app.log', langage: 'bash',
    étapes: ['Choisis « 🐧 Bac à sable Linux » : lis la consigne de l\'exercice affiché.', 'Tape ta commande dans le terminal noir puis Entrée. Tab complète les noms de fichiers, ↑ rappelle les commandes précédentes.', 'Quand la consigne est remplie, « ✅ Réussi ! » s\'affiche avec l\'explication ; passe à l\'exercice suivant. Bloqué ? « 💡 Indice » puis « 👀 Solution ».', 'Choisis « ❓ Quelle commande ? », un outil (kubectl, Docker, Terraform ou tout mélangé) et un mode : taper la commande ou choix multiple.', 'À la fin d\'une série, « 🧠 Mes erreurs dans Mémoriser » crée des cartes à réviser avec la commande et son explication.'],
    lecture: ['Le bac à sable simule fichiers, droits, processus, tubes (|), redirections (> et >>), &&, jokers (*) et sudo : rien n\'est exécuté pour de vrai, « Recommencer » remet tout à neuf.', 'Les messages d\'erreur ressemblent aux vrais (Permission refusée, Aucun fichier ou dossier de ce type…) : lis-les, ils disent souvent quoi corriger.', 'Dans le quiz, plusieurs écritures sont acceptées (ex. -A ou --all-namespaces) ; les espaces et guillemets en trop ne comptent pas.', 'Ta progression (exercices réussis, meilleurs scores) reste sur cet appareil ; les cartes Mémoriser suivent la synchronisation habituelle.'],
    astuce: 'Exercice 11 : enchaîne cut | sort | uniq -c | sort -nr | head -3. C\'est la recette classique pour trouver ce qui revient le plus souvent dans un log.',
  },
  tfplan: {
    but: 'Comprendre en un coup d\'œil ce que va faire un terraform plan, et surtout repérer ce qui sera détruit.',
    cas: 'Un plan qui crée un bucket S3, modifie un groupe de sécurité et remplace une base de données RDS.',
    exemple: PLAN, langage: 'hcl',
    valeurs: { texte: PLAN },
    étapes: ['Lance chez toi terraform plan -no-color (ou terraform show -json plan.out) et copie la sortie. Ici, « Charger l\'exemple » la remplit pour toi.', 'Regarde d\'abord le bandeau rouge des destructions.', 'Puis le résumé par action et les cartes de chaque ressource.'],
    lecture: ['Bandeau rouge « 1 ressource sera détruite (ou remplacée) » avec « 💾 contient des données » : la base RDS sera supprimée puis recréée, ses données avec !', '« Remplacement forcé par : engine » : c\'est le changement mysql → postgres qui oblige Terraform à recréer la base.', 'La ligne « Plan: 2 to add, 1 to change, 1 to destroy » est comparée aux ressources lues : un remplacement compte à la fois dans « add » et dans « destroy ».', 'Les conseils proposent une sauvegarde (snapshot) et prevent_destroy pour protéger les ressources à données.'],
    astuce: 'Avant un apply en production, un bandeau rouge doit toujours être compris et accepté.',
  },
  tfpv: {
    but: 'Valider un projet Terraform avant terraform plan, sans rien installer : schéma des providers, règles TFLint AWS, cohérence et sécurité.',
    cas: 'Le projet AWS d\'exemple intégré, volontairement fautif (type d\'instance invalide, ports ouverts, chiffrement absent…).',
    étapes: ['Dans « 📁 Dossier ou fichiers », touche « 🧪 Essayer un exemple » : le projet se charge et l\'analyse démarre seule.', 'Pour ton propre projet : dépose le dossier (ou un .zip), règle « Échec à partir de », puis « ▶ Analyser ».', 'Ouvre un constat : extrait de code surligné, cause probable et correction à copier.'],
    lecture: ['Le bandeau de statut : ✅ Validé, 🟡 avertissements, ⛔ Échec (corrections nécessaires), 🟣 Incomplet (un module distant n\'a pas pu être vérifié).', 'Les compteurs Erreurs, Avertissements et Bloquants : un « bloquant » atteint le seuil choisi et ferait échouer la CI.', 'Filtre par gravité ou « ⛔ Bloquants seulement » pour commencer par l\'essentiel.', 'Après correction, « 🔁 Relancer après correction » ; « ⬇️ HTML » exporte le rapport.'],
    astuce: 'Pour ignorer volontairement une règle, ajoute dans le code : # tfpv:ignore RÈGLE -- raison.',
  },
  query: {
    but: 'Obtenir une requête jq ou JMESPath (ou une regex) à partir d\'un exemple de JSON et d\'une description en français.',
    cas: 'Extraire les identifiants des instances EC2 d\'un aws ec2 describe-instances.',
    étapes: ['Dans « 1 · JSON d\'entrée », ouvre la liste d\'exemples (à droite de « Compacter ») et choisis « AWS EC2 · describe-instances ».', 'Dans « 2 · Résultat attendu », onglet « 📝 Description », écris : les identifiants des instances.', 'Touche « ⚡ Générer les requêtes ».', 'Dans les cartes jq et JMESPath : « ▶ Exécuter » pour voir le résultat, « 💡 Expliquer » pour le détail, « ⌨️ Commande » pour la ligne à coller dans le terminal.'],
    lecture: ['L\'« Interprétation » dit ce que l\'outil a compris ; si plusieurs lectures sont possibles, elles sont listées.', '✅ Exécutée : la requête a tourné dans le vrai moteur jq / JMESPath (ici : les 4 identifiants i-0a1b…). « Vérifiée » s\'affiche quand tu as fourni un JSON attendu et qu\'il correspond ; le « Contrôle croisé » confirme que jq et JMESPath donnent le même résultat.', '⚠️ Résultat différent : une correction est proposée, déjà testée, avec « Appliquer ».', 'Mode « 🔤 Texte → Regex » : décris « un code comme AB-1234 » et l\'outil génère, explique et teste la regex.'],
    astuce: 'Si la description ne suffit pas, colle le résultat voulu dans l\'onglet « 🧾 JSON attendu » : l\'outil cherche la requête qui le produit.',
  },
  iam: {
    but: 'Écrire une politique IAM AWS à partir d\'une phrase, la vérifier, la tester sur des requêtes et l\'exporter.',
    cas: 'Lecture seule sur le bucket S3 « mon-bucket » (l\'exemple chargé à l\'ouverture).',
    étapes: ['L\'exemple est déjà généré à l\'ouverture : lis « Interprétation » et la pastille « Vérifiée par exécution ».', 'Regarde la politique dans « 🧱 Constructeur » (actions s3:GetObject, s3:ListBucket… et ARN du bucket) ou dans « { } JSON ».', 'Dans « 4 · Simuler » → « Tester une requête », essaie l\'action s3:DeleteObject sur arn:aws:s3:::mon-bucket/fichier.txt.', 'Exporte en Terraform ou AWS CLI dans « 5 · Exporter ».'],
    lecture: ['s3:GetObject → « Autorisé » : la lecture est permise.', 's3:DeleteObject → « Refus implicite » : rien ne l\'autorise, donc c\'est refusé (pas besoin d\'un Deny).', 'Les « Contrôles » signalent les risques (action *, ressource *) et proposent des corrections automatiques 🔧.', 'Pour un message AccessDenied reçu, colle-le simplement dans la description : l\'outil propose la règle manquante.'],
    astuce: 'Essaie aussi : « autoriser EC2 en lecture seule seulement depuis l\'IP 203.0.113.5 avec MFA ».',
  },
  docker: {
    but: 'Relire un Dockerfile : chaque instruction est expliquée, et les mauvaises pratiques (sécurité, taille d\'image, cache) sont signalées avec leur ligne.',
    cas: 'Le Dockerfile d\'une petite API Python écrit sans précautions.',
    exemple: DOCKER, langage: 'dockerfile',
    valeurs: { texte: DOCKER },
    étapes: ['Touche « Charger l\'exemple ».', 'Lis les alertes, numérotées par ligne, puis la carte « Instruction par instruction ».', 'Compare avec « Exemple propre » (bouton de l\'outil) pour voir une version corrigée.'],
    lecture: ['« FROM python » sans version : l\'image change à chaque build. Fixe une version, par exemple python:3.12-slim.', '« apt-get update » seul et « install » sans -y : le build bloque ou installe des paquets périmés. Regroupe : RUN apt-get update && apt-get install -y --no-install-recommends … && rm -rf /var/lib/apt/lists/*.', '« dépendances après COPY . . » : chaque modification du code réinstalle tout. Copie d\'abord requirements.txt, installe, puis copie le reste.', '« ENV API_KEY en clair » : le secret reste dans l\'image. Passe-le au démarrage (variable d\'environnement ou secret).', '« pas de USER » : le conteneur tourne en root. « CMD en forme shell » : préfère CMD ["python", "app.py"].'],
    astuce: 'Un build multi-étapes (FROM … AS build) permet de n\'embarquer que le résultat final.',
  },
  gitlab: {
    but: 'Visualiser un pipeline GitLab CI (étapes, jobs, dépendances) et repérer les erreurs de configuration.',
    cas: 'Un pipeline build → test → déploiement en production.',
    exemple: GITLAB, langage: 'yaml',
    valeurs: { texte: GITLAB },
    étapes: ['Touche « Charger l\'exemple ».', 'Regarde le schéma « 🦊 Pipeline » : une colonne par stage, chaque job avec son image et ses dépendances (⏩ après …).', 'Lis les alertes puis la carte « Mots-clés utilisés ».'],
    lecture: ['« image node sans version » : le job peut casser du jour au lendemain. Écris node:20.', '« only est déprécié » : utilise rules: - if: $CI_COMMIT_BRANCH == "main".', '« déploiement sans environment » et « production sans when: manual » : ajoute environment: production et un déclenchement manuel.', '« artefacts sans expire_in » : ils s\'accumulent ; ajoute expire_in: 1 week.', '« pas de workflow:rules » : risque de doubles pipelines sur les merge requests.'],
    astuce: 'Les fichiers include ne sont pas lus : colle le fichier complet si tu veux tout vérifier.',
  },
  logs: {
    but: 'Mettre au point une règle de parsing (grok Datadog ou regex) et voir les champs extraits de chaque ligne de log.',
    cas: 'Trois lignes d\'un service de paiement à découper en date, niveau, service, statut HTTP, méthode, URL et durée.',
    exemple: LOGS, langage: 'log',
    valeurs: { mode: 'grok', logs: LOGS, motif: 'regle_api %{date("yyyy-MM-dd HH:mm:ss"):timestamp} %{word:level}\\s+%{word:service} %{integer:http.status_code} %{word:http.method} %{notSpace:http.url} %{integer:duration}ms %{data:attrs:keyvalue}' },
    étapes: ['Touche « Charger l\'exemple » : les logs et la règle grok sont remplis.', 'Vérifie « 3/3 lignes reconnues » et ouvre le JSON extrait de chaque ligne.', 'Modifie la règle (par exemple supprime %{integer:duration}ms) pour voir une ligne devenir « ✗ non reconnue ».'],
    lecture: ['Chaque %{matcher:nom} capture un champ : word = un mot, integer = un entier, notSpace = tout jusqu\'à l\'espace, date("…") = une date au format Java.', 'Le filtre :keyvalue transforme user=alice en { "user": "alice" }.', 'Sous « 3/3 lignes reconnues », la répartition des valeurs fréquentes (ici service : paiement (2), panier (1)).', 'La règle doit couvrir toute la ligne : c\'est pour cela que \\s+ absorbe les espaces en trop après INFO et WARN.'],
    astuce: 'En mode « Expression régulière », utilise des groupes nommés (?<nom>…) pour obtenir les mêmes champs.',
  },
  cidr: {
    but: 'Calculer un réseau IP : masque, plage, nombre d\'adresses, adresses réservées AWS et découpage en sous-réseaux.',
    cas: 'Préparer un VPC 10.20.0.0/22 et le découper en sous-réseaux /24 (un par zone et par usage).',
    exemple: '10.20.0.0/22  →  découper en /24', langage: 'texte',
    valeurs: { cidr: '10.20.0.0/22', découpe: 24 },
    étapes: ['Touche « Charger l\'exemple ».', 'Lis le réseau, le masque (255.255.252.0) et la plage 10.20.0.0 → 10.20.3.255 : 1 024 adresses.', 'Regarde l\'encadré AWS, puis la liste des 4 sous-réseaux /24.'],
    lecture: ['« Plage privée (RFC 1918) : oui » : adresse utilisable dans un réseau interne ou un VPC.', 'Dans un sous-réseau AWS, 5 adresses sont réservées (réseau, routeur, DNS, réserve, diffusion) : un /24 donne 251 adresses utilisables, pas 254.', 'Le découpage donne 10.20.0.0/24, 10.20.1.0/24, 10.20.2.0/24 et 10.20.3.0/24 : par exemple deux publics et deux privés sur deux zones.'],
    astuce: 'Un avertissement s\'affiche si tu saisis une adresse qui n\'est pas le début du bloc (ex. 10.20.1.7/22).',
  },
  cron: {
    but: 'Traduire une expression cron en français et voir ses prochaines exécutions (format Unix ou AWS EventBridge).',
    cas: 'Une tâche toutes les 15 minutes, de 9 h à 18 h, du lundi au vendredi.',
    exemple: '*/15 9-18 * * 1-5', langage: 'texte',
    valeurs: { expr: '*/15 9-18 * * 1-5' },
    étapes: ['Touche « Charger l\'exemple ».', 'Lis la phrase en français puis les 5 prochaines exécutions.', 'Essaie la version AWS : cron(0/15 9-18 ? * MON-FRI *).'],
    lecture: ['Les 5 champs Unix : minute, heure, jour du mois, mois, jour de la semaine.', '*/15 = toutes les 15 minutes ; 9-18 = de 9 h à 18 h ; 1-5 = du lundi au vendredi.', 'Les heures affichées sont celles de ton appareil : un serveur ou EventBridge est souvent réglé en UTC.', 'Le format AWS a 6 champs (avec l\'année) et utilise ? pour le jour non précisé.'],
    astuce: 'Les raccourcis cliquables sous le champ donnent d\'autres exemples courants.',
  },
  chmod: {
    but: 'Passer des droits Unix en chiffres (640) à leur forme lisible (rw-r-----) et inversement, avec la commande prête à copier.',
    cas: 'Un fichier de configuration lisible par son propriétaire et son groupe, jamais par les autres.',
    exemple: '640', langage: 'texte',
    valeurs: { saisie: '640' },
    étapes: ['Touche « Charger l\'exemple ».', 'Regarde la grille : Propriétaire lecture + écriture, Groupe lecture, Autres rien.', 'Coche « Exécution » pour le propriétaire : la valeur devient 740.'],
    lecture: ['Chaque chiffre est une somme : lecture = 4, écriture = 2, exécution = 1. 6 = 4 + 2 (rw-), 4 = r--, 0 = ---.', 'Le premier chiffre est le propriétaire, le deuxième le groupe, le troisième les autres.', 'La ligne « Commande » donne chmod 640 <fichier> à copier.'],
    astuce: 'Pour une clé SSH privée, utilise 600 : SSH refuse une clé lisible par d\'autres.',
  },
  base64: {
    but: 'Encoder ou décoder du Base64, par exemple pour un en-tête d\'authentification ou une valeur de Secret Kubernetes.',
    cas: 'Fabriquer la valeur d\'un en-tête HTTP « Authorization: Basic » pour l\'utilisateur alice.',
    exemple: 'alice:MotDePasse!', langage: 'texte',
    valeurs: { texte: 'alice:MotDePasse!' },
    étapes: ['Touche « Charger l\'exemple ».', 'Lis « Encodé en Base64 » : YWxpY2U6TW90RGVQYXNzZSE=.', 'Colle ce résultat dans le champ : la zone « Décodé » redonne le texte d\'origine.'],
    lecture: ['Base64 n\'est pas du chiffrement : n\'importe qui peut décoder. Ne l\'utilise jamais pour cacher un secret.', 'L\'en-tête complet serait : Authorization: Basic YWxpY2U6TW90RGVQYXNzZSE=.', 'La « Variante URL » remplace + et / et retire les = : c\'est celle des jetons JWT.'],
    astuce: 'Dans un Secret Kubernetes, le champ data attend du Base64 ; le champ stringData accepte le texte clair.',
  },
  jwt: {
    but: 'Lire le contenu d\'un jeton JWT (en-tête, informations, dates de validité) pour comprendre un problème d\'authentification.',
    cas: 'Un jeton d\'API qui est refusé : on vérifie s\'il a expiré et quel rôle il porte.',
    exemple: JWT, langage: 'texte',
    valeurs: { jeton: JWT },
    étapes: ['Touche « Charger l\'exemple » (ou colle un jeton, même précédé de « Bearer »).', 'Lis le verdict « ⛔ Expiré » ou « ✅ Pas encore expiré ».', 'Regarde l\'en-tête (algorithme HS256) et le contenu (sub, name, role, iat, exp).'],
    lecture: ['iat = émis le, exp = expire le : ici le jeton a vécu une heure, le 1er janvier 2025. Il est donc expiré : c\'est la cause du refus.', 'Le champ role = admin indique les droits que l\'API accordera.', 'La signature n\'est pas vérifiée : l\'outil lit seulement le contenu, il ne prouve pas que le jeton est authentique.'],
    astuce: 'Ne colle jamais un jeton de production valide dans un outil en ligne ; ici tout reste dans ton navigateur.',
  },
  temps: {
    but: 'Convertir un horodatage Unix (epoch) en date lisible et inversement, en UTC et en heure locale.',
    cas: 'Une ligne de log indique 1700000000 : à quelle date est-ce arrivé ?',
    exemple: '1700000000', langage: 'texte',
    valeurs: { texte: '1700000000' },
    étapes: ['Touche « Charger l\'exemple ».', 'Lis l\'ISO 8601 (UTC) : 2023-11-14T22:13:20Z, puis l\'heure locale et « Par rapport à maintenant ».', 'Touche « Maintenant » pour obtenir l\'epoch actuel.'],
    lecture: ['Un nombre à 10 chiffres est en secondes ; à 13 chiffres, en millisecondes (cas de JavaScript ou de nombreux journaux).', 'Le « Z » final signifie UTC : à Paris, ajoute 1 h en hiver et 2 h en été.', 'Tu peux aussi saisir une date (2026-12-05 10:00) pour obtenir son epoch.'],
    astuce: 'Utile avec l\'outil JWT : les champs iat et exp sont des epochs en secondes.',
  },
  json: {
    but: 'Valider et convertir du JSON ou du YAML : formaté, compacté sur une ligne, ou converti dans l\'autre format.',
    cas: 'Transformer un petit fichier de configuration YAML en JSON pour une API.',
    exemple: YAML, langage: 'yaml',
    valeurs: { texte: YAML },
    étapes: ['Touche « Charger l\'exemple ».', 'Le format est détecté : « ✅ YAML valide ».', 'Copie le bloc « JSON formaté » ou « JSON sur une ligne ».'],
    lecture: ['Les listes YAML (- 80) deviennent des tableaux JSON [80, 443].', 'true reste un booléen et 3 un nombre ; écris "3" entre guillemets si tu veux une chaîne.', 'Une erreur est expliquée avec sa cause : un oubli d\'indentation suffit à casser un YAML.'],
    astuce: 'Colle un JSON pour obtenir sa version YAML (par exemple pour un values.yaml Helm).',
  },
  commandes: {
    but: 'Garder tes commandes de terminal avec des variables (<instance-id>, <region>…) remplies selon un profil (dev, prod), puis les copier prêtes à lancer.',
    cas: 'Se connecter à une instance EC2 avec SSM, en dev puis en prod, sans retaper les identifiants.',
    exemple: 'aws ssm start-session --target <instance-id> --region <region> --profile <profil-aws>', langage: 'bash',
    étapes: ['Touche « ＋ Commande », titre « Session SSM », colle la commande ci-dessus avec ses variables entre chevrons, étiquette « aws », puis « Enregistrer ».', 'Choisis le profil « dev » et remplis instance-id, region et profil-aws dans la carte ; touche 💾 pour les garder dans le profil.', 'Passe au profil « prod » : les mêmes variables prennent les valeurs de prod.', 'Quand la carte indique « ✓ Prête à lancer », touche « 📋 Copier ».'],
    lecture: ['« À remplir : … » liste les variables encore vides ; elles restent sous la forme <nom> dans le texte copié.', 'Les commandes et profils sont synchronisés avec ton dépôt privé : n\'y mets ni mot de passe ni clé secrète.', 'Liste vide ? « Ajouter 14 commandes d\'exemple » donne des modèles AWS, kubectl et Terraform.'],
    astuce: 'Filtre par étiquette (#aws, #k8s) ou cherche une commande par son titre.',
  },
}
