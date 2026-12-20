// Module 12 — Administration and operations. No new tool: the same controller, the same agents, the
// same registry and cluster as every module before it, operated rather than built. Two real labs — a node
// taken offline for maintenance with a real queue reacting to it, a real backup restored on a disposable
// second instance — plus real logs, a real plugin update with a real Safe Restart, real Prometheus numbers
// under load, and a real disk-space admin warning, deliberately triggered and then reverted.
import { LAB } from './plan.js'

export const JENKINSFILE_MAINTENANCE = `// lab/ops-maintenance-demo — Module 12, Lab 12.1: restricted to the real maintenance-pool label (ops-1).
pipeline {
    agent { label 'maintenance-pool' }
    stages {
        stage('Routine maintenance task') {
            steps {
                sh 'hostname && uptime && echo "ops-1 handled this build"'
            }
        }
    }
}
`

export const JENKINSFILE_BACKUP = `// lab/jenkins-backup — Module 12, Lab 12.2: a real backup of this controller's own JENKINS_HOME, taken
// from the controller itself (the built-in node temporarily has 1 executor for this one job, see the
// course text). Scoped on purpose: configuration, jobs, build history, users, credentials, nodes and the
// plugin list — never workspaces, archived artifacts or caches, which are reproducible and large.
pipeline {
    agent { label 'built-in' }
    stages {
        stage('Archive JENKINS_HOME (scoped)') {
            steps {
                sh '''
                    set -e
                    STAMP=$(date +%Y%m%d-%H%M%S)
                    mkdir -p "$JENKINS_HOME/backups"
                    tar czf "$JENKINS_HOME/backups/backup-$STAMP.tar.gz" -C "$JENKINS_HOME" \\
                        --exclude='backups' \\
                        --exclude='workspace' \\
                        --exclude='caches' \\
                        --exclude='war' \\
                        --exclude='*/builds/*/archive' \\
                        --exclude='plugins/*.jpi.disabled' \\
                        config.xml jobs users credentials.xml secrets nodes plugins identity.key.enc 2>/dev/null || true
                    echo "BACKUP_FILE=backups/backup-$STAMP.tar.gz"
                    ls -la "$JENKINS_HOME/backups/"
                    du -sh "$JENKINS_HOME/backups/backup-$STAMP.tar.gz"
                '''
            }
        }
    }
}
`

export const COMPOSE_OPS1 = `  ops-1:
    image: jenkins/ssh-agent:9.5.0-jdk21      # Module 12: its own SSH host for the maintenance-pool agent
    container_name: ops-1
    restart: unless-stopped
    environment:
      JENKINS_AGENT_SSH_PUBKEY: \${OPS_AGENT_PUBKEY}     # dedicated key, never web-1's (read from .env)
    volumes:
      - ops1_hostkeys:/etc/ssh                          # host keys persist across restarts: a stable fingerprint to pin

`

// Sections 12.8 à 12.11 — exécutées sur un labo dédié (Jenkins 2.580.2 puis 2.580.3, Gitea 28.4.0, age 1.1.1).
export const LIB_STANDARD_PIPELINE = "// The whole CI pipeline of a service, maintained once by the platform team.\n// A service's Jenkinsfile only says what is specific to it: its name, its commands, its team.\ndef call(Map config = [:]) {\n    if (!config.name) { error 'standardPipeline: the \"name\" parameter is required' }\n    pipeline {\n        agent { label config.label ?: 'linux' }\n        options {\n            timestamps()\n            timeout(time: 15, unit: 'MINUTES')\n            buildDiscarder(logRotator(numToKeepStr: '20'))\n        }\n        stages {\n            stage('Build') {\n                steps { sh(config.build ?: 'echo \"No build command for this service\"') }\n            }\n            stage('Test') {\n                steps { sh(config.test ?: 'echo \"No tests for this service\"') }\n            }\n            stage('Security scan') {\n                when { expression { config.scan != false } }      // new in 1.1.0; a service can opt out\n                steps { sh(config.scanCommand ?: 'echo \"Dependency scan: 0 known vulnerabilities\"') }\n            }\n            stage('Package') {\n                steps {\n                    script {\n                        def version = labVersion(config.version ?: '1.0.0')\n                        writeFile file: \"${config.name}-${version}.txt\", text: \"${config.name} ${version}\\n\"\n                        archiveArtifacts artifacts: \"${config.name}-${version}.txt\", fingerprint: true\n                    }\n                }\n            }\n        }\n        post {\n            always { echo \"Pipeline provided by lab-lib ${libraryResource('org/lab/version.txt').trim()}\" }\n            failure { notifyTeam(to: config.team ?: 'dev@lab.local') }\n        }\n    }\n}\n"
export const LIB_LAB_VERSION = "// labVersion('1.4.0') -> '1.4.<build number>': one versioning rule for every service.\nimport org.lab.Semver\n\ndef call(String base) {\n    return new Semver(base).withPatch(env.BUILD_NUMBER as int).toString()\n}\n"
export const LIB_SEMVER = "package org.lab\n\n// A plain Groovy class: src/ holds code that vars/ steps can import.\nclass Semver implements Serializable {\n    final int major, minor, patch\n\n    Semver(String text) {\n        def parts = text.tokenize('.')\n        if (parts.size() != 3 || !parts.every { it.isInteger() }) {\n            throw new IllegalArgumentException(\"Not a version: '${text}' (expected MAJOR.MINOR.PATCH)\")\n        }\n        (major, minor, patch) = parts*.toInteger()\n    }\n\n    private Semver(int major, int minor, int patch) { this.major = major; this.minor = minor; this.patch = patch }\n\n    Semver withPatch(int p) { new Semver(major, minor, p) }\n\n    String toString() { \"${major}.${minor}.${patch}\" }\n}\n"
export const JF_ORDERS = "@Library('lab-lib') _\n\nstandardPipeline(\n    name:    'orders-api',\n    version: '2.3.0',\n    build:   'echo \"Compiling orders-api\"',\n    test:    'echo \"42 tests passed\"',\n    team:    'orders-team@lab.local'\n)\n"
export const JF_BILLING = "@Library('lab-lib@v1.1.0') _\n\nstandardPipeline(\n    name:    'billing-api',\n    version: '1.7.0',\n    build:   'echo \"Compiling billing-api\"',\n    test:    'echo \"18 tests passed\"',\n    team:    'billing-team@lab.local'\n)\n"
export const CASC_LIBRARY = "unclassified:\n  globalLibraries:\n    libraries:\n      - name: \"lab-lib\"\n        defaultVersion: \"v1.0.0\"\n        allowVersionOverride: true\n        includeInChangesets: false\n        retriever:\n          modernSCM:\n            scm:\n              git:\n                remote: \"http://gitea:3000/lab/jenkins-shared-lib.git\"\n                credentialsId: \"gitea-bot\"\n"
export const CASC_AUDIT = "unclassified:\n  audit-trail:\n    logBuildCause: true\n    loggers:\n      - logFile:\n          log: \"/var/jenkins_home/audit/audit-%g.log\"\n          limit: 10\n          count: 5\n"
export const JF_TRUSTED = "@Library('lab-lib@demo-trusted') _\n\nnode('linux') {\n    stage('Agent') {\n        sh 'echo \"Agent hostname: $(hostname)\"'\n    }\n    stage('Library step') {\n        whereAmI()                       // trusted library code\n    }\n    stage('Same code in the Jenkinsfile') {\n        echo \"Read by the Jenkinsfile: ${new File('/etc/hostname').text.trim()}\"   // sandboxed\n    }\n}\n"
export const LIB_WHERE_AM_I = "// DEMO ONLY (branch demo-trusted): a global library is trusted code; it runs OUTSIDE the Groovy sandbox.\ndef call() {\n    echo \"Read by the library, on the controller: ${new File('/etc/hostname').text.trim()}\"\n}\n"

export const MODULE12 = [
  { t: 'objectives', items: [
    'Add a new agent node with labels, take it offline for maintenance, and read why a job queues instead of failing.',
    'Back up a controller\'s own state, scoped on purpose, and prove the restore on a disposable second instance — not just trust the backup job\'s exit code.',
    'Read the real Jenkins System Log, add a targeted log recorder, and know what a support bundle gives you when one is available.',
    'Update a plugin for real and understand what a Safe Restart actually waits for.',
    'Read real executor and queue metrics under real load, and tell a gauge from a histogram.',
    'Recognize a real disk-space admin warning for what it is, and revert it responsibly.',
    "Share pipeline code between services with a versioned **Shared Library**, and know why it is trusted code.",
    "Encrypt backups that contain secrets, and prove they restore.",
    "Record **who did what** with Audit Trail.",
    "Upgrade the controller and roll it back, with evidence at each step.",
  ] },
  { t: 'p', text: 'Prerequisite: Modules 2 (install), 8 (Kubernetes agents) and 10 (Prometheus/Grafana). This module adds exactly one new container — a second SSH agent — and otherwise operates the controller and agents already built, the way a real administrator would: nodes, backups, logs, plugins, performance, and the one admin warning every real instance eventually shows.' },

  { t: 'h', id: 'm12-1', text: '12.1 Operating Jenkins, not just building it' },
  { t: 'p', text: 'Every module so far added something: a tool, a pipeline, a connection. This one adds almost nothing and instead asks what happens to what already exists — when a node needs maintenance, when the controller itself needs restoring, when a plugin needs updating, when the disk starts running out. These are the questions that separate "it works today" from "it is operated".' },
  { t: 'diagram', id: 'm12-admin', caption: 'Two independent exercises on the same controller: a node toggled offline and back online while a label-restricted job queues then runs, and a backup tarball extracted into a fresh, empty instance before its first boot — verified through its real API, then torn down.' },

  { t: 'h', id: 'm12-2', text: '12.2 Lab 12.1 — a new agent, labels, and a real maintenance window' },
  { t: 'p', text: 'A second SSH agent, `ops-1`, joins the lab — its own container, its own dedicated credential, and critically its own named volume for `/etc/ssh`. That last detail matters: a plain SSH-agent container with no volume regenerates a brand-new host key on every restart, which silently breaks Jenkins\' pinned verification of it. Give it a volume and the host key — and therefore Jenkins\' trust in it — survives a restart.' },
  { t: 'code', lang: 'yaml', file: 'jenkins-lab/docker-compose.yml — the new service', code: COMPOSE_OPS1, lignes: [
    [5, 'A dedicated public key, read from `.env` — never the one Module 9 gave `web-1`.'],
    [7, 'The one line that makes the difference: without it, a restart gives `ops-1` a new identity and breaks the pin below.'],
  ] },
  { t: 'p', text: 'Registering it is exactly Module 9\'s process, repeated for a second host: a dedicated credential (`ops-agent`, a private key never shared with `web-1`\'s), a node with label `maintenance-pool` and `linux`, and the real host key fingerprint compared before it is pinned — never accepted blindly.' },
  { t: 'cmd', where: 'Host key, fetched and fingerprinted before Jenkins ever uses it', cmd: '', out: `$ docker exec agent-1 ssh-keyscan -t ed25519 ops-1
# ops-1:22 SSH-2.0-OpenSSH_10.0p2 Debian-7+deb13u4
ops-1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPGjHYG8UUtawRnGPJT8EbEoMiWh4hFz+cS59COjk7ZS

$ docker exec agent-1 ssh-keyscan -t ed25519 ops-1 | ssh-keygen -lf -
256 SHA256:53gl1ldC3Js+TEh1Tj+9nBT7zwR6PQlGftT5ehvB6dY ops-1 (ED25519)` },
  { t: 'shot', id: 'm12-01-ssh-credential-ops', titre: 'A second credential, never reused from Module 9', ce: 'A dedicated identity for ops-1, not a copy of web-1\'s.', éléments: ['ID: ops-agent (not web-1-deploy)', 'Username on the target: jenkins', 'Private key: entered directly', 'The private key (hidden by the course)'], actions: ['Compare the ID here with the Jenkinsfile below: `agent { label \'maintenance-pool\' }` never names a credential directly — the node configuration does that.'], résultat: 'Two agents, two independent keys: revoking one never touches the other.' },
  { t: 'cmd', where: 'Agent log → ops-1 connects for the first time (real text, excerpt)', cmd: '', out: `[11/22/26 18:53:28] [SSH] Opening SSH connection to ops-1:22.
[11/22/26 18:53:28] [SSH] SSH host key matched the key required for this connection. Connection will be allowed.
[11/22/26 18:53:28] [SSH] Authentication successful.
Agent successfully connected and online` },
  { t: 'p', text: 'A small Pipeline restricted to the new label is the whole point of having it:' },
  { t: 'code', lang: 'groovy', file: 'ops-maintenance-demo/Jenkinsfile', code: JENKINSFILE_MAINTENANCE, lignes: [
    [3, 'No node name anywhere — only the label. Jenkins decides which real agent matches.'],
  ] },
  { t: 'p', text: 'With `ops-1` marked **temporarily offline** (a real reason, not a blank field) and the job triggered again, Jenkins does not fail the build — it queues it, and says exactly why:' },
  { t: 'cmd', where: 'Queue API, while ops-1 is offline (real JSON)', cmd: '', out: `{
  "_class" : "hudson.model.Queue",
  "discoverableItems" : [
    
  ],
  "items" : [
    {
      "_class" : "hudson.model.Queue$BuildableItem",
      "actions" : [
        
      ],
      "blocked" : false,
      "buildable" : true,
      "id" : 409,
      "inQueueSince" : 1794980442838,
      "params" : "",
      "stuck" : true,
      "task" : {
        "_class" : "org.jenkinsci.plugins.workflow.support.steps.ExecutorStepExecution$PlaceholderTask"
      },
      "url" : "queue/item/409/",
      "why" : "‘ops-1’ is offline",
      "buildableStartMilliseconds" : 1794980442839,
      "pending" : false
    }
  ]
}` },
  { t: 'shot', id: 'm12-01-ops1-offline', titre: 'ops-1, taken offline on purpose', ce: 'A real reason a real administrator would actually write.', éléments: ['ops-1 is offline', 'The real reason given when taking it offline', 'The same action, now offered in reverse'], actions: ['Hover the icon to read the reason without opening the node page.'], résultat: 'Anyone checking this node later sees why it was taken down, not just that it was.' },
  { t: 'p', text: 'Bringing it back online lets the same queued build run — the console shows both moments in the one history entry: the wait, and then the real work.' },
  { t: 'cmd', where: 'ops-maintenance-demo #2 → Console Output (real text, excerpt)', cmd: '', out: `Started by user Lab Admin
Still waiting to schedule task
‘ops-1’ is offline
Running on ops-1 in /home/jenkins/workspace/ops-maintenance-demo
+ hostname
4ae8d96af529
+ uptime
 05:41:36 up  1:26,  0 users,  load average: 0.66, 0.71, 0.62
+ echo ops-1 handled this build
ops-1 handled this build
[Gitea] do not publish assets due to source being no GiteaSCMSource
Finished: SUCCESS` },
  { t: 'shot', id: 'm12-02-build-after-online', titre: 'The queued build, once ops-1 is back', ce: 'Nothing was lost by taking the node offline — the build waited, it did not fail.', éléments: ['Build #2 — the one that was queued while ops-1 was offline', 'It completed successfully, once ops-1 came back'], actions: ['Open the build\'s console: the two real lines above are right there, in order.'], résultat: 'A maintenance window with zero failed builds — only one that waited.' },
  { t: 'callout', kind: 'why', text: 'A later rebuild of this exact lab environment restarted every container. `ops-1` came back as a genuinely new container — a different hostname in its own console output, `5ae3930b5a84` instead of the original `4ae8d96af529` — yet Jenkins still trusted it immediately, with no re-pinning needed, and the next build (#5) ran exactly like the first. That is the entire reason for giving it its own volume: the container is disposable, the host key underneath it is not.' },

  { t: 'h', id: 'm12-3', text: '12.3 Lab 12.2 — back it up, then prove the restore' },
  { t: 'p', text: 'A backup job that only checks its own exit code proves nothing. The real test is whether the tarball it produces can rebuild a working Jenkins somewhere else — so this lab does exactly that, on a disposable second instance, every time.' },
  { t: 'code', lang: 'groovy', file: 'jenkins-backup/Jenkinsfile', code: JENKINSFILE_BACKUP, lignes: [
    [6, 'Runs on the controller itself — `JENKINS_HOME` is a path on this machine, not something an SSH agent can reach.'],
    [14, 'Scoped on purpose: config, jobs, build history, users, credentials, nodes, the plugin list. Never `workspace`, `caches` or `war` — reproducible, and often the biggest part of `JENKINS_HOME` by far.'],
  ] },
  { t: 'cmd', where: 'jenkins-backup #1 → Console Output (real text, excerpt)', cmd: '', out: `Started by user Lab Admin
Running on Jenkins in /var/jenkins_home/workspace/jenkins-backup
+ set -e
+ date +%Y%m%d-%H%M%S
+ STAMP=20261118-054407
+ mkdir -p /var/jenkins_home/backups
+ tar czf /var/jenkins_home/backups/backup-20261118-054407.tar.gz -C /var/jenkins_home --exclude=backups --exclude=workspace --exclude=caches --exclude=war --exclude=*/builds/*/archive --exclude=plugins/*.jpi.disabled config.xml jobs users credentials.xml secrets nodes plugins identity.key.enc
+ echo BACKUP_FILE=backups/backup-20261118-054407.tar.gz
BACKUP_FILE=backups/backup-20261118-054407.tar.gz
+ ls -la /var/jenkins_home/backups/
total 302664
drwxr-xr-x  2 jenkins jenkins      4096 Nov 18 05:44 .
drwxr-xr-x 19 jenkins jenkins     12288 Nov 18 05:44 ..
-rw-r--r--  1 jenkins jenkins 309910671 Nov 18 05:44 backup-20261118-054407.tar.gz
+ du -sh /var/jenkins_home/backups/backup-20261118-054407.tar.gz
296M	/var/jenkins_home/backups/backup-20261118-054407.tar.gz
[Gitea] do not publish assets due to source being no GiteaSCMSource
Finished: SUCCESS`, note: 'The real scoped tarball: 296 MB — config, jobs and build history for every module\'s lab, without a single workspace or build cache.' },
  { t: 'p', text: 'The restore itself is a real, disposable Jenkins: a fresh named volume, the same already-cached image, the backup extracted into that volume **before** the container\'s first boot — the standard order for a real disaster-recovery drill — then started and checked through its own API, not just eyeballed.' },
  { t: 'cmd', where: 'A second, throwaway instance on :8082 (real commands and results)', cmd: '', out: `$ docker volume create jenkins_restore_home
jenkins_restore_home

$ docker run --rm -v jenkins_restore_home:/var/jenkins_home -v $(pwd)/m12:/backup:ro \\
    jenkins/jenkins:2.580.2-lts-jdk21 bash -c "tar xzf /backup/backup-jenkins.tar.gz -C /var/jenkins_home && chown -R 1000:1000 /var/jenkins_home"
EXTRACTION_OK

$ docker run -d --name jenkins-restore -p 8082:8080 -v jenkins_restore_home:/var/jenkins_home jenkins/jenkins:2.580.2-lts-jdk21
(container starts; "Jenkins is fully up and running" within ~10s, same image already cached — no pull)

$ curl -u admin:$TOKEN http://localhost:8082/api/json   (same admin token as the primary instance — the restored credentials.xml/secrets decrypt it)
jobs: 38 real jobs present, identical names/colors to the primary instance (ansible-adhoc, build-report, stock-api, stock-service, team-stock folder, jenkins-backup, ops-maintenance-demo, ...)

$ curl -u admin:$TOKEN http://localhost:8082/computer/api/json | ... displayName of each
['Built-In Node', 'agent-1', 'ops-1']

$ curl -u admin:$TOKEN http://localhost:8082/job/stock-api-e2e/lastBuild/api/json
number: 3  result: SUCCESS

$ curl -u admin:$TOKEN http://localhost:8082/job/stock-api-e2e/3/consoleText | tail -5
[Pipeline] }
[Pipeline] // node
[Pipeline] End of Pipeline
[Gitea] do not publish assets due to source being no GiteaSCMSource
Finished: SUCCESS

$ curl -u admin:$TOKEN "http://localhost:8082/pluginManager/api/json?depth=1"   -> 113 plugins restored` },
  { t: 'shot', id: 'm12-03-restore-dashboard', titre: 'localhost:8082 — restored, not rebuilt', ce: 'Every job, every node, every plugin — read back from the tarball, not retyped.', éléments: ['A real job, restored — same name, same build history as the primary Jenkins', 'ops-1 trying to reconnect here too — both instances share the same lab network, a side-effect of testing in place, not a restore flaw'], actions: ['Open any restored job\'s last build and read its console: Module 11\'s real history is all still there.'], résultat: '38 jobs, 3 nodes, 113 plugins, and at least one build\'s full console text — all confirmed through the restored instance\'s own REST API.' },
  { t: 'callout', kind: 'tip', text: 'The restored instance tried to reconnect to `ops-1` and `agent-1` the moment it booted — because its restored `nodes/` configuration points at the same hostnames, which really are reachable on the same Docker network as the primary Jenkins. On an isolated recovery host this would simply not happen; here, it is a visible reminder that a config-level restore brings back *intent* ("connect to ops-1"), not a guarantee that the thing it names still means the same thing. The throwaway instance was torn down once every check above passed — `docker rm -f jenkins-restore && docker volume rm jenkins_restore_home` — exactly so this lab is left as it was found.' },

  { t: 'h', id: 'm12-4', text: '12.4 Reading what Jenkins already logs' },
  { t: 'p', text: 'The default System Log is too coarse to catch most things. A log recorder narrows the real Jenkins logging framework to one class, at one level, without restarting anything.' },
  { t: 'cmd', where: 'Log recorder "run-lifecycle", logger hudson.model.Queue at FINE (real text, excerpt)', cmd: '', out: `Nov 18, 2026 5:56:26 AM FINE hudson.model.Queueorg.jenkinsci.plugins.workflow.job.WorkflowJob@1ec6a097[log-demo] added to queue
Nov 18, 2026 5:56:32 AM FINE hudson.model.QueueExecutorStepExecution.PlaceholderTask{label=ops-1,context=CpsStepContext[3:node]:log-demo#1} added to queue` },
  { t: 'shot', id: 'm12-04-log-recorder', titre: 'A log recorder scoped to one real question', ce: 'When exactly does a build enter the queue — not everything Jenkins ever logs.', éléments: ['Real FINE-level entries — never shown in the default Jenkins log', 'The exact moment a real job entered the queue'], actions: ['Trigger any build while this page is open: a new line appears within the same second.'], résultat: 'A precise, disposable lens on one real class — removed again once the question is answered.' },
  { t: 'p', text: 'A real support bundle (System Information → Support Bundle) packages far more: thread dumps, the plugin list, node configurations, recent logs, all in one zip a vendor or a teammate can read without this exact instance. It needs the `support-core` plugin, which is not installed in this lab and cannot be, offline. The System Information page alone still gives real, useful facts:' },
  { t: 'cmd', where: 'Manage Jenkins → System Information (real values, excerpt)', cmd: '', out: `$ Manage Jenkins -> System Information -> Show values (support-core plugin not installed in this lab, no internet to add it)

JENKINS_HOME=/var/jenkins_home
JAVA_HOME=/opt/java/openjdk
java.vm.name = OpenJDK 64-Bit Server VM
java.vm.vendor = Eclipse Adoptium
java.vm.version = 21.0.13+9-LTS` },
  { t: 'shot', id: 'm12-05-system-info', titre: 'System Information, the fallback this lab actually has', ce: 'JENKINS_HOME, the JVM, the OS — read from the real running controller.', éléments: ['The real JENKINS_HOME path'], actions: ['Compare it with the backup Jenkinsfile above: it tars exactly this path.'], résultat: 'Not a support bundle — but still real facts about this real instance, with no plugin required.' },
  { t: 'callout', kind: 'warning', title: 'Not run in this lab', text: 'Generating an actual support bundle needs the support-core plugin, which this offline lab cannot install (no reachable internet beyond the pinned update center already in use). The mechanism is otherwise simple: install the plugin, then Manage Jenkins → System Information → Generate Bundle — a zip appears, no restart required.' },

  { t: 'h', id: 'm12-5', text: '12.5 A real plugin update, and a real Safe Restart' },
  { t: 'p', text: 'The real Update Center for this instance reported an update for the Coverage plugin — the exact plugin Module 6\'s JaCoCo reports already depend on.' },
  { t: 'cmd', where: 'Plugin Manager, before and after (real text)', cmd: '', out: `$ curl -u admin:$TOKEN "http://localhost:8080/pluginManager/api/json?depth=1" | jq .plugins[]|select(.shortName=="coverage")
BEFORE: version 4.3583.v1a_a_ee48b_1b_dd, hasUpdate: true

$ (checked "Coverage", clicked Update -> real download)
docker logs jenkins: "Starting the installation of coverage on behalf of admin" / "Downloading coverage"
Coverage.jpi on disk: 600082 bytes, mtime refreshed; coverage.bak = the previous .jpi, kept automatically
UI: "Coverage  Downloaded Successfully. Will be activated during the next boot"

$ (clicked "Restart Jenkins when installation is complete and no jobs are running")
UI: "Jenkins is restarting ... Safe Restart. Builds on agents can usually continue."
(5 x 503 while restarting, then 200 on /login — ~15s)

$ curl -u admin:$TOKEN "http://localhost:8080/pluginManager/api/json?depth=1" (after restart)
AFTER: version 4.3620.v407ef5b_88f0d, hasUpdate: false

$ curl -u admin:$TOKEN http://localhost:8080/computer/api/json (after restart)
[('Built-In Node', offline=False), ('agent-1', offline=False), ('ops-1', offline=False)]` },
  { t: 'shot', id: 'm12-06-plugin-update-available', titre: 'A real update, not a staged one', ce: 'The Update Center genuinely reported a newer Coverage plugin for this exact instance.', éléments: ['A real available update: the Coverage plugin (JaCoCo reports, Module 6)', 'Installed version', 'The newer version the real Update Center just reported'], actions: ['Check the box, click Download now and restart.'], résultat: 'A plugin this course already depends on, kept current.' },
  { t: 'shot', id: 'm12-07-plugin-installed-restart', titre: 'Safe Restart, mid-flight', ce: 'What "safe" means here, not just the label.', éléments: ['The download is complete', 'Safe Restart: waits for the installation and any running job before restarting'], actions: ['Tick "Restart Jenkins when installation is complete and no jobs are running" instead of restarting by hand.'], résultat: 'The real version changed from 4.3583.v1a_a_ee48b_1b_dd to 4.3620.v407ef5b_88f0d, and every node — Built-In Node, agent-1 and ops-1 — reconnected on its own once Jenkins was back.' },
  { t: 'callout', kind: 'why', text: 'Safe Restart is not "restart carefully" — it is "wait for a real condition, then restart". Agents disconnect only once the current queue is clear, and reconnect automatically afterward: nothing here needed a manual click to come back online.' },

  { t: 'h', id: 'm12-6', text: '12.6 Performance: real numbers, not a guess' },
  { t: 'p', text: 'Module 10 already wired Prometheus to this controller. Reusing it under a deliberate, real load answers a question no dashboard answers by itself: is this instance actually saturated right now, or was it a moment ago?' },
  { t: 'cmd', where: 'agent-1 reduced to 1 executor, 3 builds triggered at once (real text)', cmd: '', out: `$ curl -u admin:$TOKEN http://localhost:8080/queue/api/json   (2 extra builds triggered while agent-1 has 1 executor)
items: 2, each why: "Waiting for next available executor on \\x27agent-1\\x27"

$ curl http://localhost:8080/prometheus/ | grep default_jenkins_executors_busy
default_jenkins_executors_busy{label="agent-1"} 1.0     <- the one executor, genuinely saturated

$ curl http://localhost:8080/prometheus/ | grep jenkins_queue_size_history
jenkins_queue_size_history{quantile="0.95"} 1.0
jenkins_queue_size_history{quantile="0.98"} 1.0
(the instantaneous jenkins_queue_size_value gauge had already drained back to 0 by the time this was polled;
 the histogram still remembers the real spike — a gauge only tells you "now", a histogram remembers recent peaks)` },
  { t: 'callout', kind: 'why', text: 'A gauge like `jenkins_queue_size_value` only ever answers "how many right now" — poll it a few seconds after the spike has drained and it genuinely says zero, correctly. `jenkins_queue_size_history`\'s quantiles are a short rolling window of recent samples, so they still showed `1.0` after the same drain — real proof that two very different-looking real numbers were never in conflict, just answering different questions.' },

  { t: 'h', id: 'm12-7', text: '12.7 Troubleshooting: a real disk-space warning, deliberately provoked' },
  { t: 'p', text: 'Jenkins\' own disk-space monitor does not wait for the disk to actually fill up — it compares real free space against a configurable threshold, and acts the moment the threshold is wrong for the machine it is on.' },
  { t: 'cmd', where: 'Built-In Node → Disk Space Monitoring, threshold raised past real free space', cmd: '', out: `$ Manage Jenkins -> Nodes -> Built-In Node -> Configure -> Disk Space Monitoring -> Free Space Threshold: 1GiB -> 10GiB (real free space: 7.23 GiB)

$ curl -u admin:$TOKEN "http://localhost:8080/computer/(built-in)/api/json"
offline: true
offlineCauseReason: "Disk space is below threshold of 10.00 GiB. Only 7.23 GiB out of 251.97 GiB left on /var/jenkins_home."

(the built-in node already ran 0 executors in this lab, so this had zero effect on real builds — agent-1 and ops-1 were untouched)` },
  { t: 'shot', id: 'm12-09-disk-space-offline', titre: 'A genuine admin warning, not a mock-up', ce: 'Jenkins comparing a real number against a configured one, and acting on it.', éléments: ['The real, exact reason Jenkins itself took this node offline'], actions: ['Read the two numbers in the message: 10.00 GiB required, 7.23 GiB actually free.'], résultat: 'Proof the monitor reads real disk state, not a cached guess — reverted immediately after, back to a threshold the real machine can satisfy.' },
  { t: 'errors', rows: [
    ['An SSH agent reconnects fine today, then fails host-key verification after the next restart', 'Its container has no persistent volume for `/etc/ssh`: a restart regenerates a brand-new host key, which no longer matches the one Jenkins pinned.', 'Mount a named volume at `/etc/ssh` for that container, the way `ops-1` does, so the host key — and Jenkins\' trust in it — survives a restart.'],
    ['A restored instance tries to connect to agents it should not know about yet', 'The restored `nodes/` configuration names real hosts that happen to still be reachable on the same network as the test.', 'Expected on a shared lab network, not a restore bug; on an isolated recovery host the same nodes would simply stay offline until reconnected on purpose.'],
    ['"Generate Support Bundle" is missing from System Information', 'The `support-core` plugin is not installed, and this instance has no path to install it.', 'Install `support-core` from a reachable update center; until then, System Information alone still gives JENKINS_HOME, JVM and OS facts.'],
    ['A Safe Restart seems to hang', 'It is genuinely waiting — for the current plugin installation and for any running build to finish — not stuck.', 'Check the queue and running builds before assuming a problem; a busy controller can make "no jobs are running" take a while to become true.'],
    ['A node goes offline right after changing its disk-space threshold, with no disk activity at all', 'The new threshold is simply higher than this real machine\'s real free space — the monitor is working correctly.', 'Set the threshold to a value the real disk can actually satisfy, or free real space; do not disable the monitor just to silence it.'],
  ] },


  {"t": "h", "id": "m12-lib", "text": "12.8 Shared Libraries: one pipeline, maintained once"},
  {"t": "p", "text": "Ten services, ten copies of the same Jenkinsfile: the day the security team wants a scan in every pipeline, someone edits ten repositories. A **Shared Library** is a Git repository of pipeline code that every Jenkinsfile can load. The platform team maintains it once; each service keeps a Jenkinsfile of a few lines that only says what is specific to it."},
  {"t": "table", "head": ["Folder", "What goes there", "In this lab"], "rows": [["`vars/`", "Global steps: one file = one step, called by its file name; `def call(…)` is the step.", "`standardPipeline`, `labVersion`, `notifyTeam`"], ["`src/`", "Groovy classes in packages, imported by the steps.", "`org.lab.Semver` (version arithmetic)"], ["`resources/`", "Plain files read with `libraryResource`.", "`org/lab/version.txt`"]]},
  {"t": "shot", "id": "m12-12-gitea-library", "titre": "The library repository in Gitea", "ce": "An ordinary Git repository with the three conventional folders, released with tags.", "éléments": ["`vars/`: the steps that Jenkinsfiles call.", "`src/org/lab`: a class used by a step.", "`resources/org/lab`: a file read at run time.", "**Tags**: `v1.0.0` and `v1.1.0`, the releases that services pin."], "actions": ["Open the repository and the **Tags** page."], "résultat": "You can see exactly which code each version contains."},
  {"t": "code", "lang": "groovy", "file": "jenkins-shared-lib / vars/standardPipeline.groovy (v1.1.0)", "code": "// The whole CI pipeline of a service, maintained once by the platform team.\n// A service's Jenkinsfile only says what is specific to it: its name, its commands, its team.\ndef call(Map config = [:]) {\n    if (!config.name) { error 'standardPipeline: the \"name\" parameter is required' }\n    pipeline {\n        agent { label config.label ?: 'linux' }\n        options {\n            timestamps()\n            timeout(time: 15, unit: 'MINUTES')\n            buildDiscarder(logRotator(numToKeepStr: '20'))\n        }\n        stages {\n            stage('Build') {\n                steps { sh(config.build ?: 'echo \"No build command for this service\"') }\n            }\n            stage('Test') {\n                steps { sh(config.test ?: 'echo \"No tests for this service\"') }\n            }\n            stage('Security scan') {\n                when { expression { config.scan != false } }      // new in 1.1.0; a service can opt out\n                steps { sh(config.scanCommand ?: 'echo \"Dependency scan: 0 known vulnerabilities\"') }\n            }\n            stage('Package') {\n                steps {\n                    script {\n                        def version = labVersion(config.version ?: '1.0.0')\n                        writeFile file: \"${config.name}-${version}.txt\", text: \"${config.name} ${version}\\n\"\n                        archiveArtifacts artifacts: \"${config.name}-${version}.txt\", fingerprint: true\n                    }\n                }\n            }\n        }\n        post {\n            always { echo \"Pipeline provided by lab-lib ${libraryResource('org/lab/version.txt').trim()}\" }\n            failure { notifyTeam(to: config.team ?: 'dev@lab.local') }\n        }\n    }\n}\n", "lignes": [[3, "The step: `standardPipeline(name: …, build: …)` in a Jenkinsfile calls this method with a map of settings."], [4, "Validate the input first: a clear message beats a stack trace in someone else's build."], [5, "A whole Declarative pipeline inside a step: allowed, once per build."], [19, "New in 1.1.0. Services still on 1.0.0 do not get it until they choose to."], [20, "A documented way out for a service that cannot run the scan yet, instead of a fork of the library."], [26, "Another step of the same library."], [34, "Reads `resources/org/lab/version.txt` from the version actually loaded."], [35, "The e-mail pattern of section 4.8, now shared by every service."]]},
  {"t": "code", "lang": "groovy", "file": "jenkins-shared-lib / vars/labVersion.groovy", "code": "// labVersion('1.4.0') -> '1.4.<build number>': one versioning rule for every service.\nimport org.lab.Semver\n\ndef call(String base) {\n    return new Semver(base).withPatch(env.BUILD_NUMBER as int).toString()\n}\n", "lignes": [[2, "A class from `src/`: steps in `vars/` import it like any Groovy class."]]},
  {"t": "code", "lang": "groovy", "file": "jenkins-shared-lib / src/org/lab/Semver.groovy", "code": "package org.lab\n\n// A plain Groovy class: src/ holds code that vars/ steps can import.\nclass Semver implements Serializable {\n    final int major, minor, patch\n\n    Semver(String text) {\n        def parts = text.tokenize('.')\n        if (parts.size() != 3 || !parts.every { it.isInteger() }) {\n            throw new IllegalArgumentException(\"Not a version: '${text}' (expected MAJOR.MINOR.PATCH)\")\n        }\n        (major, minor, patch) = parts*.toInteger()\n    }\n\n    private Semver(int major, int minor, int patch) { this.major = major; this.minor = minor; this.patch = patch }\n\n    Semver withPatch(int p) { new Semver(major, minor, p) }\n\n    String toString() { \"${major}.${minor}.${patch}\" }\n}\n", "lignes": [[4, "Pipelines can pause and resume (Module 4); objects they keep must be serializable."], [10, "Rejects `1.x` with a message that names the problem."]]},
  {"t": "code", "lang": "groovy", "file": "orders-api / Jenkinsfile — the whole file", "code": "@Library('lab-lib') _\n\nstandardPipeline(\n    name:    'orders-api',\n    version: '2.3.0',\n    build:   'echo \"Compiling orders-api\"',\n    test:    'echo \"42 tests passed\"',\n    team:    'orders-team@lab.local'\n)\n", "lignes": [[1, "`@Library('lab-lib')` loads the library at its **default version** (set below, `v1.0.0`). The `_` is required when nothing is imported."], [5, "`labVersion` turns it into `2.3.<build number>`."]]},
  {"t": "p", "text": "The library is declared once, by an administrator, in **Manage Jenkins → System → Global Trusted Pipeline Libraries**. On the lab it is part of the Configuration as Code file of Module 2, so a rebuilt controller gets it back:"},
  {"t": "code", "lang": "yaml", "file": "casc.yaml — excerpt", "code": "unclassified:\n  globalLibraries:\n    libraries:\n      - name: \"lab-lib\"\n        defaultVersion: \"v1.0.0\"\n        allowVersionOverride: true\n        includeInChangesets: false\n        retriever:\n          modernSCM:\n            scm:\n              git:\n                remote: \"http://gitea:3000/lab/jenkins-shared-lib.git\"\n                credentialsId: \"gitea-bot\"\n", "lignes": [[4, "The name Jenkinsfiles write in `@Library(…)`."], [5, "A tag, never a branch: every build of every service is reproducible."], [6, "Lets a service ask for another version with `@Library('lab-lib@v1.1.0')`."], [13, "The read-only bot token of Module 5: Jenkins reads the library, it never writes to it."]]},
  {"t": "shot", "id": "m12-10-library-config", "titre": "Manage Jenkins → System → Global Trusted Pipeline Libraries", "ce": "The library as Jenkins sees it. Note the sentence at the top: these libraries run without sandbox restrictions.", "éléments": ["**Name**: `lab-lib`.", "**Default version**: `v1.0.0`.", "**Currently maps to revision**: Jenkins resolved the tag to a real commit — proof that it can reach the repository.", "**Allow default version to be overridden**.", "**Retrieval method**: Modern SCM."], "actions": ["Type the default version and click elsewhere: the revision line appears, or an error if the tag or the credentials are wrong."], "résultat": "The library is available to every Pipeline job of this controller."},
  {"t": "shot", "id": "m12-11-library-git", "titre": "The same library: where Jenkins reads it", "ce": "Further down: the Git repository and the credential.", "éléments": ["**Project Repository**: the library repository, as seen from the controller.", "**Credentials**: the read-only bot token."], "actions": ["Choose Git, paste the URL, select the credential, **Save**."], "résultat": "Builds print \"Loading library lab-lib@v1.0.0\"."},
  {"t": "cmd", "where": "orders-api #1 → Console Output (real text, Git noise removed)", "cmd": "", "out": "Started by user Lab Admin\nObtained Jenkinsfile from git http://gitea:3000/lab/orders-api.git\nLoading library lab-lib@v1.0.0\nAttempting to resolve v1.0.0 from remote references...\nFound match: refs/tags/v1.0.0 revision f6702fe885ba45973483cadfb8dabd240dffb7f9\nResolved tag v1.0.0 revision f6702fe885ba45973483cadfb8dabd240dffb7f9\n[Pipeline] Start of Pipeline\n[Pipeline] node\nRunning on agent-1 in /home/jenkins/agent/workspace/orders-api\n[Pipeline] {\n[Pipeline] stage\n…\n[Pipeline] { (Build)\n[Pipeline] sh\n[2026-12-20T22:25:02.019Z] + echo Compiling orders-api\n[2026-12-20T22:25:02.019Z] Compiling orders-api\n[Pipeline] }\n[Pipeline] // stage\n[Pipeline] stage\n[Pipeline] { (Test)\n[Pipeline] sh\n[2026-12-20T22:25:02.357Z] + echo 42 tests passed\n[2026-12-20T22:25:02.357Z] 42 tests passed\n[Pipeline] }\n[Pipeline] // stage\n[Pipeline] stage\n…\n[2026-12-20T22:25:02.882Z] Pipeline provided by lab-lib 1.0.0\n…\nFinished: SUCCESS", "note": "The library is resolved **before** the pipeline starts: tag → commit `f6702fe`. The stages come from the library; the last line proves which version ran."},
  {"t": "h3", "text": "Releasing a new version without breaking anyone"},
  {"t": "p", "text": "The platform team adds the *Security scan* stage, tags `v1.1.0` and pushes. Nothing changes for anybody yet: the default is still `v1.0.0`. The billing team opts in by changing one line of its Jenkinsfile; the orders team does nothing."},
  {"t": "code", "lang": "groovy", "file": "billing-api / Jenkinsfile — after \"Adopt lab-lib 1.1.0\"", "code": "@Library('lab-lib@v1.1.0') _\n\nstandardPipeline(\n    name:    'billing-api',\n    version: '1.7.0',\n    build:   'echo \"Compiling billing-api\"',\n    test:    'echo \"18 tests passed\"',\n    team:    'billing-team@lab.local'\n)\n", "lignes": [[1, "Pinned to `v1.1.0` explicitly. Allowed because the library permits overriding its default version."]]},
  {"t": "cmd", "where": "Both services, built right after the release (real lines)", "cmd": "", "out": "orders-api #2 -> SUCCESS\nLoading library lab-lib@v1.0.0\nFound match: refs/tags/v1.0.0 revision f6702fe885ba45973483cadfb8dabd240dffb7f9\n[2026-12-20T22:25:35.187Z] Pipeline provided by lab-lib 1.0.0\n\nbilling-api #2 -> SUCCESS\nLoading library lab-lib@v1.1.0\nFound match: refs/tags/v1.1.0 revision e2477a3f9161a4c6dbd3a8014d2e3e76b34511d7\n[Pipeline] { (Security scan)\n[2026-12-20T22:25:45.396Z] + echo Dependency scan: 0 known vulnerabilities\n[2026-12-20T22:25:45.396Z] Dependency scan: 0 known vulnerabilities\n[2026-12-20T22:25:45.545Z] Pipeline provided by lab-lib 1.1.0"},
  {"t": "shot", "id": "m12-13-billing-stages", "titre": "billing-api #2 → Stages", "ce": "The new stage, delivered by the library, without a single change to the stages of billing-api itself.", "éléments": ["**Build**.", "**Test**.", "**Security scan**: new in `lab-lib` 1.1.0.", "**Package**."], "actions": ["Open the same page for `orders-api #2`: no Security scan."], "résultat": "Two services, two library versions, side by side on the same controller."},
  {"t": "cmd", "where": "lib-version-typo #1 → Console Output (real text, excerpt)", "cmd": "", "out": "Started by user Lab Admin\nLoading library lab-lib@v1.2.0\nAttempting to resolve v1.2.0 from remote references...\n > git --version # timeout=10\nERROR: Could not resolve v1.2.0\n\t…\nERROR: No version v1.2.0 found for library lab-lib\norg.codehaus.groovy.control.MultipleCompilationErrorsException: startup failed:\nWorkflowScript: Loading libraries failed\n\n1 error\n\nFinished: FAILURE", "note": "A version that does not exist (`v1.2.0`) stops the build before the first stage, with the library name in the last error line. Check the tag in Gitea, not the code."},
  {"t": "h3", "text": "Trusted means trusted: library code runs on the controller"},
  {"t": "p", "text": "A **global** library is *trusted*: its Groovy runs **outside the sandbox** of Module 9, with the rights of Jenkins itself, on the controller. The lab proves it with a demonstration branch, `demo-trusted`, holding one step:"},
  {"t": "code", "lang": "groovy", "file": "jenkins-shared-lib / vars/whereAmI.groovy (branch demo-trusted, deleted afterwards)", "code": "// DEMO ONLY (branch demo-trusted): a global library is trusted code; it runs OUTSIDE the Groovy sandbox.\ndef call() {\n    echo \"Read by the library, on the controller: ${new File('/etc/hostname').text.trim()}\"\n}\n", "lignes": [[3, "Reads a file on the **controller** — something a sandboxed Jenkinsfile is not allowed to do."]]},
  {"t": "code", "lang": "groovy", "file": "trusted-vs-sandbox / Jenkinsfile", "code": "@Library('lab-lib@demo-trusted') _\n\nnode('linux') {\n    stage('Agent') {\n        sh 'echo \"Agent hostname: $(hostname)\"'\n    }\n    stage('Library step') {\n        whereAmI()                       // trusted library code\n    }\n    stage('Same code in the Jenkinsfile') {\n        echo \"Read by the Jenkinsfile: ${new File('/etc/hostname').text.trim()}\"   // sandboxed\n    }\n}\n", "lignes": [[5, "Runs on the agent: prints the agent's hostname."], [8, "The trusted library step."], [11, "The same Groovy, written in the Jenkinsfile: sandboxed."]]},
  {"t": "cmd", "where": "trusted-vs-sandbox #1 → Console Output (real text, stack trace removed)", "cmd": "", "out": "Started by user Lab Admin\nLoading library lab-lib@demo-trusted\nAttempting to resolve demo-trusted from remote references...\nFound match: refs/heads/demo-trusted revision 8680714b2b48157040dcf0cfb44a16fbebade93e\n[Pipeline] Start of Pipeline\n[Pipeline] node\nRunning on agent-1 in /home/jenkins/agent/workspace/trusted-vs-sandbox\n[Pipeline] {\n[Pipeline] stage\n[Pipeline] { (Agent)\n[Pipeline] sh\n+ hostname\n+ echo Agent hostname: c376b482d7ad\nAgent hostname: c376b482d7ad\n[Pipeline] }\n[Pipeline] // stage\n[Pipeline] stage\n[Pipeline] { (Library step)\n[Pipeline] echo\nRead by the library, on the controller: 5189db5881f4\n[Pipeline] }\n[Pipeline] // stage\n[Pipeline] stage\n[Pipeline] { (Same code in the Jenkinsfile)\nScripts not permitted to use new java.io.File java.lang.String. Administrators can decide whether to approve or reject this signature.\n[Pipeline] }\n[Pipeline] // stage\n[Pipeline] }\n[Pipeline] // node\n[Pipeline] End of Pipeline\norg.jenkinsci.plugins.scriptsecurity.sandbox.RejectedAccessException: Scripts not permitted to use new java.io.File java.lang.String\nFinished: FAILURE\nFinished: FAILURE", "note": "`c376b482d7ad` is the agent; `5189db5881f4` is the **controller** (`docker exec m12x-jenkins hostname`). The library read a controller file; the Jenkinsfile was refused."},
  {"t": "callout", "kind": "warning", "title": "Whoever can push to the library can run code on the controller", "text": "Treat the library repository like the controller itself: protected `main` branch, reviewed merge requests, releases as tags, write access for the platform team only. Jenkins also offers **Global Untrusted Pipeline Libraries** (just below on the same page), whose code stays in the sandbox — the right choice for libraries maintained by many teams. The demonstration branch was deleted at the end of the lab."},
  {"t": "cmd", "where": "Your terminal, in the library clone", "cmd": "git push origin --delete demo-trusted", "out": ""},
  {"t": "h", "id": "m12-enc", "text": "12.9 Encrypted backups: the tarball is a master key"},
  {"t": "p", "text": "The backup of Lab 12.2 contains `credentials.xml` **and** `secrets/master.key` and `secrets/hudson.util.Secret` — Module 9 showed that these three files together decrypt every credential. A plain tarball copied to a shared disk is therefore a copy of every password and token Jenkins holds. Encrypt it **before** it leaves the machine."},
  {"t": "p", "text": "The lab uses **age** (1.1.1) with a key pair: the backup host only knows the **public** key, so it can encrypt but never decrypt; the **private** key lives offline (a password manager, a safe). The `gpg --symmetric` equivalent works too, but then the passphrase must sit next to the backup job — not run here."},
  {"t": "cmd", "where": "Your terminal, on the Docker host (real commands and results)", "cmd": "", "out": "$ age-keygen -o backup-key.txt\nPublic key: age137pqayy09qsrdw2djy9tqp5wmnnaqkzkarrrqyng76qusj4qufqstgeyrf\n\n$ grep '^# public key' backup-key.txt\n# public key: age137pqayy09qsrdw2djy9tqp5wmnnaqkzkarrrqyng76qusj4qufqstgeyrf\n\n$ mkdir -p backups && chmod 700 backups\n\n$ docker run --rm -v m12x_jenkins_home:/var/jenkins_home:ro --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 czf - -C /var/jenkins_home --exclude='*/builds/*/archive' config.xml jobs users credentials.xml secrets nodes plugins audit | age -r age137pqayy09qsrdw2djy9tqp5wmnnaqkzkarrrqyng76qusj4qufqstgeyrf -o backups/jenkins-home-$(date +%Y%m%d-%H%M).tar.gz.age\n\n$ ls -lh backups/\ntotal 126M\n-rw-r--r-- 1 root root 126M Dec 20 22:39 jenkins-home-20261220-2239.tar.gz.age\n\n$ file backups/*.age\nbackups/jenkins-home-20261220-2239.tar.gz.age: age encrypted file, X25519 recipient\n\n$ head -c 90 backups/*.age\nage-encryption.org/v1\n-> X25519 aZ0FKqGtJql8ToYsnyxnDkJP6w12AZ94feHqePKXEho\n1/oxrfZLnK1PbT\n$ tar tzf backups/*.age | head -3\n\ngzip: stdin: not in gzip format\ntar: Child returned status 1\ntar: Error is not recoverable: exiting now\n\n$ age -d -i backup-key.txt backups/*.age | tar tzf - | grep -E '^(secrets/master.key|credentials.xml|users/|jobs/orders-api/config.xml)' | head -6\njobs/orders-api/config.xml\nusers/\nusers/platform_8b469f723b4a8602b0fe6e0c3776c496345ccb4e1513bbd08135f6e4a3fc0527/\nusers/platform_8b469f723b4a8602b0fe6e0c3776c496345ccb4e1513bbd08135f6e4a3fc0527/config.xml\nusers/admin_7b56d86101dbcb512ebdeedd325d26e90dc1aa21fbb4b182b40f6b785c1abc27/\nusers/admin_7b56d86101dbcb512ebdeedd325d26e90dc1aa21fbb4b182b40f6b785c1abc27/config.xml\n\n$ age-keygen -o other-key.txt >/dev/null 2>&1; age -d -i other-key.txt backups/*.age > /dev/null\nage: error: no identity matched any of the recipients\nage: report unexpected or unhelpful errors at https://filippo.io/age/report", "note": "`tar` sees random bytes without the key; a wrong key is refused. With the right one, the three sensitive files are there — which is exactly why the file is encrypted."},
  {"t": "p", "text": "A backup is only proven by a restore (Lab 12.2). The same drill, from the encrypted file, on a throwaway instance:"},
  {"t": "cmd", "where": "Restore drill on :8082 (real commands and results)", "cmd": "", "out": "$ age -d -i backup-key.txt backups/*.age | tar tzf - | grep -E '^(secrets/master.key|secrets/hudson.util.Secret|credentials.xml)$'\ncredentials.xml\nsecrets/hudson.util.Secret\nsecrets/master.key\n\n$ docker volume create jenkins_restore_drill\njenkins_restore_drill\n\n$ age -d -i backup-key.txt backups/*.age | docker run -i --rm -v jenkins_restore_drill:/var/jenkins_home --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 xzf - -C /var/jenkins_home && echo RESTORE_EXTRACTED\nRESTORE_EXTRACTED\n\n$ docker run -d --name jenkins-restore-drill -p 8082:8080 -v jenkins_restore_drill:/var/jenkins_home -e JAVA_OPTS=-Djenkins.install.runSetupWizard=false jenkins/jenkins:2.580.2-lts-jdk21 | cut -c1-12\n6d2939f27af8\n\n$ docker logs jenkins-restore-drill 2>&1 | grep -E \"fully up and running\"\n2026-12-20 22:39:28.480+0000 [id=33]\tINFO\thudson.lifecycle.Lifecycle#onReady: Jenkins is fully up and running\n\n$ curl -s -u admin:$ADMIN_PASSWORD \"http://localhost:8082/api/json?tree=jobs%5Bname%5D\" | python3 -m json.tool | grep name\n            \"name\": \"billing-api\"\n            \"name\": \"notify-demo\"\n            \"name\": \"notify-ext\"\n            \"name\": \"orders-api\"\n\n$ curl -s -u alice:$ALICE_PASSWORD -o /dev/null -w \"alice login: HTTP %{http_code}\\n\" http://localhost:8082/api/json\nalice login: HTTP 200", "note": "The same jobs; `alice` can still log in with her password — the restored `users/` are real."},
  {"t": "cmd", "where": "Script Console of each instance: the credential decrypts to the same value (fingerprint only, never the secret)", "cmd": "", "out": "[:8080] gitea-bot: 40 characters, sha256 441ce354a6d3\n[:8082] gitea-bot: 40 characters, sha256 441ce354a6d3", "note": "Same length, same SHA-256 prefix: the restored `secrets/` decrypt the restored `credentials.xml`. Then the throwaway instance and its volume were deleted."},
  {"t": "h", "id": "m12-audit", "text": "12.10 Audit Trail: who did what, and when"},
  {"t": "p", "text": "When a job suddenly behaves differently, the first question is \"who changed it?\". Jenkins does not answer it by default. The **Audit Trail** plugin (472.vb_51e5934ec50 on the lab) writes a line for each configuration change, deletion, build start, login, and each use of a credential."},
  {"t": "code", "lang": "yaml", "file": "casc.yaml — excerpt", "code": "unclassified:\n  audit-trail:\n    logBuildCause: true\n    loggers:\n      - logFile:\n          log: \"/var/jenkins_home/audit/audit-%g.log\"\n          limit: 10\n          count: 5\n", "lignes": [[3, "Also log who or what started each build."], [6, "One file per rotation (`%g`), inside `JENKINS_HOME` — so the backup of 12.9 includes it."], [7, "10 MB per file, 5 files: bounded disk usage."]]},
  {"t": "shot", "id": "m12-14-audit-config", "titre": "Manage Jenkins → System → Audit Trail", "ce": "The same settings in the UI.", "éléments": ["**Audit Trail**, a section of the System page.", "**Log Location**.", "**Log File Size MB**.", "**Log File Count**."], "actions": ["Add a *Log file* logger, fill the three fields, **Save** — then restart (see the warning below)."], "résultat": "Lines appear in `audit/` under `JENKINS_HOME`."},
  {"t": "p", "text": "Then Alice changed the description of `orders-api` and started `billing-api`, and the administrator deleted the demonstration job `trusted-vs-sandbox`. The real log (API logins and credential lines filtered out):"},
  {"t": "cmd", "where": "docker exec m12x-jenkins cat /var/jenkins_home/audit/audit-*.log* (real lines, filtered)", "cmd": "", "out": "Dec 20, 2026 10:37:24,530 PM Successful login for user 'alice'\nDec 20, 2026 10:37:28,932 PM job/billing-api/ #3 Started by user Alice Martin, Parameters:[]\nDec 20, 2026 10:37:31,082 PM billing-api #3 Started by user Alice Martin, Parameters:[] on agent-1 started at 2026-12-20T22:37:28Z completed in 2139ms completed: SUCCESS\nDec 20, 2026 10:38:23,818 PM Successful login for user 'alice'\nDec 20, 2026 10:38:28,119 PM /job/orders-api/configSubmit by alice from 172.19.0.1\nDec 20, 2026 10:38:31,682 PM /job/trusted-vs-sandbox/doDelete by admin from 172.19.0.1", "note": "Who (`alice`, `admin`), what (`configSubmit`, `doDelete`, a build), when, from which address."},
  {"t": "cmd", "where": "The same log, unfiltered (real lines, excerpt)", "cmd": "", "out": "Dec 20, 2026 10:30:08,100 PM Successful login for user 'admin'\nDec 20, 2026 10:30:08,867 PM job/orders-api/ #3 Started by user Lab Admin, Parameters:[]\nDec 20, 2026 10:30:08,899 PM 'orders-api' (class org.jenkinsci.plugins.workflow.job.WorkflowJob) used credentials 'gitea-bot' (class com.cloudbees.plugins.credentials.impl.UsernamePasswordCredentialsImpl).\nDec 20, 2026 10:30:10,192 PM Successful login for user 'admin'\nDec 20, 2026 10:30:12,279 PM Successful login for user 'admin'", "note": "Every API call with a user and a token counts as a login: a script polling Jenkins every two seconds fills the file. Use one API token per script and filter by user when reading."},
  {"t": "callout", "kind": "warning", "title": "Reproduced on the lab: no configuration changes logged until a restart", "text": "Audit Trail was enabled on a running controller (a JCasC reload). Builds, logins and credential uses were logged at once, but Alice's first change and a first deletion were **not**: the URL filter is only installed when Jenkins starts. After a restart, the same actions appear (`configSubmit`, `doDelete`). Restart after enabling it, then check with a harmless change."},
  {"t": "p", "text": "The audit log tells **who** changed a job, not **what** changed. For the diff, the *Job Configuration History* plugin keeps every saved `config.xml` — not installed on this lab, so not shown."},
  {"t": "h", "id": "m12-up", "text": "12.11 Upgrading Jenkins itself, and rolling back"},
  {"t": "p", "text": "Section 12.5 updated a plugin. Upgrading the controller is the same idea with a bigger blast radius. With the Docker image of Lab 0 the upgrade itself is one line — the image tag — and everything else is preparation and proof. The lab goes from **2.580.2** to **2.580.3**, the next release of the same LTS line."},
  {"t": "ol", "items": ["Read the LTS changelog and upgrade guide of the target version (removed features, plugin minimum versions).", "Take a backup — encrypted, 12.9 — and note its name.", "Prepare for shutdown so that no new build starts; wait for running builds.", "Change the image tag, pull, recreate the container.", "Prove it: version, log, agents, one real build per critical pipeline.", "Keep the old volume and the backup until you are sure."]},
  {"t": "shot", "id": "m12-15-version-before", "titre": "Manage Jenkins → About Jenkins, before", "ce": "The version you are leaving.", "éléments": ["**Version 2.580.2**."], "actions": ["Or, from a script: the `X-Jenkins` response header."], "résultat": "You know what to come back to."},
  {"t": "cmd", "where": "Your terminal (real commands and results)", "cmd": "", "out": "$ curl -sI -u admin:$ADMIN_PASSWORD http://localhost:8080/api/json | grep -i '^x-jenkins:'\nX-Jenkins: 2.580.2\n\n$ docker run --rm -v m12x_jenkins_home:/var/jenkins_home:ro --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 czf - -C /var/jenkins_home --exclude='*/builds/*/archive' config.xml jobs users credentials.xml secrets nodes plugins audit | age -r $BACKUP_PUBLIC_KEY -o backups/before-upgrade-2.580.2-$(date +%Y%m%d-%H%M).tar.gz.age\n\n$ ls -lh backups/\ntotal 252M\n-rw-r--r-- 1 root root 126M Dec 20 22:40 before-upgrade-2.580.2-20261220-2240.tar.gz.age\n-rw-r--r-- 1 root root 126M Dec 20 22:39 jenkins-home-20261220-2239.tar.gz.age", "note": "The backup is taken on the old version, so that the rollback restores files written by the old version."},
  {"t": "p", "text": "Then **Manage Jenkins → Prepare for Shutdown** (or `POST /quietDown`): running builds finish, new ones wait in the queue."},
  {"t": "shot", "id": "m12-16-quiet-down", "titre": "The dashboard after Prepare for Shutdown", "ce": "Jenkins is still up and answering; it just starts nothing new.", "éléments": ["The red banner: no new build can start.", "The build queue says it too, with **cancel**.", "**agent-1 0/2**: nothing running — safe to stop."], "actions": ["Wait until every executor is idle."], "résultat": "Stopping now interrupts nobody."},
  {"t": "cmd", "where": "Your terminal, in the lab folder (real commands and results)", "cmd": "", "out": "$ curl -s -u admin:$ADMIN_PASSWORD 'http://localhost:8080/computer/api/json?tree=busyExecutors,totalExecutors'\n{\"_class\":\"hudson.model.ComputerSet\",\"busyExecutors\":0,\"totalExecutors\":2}\n$ sed -i 's/^JENKINS_TAG=.*/JENKINS_TAG=2.580.3-lts-jdk21/' .env && grep JENKINS_TAG .env\nJENKINS_TAG=2.580.3-lts-jdk21\n\n$ docker compose pull jenkins\n Image jenkins/jenkins:2.580.3-lts-jdk21 Pulling \n Image jenkins/jenkins:2.580.3-lts-jdk21 Pulled \n\n$ docker compose up -d jenkins\n Container m12x-jenkins Recreate \n Container m12x-jenkins Recreated \n Container m12x-jenkins Starting \n Container m12x-jenkins Started"},
  {"t": "cmd", "where": "Checks after the upgrade (real commands and results)", "cmd": "", "out": "$ docker logs m12x-jenkins 2>&1 | grep -E 'Jenkins is fully up|SEVERE|WARNING.*(plugin|Plugin)' | tail -5\n2026-12-20 22:41:07.850+0000 [id=33]\tINFO\thudson.lifecycle.Lifecycle#onReady: Jenkins is fully up and running\n2026-12-20 22:41:08.039+0000 [id=48]\tWARNING\thudson.model.UpdateCenter#updateAllSitesNow: Failed to update the update site 'default'. Plugin upgrades may fail.\n2026-12-20 22:41:08.043+0000 [id=65]\tSEVERE\thudson.PluginManager#doCheckUpdatesServer: Error checking update sites for 1 attempt(s). Last exception was: SSLHandshakeException: (certificate_unknown) PKIX path building failed: sun.security.provider.certpath.SunCertPathBuilderException: unable to find valid certification path to requested target\n\n$ curl -sI -u admin:$ADMIN_PASSWORD http://localhost:8080/api/json | grep -i '^x-jenkins:'\nX-Jenkins: 2.580.3\n\n$ curl -s -u admin:$ADMIN_PASSWORD 'http://localhost:8080/computer/agent-1/api/json?tree=offline' ; echo\n{\"_class\":\"hudson.slaves.SlaveComputer\",\"offline\":false}\n\n$ curl -s -u admin:$ADMIN_PASSWORD 'http://localhost:8080/api/json?tree=quietingDown' ; echo\n{\"_class\":\"hudson.model.Hudson\",\"quietingDown\":false}", "note": "The update-site WARNING/SEVERE lines come from the capture machine, which has no Internet access; on a connected server they do not appear. The quiet-down mode is gone: a restart clears it."},
  {"t": "cmd", "where": "Smoke test: one real build per service (real results)", "cmd": "", "out": "$ # Smoke test after the upgrade: the two services, through the Shared Library\norders-api #4 -> SUCCESS\nbilling-api #4 -> SUCCESS\nLoading library lab-lib@v1.0.0\n[2026-12-20T22:41:49.203Z] Pipeline provided by lab-lib 1.0.0\nFinished: SUCCESS"},
  {"t": "shot", "id": "m12-17-version-after", "titre": "About Jenkins, after", "ce": "The new version, with the same jobs, agents and plugins.", "éléments": ["**Version 2.580.3**."], "actions": ["Compare with the screenshot taken before."], "résultat": "Upgrade done — but keep the rollback ready a little longer."},
  {"t": "h3", "text": "Rolling back for real"},
  {"t": "p", "text": "Suppose a plugin misbehaves on 2.580.3. Putting the old tag back on the **upgraded** `JENKINS_HOME` is risky: the newer version may already have rewritten files in a format the older one does not read. The safe rollback is old tag **plus** the backup taken before the upgrade, restored into a **new** volume — the upgraded one is kept aside, not deleted."},
  {"t": "cmd", "where": "Your terminal (real commands and results)", "cmd": "", "out": "$ docker compose stop jenkins\n Container m12x-jenkins Stopping \n Container m12x-jenkins Stopped \n\n$ docker volume create m12x_jenkins_home_rollback\nm12x_jenkins_home_rollback\n\n$ age -d -i backup-key.txt backups/before-upgrade-2.580.2-*.tar.gz.age | docker run -i --rm -v m12x_jenkins_home_rollback:/var/jenkins_home --entrypoint tar jenkins/jenkins:2.580.2-lts-jdk21 xzf - -C /var/jenkins_home && echo RESTORED\nRESTORED\n\n$ sed -i 's/^JENKINS_TAG=.*/JENKINS_TAG=2.580.2-lts-jdk21/' .env && echo 'JENKINS_HOME_VOLUME=m12x_jenkins_home_rollback' >> .env && grep -E 'JENKINS_(TAG|HOME_VOLUME)' .env\nJENKINS_TAG=2.580.2-lts-jdk21\nJENKINS_HOME_VOLUME=m12x_jenkins_home_rollback\n\n$ docker compose up -d jenkins\n Container m12x-jenkins Recreate \n Container m12x-jenkins Recreated \n Container m12x-jenkins Starting \n Container m12x-jenkins Started\n\n$ curl -sI -u admin:$ADMIN_PASSWORD http://localhost:8080/api/json | grep -i '^x-jenkins:'\nX-Jenkins: 2.580.2\n\n$ curl -s -u admin:$ADMIN_PASSWORD 'http://localhost:8080/job/orders-api/api/json?tree=lastBuild%5Bnumber%5D' ; echo\n{\"_class\":\"org.jenkinsci.plugins.workflow.job.WorkflowJob\",\"lastBuild\":{\"_class\":\"org.jenkinsci.plugins.workflow.job.WorkflowRun\",\"number\":3}}\n\n$ curl -s -u admin:$ADMIN_PASSWORD 'http://localhost:8080/computer/agent-1/api/json?tree=offline' ; echo\n{\"_class\":\"hudson.slaves.SlaveComputer\",\"offline\":false}\n\n$ docker volume ls --filter name=m12x_jenkins_home\nDRIVER    VOLUME NAME\nlocal     m12x_jenkins_home\nlocal     m12x_jenkins_home_rollback", "note": "Back on 2.580.2, agent reconnected — and the last build of `orders-api` is **#3**: build #4, run on 2.580.3 after the backup, is gone. That is the price of a rollback, and the reason to take the backup at the very last moment."},
  {"t": "shot", "id": "m12-18-version-rollback", "titre": "About Jenkins, after the rollback", "ce": "The controller runs the old version again, from the pre-upgrade backup.", "éléments": ["**Version 2.580.2**."], "actions": ["Check the jobs and the agents as after the upgrade."], "résultat": "Rollback proven, not assumed."},
  {"t": "h3", "text": "Common errors in 12.8 to 12.11"},
  {"t": "errors", "rows": [["`ERROR: No version v1.2.0 found for library lab-lib`", "The version in `@Library('lab-lib@…')` is not a tag or branch of the library repository.", "Use an existing tag (see Gitea → Tags); push the tag if the release was forgotten."], ["`Scripts not permitted to use new java.io.File` in a Jenkinsfile, although the same code works in the library", "By design: a global library is trusted, a Jenkinsfile is sandboxed.", "Move reviewed code into the library, or do it in a `sh` step on an agent — do not approve the signature."], ["Audit Trail logs builds and logins, but not `configSubmit` or `doDelete`", "It was enabled on a running controller; the URL filter starts with Jenkins.", "Restart once after enabling it, then check with a harmless change."], ["`age: error: no identity matched any of the recipients`", "The file was encrypted for another public key than the private key you use.", "Use the private key matching the public key of the backup job; keep both documented."], ["After a rollback, recent builds have disappeared", "The restore brings back `JENKINS_HOME` as it was when the backup was taken.", "Expected. Take the backup just before the upgrade, and keep the upgraded volume until you are sure."]]},

  { t: 'h', id: 'm12-8', text: '12.12 Hands-on labs' },
  { t: 'lab', id: 'lab121', titre: 'Lab 12.1 — a new agent, labels, and a real maintenance window', durée: '30 min', objectif: 'Add a genuinely new SSH agent with its own volume, and watch a build queue — not fail — while it is offline.', étapes: [
    { t: 'p', text: '**1.** Add a new SSH-agent service to the compose file, with its own dedicated public key and its own named volume mounted at `/etc/ssh`.' },
    { t: 'p', text: '**2.** Register it as a node with a real label (not `linux` alone), using a brand-new credential — never an existing one.' },
    { t: 'p', text: '**3.** Compare its real host-key fingerprint before pinning it; create a small Pipeline restricted to the new label.' },
    { t: 'p', text: '**4.** Mark the node temporarily offline with a real reason; trigger the job and read why it queues; bring the node back online.' },
  ], solution: [
    { t: 'ul', items: ['Step 1: no volume means a fresh host key on every restart — the exact bug this lab builds around.', 'Step 4: the queue\'s own `why` field names the node directly ("‘ops-1’ is offline") — never a generic failure.'] },
  ] },
  { t: 'lab', id: 'lab122', titre: 'Lab 12.2 — back it up, then prove the restore', durée: '35 min', objectif: 'A backup that is only trusted once a second, disposable instance has actually booted from it.', étapes: [
    { t: 'p', text: '**1.** Write a Pipeline, run on the controller itself, that tars a deliberately scoped subset of `JENKINS_HOME` (not everything).' },
    { t: 'p', text: '**2.** Create a fresh named volume and extract that tarball into it **before** starting a new container on it.' },
    { t: 'p', text: '**3.** Start the new instance on a different port, using the same already-cached image.' },
    { t: 'p', text: '**4.** Verify the restore through its REST API — job list, node list, at least one build\'s console text, plugin count — not just that it booted.' },
    { t: 'p', text: '**5.** Tear the throwaway instance and its volume down once every check passes.' },
  ], solution: [
    { t: 'ul', items: ['Step 1: excluding workspaces, caches and war keeps a real backup two orders of magnitude smaller than a blind `tar` of the whole directory.', 'Step 4: "it started" proves nothing by itself — the job/node/plugin counts and a real console readback are the actual proof.'] },
  ] },
  {"t": "lab", "id": "lab123", "titre": "Lab 12.3 — A Shared Library for two services", "durée": "45 min", "objectif": "Move a pipeline into a library, release a second version, and let one service adopt it while the other stays put.", "étapes": [{"t": "p", "text": "**1.** Create the repository `jenkins-shared-lib` with `vars/standardPipeline.groovy`, `vars/labVersion.groovy`, `src/org/lab/Semver.groovy` and `resources/org/lab/version.txt`; tag `v1.0.0`."}, {"t": "p", "text": "**2.** Declare it in Global Trusted Pipeline Libraries (default version `v1.0.0`, override allowed, read-only credential); check the *Currently maps to revision* line."}, {"t": "p", "text": "**3.** Create `orders-api` and `billing-api` with the short Jenkinsfiles above; build both."}, {"t": "p", "text": "**4.** Add the Security scan stage, tag `v1.1.0`; pin `billing-api` to it; build both and compare the stages."}, {"t": "p", "text": "**5.** Ask for a version that does not exist and read the error."}], "solution": [{"t": "ul", "items": ["Step 3: \"Loading library lab-lib@v1.0.0\" and \"Pipeline provided by lab-lib 1.0.0\" in both consoles.", "Step 4: only `billing-api` shows Security scan; `orders-api` still loads `v1.0.0`.", "Step 5: \"No version v1.2.0 found for library lab-lib\", before any stage."]}]},
  {"t": "lab", "id": "lab124", "titre": "Lab 12.4 — Encrypted backup, audited changes", "durée": "35 min", "objectif": "Make the backup of Lab 12.2 safe to store, prove it restores, and know who changed what.", "étapes": [{"t": "p", "text": "**1.** Generate an age key pair; keep the private key out of the lab folder."}, {"t": "p", "text": "**2.** Stream the scoped tarball of Lab 12.2 through `age -r <public key>`; check it with `file`, `tar tzf` (must fail) and a wrong key (must fail)."}, {"t": "p", "text": "**3.** Restore it into a new volume on a throwaway instance; check jobs, a user login and a credential fingerprint; delete the instance."}, {"t": "p", "text": "**4.** Install Audit Trail with a log file, restart, change a job as another user, delete a test job, read the log."}], "solution": [{"t": "ul", "items": ["Step 2: \"age encrypted file, X25519 recipient\"; tar reports \"not in gzip format\".", "Step 3: identical fingerprints on both instances prove the secrets were restored.", "Step 4: `configSubmit by <user>` and `doDelete by admin` — only after the restart."]}]},
  {"t": "lab", "id": "lab125", "titre": "Lab 12.5 — Upgrade the controller, then roll back", "durée": "40 min", "objectif": "Upgrade to the next LTS release with proof at each step, then roll back for real.", "étapes": [{"t": "p", "text": "**1.** Note the version (About Jenkins or `X-Jenkins`); take an encrypted backup."}, {"t": "p", "text": "**2.** Prepare for shutdown; wait until no executor is busy."}, {"t": "p", "text": "**3.** Change the image tag, `docker compose pull`, `docker compose up -d`; check the log, the version, the agents and one build per service."}, {"t": "p", "text": "**4.** Roll back: stop, restore the pre-upgrade backup into a new volume, old tag, start; check again and look for the builds made after the backup."}], "solution": [{"t": "ul", "items": ["Step 3: `X-Jenkins: 2.580.3`, agent-1 online, quiet-down cleared by the restart.", "Step 4: `X-Jenkins: 2.580.2`; builds started after the backup are missing — expected."]}]},
  { t: 'exercise', id: 'ex121', titre: 'Exercise — four short administrative checks', énoncé: [
    { t: 'p', text: 'On your own instance, do each of the following and write down the one real line of evidence that proves it:' },
    { t: 'ul', items: [
      'Logs: add a log recorder for a class relevant to something you want to observe, trigger it, and capture the real line it produces.',
      'Plugins: find one real plugin with an available update, update it, and confirm through the API that the version actually changed.',
      'Performance: drop one agent to 1 executor, queue up more builds than it can run at once, and read the real reason on the queued items.',
      'Disk space: read your node\'s real free space, set its threshold just above that number, and capture the real warning it produces.',
    ] },
  ], solution: [
    { t: 'ul', items: [
      'Logs: add a log recorder for a class relevant to something you want to observe, trigger the action, read the real FINE-level line it produces, then delete the recorder again.',
      'Plugins: find one real plugin with an available update in your own instance, update it, and confirm through the API that its version actually changed before trusting the UI alone.',
      'Performance: drop one agent to 1 executor, queue up more builds than it can run at once, and read the real `why` on the queued items before raising the executor count back.',
      'Disk space: read your own node\'s current free space first, then set its threshold a little above that real number on purpose, confirm the real warning, and revert the threshold immediately.',
    ] },
  ] },

  { t: 'recap', items: [
    'An SSH agent with no persistent volume for `/etc/ssh` gets a new host key on every restart — pin the key to a container, give the key itself a volume.',
    'A job restricted to a label that is temporarily offline queues, with a real, readable reason — it does not fail.',
    'A backup is only as good as a restore that was actually tried: a disposable second instance, started from the tarball, checked through its real API.',
    'A restored instance can try to reach real hosts its config still names — a property of restoring configuration, not a flaw in the restore.',
    'A log recorder narrows real, already-running logging to one class at one level, with no restart — a support bundle needs its own plugin, and this lab shows the honest fallback when that plugin is not installed.',
    'Safe Restart waits for a real condition — the current install, and any running build — before it actually restarts; agents reconnect on their own afterward.',
    'A metrics gauge answers "right now"; a histogram\'s quantiles remember a recent window — the same real spike can look different in each, correctly.',
    'Jenkins\' disk-space monitor compares real free space against a configured threshold and acts immediately when the threshold stops fitting the machine — reverting a bad threshold is as real an admin action as setting one.',
    "A Shared Library keeps pipeline code in one repository: `vars/` for steps, `src/` for classes, `resources/` for files; services pin a tag.",
    "Global libraries are trusted and run outside the sandbox: write access to the library repository is write access to the controller.",
    "A `JENKINS_HOME` backup contains the keys that decrypt every credential: encrypt it for a public key, keep the private key offline, prove the restore.",
    "Audit Trail answers \"who did what\"; enable it, restart, and expect API logins to be noisy.",
    "Upgrading the controller: backup, quiet down, change the tag, prove it; rolling back means old tag plus pre-upgrade backup in a new volume.",
  ] },
  { t: 'quiz', id: 'quiz12', questions: [
    { q: 'ops-1 connects fine today but fails host-key verification after a restart. Most likely cause?', choix: ['Jenkins forgot the pin', 'The container has no volume for /etc/ssh, so it generated a new host key', 'The network changed', 'The credential expired'], bonne: 1, pourquoi: 'No persisted host key means a fresh one every restart — the exact mechanism this module builds ops-1 around.' },
    { q: 'A job restricted to a label whose only node is temporarily offline. What happens when it is triggered?', choix: ['It fails immediately', 'It queues, with a reason naming the offline node', 'It silently runs somewhere else', 'Jenkins refuses to accept the trigger'], bonne: 1, pourquoi: 'The real queue API showed exactly this — "why" naming the node, not a generic failure.' },
    { q: 'Why does the backup Jenkinsfile run on the controller itself rather than an agent?', choix: ['Controllers are faster', 'JENKINS_HOME is a path on the controller\'s own filesystem, not something a remote agent can read', 'Style preference', 'Agents cannot run sh steps'], bonne: 1, pourquoi: 'The thing being backed up only exists on the controller.' },
    { q: 'What makes a backup "proven" rather than merely "taken"?', choix: ['The tarball exists and the job exited 0', 'A separate instance was actually started from it and checked through its real API', 'The file is large', 'A person eyeballed the file list'], bonne: 1, pourquoi: 'This lab\'s whole second half is exactly that proof.' },
    { q: 'The restored instance tries to reconnect to agents it was not told to use yet. Why?', choix: ['The restore is broken', 'Its restored node configuration names real hosts still reachable on the same network', 'Jenkins always does this on any boot', 'A plugin bug'], bonne: 1, pourquoi: 'A config-level restore brings back intent, which can point at things still real and reachable in a shared lab network.' },
    { q: 'A log recorder set to FINE on hudson.model.Queue shows a line the default System Log never would. Why use a recorder instead of just raising the global log level?', choix: ['Recorders are faster', 'A recorder narrows the extra verbosity to one class, instead of flooding every log with FINE output', 'The global level cannot be changed', 'Recorders do not require a restart, global levels do'], bonne: 1, pourquoi: 'Scoping to one class is the whole value of a recorder.' },
    { q: 'Why could this lab not generate a real support bundle?', choix: ['Jenkins does not support them', 'The support-core plugin is not installed and cannot be reached offline', 'Support bundles need a restart', 'They are deprecated'], bonne: 1, pourquoi: 'Documented honestly rather than faked — same rule as every other module.' },
    { q: '"Safe Restart" is selected after a plugin install. What does it actually wait for?', choix: ['Nothing, it restarts immediately', 'The installation to finish and any currently running job to complete', 'A fixed 5-minute timer', 'Manual confirmation from every connected agent'], bonne: 1, pourquoi: 'Confirmed by the real log: "Builds on agents can usually continue."' },
    { q: 'jenkins_queue_size_value reads 0 right after a real queue spike that just drained. Is the metric lying?', choix: ['Yes, it is broken', 'No — a gauge only ever reports the current instant; the histogram\'s quantiles are what remember the recent spike', 'Yes, Prometheus caches stale zeros', 'No, but only agent-1 is affected'], bonne: 1, pourquoi: 'Two metric types answering two different questions, both correctly.' },
    { q: 'Raising a node\'s disk-space threshold above its real free space does what?', choix: ['Nothing until the disk actually fills up', 'Jenkins immediately takes the node offline with the real numbers in the reason', 'It only logs a warning, node stays online', 'It deletes old builds automatically'], bonne: 1, pourquoi: 'Real evidence in this module: offline: true the moment the threshold stopped fitting the real free space.' },
    {"q": "Where does a global step called `standardPipeline` live in a Shared Library?", "choix": ["src/standardPipeline.groovy", "vars/standardPipeline.groovy", "resources/standardPipeline.groovy", "Jenkinsfile"], "bonne": 1, "pourquoi": "One file in `vars/` = one step, named after the file; `src/` holds classes, `resources/` plain files."},
    {"q": "The same `new File(...)` line works in a global library step but is refused in a Jenkinsfile. Why?", "choix": ["A bug in the sandbox", "Global libraries are trusted and run outside the sandbox", "The library runs on the agent", "The Jenkinsfile has a syntax error"], "bonne": 1, "pourquoi": "Shown on the lab: the library read the controller's hostname, the Jenkinsfile got RejectedAccessException."},
    {"q": "Why encrypt a backup of JENKINS_HOME?", "choix": ["To make it smaller", "It contains credentials.xml and the secrets/ keys that decrypt them", "Jenkins refuses plain backups", "For faster restores"], "bonne": 1, "pourquoi": "Whoever holds both can decrypt every credential (Module 9); age with a public key protects the copy."},
    {"q": "After rolling back from 2.580.3 to 2.580.2 with the pre-upgrade backup, a build made on 2.580.3 is missing. Is the rollback broken?", "choix": ["Yes, restore again", "No: the restore brings JENKINS_HOME back to the moment of the backup", "Yes, the version is wrong", "No, the build is hidden by a plugin"], "bonne": 1, "pourquoi": "orders-api #4 ran after the backup, so it is not in it — the cost of a rollback."},
  ] },
  { t: 'checklist', id: 'm12', items: [
    'I added a real second agent with its own volume, and can explain why that volume specifically matters.',
    'I took a node offline with a real reason and watched a restricted job queue instead of fail.',
    'I wrote a deliberately scoped backup, and proved it by actually restoring it on a disposable instance.',
    'I know why a restored instance can try to reach hosts it was not explicitly told about.',
    'I added and removed a real log recorder, and know when a support bundle needs a plugin I might not have.',
    'I updated a real plugin and watched a Safe Restart wait for the right condition before acting.',
    'I can read a Prometheus gauge and a histogram\'s quantiles without assuming they contradict each other.',
    "I moved a pipeline into a Shared Library, released two versions and pinned them per service.",
    "I can explain why write access to a global library is write access to the controller.",
    "I encrypted a backup for a public key and proved it restores, secrets included.",
    "I enabled Audit Trail, restarted, and found who changed and who deleted a job.",
    "I upgraded the controller to the next LTS release and rolled it back from the pre-upgrade backup.",
  ] },
]

export default MODULE12
