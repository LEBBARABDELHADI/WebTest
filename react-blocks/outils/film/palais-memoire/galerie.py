# La galerie : lancer de rayons (BVH par travée, répétée), cartes de lumière calculées dans Blender, sol poli, tableaux, dates gravées
import numpy as np, cv2, math, os, sys
from numba import njit, prange
W=os.path.dirname(os.path.abspath(__file__)); G=W+'/gal'; DY=6.; TL,TH=1600,1000; PL,PH=1680,304; AT,AP=3,3   # niveaux réduits
# ─── BVH ───
def bvh(P):
    n=len(P); lo=P.min(1); hi=P.max(1); c=(lo+hi)/2; ordre=np.arange(n); B=[];
    def noeud(a,b):
        i=len(B); B.append(None); q=ordre[a:b]; l=lo[q].min(0); h=hi[q].max(0)
        if b-a<=4: B[i]=(*l,*h,a,b-a); return i
        cc=c[q]; best=None
        for ax in range(3):
            o=np.argsort(cc[:,ax],kind='stable'); L=lo[q][o]; H=hi[q][o]; m=b-a
            al=np.maximum.accumulate(H,0)-np.minimum.accumulate(L,0); ar=(np.maximum.accumulate(H[::-1],0)-np.minimum.accumulate(L[::-1],0))[::-1]
            sa=lambda d:d[:,0]*d[:,1]+d[:,1]*d[:,2]+d[:,2]*d[:,0]
            k=np.arange(1,m); co=sa(al)[:-1]*k+sa(ar)[1:]*(m-k); j=int(np.argmin(co))
            if best is None or co[j]<best[0]: best=(co[j],j+1,o)
        ordre[a:b]=q[best[2]]; m=a+best[1]; noeud(a,m); d=noeud(m,b); B[i]=(*l,*h,d,0); return i
    sys.setrecursionlimit(10000); noeud(0,n); return np.array(B,np.float32),ordre
_S={}
def scene():
    if _S: return _S
    z=np.load(G+'/baie.npz'); P=z['P']; B,o=bvh(P); P=P[o]; n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); 
    _S.update(B=B,A0=P[:,0].copy(),E1=(P[:,1]-P[:,0]).copy(),E2=(P[:,2]-P[:,0]).copy(),N=z['N'][o],UV=z['UV'][o],M=z['M'][o])
    f=G+'/lum.npy'
    if not os.path.exists(f):
        L=[np.load(f'{G}/{a}_{k}.npy') for a in('tg','td','dg','dd') for k in(-1,0,1)]+[np.load(f'{G}/corniche_0.npy'),np.load(f'{G}/aube_0.npy')]
        x=np.stack([debruite(a) for a in L],-1).astype(np.float32); np.save(f,x)
    _S['LM']=np.load(f,mmap_mode='r')
    lin=lambda p:(cv2.resize(cv2.imread(W+'/tex/'+p),(1024,1024),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255)
    def mips(x,k=5):
        r=[x]
        for _ in range(k): r.append(cv2.resize(r[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
        return np.concatenate([a.reshape(-1,3) for a in r]).astype(np.float32)
    s=lin('large_sandstone_blocks_01_diff_2k.jpg')**2.2; s/=s.mean((0,1)); g=s.mean(2,keepdims=True); s=g*.7+s*.3
    sn=lin('large_sandstone_blocks_01_nor_gl_2k.jpg')*2-1; m=lin('marble_01_diff_2k.jpg')**2.2; m/=m.mean((0,1)); _S['ST']=mips(s); _S['SN']=mips(sn); _S['MB']=mips(m); return _S
def debruite(a):
    # lissage qui garde les bords : filtre bilatéral en logarithme
    l=np.log(a+.0015).astype(np.float32); l=cv2.medianBlur(l,5); return np.maximum(np.exp(cv2.bilateralFilter(l,9,.30,3.))-.0015,0)
# ─── noyau ───
@njit(fastmath=True)
def coupe(B,A0,E1,E2,ox,oy,oz,dx,dy,dz,tmax,pile):
    ix=1/dx if abs(dx)>1e-9 else 1e9; iy=1/dy if abs(dy)>1e-9 else 1e9; iz=1/dz if abs(dz)>1e-9 else 1e9; sp=0; pile[0]=0; sp=1; bt=tmax; bi=-1; bu=0.; bv=0.
    while sp>0:
        sp-=1; i=pile[sp]
        while True:
            a=(B[i,0]-ox)*ix; b=(B[i,3]-ox)*ix; t0=min(a,b); t1=max(a,b); a=(B[i,1]-oy)*iy; b=(B[i,4]-oy)*iy; t0=max(t0,min(a,b)); t1=min(t1,max(a,b)); a=(B[i,2]-oz)*iz; b=(B[i,5]-oz)*iz; t0=max(t0,min(a,b)); t1=min(t1,max(a,b))
            if t1<max(t0,0.) or t0>bt: break
            c=int(B[i,7])
            if c==0: pile[sp]=int(B[i,6]); sp+=1; i+=1; continue
            s=int(B[i,6])
            for k in range(s,s+c):
                px=dy*E2[k,2]-dz*E2[k,1]; py=dz*E2[k,0]-dx*E2[k,2]; pz=dx*E2[k,1]-dy*E2[k,0]; de=E1[k,0]*px+E1[k,1]*py+E1[k,2]*pz
                if abs(de)<1e-10: continue
                f=1/de; sx=ox-A0[k,0]; sy=oy-A0[k,1]; sz=oz-A0[k,2]; u=f*(sx*px+sy*py+sz*pz)
                if u<-1e-5 or u>1.00001: continue
                qx=sy*E1[k,2]-sz*E1[k,1]; qy=sz*E1[k,0]-sx*E1[k,2]; qz=sx*E1[k,1]-sy*E1[k,0]; v=f*(dx*qx+dy*qy+dz*qz)
                if v<-1e-5 or u+v>1.00001: continue
                t=f*(E2[k,0]*qx+E2[k,1]*qy+E2[k,2]*qz)
                if 1e-4<t<bt: bt=t; bi=k; bu=u; bv=v
            break
    return bt,bi,bu,bv
@njit(fastmath=True)
def trace(B,A0,E1,E2,ox,oy,oz,dx,dy,dz,t0,tmax,n0,n1,pile):
    # avance de travée en travée ; rend distance, triangle, coordonnées, numéro de travée
    c=int(math.floor((oy+dy*t0)/6.+.5)); st=1 if dy>0 else -1
    for _ in range(40):
        if c<n0 or c>n1: break
        tb=((c+.5*st)*6.-oy)/dy if abs(dy)>1e-7 else 1e9
        q=max(t0,0.); t,k,u,v=coupe(B,A0,E1,E2,ox+dx*q,oy+dy*q-c*6.,oz+dz*q,dx,dy,dz,min(tb,tmax)-q+2e-3,pile)
        if k>=0: return t+q,k,u,v,c
        if tb>=tmax: break
        t0=tb; c+=st
    return tmax,-1,0.,0.,c
@njit(fastmath=True)
def tx3(T,n,x,y,lod,o):
    # texture répétée, niveaux enchaînés
    L=min(max(lod,0.),4.99); a=int(L); f=L-a; o[0]=o[1]=o[2]=0.
    for e in range(2):
        m=a+e; s=n>>m; off=0
        for q in range(m): off+=(n>>q)*(n>>q)
        X=(x*s-.5)%s; Y=(y*s-.5)%s; i=int(X); j=int(Y); fx=X-i; fy=Y-j; i1=(i+1)%s; j1=(j+1)%s; i%=s; j%=s; w=(1-f) if e==0 else f
        for k in range(3): o[k]+=w*((T[off+j*s+i,k]*(1-fx)+T[off+j*s+i1,k]*fx)*(1-fy)+(T[off+j1*s+i,k]*(1-fx)+T[off+j1*s+i1,k]*fx)*fy)
@njit(fastmath=True)
def tim(T,LU,l,h,nv,u,v,lod,o):
    # image (octets) à niveaux ; u,v dans 0..1
    L=min(max(lod,0.),nv-1.001); a=int(L); f=L-a; C=T.shape[1]
    for k in range(C): o[k]=0.
    for e in range(2):
        m=a+e; off=0; ll=l; hh=h
        for q in range(m): off+=ll*hh; ll//=2; hh//=2
        X=min(max(u*ll-.5,0.),ll-1.001); Y=min(max(v*hh-.5,0.),hh-1.001); i=int(X); j=int(Y); fx=X-i; fy=Y-j; w=(1-f) if e==0 else f
        for k in range(C): o[k]+=w*((LU[T[off+j*ll+i,k]]*(1-fx)+LU[T[off+j*ll+i+1,k]]*fx)*(1-fy)+(LU[T[off+(j+1)*ll+i,k]]*(1-fx)+LU[T[off+(j+1)*ll+i+1,k]]*fx)*fy)
@njit(fastmath=True)
def alea(i,j):
    n=(i*374761393+j*668265263)&0xffffffff; n=((n^(n>>13))*1274126177)&0xffffffff; return ((n^(n>>16))&0xffff)/65535.
@njit(fastmath=True)
def ombre(k,u,v,c,px,py,pz,dx,dy,dz,dist,pix,N,UV,M,LM,ST,SN,MB,TA,LUT,IT,DA,LUD,ID,IG,CG,ED,CD,co,au,CC,CA,n0,tint,out,tmp,nrm):
    # couleur au point touché ; nrm reçoit la normale
    w=1-u-v; nx=N[k,0,0]*w+N[k,1,0]*u+N[k,2,0]*v; ny=N[k,0,1]*w+N[k,1,1]*u+N[k,2,1]*v; nz=N[k,0,2]*w+N[k,1,2]*u+N[k,2,2]*v; q=1/max(math.sqrt(nx*nx+ny*ny+nz*nz),1e-6); nx*=q; ny*=q; nz*=q
    nv=-(nx*dx+ny*dy+nz*dz)
    if nv<0: nx,ny,nz,nv=-nx,-ny,-nz,-nv
    nrm[0]=nx; nrm[1]=ny; nrm[2]=nz; m=M[k]; yl=py-c*6.; H=LM.shape[0]; nc=IG.shape[0]
    X=min(max((UV[k,0,0]*w+UV[k,1,0]*u+UV[k,2,0]*v)*H-.5,0.),H-1.001); Y=min(max((UV[k,0,1]*w+UV[k,1,1]*u+UV[k,2,1]*v)*H-.5,0.),H-1.001); i=int(X); j=int(Y); fx=X-i; fy=Y-j; a=(1-fx)*(1-fy); b=fx*(1-fy); cc=(1-fx)*fy; d=fx*fy
    lt=0.; ld=0.; lg=0.; li=c-n0
    lx=0.; ly=0.; lz=0.
    for e in range(3):
        r=li+e-1
        # la carte « e » d'une travée voisine : lumière de la travée r vue depuis la travée c → décalage -(e-1)
        if 0<=r<nc:
            z=2-e
            for s in range(2):
                if IG[r,s]>0: ch=s*3+z; g=IG[r,s]*(LM[j,i,ch]*a+LM[j,i+1,ch]*b+LM[j+1,i,ch]*cc+LM[j+1,i+1,ch]*d); lt+=g; sx=-1. if s==0 else 1.; lx+=g*(sx*4.08-px); ly+=g*((e-1)*6.-yl)*.8; lz+=g*(4.46-pz)
                if ED[r,s]>0: ch=6+s*3+z; ld+=ED[r,s]*(LM[j,i,ch]*a+LM[j,i+1,ch]*b+LM[j+1,i,ch]*cc+LM[j+1,i+1,ch]*d)
    co_=co*(LM[j,i,12]*a+LM[j,i+1,12]*b+LM[j+1,i,12]*cc+LM[j+1,i+1,12]*d); au_=au[li]*(LM[j,i,13]*a+LM[j,i+1,13]*b+LM[j+1,i,13]*cc+LM[j+1,i+1,13]*d)
    R0=lt*CG[0]+ld*CD[0]+co_*CC[0]+au_*CA[0]; R1=lt*CG[1]+ld*CD[1]+co_*CC[1]+au_*CA[1]; R2=lt*CG[2]+ld*CD[2]+co_*CC[2]+au_*CA[2]
    lod=math.log2(max(dist*pix/max(nv,.12),1e-6)*1024/2.4); ref=0.
    if m==0 or m==6 or m==4:
        ax,ay,az=abs(nx),abs(ny),abs(nz); ec=2.4
        if m==6: an=math.atan2(pz-5.2,px)*4.2; U=an/ec; V=yl/ec; t1=0
        elif ax>=ay and ax>=az: U=(yl+c*1.37)/ec; V=-pz/ec; t1=1
        elif ay>=az: U=(px+c*1.37)/ec; V=-pz/ec; t1=2
        else: U=(px+.3)/ec; V=(yl+c*1.37)/ec; t1=3
        tx3(ST,1024,U,V,lod,tmp); f=.42 if m==4 else .72; A0_=.56*tint[0]*(1-f+f*tmp[0]); A1=.49*tint[1]*(1-f+f*tmp[1]); A2=.41*tint[2]*(1-f+f*tmp[2])
        if lod<4 and (t1==1 or t1==0) and lt+ld>1e-5:
            tx3(SN,1024,U,V,lod,tmp); q=1/max(math.sqrt(lx*lx+ly*ly+lz*lz),1e-9); lx*=q; ly*=q; lz*=q
            b0=nx*lx+ny*ly+nz*lz
            if t1==1: p1=nx*tmp[2]; p2=ny+tmp[0]*.9; p3=nz+tmp[1]*.9; q=1/max(math.sqrt(p1*p1+p2*p2+p3*p3),1e-6); b1_=(p1*lx+p2*ly+p3*lz)*q
            else: b1_=b0*tmp[2]+.25*tmp[1]
            g=min(max((b1_+.28)/(max(b0,0.)+.28),.35),1.9); R0*=g; R1*=g; R2*=g
        out[0]=A0_*R0; out[1]=A1*R1; out[2]=A2*R2
        if m==4:
            s=0 if px<0 else 1; im=ID[li,s] if 0<=li<nc else -1
            if im>=0:
                uu=(yl+1.62)/3.24 if s==0 else (1.62-yl)/3.24; vv=(1.44-pz)/.58; lp=math.log2(max(dist*pix/max(nv,.12)*PL/3.24,1e-6)); n=DA.shape[0]//ID_MAX(DA.shape[0]); tim(DA[im*n:(im+1)*n],LUD,PL,PH,3,uu,vv,lp,tmp)
                g=ED[li,s]; z=tmp[0]; h=tmp[1]
                for q_ in range(3): out[q_]=out[q_]*(1-.55*z*min(g*6,1.))+CD[q_]*g*(z*2.6+h*.55)
    elif m==1:
        # marbre sombre, filets de laiton, cabochons
        tx3(MB,1024,px/3.1,(yl+c*2.3)/3.1,lod,tmp); X=abs(px); q=dist*pix/max(nv,.08); dal=1.5; gx=abs((px/dal+100.5)%1.-.5)*dal; gy=abs((yl/dal+100.)%1.-.5)*dal
        dx_=.75-gx; dy_=.75-gy
        cl=alea(int(math.floor(px/dal+100.5)),int(math.floor(yl/dal+.0))+c*4); A=.060*(.8+.4*cl); A0_=A*1.08*(.35+.65*tmp[0]**1.5); A1=A*.93*(.35+.65*tmp[1]**1.5); A2=A*.80*(.35+.65*tmp[2]**1.5)
        los=.20-(gx+gy if False else abs(.75-gx)+abs(.75-gy)); z=min(max(los/max(q,.004)+.5,0.),1.)   # cabochon clair aux croisements
        A0_=A0_*(1-z)+.30*z*(.5+.5*tmp[0]); A1=A1*(1-z)+.25*z*(.5+.5*tmp[1]); A2=A2*(1-z)+.19*z*(.5+.5*tmp[2])
        z=min(max((.008-min(dx_,dy_))/max(q,.004)+.5,0.),1.)*.75*min(.016/max(q,.016)*1.,1.); A0_*=1-z; A1*=1-z; A2*=1-z
        z=min(max((.05-abs(X-3.25))/max(q,.004)+.5,0.),1.); A0_=A0_*(1-z)+.34*z; A1=A1*(1-z)+.22*z; A2=A2*(1-z)+.085*z
        out[0]=A0_*R0; out[1]=A1*R1; out[2]=A2*R2; f=(1-max(nv,0.)); ref=.20+.74*f*f*f*f
    elif m==2 or m==5:
        # or et laiton : diffus chaud, brillance vers la rampe
        q=1/max(math.sqrt(lx*lx+ly*ly+lz*lz),1e-9); lx*=q; ly*=q; lz*=q; hx=lx-dx; hy=ly-dy; hz=lz-dz; q=1/max(math.sqrt(hx*hx+hy*hy+hz*hz),1e-9); s=max((nx*hx+ny*hy+nz*hz)*q,0.)**22
        tx3(MB,1024,(yl+c*1.7)/1.3,(pz+px*.5)/1.3,lod+.8,tmp); or_=.72+.28*min(tmp[1],1.6); g=.30+1.15*s+.25*(1-nv)**2
        out[0]=.98*g*R0*or_; out[1]=.68*g*R1*or_; out[2]=.27*g*R2*or_
    else:
        s=0 if px<0 else 1; im=IT[li,s] if 0<=li<nc else -1
        if im>=0:
            uu=(yl+1.8)/3.6 if s==0 else (1.8-yl)/3.6; vv=(2.98+1.125-pz)/2.25; lp=math.log2(max(dist*pix/max(nv,.12)*TL/3.6,1e-6)); n=DA_N(); tim(TA[im*n:(im+1)*n],LUT,TL,TH,4,uu,vv,lp-.35,tmp)
            e=min(max((R0+R1+R2)*.33,0.),9.)
            # lumière de la rampe un peu égalisée, pour que l'image reste lisible jusqu'en bas
            g=.56*IG[li,s]+.22*lt
            for q_ in range(3): out[q_]=tmp[q_]*(g*(CG[q_]*.22+.78)+.5*(R0 if q_==0 else R1 if q_==1 else R2)*.35)
            hx=lx; q=1/max(math.sqrt(lx*lx+ly*ly+lz*lz),1e-9)
        else: out[0]=.03*R0; out[1]=.027*R1; out[2]=.024*R2
    return ref
@njit
def ID_MAX(n): return n//(PL*PH+(PL//2)*(PH//2)+(PL//4)*(PH//4))
@njit
def DA_N(): return TL*TH+(TL//2)*(TH//2)+(TL//4)*(TH//4)+(TL//8)*(TH//8)
@njit(fastmath=True)
def voile(oy,dy,t,n0,IG,ED,CG,CD,au,CA,bru,cob,CC,px0,dx,oz,dz,o):
    # lumière accrochée par l'air, travée par travée
    c=int(math.floor(oy/6.+.5)); st=1 if dy>0 else -1; a=0.; tr=1.; nc=IG.shape[0]; o[0]=o[1]=o[2]=0.
    for _ in range(24):
        b=min(((c+.5*st)*6.-oy)/dy if abs(dy)>1e-7 else 1e9,t); l=b-a
        if l>0:
            m=(a+b)*.5; x=px0+dx*m; z=oz+dz*m; r=c-n0; g=0.; d=0.; u=0.
            if 0<=r<nc:
                h=math.exp(-((z-3.4)/2.6)**2); g=IG[r,0]*h*(.35+.65*math.exp(-((x+4.)/2.6)**2))+IG[r,1]*h*(.35+.65*math.exp(-((x-4.)/2.6)**2)); d=(ED[r,0]+ED[r,1])*.25; u=au[r]
            k=tr*(1-math.exp(-bru*l)); 
            for q in range(3): o[q]+=k*(.075*g*CG[q]+.05*d*CD[q]+.22*u*CA[q]+.004*cob*CC[q])
            tr*=math.exp(-bru*l)
        if b>=t: break
        a=b; c+=st
    return tr
@njit(fastmath=True)
def rayon(ox,oy,oz,dx,dy,dz,near,pix,F,n0,n1,S,L,out,refl,tmp,nrm,o2,pile,roug):
    B,A0,E1,E2,N,UV,M,LM,ST,SN,MB=S; TA,LUT,IT,DA,LUD,ID,IG,CG,ED,CD,co,au,CC,CA,tint,bru,fond=L
    t,k,u,v,c=trace(B,A0,E1,E2,ox,oy,oz,dx,dy,dz,near,90.,n0,n1,pile); refl[0]=refl[1]=refl[2]=0.
    if k<0:
        tr=voile(oy,dy,90.,n0,IG,ED,CG,CD,au,CA,bru,co,CC,ox,dx,oz,dz,o2)
        for q in range(3): out[q]=fond[q]*tr+o2[q]
        return 90.,0,0.
    px,py,pz=ox+dx*t,oy+dy*t,oz+dz*t; rf=ombre(k,u,v,c,px,py,pz,dx,dy,dz,t,pix,N,UV,M,LM,ST,SN,MB,TA,LUT,IT,DA,LUD,ID,IG,CG,ED,CD,co,au,CC,CA,n0,tint,out,tmp,nrm); m=M[k]; ident=m+16*(int((nrm[0]+1)*1.49)+3*int((nrm[1]+1)*1.49)+9*int((nrm[2]+1)*1.49))+1024*(c-n0); dr=0.
    if rf>0:
        # une dalle sur l'autre penche d'un rien : reflet vivant
        a=alea(int(math.floor(px/1.5+100.5)),int(math.floor((py-c*6.)/1.5))+c*4)-.5; b=alea(int(math.floor(px/1.5+100.5))+77,int(math.floor((py-c*6.)/1.5))+c*4)-.5
        gx=a*.0035*roug; gy=b*.0035*roug; rx=dx-2*gx*dz*-1; ry=dy-2*gy*dz*-1; rz=-dz
        t2,k2,u2,v2,c2=trace(B,A0,E1,E2,px,py,pz+.001,rx,ry,rz,0.,70.,n0,n1,pile); dr=t2
        if k2>=0:
            ombre(k2,u2,v2,c2,px+rx*t2,py+ry*t2,pz+rz*t2,rx,ry,rz,t+t2,pix*1.5,N,UV,M,LM,ST,SN,MB,TA,LUT,IT,DA,LUD,ID,IG,CG,ED,CD,co,au,CC,CA,n0,tint,refl,tmp,nrm)
        else:
            for q in range(3): refl[q]=fond[q]
        tr=voile(py,ry,t2,n0,IG,ED,CG,CD,au,CA,bru,co,CC,px,rx,pz,rz,o2)
        for q in range(3): refl[q]=(refl[q]*tr+o2[q])*rf
    tr=voile(oy,dy,t,n0,IG,ED,CG,CD,au,CA,bru,co,CC,ox,dx,oz,dz,o2)
    for q in range(3): out[q]=out[q]*tr+o2[q]; refl[q]*=tr
    return t,ident,dr
@njit(parallel=True,fastmath=True)
def passe(I,R,Z,D,ID_,l,h,O,BX,BY,BZ,foc,near,n0,n1,S,L,roug):
    pix=1/foc
    for j in prange(h):
        a=np.zeros(3,np.float32); b=np.zeros(3,np.float32); tmp=np.zeros(4,np.float32); nr=np.zeros(3,np.float32); o2=np.zeros(3,np.float32); pile=np.zeros(64,np.int64)
        for i in range(l):
            x=(i+.5-l*.5)/foc; y=-(j+.5-h*.5)/foc; dx=BZ[0]+x*BX[0]+y*BY[0]; dy=BZ[1]+x*BX[1]+y*BY[1]; dz=BZ[2]+x*BX[2]+y*BY[2]; n=math.sqrt(dx*dx+dy*dy+dz*dz)
            t,g,dr=rayon(O[0],O[1],O[2],dx/n,dy/n,dz/n,near,pix,0,n0,n1,S,L,a,b,tmp,nr,o2,pile,roug)
            for q in range(3): I[j,i,q]=a[q]; R[j,i,q]=b[q]
            Z[j,i]=t; ID_[j,i]=g; D[j,i]=dr
@njit(parallel=True,fastmath=True)
def affine(I,R,Z,ID_,l,h,O,BX,BY,BZ,foc,near,n0,n1,S,L,roug):
    # lisse les bords : échantillons en plus là où l'objet, la pente ou la profondeur changent
    pix=1/foc; nb=np.zeros(h,np.int64); J=I.copy(); K=R.copy()
    for j in prange(h):
        a=np.zeros(3,np.float32); b=np.zeros(3,np.float32); tmp=np.zeros(4,np.float32); nr=np.zeros(3,np.float32); o2=np.zeros(3,np.float32); pile=np.zeros(64,np.int64)
        for i in range(l):
            g=ID_[j,i]; z=Z[j,i]; e=False
            for dj,di in((-1,0),(1,0),(0,-1),(0,1)):
                jj=j+dj; ii=i+di
                if 0<=jj<h and 0<=ii<l and (ID_[jj,ii]!=g or abs(Z[jj,ii]-z)>.06*z+.02): e=True; break
            if not e: continue
            nb[j]+=1; s0=J[j,i,0]/(1+J[j,i,0]); s1=J[j,i,1]/(1+J[j,i,1]); s2=J[j,i,2]/(1+J[j,i,2]); r0,r1,r2=K[j,i,0],K[j,i,1],K[j,i,2]
            for q,(sx,sy) in enumerate(((-.34,-.20),(.34,-.06),(-.04,.36))):
                x=(i+.5+sx-l*.5)/foc; y=-(j+.5+sy-h*.5)/foc; dx=BZ[0]+x*BX[0]+y*BY[0]; dy=BZ[1]+x*BX[1]+y*BY[1]; dz=BZ[2]+x*BX[2]+y*BY[2]; n=math.sqrt(dx*dx+dy*dy+dz*dz)
                rayon(O[0],O[1],O[2],dx/n,dy/n,dz/n,near,pix,0,n0,n1,S,L,a,b,tmp,nr,o2,pile,roug)
                s0+=a[0]/(1+a[0]); s1+=a[1]/(1+a[1]); s2+=a[2]/(1+a[2]); r0+=b[0]; r1+=b[1]; r2+=b[2]
            s0*=.25; s1*=.25; s2*=.25; I[j,i,0]=s0/(1-s0); I[j,i,1]=s1/(1-s1); I[j,i,2]=s2/(1-s2); R[j,i,0]=r0*.25; R[j,i,1]=r1*.25; R[j,i,2]=r2*.25
    return nb.sum()
@njit(parallel=True,fastmath=True)
def filer(I,Z,out,O,BX,BY,BZ,O2,X2,Y2,Z2,foc,ob,n):
    # flou de mouvement : vitesse à l'écran d'après la profondeur
    h,l,_=I.shape
    for j in prange(h):
        for i in range(l):
            x=(i+.5-l*.5)/foc; y=-(j+.5-h*.5)/foc; dx=BZ[0]+x*BX[0]+y*BY[0]; dy=BZ[1]+x*BX[1]+y*BY[1]; dz=BZ[2]+x*BX[2]+y*BY[2]; q=Z[j,i]/math.sqrt(dx*dx+dy*dy+dz*dz); px=O[0]+dx*q-O2[0]; py=O[1]+dy*q-O2[1]; pz=O[2]+dz*q-O2[2]
            w=px*Z2[0]+py*Z2[1]+pz*Z2[2]; vx=(px*X2[0]+py*X2[1]+pz*X2[2])/w*foc+l*.5-.5-i; vy=-(px*Y2[0]+py*Y2[1]+pz*Y2[2])/w*foc+h*.5-.5-j; vx*=ob; vy*=ob; m=math.sqrt(vx*vx+vy*vy)
            if m<.6:
                for k in range(3): out[j,i,k]=I[j,i,k]
                continue
            if m>70: vx*=70/m; vy*=70/m
            a=b=c=0.
            for s in range(n):
                f=(s+.5)/n-.5; X=min(max(i+vx*f,0.),l-1.001); Y=min(max(j+vy*f,0.),h-1.001); ii=int(X); jj=int(Y); fx=X-ii; fy=Y-jj; A=(1-fx)*(1-fy); B=fx*(1-fy); C=(1-fx)*fy; D=fx*fy
                a+=I[jj,ii,0]*A+I[jj,ii+1,0]*B+I[jj+1,ii,0]*C+I[jj+1,ii+1,0]*D; b+=I[jj,ii,1]*A+I[jj,ii+1,1]*B+I[jj+1,ii,1]*C+I[jj+1,ii+1,1]*D; c+=I[jj,ii,2]*A+I[jj,ii+1,2]*B+I[jj+1,ii,2]*C+I[jj+1,ii+1,2]*D
            out[j,i,0]=a/n; out[j,i,1]=b/n; out[j,i,2]=c/n
# ─── images des tableaux et des dates ───
def pyr(x,n):
    r=[x]
    for k in range(1,n): r.append(cv2.resize(r[-1],(x.shape[1]>>k,x.shape[0]>>k),interpolation=cv2.INTER_AREA))
    return np.concatenate([a.reshape(-1,x.shape[2] if x.ndim>2 else 1) for a in r])
def toile(f,cx=.5,cy=.5,z=1.,**_):
    from moteur import ROGNE
    im=cv2.imread(f); h,l=im.shape[:2]; k=os.path.basename(f)[2:-4]; R=_.get('rogne') or ROGNE.get(k)
    if R: im=im[int(R[1]*h):int(R[3]*h),int(R[0]*l):int(R[2]*l)]; h,l=im.shape[:2]
    r=TL/TH; L=min(l,h*r)/z; H=L/r; x=(l-L)*cx; y=(h-H)*cy; c=im[int(y):int(y+H),int(x):int(x+L)]; c=cv2.resize(c,(TL,TH),interpolation=cv2.INTER_AREA if L>TL else cv2.INTER_CUBIC)[...,::-1]; return pyr(c,4)
def gravure(date,legende):
    from PIL import Image,ImageDraw,ImageFont
    def po(t,g,n='Cinzel_wght'):
        f=ImageFont.truetype(f'{W}/polices/{n}.ttf',t); f.set_variation_by_axes([g]); return f
    im=Image.new('L',(PL,PH),0); d=ImageDraw.Draw(im); t=168 if legende else 190
    def larg(t): f=po(t,600); return sum(f.getlength(c)+t*.05 for c in date)-t*.05,f
    w,f=larg(t)
    while w>PL-170: t-=4; w,f=larg(t)
    x=(PL-w)/2; yb=168 if legende else 205
    for c in date: d.text((x,yb),c,font=f,fill=255,anchor='ls'); x+=f.getlength(c)+t*.05
    if legende:
        f=po(70,500,'CormorantGaramond_wght'); d.text((PL/2,258),legende,font=f,fill=215,anchor='ms'); l=f.getlength(legende)
    a=np.asarray(im); h=cv2.GaussianBlur(a.astype(np.float32),(0,0),14)+.6*cv2.GaussianBlur(a.astype(np.float32),(0,0),34); return pyr(np.dstack([a,np.clip(h,0,255).astype(np.uint8)]),3)
class Galerie:
    # tableaux : {(travée, côté 0 gauche 1 droite): (fichier, {cx,cy,z}, date, légende)}
    def __init__(s,T,teinte=(1,1,1),rampe=(1.,.77,.52),dateur=(1.,.70,.28),ciel=(1.,.80,.60),voute=(1.,.80,.62),fond=(0,0,0),brume=.035,expo=1.,roug=1.):
        s.S=scene(); K=sorted({k[0] for k in T}) or [0]; s.n0,s.n1=K[0]-3,K[-1]+14; n=s.n1-s.n0+1; s.IT=-np.ones((n,2),np.int64); s.ID=-np.ones((n,2),np.int64); A=[];D=[]; vus={}
        for (b,c),v in T.items():
            f,o,da,le=v; q=(f,str(o))
            if q not in vus: vus[q]=len(A); A.append(toile(f,**o))
            s.IT[b-s.n0,c]=vus[q]
            if da: s.ID[b-s.n0,c]=len(D); D.append(gravure(da,le))
        s.TA=np.concatenate(A) if A else np.zeros((1,3),np.uint8); s.DA=np.concatenate(D) if D else np.zeros((1,2),np.uint8); s.LUT=((np.arange(256)/255)**2.2).astype(np.float32); s.LUD=(np.arange(256)/255).astype(np.float32)
        s.c=[np.array(v,np.float32) for v in (rampe,dateur,voute,ciel,teinte,fond)]; s.brume=brume; s.expo=expo; s.roug=roug; r=np.random.default_rng(5); s.grain=np.column_stack([r.uniform(-4,4,9000),r.uniform(0,6,9000),r.uniform(.2,6.5,9000),r.uniform(.4,1.,9000),r.uniform(0,6.28,9000)])
    def image(s,O,cible,lum,dates,corniche=.5,aube=None,l=1920,h=804,fov=56.,near=0.,t=0.,suivant=None,poussieres=1.,obtu=.5):
        # lum, dates : fonctions (travée, côté) → intensité
        n=s.n1-s.n0+1; IG=np.array([[lum(b+s.n0,c) for c in(0,1)] for b in range(n)],np.float32); ED=np.array([[dates(b+s.n0,c) for c in(0,1)] for b in range(n)],np.float32); au=np.array([(aube(b+s.n0) if aube else 0.) for b in range(n)],np.float32)
        def base(O,C):
            z=np.array(C,float)-O; z/=np.linalg.norm(z); x=np.cross(z,(0,0,1.)); x/=np.linalg.norm(x); return x,np.cross(x,z),z
        O=np.array(O,float); X,Y,Z_=base(O,cible); foc=l/2/math.tan(math.radians(fov/2)); S=s.S; a=(S['B'],S['A0'],S['E1'],S['E2'],S['N'],S['UV'],S['M'],S['LM'],S['ST'],S['SN'],S['MB']); cg,cd,cc,ca,ti,fo=s.c
        L=(s.TA,s.LUT,s.IT,s.DA,s.LUD,s.ID,IG,cg,ED,cd,float(corniche),au,cc,ca,ti,float(s.brume),fo)
        I=np.zeros((h,l,3),np.float32); R=np.zeros_like(I); Z=np.zeros((h,l),np.float32); D=np.zeros((h,l),np.float32); K=np.zeros((h,l),np.int64)
        passe(I,R,Z,D,K,l,h,O,X,Y,Z_,foc,near,s.n0,s.n1,a,L,s.roug); s.nb=affine(I,R,Z,K,l,h,O,X,Y,Z_,foc,near,s.n0,s.n1,a,L,s.roug); s.Z=Z; s.base=(O,X,Y,Z_,foc)
        # reflets adoucis, seulement sur le sol
        m=(K%16==1).astype(np.float32); q=l/1920
        if m.any(): e=(1.3*q,5.*q); w=cv2.GaussianBlur(m,(0,0),sigmaX=e[0],sigmaY=e[1]); b=cv2.GaussianBlur(R,(0,0),sigmaX=e[0],sigmaY=e[1])/np.maximum(w,.02)[...,None]; w2=cv2.GaussianBlur(m,(0,0),sigmaX=5*q,sigmaY=22*q); b2=cv2.GaussianBlur(R,(0,0),sigmaX=5*q,sigmaY=22*q)/np.maximum(w2,.02)[...,None]; I+=(b*.62+b2*.38)*m[...,None]
        if poussieres: s.poudre(I,Z,O,X,Y,Z_,foc,IG,au,t,poussieres,l,h)
        if suivant is not None:
            O2,C2=suivant; X2,Y2,Z2=base(np.array(O2,float),C2); J=np.empty_like(I); filer(I,Z,J,O,X,Y,Z_,np.array(O2,float),X2,Y2,Z2,foc,obtu,11); I=J
        return I*s.expo
    def poudre(s,I,Z,O,X,Y,Zv,foc,IG,au,t,f,l,h):
        from moteur import _taches
        g=s.grain; c0=int(O[1]//6)
        for c in range(c0-3,c0+5):
            i=c-s.n0
            if not 0<=i<len(IG): continue
            P=np.column_stack([g[:,0]+.12*np.sin(t*.23+g[:,4]),g[:,1]+c*6-3+.15*np.sin(t*.17+2*g[:,4]),.2+(g[:,2]-t*.03*g[:,3])%6.3])-O; w=P@Zv; k=(w>.5)&(w<22); P=P[k]; w=w[k]; x=P@X/w*foc+l/2; y=-(P@Y)/w*foc+h/2; G=g[k]; k=(x>2)&(x<l-3)&(y>2)&(y<h-3); x,y,w,G=x[k],y[k],w[k],G[k]; k=Z[y.astype(int),x.astype(int)]>w; x,y,w,G=x[k],y[k],w[k],G[k]
            d=np.minimum(np.abs(G[:,0]+4),9); lu=IG[i,0]*np.exp(-((G[:,0]+3.7)/1.5)**2)*np.exp(-((G[:,1]-3)/1.6)**2)+IG[i,1]*np.exp(-((G[:,0]-3.7)/1.5)**2)*np.exp(-((G[:,1]-3)/1.6)**2)+.10*au[i]+.006
            q=l/1920; r=np.clip(8./w,.8,2.6)*q; e=f*.75*lu*G[:,3]*np.minimum(1,(4.5/w)**1.1)*(.6+.4*np.sin(t*1.3+G[:,4]*3)); k=e>.006
            if k.any(): _taches(I,x[k].astype(np.float32),y[k].astype(np.float32),r[k].astype(np.float32),e[k].astype(np.float32),np.tile(s.c[0]*.8+.2,(k.sum(),1)).astype(np.float32))
def developper(x,look=None,t=0.,vig=.5,halo=.28):
    # halo, courbe de pellicule (ACES simplifiée)
    h,l=x.shape[:2]; p=cv2.resize(x,(l//4,h//4),interpolation=cv2.INTER_AREA); p=np.minimum(p,6); b=cv2.GaussianBlur(p,(0,0),l/1920*5)*.6+cv2.GaussianBlur(p,(0,0),l/1920*22)*.4; x=x*(1-halo*.5)+halo*cv2.resize(b,(l,h))
    y,z=np.mgrid[-1:1:h*1j,-1:1:l*1j].astype(np.float32); x=x*(1-vig*np.clip(.55*z*z+.35*y*y,0,1)**1.3)[...,None]; x=np.maximum(x,0); x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return np.clip(x,0,1)**(1/2.2)
