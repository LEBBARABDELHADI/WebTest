# Plans fabriqués : relief animé, globe légendé, grotte, bougie, foule, titres, générique
import numpy as np, cv2, math, os, json
from PIL import Image, ImageDraw, ImageFont
from moteur import *
from moteur import _taches
# ─── textes ───
_f={}
def police(n,t,g=400):
    if (n,t,g) not in _f:
        f=ImageFont.truetype(f"{W}/polices/{dict(titre='Cinzel_wght',texte='CormorantGaramond_wght',ital='CormorantGaramond-Italic_wght')[n]}.ttf",t)
        try: f.set_variation_by_axes([g])
        except Exception: pass
        _f[(n,t,g)]=f
    return _f[(n,t,g)]
_s={}
def lettres(txt,n='titre',t=60,g=500,esp=.0,c=(1,1,1),ombre=.55,halo=0.):
    # texte → (couleur, alpha) avec approche (esp, en fraction du corps) et ombre douce
    k=(txt,n,t,g,esp,c,ombre,halo)
    if k in _s: return _s[k]
    f=police(n,t,g); L=txt.split('\n'); lg=[sum(f.getlength(ch)+esp*t for ch in l)-esp*t if esp else f.getlength(l) for l in L]; m=int(t*.9); hl=int(t*1.22); im=Image.new('L',(int(max(lg))+2*m,hl*len(L)+2*m),0); d=ImageDraw.Draw(im)
    for i,l in enumerate(L):
        x=m+(max(lg)-lg[i])/2; y=m+i*hl
        if esp:
            for a,ch in enumerate(l):
                d.text((x,y),ch,font=f,fill=255); x+=f.getlength(ch)+esp*t
        else: d.text((x,y),l,font=f,fill=255)
    a=np.asarray(im,np.float32)/255; o=cv2.GaussianBlur(a,(0,0),t*.16)*1.5; o=np.clip(o,0,1)*ombre; h=cv2.GaussianBlur(a,(0,0),t*.30)*halo if halo else 0
    _s[k]=(np.array(c,np.float32),a,o,h); return _s[k]
def poser(A,sp,x,y,al=1.,ancre='c',ech=1.):
    # x, y en pixels du centre (c), de la gauche (g) ou de la droite (d)
    c,a,o,h=sp
    if al<=.003: return
    if ech!=1: a,o=[cv2.resize(v,None,fx=ech,fy=ech,interpolation=cv2.INTER_LINEAR) for v in (a,o)]; h=cv2.resize(h,(a.shape[1],a.shape[0])) if not np.isscalar(h) else h
    H,L=a.shape; fx=x-(L/2 if ancre=='c' else 0 if ancre=='g' else L); fy=y-H/2; M=np.array([[1,0,fx-math.floor(fx)],[0,1,fy-math.floor(fy)]],np.float32); xi,yi=int(math.floor(fx)),int(math.floor(fy))
    a,o=[cv2.warpAffine(v,M,(L+1,H+1)) for v in (a,o)]; h=cv2.warpAffine(h,M,(L+1,H+1)) if not np.isscalar(h) else None
    X0,Y0=max(xi,0),max(yi,0); X1,Y1=min(xi+L+1,A.shape[1]),min(yi+H+1,A.shape[0])
    if X0>=X1 or Y0>=Y1: return
    z=np.s_[Y0-yi:Y1-yi,X0-xi:X1-xi]; R=A[Y0:Y1,X0:X1]; R*=(1-o[z]*al)[...,None]
    if h is not None: R+=(h[z]*al)[...,None]*c
    R*=(1-a[z]*al)[...,None]; R+=(a[z]*al)[...,None]*c
def dans(t,a,b,e=.5,s=.5): return doux((t-a)/e)*(1-doux((t-b+s)/s))
OR=(1.,.86,.58); BLANC=(.98,.97,.94)
# ─── relief ───
_r={}
def relief(nom):
    from relief import Relief
    if nom not in _r:
        _r.clear()
        if nom=='mb': R=Relief('montblanc',exa=1.3,soleil=(-.62,.40,.36),sature=.75)
        elif nom=='matin': R=Relief(soleil=(.80,.20,.30),sature=1.0)
        else: R=Relief(soleil=(-.80,.22,.34),sature=1.0)
        if nom=='nuit':
            from carte import px
            N=np.load(W+'/g_nuit_fr.npy')[...,::-1]; h,l=R.H.shape; p=.00439453125
            # lumières reprojetées : colonne → longitude, ligne → latitude (Mercator)
            ax,_=px('france',0.,46.); bx,_=px('france',1.,46.); lo=(np.arange(l)-ax)/(bx-ax); Y=np.array([px('france',0.,v)[1] for v in np.linspace(38.5,54,800)]); la=np.interp(np.arange(h),Y[::-1],np.linspace(38.5,54,800)[::-1])
            mx=np.tile(((lo+11.25)/p).astype(np.float32),(h,1)); my=np.tile(((54-la)/p).astype(np.float32)[:,None],(1,l)); E=cv2.remap(N,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT).astype(np.float32)/255; g=np.clip(E.max(2)-.15,0,None); g=(.55*g**1.5+2.2*g**4.2); d=np.random.default_rng(2).random((h//2,l//2)).astype(np.float32); g*=.55+.9*cv2.resize(d,(l,h)); R.E=(g[...,None]*np.array([1.30,.74,.34],np.float32)).astype(np.float32); R.E[:60]=0; R.E[-60:]=0; R.E[:,:60]=0; R.E[:,-60:]=0; R.C=(R.C*np.array([.020,.034,.065],np.float32)+np.array([.0006,.0014,.0036],np.float32)).astype(np.float32); R.preparer(); G_=np.load(W+'/g_nuit.npy',mmap_mode='r')[...,::-1]; yh,xh=R.F.shape[:2]; k0=px('france',1.,46)[0]-px('france',0.,46)[0]; lo=-26.5+(np.arange(xh)+.5)*8/k0; v_=np.linspace(31.9,62.6,1500); la=np.interp(R.fy0+(np.arange(yh)+.5)*8,px('france',0,v_)[1][::-1],v_[::-1]); q_=.03515625; I=cv2.remap(np.array(G_[700:1800,4200:6300]),np.tile(((lo+180)/q_-.5-4200).astype(np.float32),(yh,1)),np.tile(((90-la)/q_-.5-700).astype(np.float32)[:,None],(1,xh)),cv2.INTER_LINEAR).astype(np.float32)/255; g=np.clip(I.max(2)-.15,0,None); g=.55*g**1.5+2.2*g**4.2; R.F[...,:3]=R.F[...,:3]*np.array([.020,.034,.065],np.float32)+np.array([.0006,.0014,.0036],np.float32)+g[...,None]*np.array([1.30,.74,.34],np.float32)*.8
        _r[nom]=R
    return _r[nom]
_c={}
def traits():
    # contour de la France : côtes et frontières terrestres, en pixels de la carte ; fleuves ordonnés de la source à la mer
    if not _c:
        from carte import px
        m=(np.load(W+'/c_france_m.npy')>0).astype(np.uint8); v=np.load(W+'/c_france_v.npy'); K,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); K=sorted(K,key=len,reverse=True)[:6]; vd=cv2.dilate(((v>0)&(m==0)).astype(np.uint8),np.ones((13,13),np.uint8)); F=[];C=[]
        for k in K:
            p=k[::5,0,:].astype(np.float32); e=vd[p[:,1].astype(int),p[:,0].astype(int)]>0; i=0
            while i<len(p):
                j=i
                while j+1<len(p) and e[j+1]==e[i]: j+=1
                (F if e[i] else C).append(p[i:j+2]); i=j+1
        _c['frontieres']=[f for f in F if len(f)>6]; _c['cotes']=[c for c in C if len(c)>6]
        R=np.load(W+'/fleuves.npy',allow_pickle=True).item(); A=lambda n:[np.asarray(x,float) for x in R[n]]
        def chaine(L,debut,fin=None):
            L=[np.asarray(x) for x in L]; o=[np.array([debut])]; cur=np.array(debut,float)
            while L:
                d=[(min(np.hypot(*(x[0]-cur)),np.hypot(*(x[-1]-cur))),i) for i,x in enumerate(L)]; q,i=min(d); x=L.pop(i); x=x[::-1] if np.hypot(*(x[-1]-cur))<np.hypot(*(x[0]-cur)) else x
                if q>1.2: continue
                o.append(x); cur=x[-1]
            if fin is not None: o.append(np.array([fin]))
            return np.concatenate(o)
        src=dict(loire=((4.22,44.84),(-2.2,47.27)),seine=((4.72,47.48),(.1,49.43)),garonne=((.75,42.75),(-1.1,45.55)),rhone=((8.38,46.57),(4.85,43.35)),rhin=((8.7,46.62),(4.1,51.95)))
        for n,(a,b) in src.items():
            g=chaine(A(n),a,b); _c[n]=np.array([px('france',x,y) for x,y in g],np.float32)
    return _c
def projeter_px(R,P,ech=1.):
    a,B,foc,l,h=R.vue; H=R.H; z=H[np.clip(P[:,1].astype(int),0,H.shape[0]-1),np.clip(P[:,0].astype(int),0,H.shape[1]-1)]; d=np.column_stack([P,z]).astype(np.float64)-a; w=d@B[0]; w2=np.where(w>1,w,1); return np.column_stack([l/2+foc*(d@B[1])/w2,h/2-foc*(d@B[2])/w2])*ech,w>1
def ligne(C,P,ok,ep,part=1.,c=1.):
    n=max(int(len(P)*part),0); P=P[:n]; ok=ok[:n]
    if n<2: return None
    Q=np.clip(P,-4000,6000); i=0
    while i<n:
        if not ok[i]: i+=1; continue
        j=i
        while j+1<n and ok[j+1]: j+=1
        cv2.polylines(C,[np.round(Q[i:j+1]*16).astype(np.int32)],False,c,ep,cv2.LINE_AA,4); i=j+1
    return Q[n-1]
def lumineux(A,M,c,f=1.,g=(3,12)):
    # trait de lumière : cœur clair + halo coloré
    b=cv2.GaussianBlur(M,(0,0),g[0]); p=cv2.resize(M,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); q=cv2.resize(cv2.GaussianBlur(p,(0,0),g[1]/4),(M.shape[1],M.shape[0])); c=np.array(c,np.float32); A+=f*((b*1.1+q*1.5)[...,None]*c+(M*.85)[...,None]*(c*.35+.65))
def plan_relief(nom,chemin,fov=(36,36),brume=.0003,nuages=0.,zn=14.,ciel='soir',look='terre',expo=.62,contraste=1.3,dessins=(),ech=.84,derive=1.,vig=.4,**_):
    CI=dict(soir=dict(ciel1=(.50,.34,.22),ciel2=(.045,.095,.20),soleilc=(1.12,.80,.56)),jour=dict(ciel1=(.24,.33,.44),ciel2=(.03,.085,.22),soleilc=(1.1,.95,.78)),aube=dict(ciel1=(.40,.25,.20),ciel2=(.035,.065,.16),soleilc=(1.10,.70,.50)),zenith=dict(ciel1=(.20,.30,.42),ciel2=(.03,.085,.22),soleilc=(.95,.92,.88)),nuit=dict(ciel1=(.010,.020,.045),ciel2=(.0015,.003,.010),soleilc=(.05,.06,.09)))[ciel]
    def f(t,d,l=LG,h=HT):
        from relief import ton
        R=relief(nom); u=lent(t/d); K=chemin; i=max(k for k in range(len(K)) if K[k][0]<=u or k==0); i=min(i,len(K)-2); w=(u-K[i][0])/(K[i+1][0]-K[i][0])
        def sp(q,e): # Catmull-Rom entre les points de passage
            p=[np.array(K[min(max(m,0),len(K)-1)][q][e],float) for m in range(i-1,i+3)]; return .5*(2*p[1]+(p[2]-p[0])*w+(2*p[0]-5*p[1]+4*p[2]-p[3])*w*w+(3*p[1]-p[0]-3*p[2]+p[3])*w**3)
        o=[float(sp(1,e)) for e in range(3)]; c=[float(sp(2,e)) for e in range(3)]; s=ech*l/LG; lr,hr=int(round(l*ech/2)*2),int(round(h*ech/2)*2)
        x=R.image(o,c,l=lr,h=hr,fov=mel(*fov,u),t=t*derive,brume=brume,nuages=nuages,zn=zn,**CI); x=ton(x,expo,contraste=contraste).astype(np.float32); x=cv2.resize(x,(l,h),interpolation=cv2.INTER_CUBIC); x=etalonner(np.clip(x,0,1),look,1.,vig=vig).copy(); e=l/lr; q=l/LG; T=traits()
        for z in dessins:
            g=z[0]
            if g=='fleuve':
                _,n,a,b,co=z
                if t>a: M=np.zeros((h,l),np.float32); P,ok=projeter_px(R,T[n],e); v=doux((t-a)/(b-a)); m=ligne(M,P,ok,max(1,round(3*q)),v); lumineux(x,M,co,.95,(3*q,15*q)); \
                    (m is not None and v<1) and _taches(x,np.array([m[0]],np.float32),np.array([m[1]],np.float32),np.array([7*q],np.float32),np.array([1.1],np.float32),np.array([[.9,.97,1.]],np.float32))
            elif g=='zone': dessin_zone(x,R,e,z,t,q)
            elif g=='trajet': dessin_trajet(x,R,e,z,t,q)
            elif g=='lueur': dessin_lueur(x,R,e,z,t,q)
            elif g in('frontieres','cotes'):
                _,a,b,co,fo=z
                if t>a:
                    M=np.zeros((h,l),np.float32)
                    for p in T[g]: P,ok=projeter_px(R,p,e); ligne(M,P,ok,max(1,round(2.4*q)),doux((t-a)/(b-a)))
                    lumineux(x,M,co,fo,(2.5*q,14*q))
            elif g=='lieu':
                _,tx,lo,la,a,b,ta,st,dy=z; X,Y,Z=R.ecran(lo,la); al=dans(t,a,b,.6,.5)
                if Z>0 and al>0:
                    X*=e; Y*=e
                    if dy: cv2.line(x,(int(X*16),int(Y*16)),(int(X*16),int((Y+(dy+(ta*.62 if dy<0 else -ta*.62))*q)*16)),tuple(float(v) for v in np.array([.95,.9,.8])*al),max(1,round(1.5*q)),cv2.LINE_AA,4); _taches(x,np.array([X],np.float32),np.array([Y],np.float32),np.array([3.2*q],np.float32),np.array([1.2*al],np.float32),np.array([[1.,.92,.75]],np.float32))
                    poser(x,lettres(tx,*({'t':('titre',round(ta*q),600,.10),'i':('ital',round(ta*q),500,.02)}[st]),BLANC if st=='t' else (.80,.92,1.),.75),X,Y+(dy+(1-doux((t-a)/.9))*10)*q,al)
            elif g=='ondes':
                _,lo,la,a=z
                from carte import px
                M=np.zeros((h,l),np.float32); cx,cy=px('france',lo,la); th=np.linspace(0,2*math.pi,160)
                for k in range(9):
                    r=(t-a-k*.85)*330
                    if r<4: continue
                    P=np.column_stack([cx+r*np.cos(th),cy+r*np.sin(th)]).astype(np.float32); H0=R.H; a_,B_,fo_,_,_=R.vue; dd=np.column_stack([P,np.zeros(160)])-a_; ww=dd@B_[0]; w2=np.where(ww>1,ww,1); Q=np.column_stack([lr/2+fo_*(dd@B_[1])/w2,hr/2-fo_*(dd@B_[2])/w2])*e; m=np.zeros_like(M); ligne(m,Q,ww>1,max(1,round(2.2*q))); M+=m*max(0,1-r/2300)**1.3
                lumineux(x,M,(1.,.78,.45),.8,(2.5*q,12*q)); X,Y,Z=R.ecran(lo,la); _taches(x,np.array([X*e],np.float32),np.array([Y*e],np.float32),np.array([9*q],np.float32),np.array([1.3+.4*math.sin(t*9)],np.float32),np.array([[1.,.85,.6]],np.float32))
            elif g=='reseau':
                _,a,b=z; r=np.random.default_rng(11); V=[(2.35,48.86),(4.84,45.76),(5.37,43.3),(1.44,43.6),(-.58,44.84),(-1.55,47.22),(3.06,50.63),(7.75,48.58),(5.72,45.19),(3.88,43.61),(-1.68,48.11),(1.9,47.9),(5.04,47.32),(.1,49.49),(1.26,45.83),(3.08,45.78),(6.18,48.69),(7.27,43.7),(-4.49,48.39),(.69,47.39)]; N=V+[(v[0]+r.normal(0,1.),v[1]+r.normal(0,.7)) for v in V*6]; T0=np.r_[np.linspace(a,a+(b-a)*.45,20),a+(b-a)*(.2+.8*r.random(len(N)-20))]; M_=R
                XY=[(R.ecran(lo,la)) for lo,la in N]; xs=np.array([p[0]*e for p in XY],np.float32); ys=np.array([p[1]*e for p in XY],np.float32); al=np.array([doux((t-k)/.5)*(1+1.6*math.exp(-max(t-k,0)*2.2))*(.85+.15*math.sin(t*5+i)) if t>k else 0. for i,k in enumerate(T0)],np.float32)
                M=np.zeros((h,l),np.float32)
                for i in range(1,20):
                    v=doux((t-T0[i]-.2)/1.); 
                    if v>0: j=min(range(i),key=lambda j:math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1])); cv2.line(M,(int(xs[j]*16),int(ys[j]*16)),(int((xs[j]+(xs[i]-xs[j])*v)*16),int((ys[j]+(ys[i]-ys[j])*v)*16)),.5,max(1,round(1.6*q)),cv2.LINE_AA,4)
                lumineux(x,M,(1.,.72,.38),.7,(2*q,10*q)); big=np.r_[np.full(20,5.5),np.full(len(N)-20,2.6)].astype(np.float32)*q; _taches(x,xs,ys,big,al,np.tile(np.array([1.,.80,.48],np.float32),(len(N),1)))
        return np.clip(x,0,1)
    return f
# ─── globe ───
def plan_globe(a,b,chemin=None,suit=None,sol=((62,5),(74,12)),look='neutre',expo=1.1,points=(),liens=(),nuit=1.,noirdebut=0.,**_):
    # a, b : (longitude, latitude, distance, hauteur, décalage)
    def f(t,d,l=LG,h=HT):
        u=lent(t/d); m=[mel(p,q,u) for p,q in zip(a,b)]; s=[mel(p,q,u) for p,q in zip(*sol)]
        if chemin: # (instant, longitude, latitude, distance) ; arrêts adoucis
            i=max([k for k in range(len(chemin)-1) if chemin[k][0]<=t] or [0]); A_,B_=chemin[i],chemin[i+1]; w=doux((t-A_[0])/(B_[0]-A_[0])); m=[mel(p,q,w) for p,q in zip(A_[1:4],B_[1:4])]+[m[3],m[4]]
        if suit is not None: s=[m[0]+suit,10]
        x=ecran_lin(globe_image(m[0],m[1],m[2],s,l,h,haut=m[3],dec=m[4],nuit=nuit,t=t),expo*(doux(t/noirdebut) if noirdebut else 1)); x=etalonner(x.astype(np.float32),look,1.,vig=.25).copy(); q=l/LG
        if liens:
            M=np.zeros((h,l),np.float32)
            for (o1,a1),(o2,a2),t0 in liens:
                v=doux((t-t0)/1.1)
                if v<=0: continue
                w=np.linspace(0,v,40); X,Y,F=globe_ecran(o1+(o2-o1)*w,a1+(a2-a1)*w,*m[:3],l,h,haut=m[3],dec=m[4]); Y=Y-np.sin(w*math.pi)*26*q; ligne(M,np.column_stack([X,Y]).astype(np.float32),F>.2,max(1,round(2.4*q)))
            lumineux(x,M,(1.,.80,.42),1.,(2.5*q,13*q))
        for p in points:
            n,lo,la,t0,t1,dx,dy=p[:7]; X,Y,F=globe_ecran([lo],[la],*m[:3],l,h,haut=m[3],dec=m[4]); al=dans(t,t0,t1,.35,.4)*float(F[0]); X,Y=float(X[0]),float(Y[0])
            if al>.01: _taches(x,np.array([X],np.float32),np.array([Y],np.float32),np.array([6*q],np.float32),np.array([1.5*al],np.float32),np.array([[1.,.82,.5]],np.float32)); poser(x,lettres(n,'titre',round((p[7] if len(p)>7 else 30)*q),600,.06,BLANC,.8),X+dx*q,Y+dy*q,al,'g' if dx>0 else 'd' if dx<0 else 'c')
        return np.clip(x,0,1)
    return f
# ─── la grotte ───
def _courbe(P,n=14):
    P=np.array(P,float); Q=[]
    for i in range(len(P)-1):
        p=[P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]]
        for w in np.linspace(0,1,n,endpoint=False): Q.append(.5*(2*p[1]+(p[2]-p[0])*w+(2*p[0]-5*p[1]+4*p[2]-p[3])*w*w+(3*p[1]-p[0]-3*p[2]+p[3])*w**3))
    return np.array(Q+[P[-1]])
def _paroi():
    f=W+'/paroi.npz'
    if os.path.exists(f): z=np.load(f); return z['a'],z['n']
    from relief import bruit
    h,l=1500,3600; B=cv2.resize(bruit(1024,7),(l,l))[:h]; B2=cv2.resize(bruit(1024,9),(1800,1800)); B2=np.tile(B2,(1,2))[:h,:l]; B3=np.random.default_rng(4).random((h,l)).astype(np.float32); B3=cv2.GaussianBlur(B3,(0,0),1.3); H=B*95+B2*26+(B3-.5)*9; gx=cv2.Sobel(H,cv2.CV_32F,1,0,scale=1/8); gy=cv2.Sobel(H,cv2.CV_32F,0,1,scale=1/8); n=np.dstack([-gx,-gy,np.full_like(gx,1.5)]); n/=np.linalg.norm(n,axis=2,keepdims=True)
    a=np.array([.60,.47,.33],np.float32)*(.72+.5*B2[...,None])*np.array([1,1,1],np.float32); a=a*(1-.25*np.clip((B[...,None]-.55)*3,0,1)*np.array([.3,.6,1.],np.float32))
    OC=(.46,.20,.085); NO=(.075,.055,.05); RO=(.38,.11,.06); JA=(.60,.36,.12); r=np.random.default_rng(6)
    def pigment(M,c,f=.9):
        g=np.clip(M,0,1)*(.55+.75*np.clip((B2+B3-.72)*2.2,0,1)); a[:]=a*(1-(g*f)[...,None])+(g*f)[...,None]*np.array(c,np.float32)
    def bete(n,x,y,larg,corps,noir,miroir=False,aplati=.9,crin=None,force=.9,pois=0,cornes=None,contour=1.):
        # n : silhouette libre (CC0) ; x, y : coin haut gauche ; larg : largeur ; aplati : pattes courtes, à la manière des grottes
        z=cv2.imread(f'{W}/silh/{n}.png',-1); m=(z[...,3] if z.ndim==3 and z.shape[2]==4 else 255-z[...,0]).astype(np.float32)/255; yy,xx=np.where(m>.5); m=m[yy.min():yy.max()+1,xx.min():xx.max()+1]; m=m[:,::-1] if miroir else m; m=cv2.resize(m,(larg,int(m.shape[0]*larg/m.shape[1]*aplati)),interpolation=cv2.INTER_AREA); m=cv2.GaussianBlur(m,(0,0),larg*.006); hh=m.shape[0]
        M=np.zeros((h,l),np.float32); Y1,X1=min(y+hh,h),min(x+larg,l); M[max(y,0):Y1,max(x,0):X1]=m[max(-y,0):Y1-y,max(-x,0):X1-x]; B_=(M>.5).astype(np.uint8); di=cv2.distanceTransform(B_,cv2.DIST_L2,5); yy=(np.arange(h)[:,None]-y)/hh; w1=cv2.GaussianBlur(r.random((h//40,l//40)).astype(np.float32),(0,0),1.2); w1=cv2.resize((w1-w1.min())/(w1.max()-w1.min()),(l,h))
        if corps: pigment(cv2.GaussianBlur(M,(0,0),larg*.008)*np.clip(1.12-.95*np.clip((yy-.22)/.55,0,1)+.35*np.exp(-di/(larg*.03)),0,1)*(.65+.5*w1),corps,force)
        ep=larg*(.0045+.0075*w1); T=np.clip(1-np.abs(di-ep*.9)/(ep+1e-3),0,1)**.6*B_*np.clip(1.15-.25*yy,0,1); pigment(cv2.GaussianBlur(T,(0,0),1.3)*contour,noir,.95)
        pat=np.clip((yy-.72)/.12,0,1)*M; corps and pigment(pat*.75,noir,.8)
        if crin:
            k=int(larg*.05); u=np.zeros_like(M); u[k:]=M[:-k]; c=(np.clip(M-u,0,1)*(np.arange(l)>x+larg*crin[0])*(np.arange(l)<x+larg*crin[1]))*(yy<.5); pigment(cv2.GaussianBlur(c,(0,0),larg*.004)*1.1,noir,.95)
        if pois:
            m2=np.zeros((h,l),np.float32)
            for _ in range(pois): cv2.ellipse(m2,(int(x+larg*r.uniform(.22,.86)),int(y+hh*r.uniform(.16,.50))),(int(larg*r.uniform(.007,.012)),int(larg*r.uniform(.006,.010))),r.uniform(0,90),0,360,1.,-1,cv2.LINE_AA)
            pigment(cv2.GaussianBlur(m2,(0,0),1.5)*M*.9,noir,.85)
        if cornes:
            m2=np.zeros((h,l),np.float32)
            for p in cornes:
                P=_courbe([(x+larg*u_,y+hh*v_) for u_,v_ in p],20)
                for i in range(len(P)-1): cv2.line(m2,tuple(int(v*8) for v in P[i]),tuple(int(v*8) for v in P[i+1]),1.,max(2,int(larg*.021*(1-.72*i/len(P)))),cv2.LINE_AA,3)
            pigment(cv2.GaussianBlur(m2,(0,0),1.5),noir,.95)
    OCF=(.50,.25,.10)
    bete(14,90,420,1180,None,NO,aplati=.96,pois=26,cornes=([(.075,.20),(.02,.06),(-.035,-.10),(.01,-.25),(-.02,-.36)],[(.115,.155),(.085,-.02),(.05,-.17),(.11,-.31),(.085,-.43)]))
    bete(0,1330,330,640,OCF,NO,miroir=True,aplati=.88,crin=(.10,.36)); bete(8,1700,820,520,RO,NO,aplati=.86,crin=(.06,.34),force=.8); bete(4,2110,420,500,JA,NO,aplati=.84,crin=(.07,.30)); bete(0,1160,900,430,NO,NO,miroir=True,aplati=.9,crin=(.10,.36),force=.75)
    bete(31,2560,330,520,RO,NO,miroir=True,aplati=.95); bete(33,2360,820,760,OC,NO,aplati=.94); bete(40,3130,560,330,None,NO,aplati=.92); bete(8,3060,900,430,OCF,NO,aplati=.86,crin=(.06,.34))
    for mx_,my_,sens in ((3330,420,1),(3420,640,-1)): # mains négatives : pigment soufflé autour de la main
        H_=np.zeros((h,l),np.float32); cv2.ellipse(H_,(mx_,my_),(44,52),0,0,360,1.,-1,cv2.LINE_AA)
        for an,lo_ in ((-62*sens,88),(-22,118),(-4,128),(14,120),(34,98)): a_=math.radians(an-90); cv2.line(H_,(mx_,my_),(int(mx_+lo_*math.cos(a_)),int(my_+lo_*math.sin(a_))),1.,24,cv2.LINE_AA)
        d_=np.hypot(np.arange(l)[None]-mx_,(np.arange(h)[:,None]-my_+30)*.9); pigment(np.exp(-(d_/135)**3)*(1-cv2.GaussianBlur(H_,(0,0),4))*1.2,RO,.85)
    np.savez(f,a=a.astype(np.float32),n=n.astype(np.float32)); return a,n
@njit(parallel=True,fastmath=True)
def _torche(o,A,N,x0,y0,e,tx,ty,f,amb):
    h,l,_=o.shape; H,L,_=A.shape
    for j in prange(h):
        for i in range(l):
            x=x0+i*e; y=y0+j*e; a=int(x); b=int(y)
            if a<0 or b<0 or a>=L-1 or b>=H-1: continue
            fx=x-a; fy=y-b; dx=tx-x; dy=ty-y; dz=300.; r2=dx*dx+dy*dy+dz*dz; r=math.sqrt(r2); n0=N[b,a,0]*(1-fx)+N[b,a+1,0]*fx; n1=N[b,a,1]*(1-fx)+N[b,a+1,1]*fx; n2=N[b,a,2]*(1-fx)+N[b,a+1,2]*fx; k=max((n0*dx+n1*dy+n2*dz)/r,0.)*f*1.9e5/(r2+2.5e4)*(1/(1+(r/1150.)**4)); s=max(n2*.9+n0*dx/r*.5,0.)**24*.10*f/(1+r2/2e5)
            for c in range(3): v=(A[b,a,c]*(1-fx)+A[b,a+1,c]*fx)*(1-fy)+(A[b+1,a,c]*(1-fx)+A[b+1,a+1,c]*fx)*fy; o[j,i,c]=v*(k*(1.,.60,.27)[c]+amb*(.5,.6,1.)[c])+s*(1.,.6,.3)[c]
def plan_grotte(**_):
    A,N=_paroi(); P=Particules('braises',60)
    def f(t,d,l=LG,h=HT):
        u=lent(t/d); e=mel(.96,1.14,doux(u))*LG/l; lw=l*e; lh=h*e; x0=mel(20,3600-lw-30,doux(u*.98)); y0=mel(330,420,u)+14*math.sin(t*.9); o=np.zeros((h,l,3),np.float32); tx=x0+lw*(.42+.16*math.sin(t*.45)); ty=y0+lh*(.62+.06*math.sin(t*.8)); fl=(.80+.10*math.sin(t*8.1)+.07*math.sin(t*13.7+1)+.05*math.sin(t*21.3+2)+.04*math.sin(t*3.1))*doux(t/2.6); _torche(o,A,N,float(x0),float(y0),float(e),float(tx+9*math.sin(t*6.3)),float(ty+7*math.sin(t*7.7)),float(fl),.006)
        x=etalonner(np.power(np.clip(o,0,None),1/2.2).astype(np.float32),'cire',1.02,lumiere=.2,vig=.7).copy(); P.sur(x,t,.6*doux((t-1)/2)); return np.clip(x,0,1)
    return f
# ─── la bougie ───
def plan_bougie(eteint=None,bx=.5,**_):
    def f(t,d,l=LG,h=HT):
        q=l/LG; y,x=np.mgrid[0:h,0:l].astype(np.float32); k=1+.05*math.sin(t*6.1)+.035*math.sin(t*9.7+1)+.02*math.sin(t*17); cx=l*bx; by=h*.60; ve=(math.sin(t*1.7)+.5*math.sin(t*2.9+1))*5*q; H=132*q*k; v=(by-y)/H; w=np.clip(v,0,1); ax=cx+ve*w**2; la=(30*q)*np.sqrt(np.clip(w,0,1))*np.clip(1-w,0,1)**.62*1.75; dd=np.abs(x-ax)/np.maximum(la,.5); fl=np.clip(1.25-dd,0,1)**.8*((v>0)&(v<1)); coeur=np.clip(1-dd*1.5,0,1)*np.clip(1-np.abs(v-.36)/.42,0,1)
        al=doux((t-.3)/2.2)*(1 if eteint is None else 1-doux((t-eteint)/.5)); o=np.zeros((h,l,3),np.float32); o+=(fl*1.15)[...,None]*np.array([1.,.56,.16],np.float32)+(coeur*.9)[...,None]*np.array([1.,.86,.55],np.float32); bl=np.exp(-(((x-cx)/(13*q))**2+((y-by+5*q)/(10*q))**2)); o+=bl[...,None]*np.array([.05,.14,.42],np.float32)
        r=np.hypot(x-cx,(y-(by-H*.45)))/(l*.5); ha=.20*np.exp(-(r/.16)**1.3)+.060*np.exp(-(r/.55)**1.5); o+=(ha*k)[...,None]*np.array([1.,.52,.17],np.float32); lw=34*q; cire=((np.abs(x-cx)<lw)&(y>by+15*q)).astype(np.float32); cire=cv2.GaussianBlur(cire,(0,0),1.3*q); gr=np.exp(-(y-by-15*q)/(150*q))*.80+.035; bo=.55+.45*np.sqrt(np.clip(1-((x-cx)/lw)**2,0,1)); o=o*(1-cire[...,None])+(cire*gr*bo)[...,None]*np.array([.98,.66,.34],np.float32); me=(np.abs(x-cx-ve*.06)<2.2*q)&(y>by-12*q)&(y<by+16*q); o[me]=(.10,.05,.03)
        return np.clip(np.power(np.clip(o*al,0,1),1/1.5),0,1).astype(np.float32)
    return f
# ─── la foule (Mai 68) ───
def plan_foule(**_):
    r=np.random.default_rng(68); C=[]
    for c in range(4):
        n=(26,20,15,10)[c]; h0=(120,165,230,330)[c]; im=np.zeros((820,2700),np.float32)
        for i in range(n):
            x=(i+.5+r.uniform(-.28,.28))*2700/n; e=h0*r.uniform(.88,1.14); y=(352,412,498,640)[c]+r.uniform(-.12,.12)*h0; te=e*.26; cv2.ellipse(im,(int(x),int(y)),(int(te*.80),int(te)),r.uniform(-8,8),0,360,1.,-1,cv2.LINE_AA); cv2.fillPoly(im,[_courbe([(x-te*.35,y+te*.8),(x-te*.5,y+te*1.15),(x-e*.52,y+te*1.7),(x-e*.62,y+te*3),(x-e*.66,900),(x+e*.66,900),(x+e*.62,y+te*3),(x+e*.52,y+te*1.7),(x+te*.5,y+te*1.15),(x+te*.35,y+te*.8)]).astype(np.int32)],1.)
            if r.random()<(.34 if c<3 else .2): # bras levé, poing
                s=r.choice([-1,1]); P=_courbe([(x+s*e*.44,y+te*1.9),(x+s*e*.66,y+te*.6),(x+s*e*.60,y-te*1.9)]); cv2.polylines(im,[P.astype(np.int32)],False,1.,int(te*.58),cv2.LINE_AA); cv2.circle(im,(int(P[-1][0]),int(P[-1][1]-te*.1)),int(te*.44),1.,-1,cv2.LINE_AA)
            elif r.random()<.20: # drapeau ou pancarte
                xx=x+e*.5; cv2.line(im,(int(xx),900),(int(xx+e*.1),int(y-e*1.15)),1.,max(3,int(e*.03)),cv2.LINE_AA)
                if r.random()<.5: cv2.rectangle(im,(int(xx-e*.42),int(y-e*1.5)),(int(xx+e*.62),int(y-e*.85)),1.,-1)
                else: cv2.fillPoly(im,[_courbe([(xx+e*.1,y-e*1.15),(xx+e*.45,y-e*1.28),(xx+e*.8,y-e*1.05),(xx+e*1.1,y-e*1.12),(xx+e*1.06,y-e*.62),(xx+e*.76,y-e*.55),(xx+e*.42,y-e*.74),(xx+e*.08,y-e*.6)]).astype(np.int32)],1.)
        C.append(cv2.GaussianBlur(im,(0,0),(1.6,1.2,1.6,5.)[c]))
    from relief import bruit; N=bruit(1024,8); P=Particules('cendres')
    def f(t,d,l=LG,h=HT):
        u=t/d; q=l/LG; y,x=np.mgrid[0:h,0:l].astype(np.float32); g=lambda vx,vy,e,k:cv2.remap(N,((x/q*e+vx*t+k)%1023).astype(np.float32),((y/q*e+vy*t+k*.7)%1023).astype(np.float32),cv2.INTER_LINEAR); fu=.6*g(26,9,.55,0)+.4*g(44,14,1.3,300); r=np.hypot((x/l-.60)*1.5,(y/h-.52)*.9); so=np.exp(-(r/.42)**1.6); o=(np.array([.16,.045,.03],np.float32)+so[...,None]*np.array([1.,.44,.15],np.float32)*1.05)*(.35+.95*fu[...,None])
        for c,(a,z) in enumerate(((.30,.55),(.16,.8),(.07,1.15),(.0,1.9))):
            b=6*math.sin(t*(3.1+c*.3)+c*2)*z; M=np.array([[q,0,(-390-120*z*(u-.5)*2)*q],[0,q,(-16+b)*q]],np.float32); m=cv2.warpAffine(C[c],M,(l,h))[...,None]; o=o*(1-m)+m*(np.array([.30,.10,.05],np.float32)*a*(.5+fu[...,None])+.010); o+=(.10*(fu-.45).clip(0)*(1-.2*c))[...,None]*np.array([1.,.5,.25],np.float32)*so[...,None]
        x_=etalonner(np.power(np.clip(o,0,None),1/2.2).astype(np.float32),'sang',.95,lumiere=.2,vig=.55).copy(); P.sur(x_,t); return np.clip(x_,0,1)
    return f
def plan_noir(**_): return lambda t,d,l=LG,h=HT: np.zeros((h,l,3),np.float32)
TYPES=dict(tableau=plan_tableau,archive=plan_archive,relief=plan_relief,globe=plan_globe,grotte=plan_grotte,bougie=plan_bougie,foule=plan_foule,noir=plan_noir)
# ═══ film 2 : scènes de cinéma muet mises en couleur, cartes historiques ═══
from scene import plan_scene
_z={}
def _lisse(P,n=3):
    P=np.asarray(P,float)
    for _ in range(n): Q=np.roll(P,-1,0); P=np.stack([P*.75+Q*.25,P*.25+Q*.75],1).reshape(-1,2)
    return P
def zone_contours(pts):
    # polygone (lon,lat) → contours lissés, coupés au bord de la mer, en pixels de la carte
    k=json.dumps(pts)
    if k not in _z:
        from carte import px
        T_=np.load(W+'/c_france_t.npy',mmap_mode='r')[::8,::8]; T_=(np.asarray(T_)>127).astype(np.uint8) if T_.max()>1 else (np.asarray(T_)>.5).astype(np.uint8); m=np.zeros_like(T_); q=_lisse([[float(a) for a in px('france',x,y)] for x,y in pts],2)/8; cv2.fillPoly(m,[np.round(q*16).astype(np.int32)],1,cv2.LINE_8,4); m&=T_; m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); g=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.6); K,_=cv2.findContours((g>.5).astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); K=[c for c in K if len(c)>24]
        R=[]
        for c in K:
            p=c[:,0,:].astype(np.float64); n=len(p); w=np.hanning(9); w/=w.sum(); p=np.stack([np.convolve(np.r_[p[-4:,i],p[:,i],p[:4,i]],w,'valid') for i in (0,1)],1)[::2]; R.append((p*8).astype(np.float32))
        _z[k]=R
    return _z[k]
def dessin_zone(x,R,e,z,t,q):
    _,pts,a,b,co,fo=z[:6]; al=dans(t,a,b,1.3,.9); h,l=x.shape[:2]
    if al<=0: return
    Q=[]
    for p in zone_contours(pts):
        P,ok=projeter_px(R,p,e); P=P[ok]
        if len(P)>3: Q.append(np.round(np.clip(P,-3000,5000)*16).astype(np.int32))
    if not Q: return
    M=np.zeros((h,l),np.float32); cv2.fillPoly(M,Q,1.,cv2.LINE_AA,4); tr=np.zeros((h,l),np.float32); cv2.polylines(tr,Q,True,1.,max(1,round(2.4*q)),cv2.LINE_AA,4); c=np.array(co,np.float32)
    d=cv2.resize(cv2.GaussianBlur(cv2.resize(M,(l//4,h//4),interpolation=cv2.INTER_AREA),(0,0),11*q),(l,h)); bord=np.clip(M*(1.25-d),0,1); v=doux((t-a)/1.6)
    G=x@np.array([.3,.59,.11],np.float32); x[:]=x*(1-(.45*al*fo*M)[...,None])+(al*fo*M*(.10+.62*G))[...,None]*c*.95+(al*fo*bord*.16)[...,None]*c; lumineux(x,tr*al*v,co,.55*fo,(2.5*q,13*q))
def dessin_trajet(x,R,e,z,t,q):
    # chemin lumineux qui avance, avec sa tête ; points (lon,lat)
    from carte import px
    _,pts,a,b,fin,co=z[:6]
    if t<a or t>fin: return
    k='T'+json.dumps(pts)
    if k not in _z:
        p=np.array([[float(v) for v in px('france',u,w)] for u,w in pts]); n=len(p); o=[]
        for i in range(n-1):
            p0,p1,p2,p3=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,n-1)]; w=np.linspace(0,1,40,endpoint=False)[:,None]; o.append(.5*(2*p1+(p2-p0)*w+(2*p0-5*p1+4*p2-p3)*w*w+(3*p1-p0-3*p2+p3)*w**3))
        o=np.concatenate(o+[p[-1:]]); s=np.r_[0,np.cumsum(np.hypot(*np.diff(o,axis=0).T))]; u=np.linspace(0,s[-1],400); _z[k]=np.stack([np.interp(u,s,o[:,i]) for i in (0,1)],1).astype(np.float32)
    h,l=x.shape[:2]; P,ok=projeter_px(R,_z[k],e); al=1-doux((t-fin+.8)/.8); v=doux((t-a)/(b-a)); M=np.zeros((h,l),np.float32); m=ligne(M,P,ok,max(2,round(3.4*q)),max(v,.006)); lumineux(x,M*al,co,.95,(3*q,15*q))
    if m is not None: _taches(x,np.array([m[0]],np.float32),np.array([m[1]],np.float32),np.array([(8+1.5*math.sin(t*8))*q],np.float32),np.array([1.15*al],np.float32),np.array([[1.,.93,.78]],np.float32))
def dessin_lueur(x,R,e,z,t,q):
    # ville en feu / foyer : ('lueur',lon,lat,t0,t1,taille,couleur)
    _,lo,la,a,b,ta,co=z; X,Y,Z=R.ecran(lo,la); al=dans(t,a,b,.5,.9)
    if Z>0 and al>0: fl=1+.18*math.sin(t*11)+.12*math.sin(t*23+1); _taches(x,np.array([X*e,X*e],np.float32),np.array([Y*e,Y*e],np.float32),np.array([ta*q,ta*3.4*q],np.float32),np.array([1.1*al*fl,.42*al*fl],np.float32),np.tile(np.array(co,np.float32),(2,1)))
TYPES['scene']=plan_scene
