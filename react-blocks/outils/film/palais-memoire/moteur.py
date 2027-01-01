# Moteur du film : chaque plan = une fonction du temps → image (float32, 0 à 1, écran). Étalonnage, particules, halo, vignette.
import numpy as np, cv2, math, os, subprocess, json
from numba import njit, prange
W=os.path.dirname(os.path.abspath(__file__)); LG,HT,IPS=1920,804,24
def doux(u): u=min(max(u,0.),1.); return u*u*(3-2*u)
def lent(u): u=min(max(u,0.),1.); return .55*u+.45*doux(u)      # mouvement de caméra : départ et arrivée à peine amortis
def mel(a,b,u): return a+(b-a)*u
@njit(parallel=True,fastmath=True)
def _taches(A,X,Y,R,I,C):
    h,l,_=A.shape
    for k in range(X.shape[0]):
        r=R[k]; x0=max(int(X[k]-3*r),0); x1=min(int(X[k]+3*r)+2,l); y0=max(int(Y[k]-3*r),0); y1=min(int(Y[k]+3*r)+2,h); q=-.5/(r*r*.7)
        for j in range(y0,y1):
            for i in range(x0,x1):
                v=I[k]*math.exp(((i-X[k])**2+(j-Y[k])**2)*q)
                for c in range(3): A[j,i,c]+=v*C[k,c]
class Particules:
    # poussière dorée, braises qui montent, neige, cendres ; trois profondeurs
    def __init__(s,genre,n=None,g=1):
        r=np.random.default_rng(g); s.g=genre; n=n or dict(poussiere=150,braises=170,neige=420,cendres=150)[genre]; s.x=r.random(n); s.y=r.random(n); s.z=r.random(n)**1.6; s.p=r.random(n)*6.28; s.v=.6+.8*r.random(n); s.n=n
    def sur(s,A,t,force=1.):
        h,l,_=A.shape; z=.35+1.5*s.z
        if s.g=='poussiere': vx,vy=.006,-.004; osc=.012; r=.7+1.9*s.z**2*1.6; i=.05+.16*(1-s.z); c=(1.,.82,.55)
        elif s.g=='braises': vx,vy=.03,-.10; osc=.02; r=.8+1.3*s.z; i=.35+.5*(1-s.z); c=(1.,.42,.10)
        elif s.g=='neige': vx,vy=-.05,.085; osc=.012; r=.8+2.6*s.z**2; i=.20+.22*(1-s.z); c=(.9,.95,1.)
        else: vx,vy=.02,.03; osc=.015; r=1.+2.*s.z**2; i=.05+.09*(1-s.z); c=(.75,.75,.8)
        x=((s.x+vx*z*s.v*t+osc*np.sin(t*.9*s.v+s.p))%1.1-.05)*l; y=((s.y+vy*z*s.v*t+osc*.6*np.cos(t*.7*s.v+s.p*2))%1.1-.05)*h
        sc=.55+.45*np.sin(t*(2.2 if s.g!='braises' else 7)*s.v+s.p*3); _taches(A,x.astype(np.float32),y.astype(np.float32),(r*l/1920*1.5).astype(np.float32),(i*sc*force).astype(np.float32),np.tile(np.array(c,np.float32),(s.n,1)))
_v={}
def vignette(h,l,f=.42):
    if (h,l,f) not in _v:
        y,x=np.mgrid[0:h,0:l].astype(np.float32); d=((x/l-.5)*2)**2*.62+((y/h-.5)*2)**2*.5; _v[(h,l,f)]=(1-f*np.clip(d,0,1.3)**1.25)[...,None]
    return _v[(h,l,f)]
# étalonnages : (gain r,v,b ; teinte des ombres ; saturation ; contraste ; exposition)
LOOKS=dict(
 palais=((1.02,1.,.97),(.002,.005,.014),.90,1.12,1.),
 palais_r=((1.06,.975,.92),(.006,.003,.008),.92,1.16,.98),
 palais_f=((.92,.99,1.07),(.0,.006,.020),.76,1.15,1.),
 palais_n=((1.,1.,1.),(.0,.004,.014),.84,1.12,1.),
 neutre=((1.,1.,1.),(.0,.0,.0),1.,1.06,1.),
 terre=((1.03,1.,.965),(.0,.007,.020),.74,1.10,1.),
 alpes=((1.02,1.,1.),(.0,.008,.024),.80,1.10,1.),
 villes=((1.,1.,1.),(.0,.004,.016),1.,1.05,1.),
 dore=((1.035,1.0,.93),(.002,.006,.018),.93,1.14,.97),
 froid=((.90,.99,1.10),(.0,.008,.024),.78,1.12,.95),
 nuit=((.80,.94,1.16),(.0,.006,.026),.62,1.15,.80),
 sang=((1.09,.965,.86),(.010,.003,.004),.92,1.24,.93),
 cire=((1.06,.985,.85),(.008,.004,.006),.88,1.17,.94),
 gravure=((1.04,.94,.80),(.008,.004,.004),.55,1.75,.84),
 nb=((1.02,1.0,.95),(.004,.006,.012),.0,1.16,1.),
 nbchaud=((1.07,1.0,.86),(.012,.008,.004),.0,1.14,1.02),
 film=((1.03,1.,.95),(.004,.006,.014),1.0,1.12,1.04),
 flamme=((1.14,.96,.78),(.012,.004,.002),.95,1.20,.98),
 nuitbleue=((.72,.90,1.20),(.002,.008,.028),.60,1.14,.86),
 nbfroid=((.93,1.0,1.08),(.0,.006,.018),.0,1.22,.92))
@njit(fastmath=True,cache=True)
def _teinter(x,b,kx,kb,s,T,pas,o,V,R):
    # fin de l'étalonnage en une passe : halo, saturation, courbe (table), ombres, vignette
    h,l,_=x.shape; n=T.shape[0]-2; c=np.zeros(3,np.float32)
    for j in range(h):
        for i in range(l):
            for k in range(3): c[k]=x[j,i,k]*kx+b[j,i,k]*kb
            y=.30*c[0]+.59*c[1]+.11*c[2]; w=V[j,i,0]
            for k in range(3):
                v=max(y+(c[k]-y)*s,0.)*pas; m=min(int(v),n); f=min(v-m,1.); v=T[m,k]*(1-f)+T[m+1,k]*f; v=(v*(1-o[k])+o[k])*w; R[j,i,k]=min(max(v,0.),1.)
_T={}
def _courbe(look,c,g):
    if look not in _T:
        v=np.linspace(0,3,12289)[:,None]; y=.42*np.power(v/.42,c)*np.array(g); _T[look]=np.where(y>.8,.8+.2*np.tanh((y-.8)/.2),y).astype(np.float32)
    return _T[look]
def etalonner(x,look='neutre',expo=1.,lumiere=.10,vig=.42):
    # x : écran 0–1 (gamma). Halo des hautes lumières, contraste en S, teintes, vignette
    h,l,_=x.shape; g,o,s,c,e=LOOKS[look]; x=np.ascontiguousarray(x,dtype=np.float32)*np.float32(e*expo)
    p=cv2.resize(x,(l//4,h//4),interpolation=cv2.INTER_AREA); b=cv2.GaussianBlur(np.clip(p-.52,0,None),(0,0),l/110); b2=cv2.GaussianBlur(p,(0,0),l/60); b=cv2.resize(b*1.6+b2*.10,(l,h),interpolation=cv2.INTER_LINEAR)
    R=np.empty((h,l,3),np.float32); _teinter(x,b.astype(np.float32),1-.10*lumiere*3,lumiere*3,float(s),_courbe(look,c,g),4096.,np.array(o,np.float32),vignette(h,l,vig).astype(np.float32),R); return R
# ─── tableaux ───
ROGNE=dict(michel_a=(.045,.05,.955,.90),michel_b=(.045,.05,.955,.90),avignon_a=(.05,.045,.945,.93),avignon_b=(.055,.05,.945,.93),glaces=(.055,.05,.945,.94),versailles=(.055,.05,.94,.91),latone=(.055,.05,.95,.93),neptune=(.055,.06,.945,.91),chambord=(.04,.045,.96,.94),notredame=(.05,.055,.94,.93),ponts=(.055,.05,.945,.93),expo=(.05,.05,.95,.93),champs1944=(.055,.07,.925,.93),chamonix=(.05,.05,.95,.94),merdeglace=(.06,.06,.94,.91),bastille=(.05,.06,.95,.86),reims_lepere=(.06,.05,.93,.93),raffet=(.06,.07,.94,.80),mort_louis16=(.07,.15,.93,.76),jeanne=(.075,.075,.925,.93),curie_a=(.11,.10,.90,.88),hugo=(.07,.06,.93,.92),gambetta=(.10,.06,.94,.62),baker=(.03,.02,.97,.97),tour1889=(.04,.04,.96,.96),armistice_b=(.06,.08,.80,.92),armistice_a=(.05,.08,.95,.93),veil_b=(.06,.04,.94,.96),veil=(.06,.04,.94,.96),reims=(.06,.04,.94,.94),diderot=(.14,.14,.86,.64),montesquieu=(.24,.20,.76,.60),giscard=(.03,.03,.97,.96),petain=(.08,.06,.92,.92),petain2=(.06,.05,.94,.94),etatsgen=(.02,.02,.98,.90),ecolieres=(.01,.01,.99,.93),buhot14=(.02,.03,.98,.95),louis16=(.20,.16,.82,.66),clemenceau=(.06,.05,.94,.95),sedan=(.10,.14,.90,.80),avignon=(.03,.03,.97,.93),pompidou=(.03,.05,.97,.95),louis18=(.05,.05,.95,.90))
_t={}
def _image(k):
    for d in ('images','../film2/images','../film/images'):
        if os.path.exists(f'{W}/{d}/o_{k}.jpg'): return f'{W}/{d}/o_{k}.jpg'
    raise FileNotFoundError(k)
def tableau(k):
    from tableau import Tableau
    if k not in _t:
        if len(_t)>1: _t.pop(next(iter(_t)))
        _t[k]=Tableau(_image(k),rogne=ROGNE.get(k),grand=4200)
    return _t[k]
def plan_tableau(k,a,b,rel=.34,dx=.02,dy=.0,dz=(0.,.05),foc=(.75,.75),net=.9,bru=0.,coul=(.35,.3,.25),part='poussiere',force=1.,look='dore',expo=1.,roul=(0,0),trem=0.,lueur=0.,**_):
    # a, b : (centre x, centre y, largeur vue), de 0 à 1 ; la caméra glisse de -dx à +dx et avance de dz
    P=Particules(part) if part else None; T=tableau(k)
    def f(t,d,l=LG,h=HT):
        u=lent(t/d); m=[mel(x,y,u) for x,y in zip(a,b)]; v=doux(u); tx=mel(-dx,dx,u)*m[2]; ty=mel(-dy,dy,u)*m[2]
        if trem: tx+=trem*.004*(math.sin(t*7.1)+.6*math.sin(t*12.7+1)); ty+=trem*.004*(math.sin(t*8.3+2)+.6*math.sin(t*14.9))
        x=T.image(m[0],m[1],m[2],tx=tx,ty=ty,tz=mel(*dz,u),rel=rel,foc=mel(*foc,v),net=net,bru=bru,couleur=coul,t=t*.25,roul=math.radians(mel(*roul,u)),l=l,h=h); x=cv2.pow(np.maximum(x,0),1/2.2)
        e=expo*(1+lueur*(.5*math.sin(t*9.3)+.3*math.sin(t*15.1+1)+.2*math.sin(t*23+2))) if lueur else expo
        x=etalonner(x,look,e)
        if P: P.sur(x,t+3,force)
        return np.clip(x,0,1)
    return f
# ─── archives filmées ───
def plan_archive(film,debut,vit=1.,rogne=(0,0,1,1),look='nb',expo=1.,cy=.5,zoom=(1.,1.06),gamma=1.,niveaux=(.02,.96),part=None,auto=0,deint=0,**_):
    # rogne : bords noirs ôtés (fractions) ; cy : hauteur du cadrage 2,39 dans l'image 4/3 ; vit < 1 : ralenti fluide
    P=Particules(part) if part else None; etat={}
    def f(t,d,l=LG,h=HT):
        if 'p' not in etat:
            a,b,c,e=rogne; fl=f"crop=iw*{c-a:.4f}:ih*{e-b:.4f}:iw*{a:.4f}:ih*{b:.4f},{'yadif=deint=all,gblur=sigma=.7' if deint else 'yadif=deint=interlaced'},hqdn3d=3:2.5:6:5,setpts=PTS/{vit}"+(f",scale=960:-2,minterpolate=fps={IPS}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:scd=fdiff" if vit<.99 else f",fps={IPS}")+",scale=1280:-2:flags=lanczos,setsar=1"
            p=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,sample_aspect_ratio','-of','csv=p=0',f'{W}/films/{film}'],capture_output=True,text=True).stdout.strip().split(','); sar=p[2] if len(p)>2 and ':' in p[2] and p[2]!='0:1' else '1:1'; s=eval(sar.replace(':','/')); hh=int(round(1280*(int(p[1])*(e-b))/(int(p[0])*s*(c-a))/2)*2); fl=fl.replace('scale=1280:-2',f'scale=1280:{hh}')
            etat['h']=hh; etat['p']=subprocess.Popen(['ffmpeg','-loglevel','quiet','-ss',str(debut),'-t',str(d*vit+1.5),'-i',f'{W}/films/{film}','-an','-vf',fl,'-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE); etat['i']=-1; etat['der']=None
        n=int(round(t*IPS))
        while etat['i']<n:
            b=etat['p'].stdout.read(1280*etat['h']); etat['i']+=1
            if len(b)==1280*etat['h']: etat['der']=np.frombuffer(b,np.uint8).reshape(etat['h'],1280)
            else: break
        g=etat['der'].astype(np.float32)/255; z=mel(*zoom,lent(t/d)); H=etat['h']; lw=1280/z; lh=lw*h/l; cx=640; yy=min(max(cy*H,lh/2),H-lh/2); M=np.array([[l/lw,0,l/2-cx*l/lw],[0,l/lw,h/2-yy*l/lw]],np.float32)
        g=cv2.warpAffine(g,M,(l,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); 
        if auto: # copie passée : noir et blanc retrouvés image par image, lissés dans le temps
            a_,b_=np.percentile(g[::6,::6],(1.5,98.5)); etat['lv']=(a_,b_) if 'lv' not in etat else (etat['lv'][0]*.93+a_*.07,etat['lv'][1]*.93+b_*.07); nv=etat['lv']
        else: nv=niveaux
        g=np.clip((g-nv[0])/max(nv[1]-nv[0],.12),0,1)**gamma; g=g+.35*(g-cv2.GaussianBlur(g,(0,0),2.2)); x=np.repeat(np.clip(g,0,1)[...,None],3,2).astype(np.float32)
        x=etalonner(x,look,expo*(1+.012*math.sin(t*31)+.010*math.sin(t*19.3)),lumiere=.14,vig=.5)
        if P: P.sur(x,t+3)
        return np.clip(x,0,1)
    return f
# ─── globe ───
@njit(parallel=True,fastmath=True)
def _globe(o,J,N,lon0,lat0,D,foc,sx,sy,sz,haut,nuit,dec):
    h,l,_=o.shape; th,tl,_=J.shape; cl=math.cos(lat0); sl=math.sin(lat0); co=math.cos(lon0); so=math.sin(lon0)
    ax=cl*co; ay=cl*so; az=sl; ex=-so; ey=co; nx=-sl*co; ny=-sl*so; nz=cl
    for j in prange(h):
        for i in range(l):
            u=(i-l*.5-dec*l)/foc; v=(h*.5-j)/foc+haut; dx=-ax+u*ex+v*nx; dy=-ay+u*ey+v*ny; dz=-az+v*nz; n=math.sqrt(dx*dx+dy*dy+dz*dz); dx/=n; dy/=n; dz/=n
            b=D*(ax*dx+ay*dy+az*dz); c=D*D-1; q=b*b-c; r=g=bl=0.; touche=0.
            pm=math.sqrt(max(D*D-b*b,0.)) # distance la plus proche du centre
            if q>0 and b<0:
                touche=1.; t=-b-math.sqrt(q); x=ax*D+dx*t; y=ay*D+dy*t; z=az*D+dz*t; lo=math.atan2(y,x); la=math.asin(min(max(z,-1.),1.)); X=(lo+math.pi)/(2*math.pi)*tl-.5; Y=(math.pi/2-la)/math.pi*th-.5
                X=X%tl; Y=min(max(Y,0.),th-1.01); i0=int(X); j0=int(Y); fx=X-i0; fy=Y-j0; i1=(i0+1)%tl; mu=x*sx+y*sy+z*sz; jo=min(max(mu*3.2+.12,0.),1.); jo=jo*jo*(3-2*jo); lum=max(mu,0.)**.75
                vx=-(dx*x+dy*y+dz*z); fr=(1-min(max(vx,0.),1.))**2.6
                for k in range(3):
                    a=(J[j0,i0,k]*(1-fx)+J[j0,i1,k]*fx)*(1-fy)+(J[j0+1,i0,k]*(1-fx)+J[j0+1,i1,k]*fx)*fy; e=(N[j0,i0,k]*(1-fx)+N[j0,i1,k]*fx)*(1-fy)+(N[j0+1,i0,k]*(1-fx)+N[j0+1,i1,k]*fx)*fy
                    a=(a/255.)**2.0*1.55+(.004,.016,.042)[k]; e=max(e/255.-.13,0.)**1.7*(3.4,2.5,1.5)[k]
                    cr=math.exp(-((mu-.02)/.085)**2)*(.55,.20,.06)[k]     # lueur du crépuscule
                    w=a*(lum*(1.06,1.,.92)[k]+.004)*jo+e*nuit*(1-jo)+a*cr*1.2+(.16,.36,.80)[k]*fr*(.9*jo+.02)
                    if k==0: r=w
                    elif k==1: g=w
                    else: bl=w
            elif b<0:
                a=max(pm-1.,0.); f=math.exp(-a*52)*.85+math.exp(-a*15)*.13; px=ax*D-dx*b; py=ay*D-dy*b; pz=az*D-dz*b; mu=(px*sx+py*sy+pz*sz)/max(pm,1e-3); jo=min(max(mu*2.2+.30,0.),1.); cr=math.exp(-((mu+.03)/.16)**2)
                r=f*(.16*jo+.55*cr); g=f*(.38*jo+.20*cr); bl=f*(.92*jo+.12*cr)
            o[j,i,0]=r; o[j,i,1]=g; o[j,i,2]=bl; o[j,i,3]=touche
_g={}
def globe_image(lon,lat,D,sol,l=LG,h=HT,foc=1.6,haut=0.,nuit=1.,dec=0.,etoiles=True,t=0.):
    if not _g: _g['j']=np.load(W+'/g_jour.npy')[...,::-1].copy(); _g['n']=np.load(W+'/g_nuit.npy')[...,::-1].copy(); r=np.random.default_rng(5); _g['e']=(r.random(900),r.random(900),r.random(900)**6,r.random(900)*6.3)
    s=(math.cos(math.radians(sol[1]))*math.cos(math.radians(sol[0])),math.cos(math.radians(sol[1]))*math.sin(math.radians(sol[0])),math.sin(math.radians(sol[1]))); o=np.zeros((h,l,4),np.float32); _globe(o,_g['j'],_g['n'],math.radians(lon),math.radians(lat),float(D),float(foc*h),*s,float(haut),float(nuit),float(dec))
    m=1-o[...,3:]; o=o[...,:3].copy()
    if etoiles:
        ex,ey,ei,ep=_g['e']; E=np.zeros_like(o); _taches(E,((ex-lon*.004)%1*l).astype(np.float32),(ey*h).astype(np.float32),np.full(900,.75*l/1920,np.float32)+(ei*.5).astype(np.float32),((.10+.9*ei)*(.85+.15*np.sin(t*3+ep))).astype(np.float32),np.ones((900,3),np.float32)*np.array([.85,.92,1.],np.float32)); o=o+E*m*np.clip(1-o.sum(2,keepdims=True)*6,0,1)
    return o
def globe_ecran(LO,LA,lon,lat,D,l=LG,h=HT,foc=1.6,haut=0.,dec=0.):
    # projette des points (degrés) ; renvoie x, y, face (1 devant, 0 caché)
    a,b=np.radians(np.asarray(LO,float)),np.radians(np.asarray(LA,float)); p=np.stack([np.cos(b)*np.cos(a),np.cos(b)*np.sin(a),np.sin(b)],-1); o,q=math.radians(lon),math.radians(lat); A=np.array([math.cos(q)*math.cos(o),math.cos(q)*math.sin(o),math.sin(q)]); E=np.array([-math.sin(o),math.cos(o),0]); N=np.array([-math.sin(q)*math.cos(o),-math.sin(q)*math.sin(o),math.cos(q)])
    z=D-p@A; f=foc*h; return l/2+dec*l+(p@E)/z*f, h/2-((p@N)/z-haut)*f, np.clip((p@A-1/D)*8,0,1)
def ecran_lin(x,expo=1.): x=np.maximum(x*expo,0); x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14); return np.clip(x,0,1)**(1/2.2)
