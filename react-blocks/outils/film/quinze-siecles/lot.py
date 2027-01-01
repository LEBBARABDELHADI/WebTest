# Tient 4 rendus en route (3 tant que les mises en couleur tournent) jusqu'au dernier plan des deux parties, sans dépasser la mémoire ; journal lot.log
import subprocess,time,json,os,glob
T=','.join(('tableau','relief','globe','archive','bougie','foule')); env=dict(os.environ,NUMBA_NUM_THREADS='1',OMP_NUM_THREADS='1',FILS='1'); P={}; k=10; echecs=0
def restants():
    return [q['id'] for p in (1,2) for q in json.load(open(f'film_{p}.json'))['plans'] if q['type']!='noir' and not os.path.exists(f"rendu/{q['id']}.mp4")]
def libre(): return int(next(l for l in open('/proc/meminfo') if l.startswith('MemAvailable')).split()[1])/1e6
while True:
    R=restants()
    if not R: print('FINI',time.strftime('%T'),flush=True); break
    viv=subprocess.run("ps aux | grep -c '[o]uvrier.py\\|[c]ouleur.py'",shell=True,capture_output=True,text=True).stdout.strip(); viv=int(viv)
    verrous={os.path.basename(f)[:-9] for f in glob.glob('rendu/*.pris')}; libres=[r for r in R if r not in verrous]
    if viv<4 and libres and libre()>3.5:
        k+=1; ty='scene' if k%2 and any(r.startswith('scene') for r in libres) else T+',scene'; subprocess.Popen(['../venv/bin/python','ouvrier.py',str(k),ty],stdout=open(f'ouv_{k}.log','w'),stderr=subprocess.STDOUT,env=env,start_new_session=True); print(time.strftime('%T'),'+ouvrier',k,ty,len(R),'plans restants',flush=True); time.sleep(4)
    if viv==0 and not libres: [os.remove(f) for f in glob.glob('rendu/*.pris')]; echecs+=1; print('verrous orphelins ôtés',flush=True)
    if echecs>6: print('ÉCHEC',R,flush=True); break
    time.sleep(10)
