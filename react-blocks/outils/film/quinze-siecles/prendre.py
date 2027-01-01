# clé|nom de fichier Commons (début suffisant si présent dans w*.json) → images/o_<clé>.jpg ; grande vignette, sinon original ; une requête à la fois
import json,sys,os,hashlib,urllib.parse,subprocess,time,glob
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
N={}
for f in glob.glob('w*.json'):
    for k,L in json.load(open(f)).items():
        for x in L: N[x['img']]=x
def prend(k,nom):
    d=f'images/o_{k}.jpg'
    if os.path.exists(d): return 'déjà'
    c=[n for n in N if n.startswith(nom)]; n=(c[0] if c else nom).replace(' ','_'); h=hashlib.md5(n.encode()).hexdigest(); q=urllib.parse.quote(n); b='https://upload.wikimedia.org/wikipedia/commons'; r='?'
    for u in (f'{b}/thumb/{h[0]}/{h[:2]}/{q}/3840px-{q}'+('.jpg' if n.lower().endswith(('tif','tiff')) else ''),f'{b}/{h[0]}/{h[:2]}/{q}',f'{b}/thumb/{h[0]}/{h[:2]}/{q}/1920px-{q}'):
        for e in range(4):
            x=subprocess.run(['curl','-sL','-m','90','-A','histoire-film/1.0 (educational)','-o','images/t_'+k,'-D','images/h_'+k,'-w','%{http_code}',u],capture_output=True,text=True).stdout; r=x
            if r!='429': break
            m=[l.split(':')[1].strip() for l in open('images/h_'+k) if l.lower().startswith('retry-after')]; w=int(m[-1]) if m else 30; print('   attente',k,w,flush=True); time.sleep(w+3)
        if os.path.exists('images/h_'+k): os.remove('images/h_'+k)
        if r=='200':
            try:
                im=Image.open('images/t_'+k).convert('RGB')
                if max(im.size)>4200: im.thumbnail((4200,4200),Image.LANCZOS)
                im.save(d,quality=94); os.remove('images/t_'+k); return im.size
            except Exception as x: r=str(x)[:60]
        time.sleep(4)
    return 'ECHEC '+r
if __name__=='__main__':
    for l in open(sys.argv[1]).read().strip().split('\n'):
        k,n=l.split('|',1); print(k,prend(k,n),flush=True); time.sleep(7)
    print('FIN')
