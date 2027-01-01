cd /tmp/claude-0/s/548948674965/scratchpad/film; export NUMBA_NUM_THREADS=1; rm -f rendu/*.pris
for i in 2 3; do ../venv/bin/python ouvrier.py $i relief > ro$i.log 2>&1 & done
while pgrep -f "python rendre.py [01] 2 tableau" >/dev/null; do sleep 2; if [ $(pgrep -fc "python rendre.py [01] 2 tableau") -lt 2 ] && [ ! -e ro4.log ]; then ../venv/bin/python ouvrier.py 4 relief > ro4.log 2>&1 & fi; done
../venv/bin/python ouvrier.py 5 relief > ro5.log 2>&1 & wait; echo TOUT > rendu.fini
