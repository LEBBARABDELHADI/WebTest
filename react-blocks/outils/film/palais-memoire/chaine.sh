#!/bin/bash
# 4 processus en parallèle : chacun finit sa file, puis passe aux tableaux, puis à la galerie ; écrit rendu_fini.txt quand tout est rendu
cd "$(dirname "$0")"; export NUMBA_NUM_THREADS=1 OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 FILS=1
rm -f rendu_fini.txt; n=0
for p in $(pgrep -f "ouvrier.py"); do n=$((n+1)); ( while kill -0 $p 2>/dev/null; do sleep 2; done; ../venv/bin/python ouvrier.py t$n tableau >> ot$n.log 2>&1; ../venv/bin/python ouvrier.py g$n galerie >> og$n.log 2>&1 ) & done
wait; python3 avance.py > rendu_fini.txt
