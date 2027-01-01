# Titres et textes du film, générique compris
import numpy as np, cv2, math, json
from plans import lettres,poser,doux,dans,OR,BLANC,police
def trait(A,x0,x1,y,al,ep=1.4):
    if al<=.003 or x1-x0<2: return
    h,l,_=A.shape; x=np.arange(max(int(x0),0),min(int(x1),l)); w=np.clip(np.minimum(x-x0,x1-x)/max((x1-x0)*.22,1),0,1)*al; j=int(y)
    for k in range(max(1,round(ep*l/1920))):
        if 0<=j+k<h: A[j+k,x]=A[j+k,x]*(1-w[:,None])+w[:,None]*np.array(OR,np.float32)
def voile(A,x,y,rx,ry,f):
    # ombre très douce derrière un texte, pour la lecture
    if f<=.003: return
    h,l,_=A.shape; Y,X=np.ogrid[0:h,0:l]; A*=(1-f*np.exp(-(((X-x)/rx)**2+((Y-y)/ry)**2)).astype(np.float32))[...,None]
def texte(A,o,t):
    h,l,_=A.shape; q=l/1920; u=t-o['debut']; d=o['d']; g=o['genre']
    if u<0 or u>d: return
    T=o['texte']; al=dans(u,0,d,.8,.7); L=lambda tx,n,ta,gr=500,es=.02,c=BLANC,om=.6,ha=0.:lettres(tx,n,max(8,round(ta*q)),gr,es,c,om,ha); gl=(1-doux(u/1.2))*14*q
    if g=='chapitre':
        voile(A,l*.5,h*.5,520*q,190*q,.45*al); poser(A,L(o['num'],'titre',34,500,.24,OR,.5,.4),l/2,h*.385-gl*.4,al); e=doux((u-.25)/1.1); trait(A,l/2-150*q*e,l/2+150*q*e,h*.445,al); poser(A,L(T.upper(),'titre',66,600,.115+.0,BLANC,.6,.25),l/2,h*.535+gl*.5,doux((u-.2)/1.)*(al if u>1 else 1),ech=1+.018*u/d)
        if o.get('sous'): poser(A,L(o['sous'],'ital',40,500,.04,OR,.6,.3),l/2,h*.635,dans(u,.9,d,.9,.7))
    elif g=='carton':
        a=dans(u,0,d,1.2,1.1); gd=o.get('grand')
        if gd:
            poser(A,L(T,'titre',92 if len(T)<9 else 70,500,.34 if len(T)<9 else .24,BLANC,0,.5),l/2,h*(.5 if not o.get('sous') else .46),a,ech=1+.03*u/d)
            if o.get('sous'): poser(A,L(o['sous'],'ital',42,500,.03,OR,0,.3),l/2,h*.585,dans(u,.9,d,1.1,1.1))
        else:
            x,y=T.split('\n'); poser(A,L(x,'ital',40,500,.03,OR,0,.3),l/2,h*.44,a); poser(A,L(y.upper(),'titre',50,500,.17,BLANC,0,.35),l/2,h*.535,a,ech=1+.02*u/d)
            if o.get('sous'): poser(A,L(o['sous'],'ital',34,500,.03,(.78,.74,.66),0,.2),l/2,h*.62,dans(u,1.1,d,1.1,1.1))
    elif g=='titre':
        a=dans(u,.2,d,1.5,1.2); voile(A,l*.5,h*.5,760*q,260*q,.5*a); es=.20+.05*doux(u/d); k=L(T,'titre',o.get('taille',186),600,.24 if 'taille' not in o else .15,(1.,.95,.84),.55,.55); poser(A,k,l/2,h*.465,a,ech=.96+.05*u/d); e=doux((u-1.)/1.5); trait(A,l/2-330*q*e,l/2+330*q*e,h*.60,a,2); poser(A,L(o['sous'],'ital',50,500,.045,OR,.6,.35),l/2,h*.675,dans(u,1.5,d,1.2,1.2))
    elif g=='date':
        if o.get('petit'):
            y=h*.80 if not o.get('sous') else h*.765; voile(A,250*q,h*.82,430*q,170*q,.5*al); poser(A,L(T,'titre',74,600,.07,BLANC,.65,.2),96*q-60*q,y+gl*.5,al,'g'); e=doux((u-.2)/.9); trait(A,98*q,(98+210*e)*q,y+52*q,al,2)
            if o.get('sous'): poser(A,L(o['sous'],'ital',44,500,.03,OR,.65,.2),96*q-36*q,y+92*q,dans(u,.5,d,.8,.7),'g')
        else: voile(A,l*.5,h*.5,700*q,190*q,.55*al); poser(A,L(T,'titre',124,600,.10,(1.,.96,.88),.6,.4),l/2,h*.5,al,ech=.97+.05*u/d)
    elif g=='donnee':
        y=h*.755; voile(A,330*q,h*.80,620*q,190*q,.52*al); ta=92 if len(T)<14 else 62; poser(A,L(T,'titre',ta,600,.045,(1.,.95,.84),.65,.3),96*q-.8*ta*q*.95,y+gl*.5,al,'g'); poser(A,L(o['sous'],'ital',42,500,.03,OR,.65,.2),96*q-36*q,y+78*q,dans(u,.45,d,.8,.7),'g')
    elif g=='lieu':
        y=h*.855; voile(A,300*q,y,480*q,110*q,.45*al); trait(A,98*q,(98+46*doux(u/.8))*q,y+2*q,al,2); poser(A,L(T,'ital',50,600,.03,BLANC,.7,.15),(160-44)*q,y-3*q+gl*.3,al,'g')
    elif g=='nom':
        poser(A,L(T,'titre',46,500,.08,(1.,.90,.70),.3,.45),l*o['x'],h*(.40 if .3<o['x']<.7 else .46),dans(u,0,d,.9,1.1))
    elif g=='liste':
        y=h*(.70+.082*o['rang']); voile(A,330*q,h*.79,620*q,90*q,.20*al); trait(A,98*q,(98+34*doux(u/.7))*q,y+2*q,al,2); poser(A,L(T,'ital',46,600,.02,BLANC,.75,.15),(148-41)*q,y-3*q+gl*.3,al,'g')
    elif g=='droit':
        y=h*(.50+.105*o['rang']); voile(A,390*q,y,620*q,70*q,.34*al); poser(A,L(o['an'],'titre',48,600,.05,OR,.75,.25),96*q-43*q,y,al,'g'); poser(A,L(T,'ital',50,600,.02,BLANC,.75,.15),(262-45)*q,y-4*q+gl*.3,dans(u,.2,d,.8,.7),'g')
    elif g=='citation':
        a=dans(u,0,d,1.2,1.); voile(A,l*.5,h*.48,980*q,270*q,.62*a); poser(A,L(T,'titre',58,500,.045,(1.,.95,.86),.6,.35),l/2,h*.46,a,ech=1+.02*u/d); poser(A,L(o['sous'],'ital',35,500,.02,OR,.7,.15),l/2,h*.685,dans(u,1.,d,1.,1.))
    elif g=='devise':
        a=dans(u,0,d,1.,1.3); x=(.215,.50,.785)[o['rang']]; voile(A,l*x,h*.5,330*q,120*q,.35*a); poser(A,L(T.upper(),'titre',64,600,.10,((.72,.84,1.),(1.,1.,1.),(1.,.74,.70))[o['rang']],.6,.5),l*x,h*.5,a,ech=.98+.03*u/d)
OR2=(1.,.84,.52)
def _eclat(A,x,y,rx,ry,f,c=(1.,.62,.24)):
    # lueur chaude derrière une date qui s'allume
    if f<=.003: return
    h,l,_=A.shape; x0,x1,y0,y1=max(int(x-3*rx),0),min(int(x+3*rx),l),max(int(y-3*ry),0),min(int(y+3*ry),h); Y,X=np.ogrid[y0:y1,x0:x1]; A[y0:y1,x0:x1]+=(f*np.exp(-(((X-x)/rx)**2+((Y-y)/ry)**2)).astype(np.float32))[...,None]*np.array(c,np.float32)
def texte3(A,o,t):
    h,l,_=A.shape; q=l/1920; u=t-o['debut']; d=o['d']; g=o['genre']
    if u<0 or u>d: return True
    T=o['texte']; L=lambda tx,n,ta,gr=500,es=.02,c=BLANC,om=.6,ha=0.:lettres(tx,n,max(8,round(ta*q)),gr,es,c,om,ha)
    if g=='repere':
        al=dans(u,0,d,.28,.6); ta=128 if len(T)<=5 else 104 if len(T)<=8 else 84 if len(T)<=12 else 72; y=h*(.795 if o.get('sous') else .835); voile(A,300*q,h*.84,640*q,185*q,.62*al); sp=L(T,'titre',ta,700,.05,OR2,.75,.5); w=sp[1].shape[1]-1.8*ta*q; _eclat(A,98*q+w/2,y,w*.6+40*q,62*q,(.10+.42*math.exp(-max(u-.15,0)*2.4))*al); poser(A,sp,98*q-.9*ta*q,y,al,'g'); e=doux((u-.15)/.9); trait(A,100*q,(100+max(w/q-10,150)*e)*q,y+(ta*.52+8)*q,al,2)
        if o.get('sous'): poser(A,L(o['sous'],'ital',48,600,.02,BLANC,.8,.15),98*q-43*q,y+(ta*.52+44)*q,dans(u,.35,d,.6,.6),'g')
    elif g=='question':
        a,b=o['fil']; al=dans(u,0,d,.45,.4); x=l*o.get('x',.715); y=h*.815; lg=len(T); ta=58 if lg<34 else 50 if lg<46 else 42; voile(A,x,y+10*q,620*q,165*q,.66*al); poser(A,L(T,'ital',ta,600,.01,BLANC,.8,.2),x,y,al); k=1-np.clip((u-a)/(b-a),0,1); ww=250*q*k
        if ww>2: trait(A,x-ww,x+ww,y+60*q,al*doux((u-.2)/.5),3); _eclat(A,x,y+61*q,max(ww*.8,8*q),12*q,.20*al)
    elif g=='noeud':
        # dates reliées par un fil d'or ; L : [(instant, date, légende)]
        N=o['L']; n=len(N); al=dans(u,0,d,.4,.8); y=h*.80; X=[l*(.5+(i-(n-1)/2)*min(.30,.86/n)) for i in range(n)]; voile(A,l*.5,y+20*q,860*q,170*q,.66*al)
        for i,(t0,da,le) in enumerate(N):
            v=u-t0
            if v<0: continue
            e=dans(v,0,d-t0,.3,.8); ta=82 if max(len(z[1]) for z in N)<=5 else 58 if max(len(z[1]) for z in N)<=8 else 44
            if i: k=doux(v/.6); sp0=L(N[i-1][1],'titre',ta,700,.04,OR2,.75,.45)[1].shape[1]/2-.7*ta*q; sp1=L(da,'titre',ta,700,.04,OR2,.75,.45)[1].shape[1]/2-.7*ta*q; x0=X[i-1]+sp0; x1=X[i]-sp1; trait(A,x0,x0+(x1-x0)*k,y,e,2)
            _eclat(A,X[i],y,120*q,50*q,(.08+.40*math.exp(-max(v-.15,0)*2.4))*e); poser(A,L(da,'titre',ta,700,.04,OR2,.75,.45),X[i],y,e); poser(A,L(le,'ital',36 if n>3 else 40,600,.01,BLANC,.85,.15),X[i],y+(ta*.5+34)*q,dans(v,.25,d-t0,.5,.8))
    elif g=='mot':
        al=dans(u,0,d,.35,.6); x=l*o['x']; y=h*o.get('y',.5); voile(A,x,y,360*q,120*q,.5*al); _eclat(A,x,y,200*q,50*q,.22*math.exp(-u*1.6)*al); poser(A,L(T.upper(),'titre',o.get('ta',62),600,.12,(1.,.95,.84),.7,.45),x,y,al,ech=.97+.04*u/d)
    elif g=='visage':
        al=dans(u,0,d,.3,.45); ta=70 if len(T)<20 else 58; y=h*.825; voile(A,420*q,y+10*q,760*q,140*q,.58*al); poser(A,L(T,'titre',ta,600,.055,(1.,.94,.82),.75,.35),98*q-.9*ta*q,y,al,'g')
        if o.get('sous'): poser(A,L(o['sous'],'ital',42,600,.02,OR,.75,.15),98*q-38*q,y+66*q,dans(u,.25,d,.5,.5),'g')
    else: return False
    return True
_texte0=texte
def texte(A,o,t):
    if not texte3(A,o,t): _texte0(A,o,t)
def generique(A,t,g,lignes):
    # déroulant : (genre, texte)
    h,l,_=A.shape; q=l/1920; tot=sum(H for _,_,H in lignes)*q; u=t-g['debut']-1.; v=(tot+h)/g['d']; y=h-u*v
    for ge,tx,H in lignes:
        if -80*q<y<h+60*q and tx:
            ta,n,c,gr,es=dict(t=(46,'titre',OR,500,.14),r=(25,'titre',(.72,.66,.55),500,.16),n=(36,'texte',BLANC,500,.02),p=(28,'texte',(.80,.79,.76),500,.01),i=(30,'ital',(.86,.84,.78),500,.01))[ge]; poser(A,lettres(tx,n,max(8,round(ta*q)),gr,es,c,0,0),l/2,y+min(H*.5,ta*.72)*q,min(1,max(0,(y+20*q)/(90*q)))*min(1,max(0,(h-y)/(90*q))))
        y+=H*q
