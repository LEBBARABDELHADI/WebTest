cd /tmp/claude-0/s/548948674965/scratchpad/film; export NUMBA_NUM_THREADS=1; rm -f rendu/*.pris rendu.fini
for i in 2 3 4 5; do ../venv/bin/python ouvrier.py $i relief > ro$i.log 2>&1 & done; wait
python3 verif.py > verif.log; grep -q "anomalies : \[\]" verif.log && echo TOUT > rendu.fini && bash encoder.sh > enc.log 2>&1
