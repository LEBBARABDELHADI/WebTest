// Module 11 — Terraform et chaîne de livraison.
import { joué, cmd, doc, h, h3, p, ol, note, q } from './aides.js'

// Extrait exact de labs/akamai/terraform/rules.tf (vérifié par les tests).
export const RÈGLE_TF = `data "akamai_property_rules_builder" "static" {
  rules_v2026_09_30 {
    name = "Static files"
    criterion {
      file_extension {
        match_operator       = "IS_ONE_OF"
        match_case_sensitive = false
        values               = ["css", "js", "svg", "png", "jpg", "webp", "woff2"]
      }
    }
    behavior {
      caching {
        behavior        = "MAX_AGE"
        ttl             = var.static_ttl
        must_revalidate = false
      }
    }
    behavior {
      prefresh_cache {
        enabled     = true
        prefreshval = 90
      }
    }
    behavior {
      cache_key_query_params {
        behavior = "IGNORE_ALL"
      }
    }
  }
}
`
// Extrait exact de labs/akamai/terraform/activation.tf.example.
export const ACTIVATION_TF = `resource "akamai_property_activation" "staging" {
  property_id                    = akamai_property.shop.id
  contact                        = ["cdn-team@shop.example"]
  version                        = akamai_property.shop.latest_version
  network                        = "STAGING"
  note                           = "Deployed by Terraform"
  auto_acknowledge_rule_warnings = true
}

resource "akamai_property_activation" "production" {
  property_id                    = akamai_property.shop.id
  contact                        = ["cdn-team@shop.example"]
  version                        = akamai_property.shop.staging_version # only what staging already runs
  network                        = "PRODUCTION"
  note                           = "Deployed by Terraform"
  auto_acknowledge_rule_warnings = false
  depends_on                     = [akamai_property_activation.staging]
}
`
export const PIPELINE = `stage('Test staging') {
    when { branch 'main' }
    steps { sh 'npm run test:staging' }
}
stage('Approval') {
    when { branch 'main' }
    steps { input message: 'Tests are green on staging. Activate on production?', submitter: 'cdn-team' }
}
stage('Production') {
    when { branch 'main' }
    steps {
        dir('terraform') { sh 'terraform apply -input=false -auto-approve -var edgerc="$EDGERC"' }
        sh 'npm run test:production'
    }
}
`

export default [
  { t: 'objectives', items: ['Write a rule tree with Terraform', 'Take over an existing property without breaking it', 'Test a property automatically on staging', 'Deliver with a pipeline, and roll back with Git'] },

  h('m11-why', 'Why leave the web interface'),
  p('With ten properties and five people, clicks no longer suffice: who changed what? Is staging like production? How do you copy a setting to eight brands? With **configuration as code**, every change is a commit: reviewed, tested, repeatable, reversible.'),
  note('info', 'Terraform in three sentences', 'You describe the desired state in `.tf` files. `terraform plan` shows the difference with reality. `terraform apply` executes it, and records the result in a *state* file.'),

  h('m11-rules', 'The rule tree in Terraform'),
  p('The official provider offers a **rules builder**: one block per rule, checked against the real schema of the chosen rule format. No account is needed to build and check rules, which is why the course could run everything in this section.'),
  { t: 'code', file: 'terraform/rules.tf (extract)', lang: 'hcl', code: RÈGLE_TF, lignes: [
    [1, 'One data source per rule. It creates nothing: it **produces JSON**.'],
    [2, 'The dated rule format is part of the block name. It never changes without you.'],
    [4, 'A criterion. The names are those of the JSON, written in `snake_case`.'],
    [14, 'A variable: the same code serves several brands or environments.'],
    [21, 'Refresh in the background after 90 % of the TTL (Module 4).'],
    [26, 'Static files ignore the query string.'],
  ] },
  p('The parent rule lists its children in the order of evaluation: this list **is** the order of the tree.'),

  { t: 'lab', id: 'ak-lab111', titre: 'Lab 11.1 — build the property with Terraform', durée: '30 min', objectif: 'produce, check and deliver a rule tree', étapes: [
    p('You need Terraform 1.9 or later. The file `edgerc.example` contains the example values of the documentation: enough to build rules, useless for anything else.'),
    p('**1.** Initialise and check.'),
    joué('m11-init', 'The provider is downloaded the first time. `fmt -check` says nothing when all is well.'),
    p('**2.** Make a typing mistake: `behaviour` instead of `behavior`.'),
    joué('m11-typo', 'The error appears **before** any contact with Akamai, with the right word.'),
    p('**3.** Give an impossible TTL. The variable has its own validation.'),
    joué('m11-ttl', 'A message written by you, for the colleague who will make this mistake in six months.'),
    p('**4.** Change a TTL and read the difference.'),
    { ...joué('m11-diff'), cmd: 'terraform apply     # once, to record the current rules\nterraform plan -var static_ttl=1h | grep "~ ttl"', note: 'The question of every review: does the plan contain **only** what I wanted to change?' },
    p('**5.** Export the JSON and activate it on the staging network of the lab.'),
    joué('m11-json', 'The property built by Terraform is served by the edge server.'),
  ], solution: [
    p('Version 4 of the lab was made this way. The file `v7.json` is the same tree: compare with `diff <(jq -S .rules property/v4.json) <(jq -S .rules property/v7.json)`; only empty fields differ.'),
    p('In a company, step 5 is done by the resources of the next section, and nobody handles JSON.'),
  ] },

  h('m11-activate', 'Create and activate: with an account'),
  p('The file `activation.tf.example` completes the project: CP code, edge hostname, property, activations. The course **validated** it with the official provider (`terraform validate`), but could not apply it: that requires a contract.'),
  { t: 'code', file: 'terraform/activation.tf.example (extract)', lang: 'hcl', code: ACTIVATION_TF, lignes: [
    [4, 'Staging receives the latest version.'],
    [7, 'On staging, warnings are accepted automatically.'],
    [13, 'Production receives **only the version already active on staging**. Nobody can skip the test network.'],
    [16, 'In production, a warning must be read by a person.'],
    [17, 'Order: staging first.'],
  ] },
  note('warning', 'terraform destroy', 'Destroying an activation **deactivates** the property on that network: the site stops. Protect these resources with `lifecycle { prevent_destroy = true }`, and give the production credentials to the pipeline only.'),

  h('m11-import', 'Take over an existing property'),
  p('You will rarely start from nothing. The CLI writes the Terraform code of an existing property, with the import script:'),
  doc('akamai terraform export-property www.shop.example\nsh import.sh\nterraform plan', null, 'Goal: a plan that says **"No changes"**. As long as it wants to modify something, do not apply: your code does not describe reality yet.'),
  h3('Drift'),
  p('Somebody corrects something urgently in Control Center, and the code does not know. This is **drift**: the next `apply` would cancel the correction. A nightly `terraform plan -detailed-exitcode` detects it: code 2 means "difference". Choose a rule for the team: after an urgent change, the code is updated the same day.'),

  h('m11-tests', 'Test the property, not only the syntax'),
  p('Terraform checks that the configuration is **valid**. It cannot know that it is **right**. Version 5, which leaks accounts, is perfectly valid! You need tests that ask real questions to the staging network.'),
  { t: 'lab', id: 'ak-lab112', titre: 'Lab 11.2 — an automated test of the rules', durée: '20 min', objectif: 'let a machine refuse version 5', étapes: [
    p('**1.** Read `tests/property.test.mjs`: six expectations, in plain language.'),
    p('**2.** Run them against the dangerous version.'),
    joué('m11-tests-bad', 'Four red tests out of six, one with a very clear message: `/account is cacheable!`. In a pipeline, everything stops here.'),
    p('**3.** Run them against version 4.'),
    joué('m11-tests-good'),
    p('**4.** Add a test: "a 404 is cached 10 seconds, not more".'),
  ], solution: [
    { t: 'code', file: 'tests/property.test.mjs (to add)', lang: 'javascript', code: "test('errors are cached 10 seconds, not more', async () => {\n  const r = await ask('/product/abc'); assert.equal(r.status, 404); assert.equal(r.ttl, '10s')\n})\n", lignes: [[2, 'The TTL is read in `X-Cache-Key`, as in Module 2.']] },
    p('Write a test for **each past incident**: this is how a team stops repeating them. At Akamai, *Test Center* can also run this kind of functional comparison between two versions.'),
  ] },

  h('m11-pipeline', 'The complete chain with Jenkins'),
  { t: 'diagram', id: 'chaine', caption: 'The chain of the lab folder: Jenkinsfile, Terraform, tests.' },
  { t: 'code', file: 'Jenkinsfile (extract)', lang: 'groovy', code: PIPELINE, lignes: [
    [3, 'If one test is red, the following stages do not run.'],
    [7, 'A person decides, after seeing green tests. Only the group `cdn-team` can approve.'],
    [12, 'The credentials come from a Jenkins "secret file".'],
    [13, 'The same tests, this time on production.'],
  ] },
  p('The commands of this pipeline were run one by one for the course; the complete pipeline needs an Akamai account, and was **not** executed. To discover Jenkins itself, follow *Learning Jenkins*.'),
  h3('Roll back'),
  ol('`git revert <commit>`, then the pipeline: clean and documented. Count the time of the chain.', 'In an emergency, activate the previous version in Control Center or with the CLI, **then** align the code with `git revert`.'),
  p('Practise the second way before you need it.'),

  { t: 'exercise', titre: 'Exercise 11.3 — review a plan', énoncé: [
    p('A colleague writes: "I only changed the TTL of images." The plan says:'),
    { t: 'code', file: 'Extract of a plan (written for the exercise)', lang: 'text', code: '  ~ rules = jsonencode(\n      ~ ttl = "7d" -> "30d"\n      ~ children = [\n          - { name = "Never cached" ... }\n            { name = "Static files" ... }\n          + { name = "Never cached" ... }\n        ]\n    )\n  # akamai_edge_hostname.shop must be replaced\n-/+ ip_behavior = "IPV4" -> "IPV6_COMPLIANCE"\n', lignes: [] },
    p('Do you approve it?'),
  ], solution: [
    p('**No.** Three surprises. The rule `Never cached` **moved** in the list: the order changes the meaning, so you must check who is now last. The edge hostname would be **replaced**: your DNS points to it, a cut is possible. And neither has anything to do with "the TTL of images".'),
    p('Good answer: "Please make one request for the TTL, and explain the other two changes separately."'),
  ] },
  { t: 'errors', rows: [
    ['`Unsupported argument`', 'Name that does not exist in this rule format.', 'Read the suggestion; check the format date.'],
    ['The plan wants to change everything after an import', 'Order or default values different.', 'Export again, change nothing by hand, target "No changes".'],
    ['Rules in the wrong order', 'Children listed in another order.', 'The list `children` is the order of evaluation.'],
    ['State locked', 'Another execution, or an interrupted one.', 'Check that nobody is working, then `force-unlock`.'],
    ['Secret visible in the state', 'State files contain values in clear.', 'Remote, encrypted state, with restricted access.'],
  ] },
  { t: 'recap', items: ['The rules builder produces JSON checked against the real schema.', 'Production only receives the version already on staging.', 'Valid does not mean right: test the behavior on staging.', 'Import until the plan says "No changes".', 'Rolling back = previous commit, or previous version in an emergency.'] },
  { t: 'quiz', id: 'ak-m11', questions: [
    q('What does `akamai_property_rules_builder` create at Akamai?', ['A property', 'Nothing: it produces JSON', 'A version', 'An activation'], 1, 'It is a data source, used by the resource `akamai_property`.'),
    q('Why use `staging_version` for the production activation?', ['It is faster', 'Production only gets what staging runs', 'It is mandatory', 'To save a CP code'], 1, 'The test network cannot be skipped.'),
    q('Version 5 passes `terraform validate`. Why is it dangerous anyway?', ['Terraform has a bug', 'Validation checks the form, not the intention', 'It is too long', 'The format is old'], 1, 'Only a behavior test can see the leak.'),
    q('After importing a property, `terraform plan` shows 14 changes. You…', ['Apply', 'Correct the code until there are none', 'Delete the state', 'Ignore them'], 1, 'The code must first describe reality.'),
    q('What is drift?', ['A slow activation', 'A difference between the code and reality', 'A cache error', 'A DNS delay'], 1, 'Often an urgent change made by hand.'),
  ] },
  { t: 'checklist', id: 'ak-m11', items: ['I built a rule tree with Terraform', 'I read a plan before each apply', 'My tests refuse version 5', 'I know both ways to roll back'] },
  cmd('./activate.sh 4 staging', 'The staging network goes back to version 4.'),
]
