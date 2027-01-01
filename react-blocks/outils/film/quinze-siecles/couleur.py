# Mise en couleur et nettoyage d'une scène : <sortie> <extrait> <début> <fin> [opt json]
# 1) image nettoyée dans le temps (flot optique), papillotement lissé  2) couleurs DDColor sur une image clé toutes les K, portées entre les clés par le flot  3) films/c_<sortie>.mp4
import cv2,numpy as np,sys,json,subprocess,os,time
cv2.setNumThreads(1)
S=None
def modele(th=1):
    global S
    import onnxruntime as o
    if S is None: so=o.SessionOptions(); so.intra_op_num_threads=th; so.log_severity_level=3; so.enable_cpu_mem_arena=False; S=o.InferenceSession('modele/ddcolor.onnx',so,providers=['CPUExecutionProvider'])
    return S
def ab_de(g,l,h):
    im=np.repeat(g[...,None],3,2).astype(np.float32); r=cv2.resize(im,(512,512),interpolation=cv2.INTER_AREA); L=cv2.cvtColor(r,cv2.COLOR_BGR2Lab)[...,:1]; x=cv2.cvtColor(np.concatenate([L,np.zeros((512,512,2),np.float32)],2),cv2.COLOR_Lab2RGB).transpose(2,0,1)[None].astype(np.float32)
    return cv2.resize(modele().run(None,{'input':x})[0][0].transpose(1,2,0),(l,h),interpolation=cv2.INTER_AREA)
def lire(f,a,b,cr):
    c=cv2.VideoCapture(f); fps=c.get(5); L=[]; i=0
    while True:
        ok,x=c.read()
        if not ok or i/fps>=b: break
        if i/fps>=a: h,l=x.shape[:2]; L.append(x[int(cr[1]*h):int(cr[3]*h),int(cr[0]*l):int(cr[2]*l)])
        i+=1
    return L,fps
def suivre(A,F):
    h,l=F.shape[:2]; y,x=np.mgrid[0:h,0:l].astype(np.float32); F=F.astype(np.float32); return cv2.remap(A,x+F[...,0],y+F[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def traiter(nom,src,a,b,rogne=(.02,.02,.98,.98),sat=.55,K=8,gris=True,niveaux=(.01,.985),gamma=.92,force=.45,**_):
    o=f'films/c_{nom}.mp4'; t0=time.time(); X,fps=lire(f'films/b_{src}.mp4',a,b,rogne); n=len(X)
    if n<8: return f'{nom} : vide ({n})'
    h,l=[v//2*2 for v in X[0].shape[:2]]; G=[cv2.cvtColor(x[:h,:l],cv2.COLOR_BGR2GRAY).astype(np.float32)/255 for x in X]; X=None if gris else [x[:h,:l].copy() for x in X]
    # papillotement : niveaux de chaque image ramenés à leur moyenne glissante
    q=np.array([np.percentile(g[::4,::4],(3,50,97)) for g in G]); k=np.hanning(13)[1:-1]; k/=k.sum(); m=np.stack([np.convolve(np.pad(q[:,j],5,'edge'),k,'valid') for j in range(3)],1)
    nz,bl=np.percentile(m[:,0],20),np.percentile(m[:,2],80); lo=nz+(0-nz)*.0; G2=[]
    for g,(p0,p5,p9),(m0,m5,m9) in zip(G,q,m):
        u=(g-p0)/max(p9-p0,.05)*(m9-m0)+m0; G2.append(np.clip(u,0,1).astype(np.float32))
    G=None
    lo,hi=np.percentile(np.concatenate([g[::6,::6].ravel() for g in G2[::5]]),(niveaux[0]*100,niveaux[1]*100)); G2=[np.clip((g-lo)/max(hi-lo,.1)*.94+.03,0,1)**gamma for g in G2]
    dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_FAST); pe=.5; P=[cv2.resize(cv2.GaussianBlur((g*255).astype(np.uint8),(0,0),1.1),None,fx=pe,fy=pe,interpolation=cv2.INTER_AREA) for g in G2]; hp,lp=P[0].shape
    def flot(i,j): return dis.calc(P[i],P[j],None).astype(np.float16)
    AV=[flot(i,i-1) if i else None for i in range(n)]; AR=[flot(i,i+1) if i<n-1 else None for i in range(n)]; gr=lambda F:cv2.resize(F.astype(np.float32),(l,h),interpolation=cv2.INTER_LINEAR)/pe
    # débruitage : moyenne des voisines amenées en place, seulement là où elles concordent ; poussières ôtées par la médiane
    N=[]
    for i in range(n):
        g=G2[i]; V=[]; 
        if i: V.append(suivre(G2[i-1],gr(AV[i])))
        if i<n-1: V.append(suivre(G2[i+1],gr(AR[i])))
        if len(V)==2:
            v1,v2=V; ac=np.exp(-((v1-v2)/.06)**2); me=(v1+v2)/2; po=np.clip((np.abs(g-me)-.10)/.08,0,1)*ac; g=g*(1-po)+me*po
        num=g.copy(); den=np.ones_like(g); lg=cv2.GaussianBlur(g,(0,0),1.2)
        for v in V: w=.75*np.exp(-((cv2.GaussianBlur(v,(0,0),.8)-cv2.GaussianBlur(g,(0,0),.8))/.035)**2); num+=w*v; den+=w
        N.append(num/den)
        if i>1: G2[i-2]=None
    if gris:
        cl=sorted(set(list(range(0,n,K))+[n-1])); AB={i:ab_de(N[i],lp,hp) for i in cl}; C=[None]*n
        for a_,b_ in zip(cl[:-1],cl[1:]):
            f=AB[a_]; av=[f]; 
            for i in range(a_+1,b_+1): f=suivre(f,AV[i]); av.append(f)
            f=AB[b_]; ar=[f]
            for i in range(b_-1,a_-1,-1): f=suivre(f,AR[i]); ar.append(f)
            ar=ar[::-1]
            for j,i in enumerate(range(a_,b_+1)): w=j/(b_-a_); C[i]=(av[j]*(1-w)+ar[j]*w).astype(np.float32)
        # dérive lente des teintes lissée sur toute la scène
        M=np.array([c.reshape(-1,2).mean(0) for c in C]); k=np.hanning(27)[1:-1]; k/=k.sum(); MM=np.stack([np.convolve(np.pad(M[:,j],12,'edge'),k,'valid') for j in range(2)],1); C=[(c-m_+mm) for c,m_,mm in zip(C,M,MM)]
    e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{l}x{h}','-r',f'{fps:.4f}','-i','-','-c:v','libx264','-crf','11','-preset','veryfast','-threads','1','-pix_fmt','yuv444p','-color_range','tv','-colorspace','bt709','-vf','scale=out_color_matrix=bt709',o],stdin=subprocess.PIPE)
    for i in range(n):
        g=N[i]; g=g+force*(g-cv2.GaussianBlur(g,(0,0),1.5))*.5; im=np.repeat(np.clip(g,0,1)[...,None],3,2).astype(np.float32); L=cv2.cvtColor(im,cv2.COLOR_BGR2Lab)[...,:1]
        if gris: ab=cv2.resize(C[i],(l,h),interpolation=cv2.INTER_LINEAR); ch=np.hypot(ab[...,0],ab[...,1])[...,None]; vi=np.clip(ab[...,0]/14,0,1)*np.clip(-ab[...,1]/10,0,1); ab[...,0]*=1-.62*vi; ab[...,1]=ab[...,1]*(1-.45*vi)+1.2; ab=ab*sat*(1/(1+(ch/75)**2))**.35; cl_=np.clip((L[...,0]-78)/18,0,1); ab[...,0]*=1-.6*cl_
        else: ab=cv2.GaussianBlur(cv2.cvtColor(X[i].astype(np.float32)/255,cv2.COLOR_BGR2Lab)[...,1:],(0,0),1.6)*sat
        ab=ab*np.clip((L-4)/18,0,1)*np.clip((101-L)/14,.25,1)
        e.stdin.write((np.clip(cv2.cvtColor(np.concatenate([L,ab],2).astype(np.float32),cv2.COLOR_Lab2BGR),0,1)*255+.5).astype(np.uint8).tobytes())
    e.stdin.close(); e.wait(); return f'{nom} {n} images {l}x{h} {time.time()-t0:.0f} s'
if __name__=='__main__':
    # file commune : python couleur.py <liste> — plusieurs processus se partagent la liste
    import glob
    while True:
      fait=False
      for lg in '\n'.join(open(f).read() for f in sorted(glob.glob(sys.argv[1]))).strip().split('\n'):
        if not lg or lg[0]=='#': continue
        z=[v.strip() for v in lg.split('|')]; nom,src,a,b=z[:4]; op=json.loads(z[4]) if len(z)>4 and z[4] else {}; o=f'films/c_{nom}.mp4'
        if os.path.exists(o): continue
        try: os.close(os.open(o+'.pris',os.O_CREAT|os.O_EXCL))
        except FileExistsError: continue
        try: print(traiter(nom,src,float(a),float(b),**op),flush=True)
        except Exception as x: print('ERR',nom,repr(x)[:200],flush=True); open(o,'w').close()
        os.remove(o+'.pris'); fait=True; break
      if not fait: break
    print('FINI',flush=True)
