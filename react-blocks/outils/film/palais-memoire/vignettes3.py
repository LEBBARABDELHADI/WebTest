# affiche (image du titre) et vignettes des chapitres pour le site : vignettes3.py <dossier public/film3> ; PARTIE est changée d'une partie à l'autre
import sys,os,subprocess,json,numpy as np,cv2
if len(sys.argv)==2:
    for p in '12': subprocess.run([sys.executable,__file__,sys.argv[1],p],env=dict(os.environ,PARTIE=p),check=True)
    sys.exit()
import assembler as A; D,p=sys.argv[1],int(sys.argv[2]); os.makedirs(D,exist_ok=True); C=A.F['chapitres']
if p==2: C=[dict(t=0.),*C,dict(t=A.F['generique']['debut'])] # comme sur la page : « Seconde partie » d'abord, le générique à la fin
# secondes après le début du chapitre : le carton est passé, l'image est pleine
DEC=json.load(open('vignettes3.json')); ecr=lambda f,x,q:cv2.imwrite(f,x,[cv2.IMWRITE_JPEG_QUALITY,q,cv2.IMWRITE_JPEG_PROGRESSIVE,1,cv2.IMWRITE_JPEG_OPTIMIZE,1])
def im(t):
    x=np.asarray(A.image(int(round(t*24)))); x=x.astype(np.float32)/(65535 if x.dtype==np.uint16 else 255) if x.dtype!=np.float32 else x; return (np.clip(x,0,1)[...,::-1]*255+.5).astype(np.uint8)
if p==1: ecr(f'{D}/affiche.jpg',cv2.resize(im(DEC['affiche']),(1280,536),interpolation=cv2.INTER_AREA),86)
for i,c in enumerate(C):
    n=i+(0 if p==1 else DEC['n1']); ecr(f'{D}/ch{n:02}.jpg',cv2.resize(im(c['t']+DEC[str(n)]),(384,161),interpolation=cv2.INTER_AREA),84)
print('partie',p,len(C),'vignettes')
