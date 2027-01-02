import json,re,sys,io,contextlib
T={}
c=open('credits.py').read(); c=c[:c.index('L={}\n')].replace('    if (t,a) in vus: continue\n','    T[k]=f"{t} · {a} {an}"\n    if (t,a) in vus: continue\n')
with contextlib.redirect_stdout(io.StringIO()): exec(c)
p=int(sys.argv[1]); F=json.load(open(f'film_{p}.json'))
titre=lambda k: T.get(k,'')[:80]
def phrase(a,b):
    s=[]
    for v in F['voix']:
        if v['t']<b and v['t']+v['d']>a:
            n=len(v['texte']); i=max(0,int((a-v['t'])/v['d']*n)); j=min(n,int((b-v['t'])/v['d']*n)); s.append(v['texte'][i:j].strip())
    return ' / '.join(s)[:120]
for q in F['plans']:
    if q['type'] in('galerie','noir'): continue
    k=q['k'].get('k') or q['k'].get('film') or q['k'].get('texte') or q['k'].get('f') or str({a:b for a,b in q['k'].items() if a not in('cam',)})[:60]
    print(f"{int(q['debut']//60)}:{q['debut']%60:02.0f} {q['n']} {str(k)[:40]} | {titre(k)} | {phrase(q['debut'],q['fin'])}")
