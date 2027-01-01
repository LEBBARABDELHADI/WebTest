# Bande-son : voix, musique qui s'efface sous la voix, bruitages fabriqués → mix.wav (48 kHz stéréo)
import numpy as np, json, subprocess, os, sys
from scipy.signal import butter,sosfilt,fftconvolve
import soundfile as sf
SR=48000; W=os.path.dirname(os.path.abspath(__file__)); PA=os.environ['PARTIE']; F=json.load(open(W+f'/film_{PA}.json')); N=int((F['fin']+.5)*SR); R=np.random.default_rng(3); db=lambda x:10**(x/20)
def filt(x,a,b=None,o=2):
    s=butter(o,[a,b],'band',fs=SR,output='sos') if a and b else butter(o,a,'high',fs=SR,output='sos') if a else butter(o,b,'low',fs=SR,output='sos'); return sosfilt(s,x,axis=0)
br=lambda d:R.standard_normal((int(d*SR),2)).astype(np.float32)
T=lambda d:np.arange(int(d*SR))/SR
def norme(x,c=.5): return x/max(np.abs(x).max(),1e-6)*c
def bords(x,a=.5,b=.8):
    n=len(x); i=np.arange(n)/SR; e=np.clip(i/a,0,1)*np.clip((n/SR-i)/b,0,1); return x*(np.sin(e*np.pi/2)**2)[:,None]
def lent(d,f,g=0): # variation lente au hasard, 0 à 1
    k=max(int(d*f)+4,5); p=R.random(k); t=np.linspace(0,k-1,int(d*SR)); i=np.clip(t.astype(int),0,k-2); w=t-i; w=w*w*(3-2*w); return p[i]*(1-w)+p[i+1]*w
IR=None
def salle(x,mel=.25,d=2.8,co=5200):
    global IR
    n=int(d*SR); t=np.arange(n)/SR; ir=R.standard_normal((n,2))*np.exp(-t*6.9/d)[:,None]; ir=filt(ir,160,co); ir/=np.sqrt((ir**2).sum(0)); x=np.vstack([x,np.zeros((n,2))]); w=np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in (0,1)],1); return x*(1-mel)+w*mel*1.1
# ─── bruitages ───
def grave(d=None): # impact profond
    t=T(5.5); f=34+46*np.exp(-t*5); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*.95)+.35*np.sin(2*np.pi*np.cumsum(f*2.01)/SR)*np.exp(-t*1.8); b=filt(br(5.5),None,180)*np.exp(-t*2.2)[:,None]*5; return salle(norme(np.tanh(x[:,None]*1.6+b),.75),.30,3.5)
def souffle(d=None): t=T(2.6); e=(t/2.0)**2*(t<2.0)+np.exp(-(t-2.0)*6)*(t>=2.0); return norme(filt(br(2.6),300,2600)*e[:,None],.35)
def mer(d): x=filt(br(d),90,900)*1.; y=filt(br(d),900,5200)*.38; a=np.stack([lent(d,.16)**1.8,lent(d,.16)**1.8],1); m=a*.6+a[:,::-1]*.4; return bords(norme(x*(.25+m)+y*m*1.5,.6),2.2,2.5)
def vent(d): a=lent(d,.5); o=sum(filt(br(d),f,f*1.25)*(lent(d,.6)**2)[:,None]*g for f,g in ((240,1.),(420,.9),(700,.6),(1150,.3))); return bords(norme(o*(.4+.6*a)[:,None],.5),1.5,2.)
def feu(d):
    x=filt(br(d),60,420)*(.5+.5*lent(d,3))[:,None]*.5; n=int(d*SR)
    for _ in range(int(d*16)):
        i=int(R.integers(0,n-2400)); L=int(R.integers(60,900)); g=R.random()**3*1.6; p=R.random(); c=filt(R.standard_normal(L+200),900+2500*R.random())[200:]*np.exp(-np.arange(L)/(L*.22)); x[i:i+L,0]+=c*g*(1-p*.7); x[i:i+L,1]+=c*g*(.3+p*.7)
    return bords(norme(x,.6),1.6,1.8)
def goutte(d=None): t=T(.35); f=900+1500*np.exp(-t*38)+900*t; x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*26); return salle(np.stack([x*.5,x*.8],1),.62,3.6)
def cloche(d=None,f0=196,du=7.): t=T(du); x=sum(a*np.sin(2*np.pi*f0*r*t+p)*np.exp(-t*k) for r,a,k,p in ((.5,.55,.35,0),(1,.8,.5,1),(1.19,.6,.75,2),(1.5,.35,.95,.4),(2,.7,1.1,.3),(2.52,.28,1.7,1.1),(3.01,.2,2.2,2),(4.1,.12,3.,.2))); x*=1-np.exp(-t*700); return salle(norme(np.stack([x,np.roll(x,140)],1),.5),.38,3.6)
def cloches(d):
    x=np.zeros((int((d+8)*SR),2)); t0=0.
    K=[cloche(f0=f,du=5.) for f in (147,175,196,220)]
    while t0<d: k=int(R.integers(0,4)); c=K[k]; i=int(t0*SR); g=R.uniform(.5,.9); m=min(len(c),len(x)-i); x[i:i+m]+=c[:m]*g*np.array([1-.16*k,.52+.16*k]); t0+=R.uniform(.34,.72)
    return bords(norme(x[:int(d*SR)],.6),.8,3.)
def canon(d=None):
    t=T(4.2); n=br(4.2); c=filt(n,None,900)*np.exp(-t*16)[:,None]*1.6; r=filt(br(4.2),None,150)*np.exp(-t*1.5)[:,None]*6; s=np.sin(2*np.pi*np.cumsum(30+70*np.exp(-t*11))/SR)*np.exp(-t*3.2); x=np.tanh((c+r+s[:,None]*1.3)*1.5); return salle(norme(x,.85),.32,3.2,3000)
def coups(d,taux,genre):
    x=np.zeros((int((d+4)*SR),2)); t0=R.uniform(0,.5)
    while t0<d:
        i=int(t0*SR); p=R.random(); g=R.random()**1.4
        if genre=='c': L=int(1.8*SR); t=np.arange(L)/SR; c=filt(R.standard_normal(L),None,140+240*R.random())*np.exp(-t*(2.5+3*R.random()))*5
        else: L=int(.30*SR); t=np.arange(L)/SR; c=filt(R.standard_normal(L),300,3000+2500*R.random())*np.exp(-t*(26+26*R.random()))*1.5
        x[i:i+L]+=(c*g)[:,None]*np.array([1-p*.8,.2+p*.8]); t0+=R.exponential(1/taux)
    return x[:int(d*SR)]
def foule(d,clair=.5):
    x=np.zeros((int(d*SR),2))
    for f,g in ((320,1.),(520,.95),(780,.8),(1150,.55),(1700,.35),(2500,.18)): x+=filt(br(d),f*.86,f*1.16)*(.35+.65*np.stack([lent(d,5),lent(d,5)],1))*g
    x*=(.55+.45*lent(d,.7))[:,None]; return bords(salle(norme(x,.5),.30,1.8)[:int(d*SR)],1.2,2.)
def bataille(d): return bords(norme(salle(coups(d,1.3,'c')*1.1+coups(d,8,'f')*.22+foule(d)*.55,.3,2.)[:int(d*SR)],.7),.5,1.5)
def guerre(d): return bords(norme(salle(coups(d,1.9,'c')*1.3+coups(d,11,'f')*.16+filt(br(d),None,110)*.5*lent(d,1)[:,None],.32,2.6)[:int(d*SR)],.75),.15,2.)
def chaines(d=None):
    x=np.zeros((int(2.6*SR),2)); 
    for _ in range(34): i=int(R.beta(1.5,2.5)*2.1*SR); L=int(.22*SR); t=np.arange(L)/SR; f=R.uniform(1700,5200); c=sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(30+25*r)) for r in (1,1.47,2.09))*R.random()**2; p=R.random(); x[i:i+L]+=c[:,None]*np.array([1-p*.6,.4+p*.6])
    return salle(norme(x,.5),.42,2.6)
def tambour(d):
    x=np.zeros((int((d+2)*SR),2)); b=0; pas=.47
    while b*pas<d:
        L=int(.9*SR); t=np.arange(L)/SR; g=(1.,.35,.6,.35)[b%4]; c=np.sin(2*np.pi*np.cumsum(62+60*np.exp(-t*24))/SR)*np.exp(-t*6.5)+filt(R.standard_normal(L),200,1500)*np.exp(-t*40)*.35; i=int(b*pas*SR); x[i:i+L]+=(c*g*(.55+.45*min(1,b*pas/d*1.5)))[:,None]; b+=1
    return bords(salle(norme(x,.75),.30,2.4)[:int(d*SR)],.05,.4)
def lame(d=None): t=T(1.4); a=filt(br(1.4),2200,9000)*(np.exp(-((t-.16)/.07)**2))[:,None]*.5; L=canon()[:int(1.1*SR)]*.9; x=np.zeros((int(2.4*SR),2)); x[:len(a)]+=a; i=int(.24*SR); x[i:i+len(L)]+=L*np.exp(-np.arange(len(L))/SR*4)[:,None]; return norme(x,.8)
def chevaux(d):
    x=np.zeros((int((d+1)*SR),2))
    for k in range(13):
        t0=R.uniform(0,.3); pa=R.uniform(.40,.50); p=R.random(); g=R.uniform(.3,1)
        while t0<d:
            for o in (0,.10,.19):
                i=int((t0+o)*SR); L=int(.13*SR); t=np.arange(L)/SR; c=(np.sin(2*np.pi*(88+30*k%50)*t)*np.exp(-t*42)+.3*filt(R.standard_normal(L),300,1400)*np.exp(-t*60))*g; x[i:i+L]+=c[:,None]*np.array([1-p*.7,.3+p*.7])
            t0+=pa*R.uniform(.97,1.03)
    return bords(norme(salle(x,.2,1.4)[:int(d*SR)],.6),1.2,2.)
def projecteur(d):
    t=T(d); n=int(d*SR); x=filt(br(d),2000,7000)*.06; p=int(SR/16)
    for i in range(0,n-900,p): x[i:i+700]+=(filt(R.standard_normal(700),900,5000)*np.exp(-np.arange(700)/110)*.5)[:,None]
    return bords(norme(x+.05*np.sin(2*np.pi*100*t)[:,None],.5),.6,1.)
def avions(d):
    t=T(d); x=np.zeros((len(t),2))
    for k in range(7): f=R.uniform(68,104)*(1-.05*t/d); ph=2*np.pi*np.cumsum(f*(1+.004*np.sin(2*np.pi*R.uniform(.3,1.2)*t+k)))/SR; s=sum(np.sin(ph*h+k)/h**.9 for h in range(1,9)); p=R.random(); x+=s[:,None]*np.array([1-p*.6,.4+p*.6])
    e=np.sin(np.pi*np.clip(t/d,0,1))**1.2; return norme(filt(x*(.8+.2*np.sin(2*np.pi*3.1*t))[:,None],None,900)*e[:,None],.6)
def radio(d):
    # accord d'un vieux poste : souffle, sifflement qui se stabilise
    t=T(d); s=filt(br(d),500,3400)*(.35+.65*lent(d,6)**2)[:,None]*np.exp(-t*.28)[:,None]; f=700+900*np.exp(-t*1.6)*np.cos(t*5)+12*np.sin(t*9); w=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*1.1)*.35; return bords(norme(s+w[:,None],.45),.3,1.5)
def lampe(d=None):
    # une lampe s'allume : déclic de laiton, souffle chaud, longue salle
    x=np.zeros((int(1.2*SR),2)); t=T(.05); c=filt(R.standard_normal(len(t)),1500,6500)*np.exp(-t*150); x[:len(c)]+=c[:,None]*1.; i=int(.035*SR); x[i:i+len(c)]+=(c*.5)[:,None]; t=T(.5); f=np.sin(2*np.pi*118*t)*np.exp(-t*11)*.22+np.sin(2*np.pi*742*t)*np.exp(-t*16)*.05; x[:len(f)]+=f[:,None]; return norme(salle(x,.45,3.2),.5)
def pas(d):
    # pas lents dans une galerie de pierre
    x=np.zeros((int((d+1)*SR),2)); t0=.25; k=0
    while t0<d-.3:
        L=int(.16*SR); t=np.arange(L)/SR
        for dt,g,b in ((0,1.,0),(.085,.45,1)): c=(np.sin(2*np.pi*(92+14*(k%2)+60*b)*t)*np.exp(-t*48)+.5*filt(R.standard_normal(L),600,2600)*np.exp(-t*85))*g*R.uniform(.8,1.1); i=int((t0+dt)*SR); x[i:i+L]+=c[:,None]*np.array([.9,.65] if k%2 else [.65,.9])
        t0+=R.uniform(.60,.67); k+=1
    return bords(norme(salle(x,.5,3.4)[:int(d*SR)],.55),.1,.8)
def tic(d=None): t=T(.09); c=(np.sin(2*np.pi*1900*t)*np.exp(-t*120)+.6*filt(R.standard_normal(len(t)),1200,5000)*np.exp(-t*170)); return norme(salle(np.stack([c,c],1),.4,2.6),.4)
def eclat(d=None):
    # une date s'allume : cloche claire et fine, souffle d'or
    t=T(4.2); f0=523.25; x=sum(a*np.sin(2*np.pi*f0*r*t+p)*np.exp(-t*k) for r,a,k,p in ((.5,.5,1.1,0),(1,1.,1.5,.3),(2.003,.42,2.6,1),(3.01,.24,3.6,2),(4.21,.10,5.,.5))); b=filt(br(4.2),3000,9000)*np.exp(-t*3.2)[:,None]*.05; return norme(salle(np.stack([x,x*.92],1)+b,.38,3.4),.5)
def oiseaux(d):
    # quelques oiseaux, loin, dans les arbres
    x=np.zeros((int((d+1)*SR),2)); t0=.3
    while t0<d-.4:
        f=R.uniform(2600,4600); p=R.random(); g=R.uniform(.2,1)
        for k in range(int(R.integers(2,6))):
            L=int(R.uniform(.05,.12)*SR); t=np.arange(L)/SR; c=np.sin(2*np.pi*np.cumsum(f*(1+R.uniform(-.25,.25)*np.sin(np.pi*t/t[-1])))/SR)*np.sin(np.pi*t/t[-1])**2*g; i=int((t0+k*.13)*SR); x[i:i+L]+=c[:,None]*np.array([1-p*.7,.3+p*.7])
        t0+=R.uniform(.35,1.1)
    return bords(salle(norme(x,.3),.35,1.8)[:int(d*SR)]+filt(br(d),300,1800)*.01,.8,1.5)
def feux(d):
    # feu d'artifice : départ, montée, éclatement, crépitement
    x=np.zeros((int((d+4)*SR),2)); t0=.05
    while t0<d-.8:
        p=R.random(); w=np.array([1-p*.7,.3+p*.7]); g=R.uniform(.5,1); m=R.uniform(.35,.7); L=int(m*SR); t=np.arange(L)/SR; i=int(t0*SR); x[i:i+L]+=(np.sin(2*np.pi*np.cumsum(900+1400*t/m)/SR)*.03*np.sin(np.pi*t/m))[:,None]*w
        L=int(2.4*SR); t=np.arange(L)/SR; c=filt(R.standard_normal(L),None,260)*np.exp(-t*5)*6+filt(R.standard_normal(L),1500,7000)*np.exp(-t*2.6)*(R.random(L)>.985)*2.; i=int((t0+m)*SR); n=min(L,len(x)-i); x[i:i+n]+=(c*g)[:n,None]*w; t0+=R.uniform(.45,1.)
    return bords(salle(norme(x,.7),.34,2.6)[:int(d*SR)],.05,1.6)
def charger(f,de,d):
    b=subprocess.run(['ffmpeg','-loglevel','error','-ss',str(max(de,0)),'-t',str(d),'-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32).reshape(-1,2).copy()
def main():
    V=np.zeros((N,2),np.float32); M=np.zeros((N,2),np.float32); D=np.zeros((N,2),np.float32); X=np.zeros((N,2),np.float32)
    for q in F['voix']:
        x,_=sf.read(f"{W}/voix/{q['cle']}.wav"); x=x.astype(np.float32); x=filt(x,70); x=x+.22*filt(x,None,190,1)+.16*filt(x,3200,None,1); r=np.sqrt((x[np.abs(x)>.02]**2).mean()); x=x/r*db(-19.5); a=np.abs(x); e=sosfilt(butter(1,18,fs=SR,output='sos'),a)*1.5; x=x/np.maximum(1,(np.maximum(e,1e-5)/db(-17))**.42); w=salle(np.stack([x,x],1),.085,1.5,4200); i=int(q['t']*SR); n=min(len(w),N-i); V[i:i+n]+=w[:n]
    # sous la voix, la musique recule
    e=np.sqrt(np.convolve((V[::480]**2).mean(1),np.ones(8)/8,'same')); g=np.zeros(len(e)); c=0.
    for k,v in enumerate(e):
        b=1. if v>db(-38) else 0.; c+=(b-c)*(.055 if b>c else .011); g[k]=c
    du=np.interp(np.arange(N)/480,np.arange(len(g)),g)
    Q=[q for q in F['musiques'] if not q.get('dessus')]
    for k,q in enumerate(F['musiques']):
        ds=q.get('dessus'); s_=[z for z in Q if z['t']>q['t']+.01]; nx=s_[0] if s_ and not ds else None; fin=q['t']+q['d'] if q.get('d') else (nx['t']+max(nx['entree'],1.6) if nx else F['fin']); so=q.get('sortie',max(nx['entree'],1.6)+.4 if nx else 5.); f=f"{W}/son/marseillaise_a.mp3" if q['f']=='marseillaise' else f"{W}/musique/{q['f']}.mp3"; x=charger(f,q['de'],fin-q['t'])
        if ds: x=filt(x,160,5200); x=salle(x,.22,2.,4000)[:len(x)]
        ref=np.sqrt((x**2).mean()); cible=db(-20 if not ds else -21); x=x*min(cible/max(ref,1e-5),4.)**.72*(1 if not ds else 1); n=len(x); t=np.arange(n)/SR; x*=(np.sin(np.clip(t/max(q['entree'],.02),0,1)*np.pi/2)*np.sin(np.clip((n/SR-t)/so,0,1)*np.pi/2)*db(q['gain']))[:,None]; i=int(max(q['t'],0)*SR); n=min(n,N-i); (X if ds else M)[i:i+n]+=x[:n]
        if ds: D[i:i+n]+=(np.sin(np.clip(t[:n]/1.5,0,1)*np.pi/2)*np.sin(np.clip((n/SR-t[:n])/2.,0,1)*np.pi/2)*.55)[:,None]
    M*=((1-.66*du)[:,None]*(1-D)).astype(np.float32); G=dict(canon=canon,grave=grave,souffle=souffle,mer=mer,vent=vent,feu=feu,goutte=goutte,cloche=cloche,cloches=cloches,bataille=bataille,guerre=guerre,chaines=chaines,tambour=tambour,lame=lame,chevaux=chevaux,foule=foule,projecteur=projecteur,avions=avions,radio=radio,lampe=lampe,pas=pas,tic=tic,eclat=eclat,oiseaux=oiseaux,feux=feux)
    for q in F['sons']: x=G[q['nom']](q.get('d')) ; i=int(max(q['t'],0)*SR); n=min(len(x),N-i); X[i:i+n]+=(x[:n]*db(q['gain'])*(1-.50*du[i:i+n])[:,None]).astype(np.float32)
    # relief du film : scènes intimes plus basses, grands moments plus hauts (dB, en secondes)
    A=[tuple(z) for z in F['reliefs']]+[(F['fin'],0)]; A=[w for i,z in enumerate(A) for w in ([(z[0]-2.5,A[i-1][1])] if i else [])+[z]]
    A.sort(); ar=db(np.interp(np.arange(0,N,480)/SR,[a[0] for a in A],[a[1] for a in A])); ar=np.interp(np.arange(N)/480,np.arange(len(ar)),ar).astype(np.float32)[:,None]; M*=ar; X*=ar
    # chaque phrase reste au moins 10 dB au-dessus du fond (mesuré au-dessus de 180 Hz, là où l'on comprend les mots)
    f=filt(M+X,180); v=filt(V*1.12,180); co=np.zeros(N//480+2)
    for q in F['voix']:
        a_,b_=int(q['t']*SR),int((q['t']+q['d'])*SR); y=v[a_:b_]; k=np.abs(y[:,0])>np.abs(y).max()*.06; r=10*np.log10((y[k]**2).mean()/max((f[a_:b_][k]**2).mean(),1e-12)); m_=max(0.,(13. if q['cle'][0]=='q' else 12.)-r)
        if m_: i,j=int((q['t']-.35)*100),int((q['t']+q['d']+.25)*100); co[i:j]=np.maximum(co[i:j],m_)
    w_=np.hanning(61); co=np.convolve(np.pad(co,30,'edge'),w_/w_.sum(),'valid'); co=db(-np.interp(np.arange(N)/480,np.arange(len(co)),co)).astype(np.float32)[:,None]; M*=co; X*=co
    for n,x in (('voix',V),('musique',M),('sons',X)): print(n,'crête',round(20*np.log10(np.abs(x).max()+1e-9),1),'eff',round(10*np.log10((x**2).mean()+1e-12),1))
    Y=V*1.12+M+X; sf.write(W+'/mix_brut_'+PA+'.wav',Y,SR,subtype='FLOAT'); np.save(W+'/mix_niveaux_'+PA+'.npy',np.stack([np.sqrt((x[:N//4800*4800]**2).mean(1).reshape(-1,4800).mean(1)) for x in (V,M,X)]))
    # gain fixe vers −16 LUFS, puis limiteur : la dynamique du film est gardée (pas de correction automatique qui « pompe »)
    c='acompressor=threshold=-15dB:ratio=2:attack=25:release=300'
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',W+'/mix_brut_'+PA+'.wav','-af',c+',ebur128','-f','null','-'],capture_output=True,text=True).stderr; I=float(r.split('Summary:')[1].split('I:')[1].split('LUFS')[0]); print('sonie brute',I)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',W+'/mix_brut_'+PA+'.wav','-af',f'{c},volume={-16-I:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=4:release=90:level=false,aresample=48000','-ar','48000','-c:a','pcm_s24le',W+'/mix_'+PA+'.wav'])
if __name__=='__main__': main()
