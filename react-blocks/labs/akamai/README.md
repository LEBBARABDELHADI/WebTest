# Lab "Learning Akamai"

A small CDN on your machine: one origin, two production edges (Paris, Tokyo), a parent and a staging edge.
The edges execute real Property Manager rule trees (rule format v2026-09-30). They are **not** Akamai software.

    docker compose up -d
    . ./lab.sh
    ./activate.sh 1 staging
    staging /product/42

| Folder or file | Content |
|---|---|
| `origin/` | The shop, your own web server |
| `edge/` | The mini edge server: rules, cache, purge API, EdgeGrid, firewall, EdgeWorkers |
| `property/` | Versions 1 to 6 of the property (version 5 is broken on purpose) |
| `activate.sh` | Activates a version on `staging` or `production` |
| `purge.mjs` | Signed calls to the Fast Purge API of the lab |
| `edgeworker/` | An EdgeWorker and its unit tests (`npm test`) |
| `tests/` | The contract of the property (`npm run test:staging`) |
| `terraform/` | The same property written with the official provider |
| `security-*.json` | Firewall policies in alert and deny mode |

The credentials in `config/edgerc` only work with this lab. The course explains each step: open "Learning Akamai".
