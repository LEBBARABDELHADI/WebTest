# Caméra libre au-dessus d'un relief : lancer de rayons sur le champ de hauteurs, satellite, soleil rasant, ombres, mer, brume, nuages,
# fleuves et frontières lumineux, lumières des villes. Une image = quelques dixièmes de seconde (numba, tous les cœurs).
import numpy as np, math, os, cv2
from numba import njit, prange
W=os.path.dirname(os.path.abspath(__file__))
from carte import px, metres

@njit(fastmath=True)
def bil(A,x,y):
    h,l=A.shape; x=min(max(x,0.),l-1.001); y=min(max(y,0.),h-1.001); i=int(x); j=int(y); fx=x-i; fy=y-j
    return (A[j,i]*(1-fx)+A[j,i+1]*fx)*(1-fy)+(A[j+1,i]*(1-fx)+A[j+1,i+1]*fx)*fy
@njit(fastmath=True)
def bil3(A,x,y,o):
    h,l,_=A.shape; x=min(max(x,0.),l-1.001); y=min(max(y,0.),h-1.001); i=int(x); j=int(y); fx=x-i; fy=y-j
    a=(1-fx)*(1-fy); b=fx*(1-fy); c=(1-fx)*fy; d=fx*fy
    for k in range(3): o[k]=A[j,i,k]*a+A[j,i+1,k]*b+A[j+1,i,k]*c+A[j+1,i+1,k]*d
@njit(parallel=True,fastmath=True)
def ombres(H,sx,sy,sz,pas,n):
    # lumière reçue (0 à 1) : on remonte vers le soleil ; pénombre douce
    h,l=H.shape; O=np.ones((h,l),np.float32)
    for j in prange(h):
        for i in range(l):
            z=H[j,i]+.02; v=1.; t=pas
            for k in range(n):
                x=i+sx*t; y=j+sy*t
                if x<0 or y<0 or x>=l-1 or y>=h-1: break
                e=(z+sz*t-bil(H,x,y))/(.06*t+.05)
                if e<v: v=e
                if v<-1: break
                t*=1.12; t+=pas*.3
            v=min(max((v+1)*.5,0.),1.); O[j,i]=v*v*(3-2*v)
    return O
@njit(fastmath=True)
def vent(N,fx,fy):
    nn=N.shape[0]; i=int(math.floor(fx)); j=int(math.floor(fy)); a=fx-i; d=fy-j
    return (N[j%nn,i%nn]*(1-a)+N[j%nn,(i+1)%nn]*a)*(1-d)+(N[(j+1)%nn,i%nn]*(1-a)+N[(j+1)%nn,(i+1)%nn]*a)*d
def mips(A,n=5):
    R=[A]
    for _ in range(n-1): A=cv2.resize(A,(A.shape[1]//2,A.shape[0]//2),interpolation=cv2.INTER_AREA); R.append(A)
    return R
@njit(parallel=True,fastmath=True)
def rendu(out,prof,H0,H1,H2,H3,C0,C1,C2,C3,E0,E2,hmax,cam,base,foc,soleil,brume,ciel1,ciel2,coulsoleil,nuages,pn,zn,temps,mer,prec,F,fx0,fy0,fs,marge,M1,M2):
    h,l,_=out.shape; Hh,Hl=H0.shape; Fh,Fl,_=F.shape
    for j in prange(h):
        c=np.zeros(3,np.float32); e=np.zeros(3,np.float32); w4=np.zeros(4,np.float32)
        for i in range(l):
            u=(i-l*.5)/foc; v=(h*.5-j)/foc
            dx=base[0,0]+u*base[1,0]+v*base[2,0]; dy=base[0,1]+u*base[1,1]+v*base[2,1]; dz=base[0,2]+u*base[1,2]+v*base[2,2]
            n=math.sqrt(dx*dx+dy*dy+dz*dz); dx/=n; dy/=n; dz/=n
            # ciel
            g=min(max(dz*4.5,0.),1.)**.7; sd=max(dx*soleil[0]+dy*soleil[1]+dz*soleil[2],0.); halo=.55*sd**24+.22*sd**5+(1.6 if sd>.99985 else 0.)
            r0=ciel1[0]*(1-g)+ciel2[0]*g+coulsoleil[0]*halo; r1=ciel1[1]*(1-g)+ciel2[1]*g+coulsoleil[1]*halo; r2=ciel1[2]*(1-g)+ciel2[2]*g+coulsoleil[2]*halo
            T=1e9; touche=False
            if dz<-1e-5 or cam[2]<hmax:
                t=max((hmax-cam[2])/dz,0.) if dz<0 and cam[2]>hmax else 0.
                tp=t; fin=cam[2]/-dz+1. if dz<0 else 9000.
                fin=min(fin,60000.)
                while t<fin:
                    x=cam[0]+dx*t; y=cam[1]+dy*t; z=cam[2]+dz*t
                    lod=t/foc*prec
                    # au-dessus du plus haut point du pavé (64 puis 16 cases) : on saute d'un coup jusqu'à sa sortie
                    if x>0 and y>0 and x<Hl-1 and y<Hh-1:
                        pv=64; m=M2[int(y)>>6,int(x)>>6]
                        if z<=m+.01: pv=16; m=M1[int(y)>>4,int(x)>>4]
                        if z>m+.01:
                            sx=((int(x)//pv+1)*pv-x)/dx if dx>1e-9 else ((int(x)//pv)*pv-x)/dx if dx<-1e-9 else 1e9
                            sy=((int(y)//pv+1)*pv-y)/dy if dy>1e-9 else ((int(y)//pv)*pv-y)/dy if dy<-1e-9 else 1e9
                            s_=min(sx,sy)+.01
                            if dz<0: s_=min(s_,(z-m)/-dz)
                            if s_>.25+lod*.55: t+=s_; tp=t; continue
                    hh=bil(H0,x,y) if lod<1.5 else (bil(H1,x*.5-.25,y*.5-.25) if lod<3 else (bil(H2,x*.25-.375,y*.25-.375) if lod<6 else bil(H3,x*.125-.4375,y*.125-.4375)))
                    ec=z-hh
                    if ec<=0: touche=True; break
                    tp=t; t+=max(ec*.55,.25+lod*.55)
                    if z>hmax and dz>=0: break
                if touche:
                    a=tp; b=t
                    for k in range(7):
                        m=(a+b)*.5; x=cam[0]+dx*m; y=cam[1]+dy*m; z=cam[2]+dz*m
                        hh=bil(H0,x,y) if lod<1.5 else (bil(H1,x*.5-.25,y*.5-.25) if lod<3 else bil(H2,x*.25-.375,y*.25-.375))
                        if z-hh<=0: b=m
                        else: a=m
                    T=b
                elif dz<0: T=cam[2]/-dz; touche=True
            if touche and T<59999:
                x=cam[0]+dx*T; y=cam[1]+dy*T; L=max(math.log2(max(T/foc*prec*1.15,1e-3)),0.)
                if L<1: bil3(C0,x,y,c); bil3(C1,x*.5-.25,y*.5-.25,e); f=L
                elif L<2: bil3(C1,x*.5-.25,y*.5-.25,c); bil3(C2,x*.25-.375,y*.25-.375,e); f=L-1
                else: bil3(C2,x*.25-.375,y*.25-.375,c); bil3(C3,x*.125-.4375,y*.125-.4375,e); f=min(L-2,1.)
                for k in range(3): c[k]=c[k]*(1-f)+e[k]*f
                hh=bil(H0,x,y); eau=mer and hh<=.0005; bo=min(min(x,Hl-1-x),min(y,Hh-1-y))
                if Fh>9 and bo<marge: # hors de la carte fine : image satellite de l'Europe
                    X=min(max((x-fx0)/fs-.5,0.),Fl-1.01); Y=min(max((y-fy0)/fs-.5,0.),Fh-1.01); i0=int(X); j0=int(Y); ax=X-i0; ay=Y-j0
                    for k in range(4): w4[k]=(F[j0,i0,k]*(1-ax)+F[j0,i0+1,k]*ax)*(1-ay)+(F[j0+1,i0,k]*(1-ax)+F[j0+1,i0+1,k]*ax)*ay
                    q=min(max(bo/marge,0.),1.); q=q*q*(3-2*q)
                    for k in range(3): c[k]=c[k]*q+w4[k]*(1-q)
                    if bo<marge*.5: eau=w4[3]>.5
                if eau:
                    # la mer : reflet du soleil sur des vagues
                    # houle irrégulière (bruit) : des vagues régulières dessinaient un motif vu de haut
                    va=.6*vent(nuages,x*16.3+temps*9,y*16.3-temps*5)+.4*vent(nuages,y*41.9-temps*14,x*41.9+temps*8); vb=.6*vent(nuages,y*15.7+temps*7+90,x*15.7+temps*6)+.4*vent(nuages,x*43.1+temps*12+33,y*43.1-temps*9)
                    nx=(va-.5)*.06; ny=(vb-.5)*.06
                    hx=soleil[0]-dx+nx*2; hy=soleil[1]-dy+ny*2; hz=soleil[2]-dz; q=math.sqrt(hx*hx+hy*hy+hz*hz); s=max(hz/q,0.)**55*.34*(.6+.8*va)
                    fr=.02+.38*(1-min(-dz,1.))**5
                    for k in range(3): c[k]=c[k]*(1-fr)+ciel1[k]*fr+coulsoleil[k]*s*.9
                if pn>0:
                    ox=x+soleil[0]/max(soleil[2],.2)*zn; oy=y+soleil[1]/max(soleil[2],.2)*zn
                    nn=nuages.shape[0]; m=.72*vent(nuages,ox*.8+temps*4,oy*.8+temps*2.4)+.28*vent(nuages,(ox*.8+temps*4)*3.7+110,(oy*.8+temps*2.4)*3.7+45); m=min(max((m-1+pn)*3.2-.2,0.),1.)
                    for k in range(3): c[k]*=1-.5*m
                # lumières ajoutées (fleuves, frontières, villes)
                if E0.shape[0]<9: e[0]=0.; e[1]=0.; e[2]=0.
                else: bil3(E0 if L<1.3 else E2,x if L<1.3 else x*.25-.375,y if L<1.3 else y*.25-.375,e)
                b=1-math.exp(-(T*brume)**1.5*(1-.5*min(-dz*1.3,1.)))
                r0=(c[0])*(1-b)+r0*b+e[0]*(1-b*.5); r1=(c[1])*(1-b)+r1*b+e[1]*(1-b*.5); r2=(c[2])*(1-b)+r2*b+e[2]*(1-b*.5)
            if pn>0 and (dz<0)==(cam[2]>zn) and abs(dz)>1e-4:
                nn=nuages.shape[0]; A=0.; S0=0.; S1=0.; S2=0.; tm=0.
                for q in range(7):
                    zc=zn*(1-.05*q) if cam[2]>zn else zn*(.7+.05*q); t=(zc-cam[2])/dz
                    if t<=0 or t>=T or t>6000: continue
                    x=cam[0]+dx*t; y=cam[1]+dy*t; fx=x*.8+temps*4; fy=y*.8+temps*2.4; h0=1-q/7. if cam[2]>zn else q/7.
                    m=.72*vent(nuages,fx,fy)+.28*vent(nuages,fx*3.7+110,fy*3.7+45); m=min(max((m-1+pn)*3.2-h0*.55,0.),1.)
                    if m<=.003: continue
                    s=.72*vent(nuages,fx+soleil[0]*7,fy+soleil[1]*7)+.28*vent(nuages,(fx+soleil[0]*7)*3.7+110,(fy+soleil[1]*7)*3.7+45); s=min(max((s-1+pn)*3.2-h0*.55,0.),1.)
                    lum=min(max(.55+.75*(1-s)*h0+.5*(m-s),.25),1.5); a=(1-math.exp(-m*.75))*min(t/25.,1.)*min((T-t)*abs(dz)/(zn*.09),1.)*(1-A); b=1-math.exp(-t*brume*.55)
                    S0+=a*((lum*coulsoleil[0]*.95+.10)*(1-b)+ciel1[0]*b); S1+=a*((lum*coulsoleil[1]*.95+.13)*(1-b)+ciel1[1]*b); S2+=a*((lum*coulsoleil[2]*.95+.20)*(1-b)+ciel1[2]*b); A+=a
                    if A>.97: break
                r0=r0*(1-A)+S0; r1=r1*(1-A)+S1; r2=r2*(1-A)+S2
            out[j,i,0]=r0; out[j,i,1]=r1; out[j,i,2]=r2; prof[j,i]=T

def bruit(n=1024,graine=3):
    # nuages : bruit fractal qui se répète sans couture
    r=np.random.default_rng(graine); A=np.zeros((n,n),np.float32); a=1.
    for k in range(7):
        m=4*2**k
        if m>n: break
        b=r.random((m,m)).astype(np.float32); b=np.pad(b,2,mode='wrap'); q=cv2.resize(b,((m+4)*n//m,(m+4)*n//m),interpolation=cv2.INTER_CUBIC); d=2*n//m; A+=a*q[d:d+n,d:d+n]; a*=.56
    A-=A.min(); A/=A.max(); return np.clip((A-.5)*1.5+.5,0,1).astype(np.float32)

def mer_couleur(km):
    # clair près des côtes, profond au large (même loi pour la carte fine et pour l'Europe)
    a=np.exp(-km/16)[...,None]; b=np.exp(-km/95)[...,None]; return (np.array([.008,.032,.062],np.float32)+b*np.array([.008,.050,.080],np.float32)+a*np.array([.020,.085,.085],np.float32)).astype(np.float32)
class Relief:
    def __init__(s,nom='france',exa=2.4,soleil=(-.62,.28,.42),jour=1.,sature=1.15,cache=True):
        s.nom=nom; cle=f"{W}/cache_{nom}_{'_'.join(str(round(v,2)) for v in (*soleil,sature,exa))}"; D=np.load(f'{W}/c_{nom}_d.npy')
        if os.path.exists(cle+'_C.npy'):
            s.m=metres(nom,46.5 if nom=='france' else 45.85); s.exa=exa; so=np.array(soleil,float); so/=np.linalg.norm(so); s.soleil=so.astype(np.float32); s.mer=nom=='france'; s.C=np.load(cle+'_C.npy').astype(np.float32); s.H=np.load(cle+'_H.npy'); s.hmax=float(s.H.max())+.05; s.D=D; s.nuages=bruit(); s.MH=mips(s.H,4); s.E=np.zeros((8,8,3),np.float32); s.preparer(); s.apron(); return
        S=np.load(f'{W}/c_{nom}_s.npy').astype(np.float32)/255
        s.m=metres(nom,46.5 if nom=='france' else 45.85); s.exa=exa; H=np.maximum(D,0)*exa/s.m; s.hmax=float(H.max())+.05
        so=np.array(soleil,float); so/=np.linalg.norm(so); s.soleil=so.astype(np.float32)
        H=H.astype(np.float32); gx=cv2.Sobel(H,cv2.CV_32F,1,0,scale=1/8); gy=cv2.Sobel(H,cv2.CV_32F,0,1,scale=1/8); nz=1/np.sqrt(gx*gx+gy*gy+1); lam=np.clip((-gx*so[0]-gy*so[1]+so[2])*nz,0,None)/so[2]
        s.mer=nom=='france'
        O=ombres(H,so[0]/so[2]*1.,so[1]/so[2]*1.,1.,.8,44)
        occ=np.clip(1+.55*(H-cv2.GaussianBlur(H,(0,0),9))/(.35*s.hmax/5+.15),.55,1.25)
        lum=((.20*occ+.86*np.clip(lam,0,1.9)*O)*np.clip(occ,.7,1.15))[...,None]
        S=np.clip(S,0,1)**1.8; g=S.mean(2,keepdims=True); S=np.clip(g+(S-g)*sature,0,1)*2.3*np.array([1.12,.93,.80],np.float32)
        S=np.where(S>.55,.55+.5*np.tanh((S-.55)/.5),S)
        chaud=np.array([1.06,1.,.9],np.float32)
        C=S*lum*(chaud*O[...,None]+np.array([.86,.95,1.16],np.float32)*(1-O[...,None]))
        if s.mer:
            T=cv2.GaussianBlur(np.load(f'{W}/c_france_t.npy').astype(np.float32)/255,(0,0),1.); H[T<.5]=0; p=np.clip(-D/2600,0,1)[...,None]; q=np.clip(-D/120,0,1)[...,None]
            dk=cv2.resize(cv2.distanceTransform((cv2.resize(T,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA)<.5).astype(np.uint8),cv2.DIST_L2,5),(T.shape[1],T.shape[0]))*4*s.m/1000; eau=mer_couleur(dk); C=C*T[...,None]+eau*(1-T[...,None]); s.terre=T
        s.C=C.astype(np.float32); s.H=H; s.D=D; s.nuages=bruit(); s.MH=mips(H,4); s.jour=jour
        s.E=np.zeros((8,8,3),np.float32); s.preparer(); np.save(cle+'_C.npy',s.C.astype(np.float16)); np.save(cle+'_H.npy',s.H); s.apron()
    def apron(s):
        # au-delà de la carte fine : la hauteur s'éteint aux bords, la couleur vient d'une image plus large
        h,l=s.H.shape; m=300 if s.nom=='france' else 420; d=lambda n:np.clip(np.minimum(np.arange(n),n-1-np.arange(n))/m,0,1)
        e=np.minimum(d(h)[:,None],d(l)[None]).astype(np.float32); e=e*e*(3-2*e); s.H=s.H*e; s.MH=mips(s.H,4); s.marge=float(m)
        if s.nom=='france':
            B=np.load(W+'/g_jour_eu.npy')[...,::-1]; s.fs=8.; s.fx0=float(px('france',-26.5,46)[0]); s.fy0=float(px('france',0,62.5)[1]); X=int((px('france',35.5,46)[0]-s.fx0)/8); Y=int((px('france',0,32.)[1]-s.fy0)/8)
            lo=-26.5+(np.arange(X)+.5)*8/(px('france',1.,46)[0]-px('france',0.,46)[0]); v=np.linspace(31.9,62.6,1500); la=np.interp(s.fy0+(np.arange(Y)+.5)*8,px('france',0,v)[1][::-1],v[::-1]); p=.0087890625
            I=cv2.remap(B,np.tile(((lo+27)/p-.5).astype(np.float32),(Y,1)),np.tile(((63-la)/p-.5).astype(np.float32)[:,None],(1,X)),cv2.INTER_LINEAR).astype(np.float32)/255
            eau=np.clip((I[...,2]-np.maximum(I[...,0],I[...,1]*.96)-.015)*22,0,1)*np.clip((.34-I[...,0])*9,0,1); eau=s.cotes(X,Y); c=I**1.8; g=c.mean(2,keepdims=True); c=np.clip(g+(c-g)*.95,0,1)*2.0*np.array([1.10,.95,.80],np.float32); c=np.where(c>.55,.55+.5*np.tanh((c-.55)/.5),c)
            dk=cv2.distanceTransform((eau>.5).astype(np.uint8),cv2.DIST_L2,5)*8*s.m/1000
            # accord des terres avec la carte fine, sur la partie commune
            m8=cv2.resize(s.MC[3],(s.H.shape[1]//8,s.H.shape[0]//8),interpolation=cv2.INTER_AREA); i0=int(round(-s.fx0/8)); j0=int(round(-s.fy0/8)); z=np.s_[j0:j0+m8.shape[0],i0:i0+m8.shape[1]]; w=(eau[z]<.05)&(cv2.resize(s.terre,(m8.shape[1],m8.shape[0]),interpolation=cv2.INTER_AREA)>.98) if hasattr(s,'terre') else eau[z]<.02; c=c*(m8[w].mean(0)/c[z][w].mean(0)); c=c*.82+.18*c.mean(2,keepdims=True)
            s.F=np.dstack([c*(1-eau[...,None])+mer_couleur(dk)*eau[...,None],eau]).astype(np.float32)
            # accord des tons avec la carte fine (moyenne des terres aux bords)
        else:
            g=sorted(f for f in os.listdir(W) if f.startswith('cache_france') and f.endswith('_C.npy')); C=np.load(f'{W}/{g[0]}',mmap_mode='r'); k=8; n=2**3; x0,y0=px('france',5.4,46.6); x1,y1=px('france',8.4,45.1); x0,y0,x1,y1=int(x0),int(y0),int(x1),int(y1); c=np.array(C[y0:y1,x0:x1]).astype(np.float32); q=px('montblanc',5.4,46.6); s.fs=8.; s.fx0=float(px('montblanc',5.4,46.)[0]); s.fy0=float(q[1]); s.F=np.dstack([c,np.zeros(c.shape[:2],np.float32)]).astype(np.float32)
    def paves(s):
        # plus haut point de chaque pavé, voisinage de 16 cases compris (les niveaux grossiers débordent)
        if getattr(s,'_pv',None) is None or s._pv[0] is not s.H:
            D=cv2.dilate(s.H,np.ones((33,33),np.uint8)); R=[]
            for p in (16,64): h,l=s.H.shape; A=np.pad(D,((0,-h%p),(0,-l%p)),constant_values=0); R.append(A.reshape(A.shape[0]//p,p,A.shape[1]//p,p).max((1,3)).astype(np.float32))
            s._pv=(s.H,*R)
        return s._pv[1:]
    def cotes(s,X,Y):
        # mer = tout ce qui n'est pas un pays (tracé Natural Earth au 1:10 000 000) ; l'image satellite seule confond mers sombres et terres
        import shapefile; f=4; M=np.zeros((Y*f,X*f),np.uint8)
        for q in shapefile.Reader(f'{W}/ne/ne_10m_admin_0_countries').shapes():
            b=q.bbox
            if b[2]<-27 or b[0]>36 or b[3]<31 or b[1]>63.5: continue
            P=np.array(q.points); k=[*q.parts,len(P)]
            for i,j in zip(k[:-1],k[1:]):
                v=P[i:j]
                if v[:,0].max()<-27 or v[:,0].min()>36 or v[:,1].max()<31 or v[:,1].min()>63.5: continue
                x,y=px('france',v[:,0],np.clip(v[:,1],25,72))
                cv2.fillPoly(M,[np.round(np.stack([(x-s.fx0)/8*f,(y-s.fy0)/8*f],1)*16).astype(np.int32)],255,cv2.LINE_8,4)
        return 1-cv2.resize(M,(X,Y),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    def preparer(s): s.MC=mips(s.C,4); s.ME=mips(s.E,3) if s.E.shape[0]>9 else [s.E]*3
    def point(s,lon,lat,alt=0.):
        x,y=px(s.nom,lon,lat); return np.array([float(x),float(y),alt*1000/s.m])
    def sol(s,lon,lat): x,y=px(s.nom,lon,lat); return float(s.H[int(np.clip(y,0,s.H.shape[0]-1)),int(np.clip(x,0,s.H.shape[1]-1))])
    def image(s,oeil,cible,l=1920,h=804,fov=38,t=0.,brume=.00035,nuages=0.,zn=14.,ciel1=(.62,.70,.80),ciel2=(.16,.32,.56),soleilc=(1.,.82,.58),C=None):
        # oeil, cible : (lon, lat, altitude km)
        a=s.point(*oeil); b=s.point(*cible); f=b-a; f/=np.linalg.norm(f); r=np.cross(f,[0,0,1.]); r=np.array([-r[0],-r[1],0.]) if False else r; r/=np.linalg.norm(r); 
        # repère image : x vers l'est, y vers le sud (indirect) → la droite est l'opposé du produit vectoriel habituel
        r=-r; u=np.cross(r,f); u=-u if u[2]<0 else u
        B=np.array([f,r,u],np.float32); foc=(l/2)/math.tan(math.radians(fov)/2)
        out=np.zeros((h,l,3),np.float32); prof=np.zeros((h,l),np.float32); M=s.MC
        rendu(out,prof,s.MH[0],s.MH[1],s.MH[2],s.MH[3],M[0],M[1],M[2],M[3],s.ME[0],s.ME[2],s.hmax,a.astype(np.float32),B,float(foc),s.soleil,float(brume),np.array(ciel1,np.float32),np.array(ciel2,np.float32),np.array(soleilc,np.float32),s.nuages,float(nuages),float(zn),float(t),s.mer,1.,s.F,s.fx0,s.fy0,s.fs,s.marge,*s.paves())
        s.vue=(a,B,foc,l,h); s.prof=prof; return out
    def ecran(s,lon,lat,alt=None):
        a,B,foc,l,h=s.vue; p=s.point(lon,lat); p[2]=s.sol(lon,lat) if alt is None else alt*1000/s.m; d=p-a; z=d@B[0]; return (l/2+foc*(d@B[1])/z, h/2-foc*(d@B[2])/z, z)
def ton(x,expo=1.,chaleur=0.,contraste=1.25,noir=.012):
    # courbe de cinéma (filmique), contraste autour du gris moyen, puis gamma
    x=np.maximum(x*expo,0)*np.array([1+chaleur,1,1-chaleur],np.float32); x=.18*(x/.18)**contraste; x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return np.clip((np.clip(x,0,1)**(1/2.05)-noir)/(1-noir),0,1)
