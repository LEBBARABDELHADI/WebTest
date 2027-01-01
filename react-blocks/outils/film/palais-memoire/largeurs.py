import cv2,numpy as np,os,json
def src(k): return next(p for p in (f'images/o_{k}.jpg',f'../film2/images/o_{k}.jpg',f'../film/images/o_{k}.jpg') if os.path.exists(p))
def large(k,a,f,doux=.10,gm=(6,40),dm=(6,40),nuit=None,plat=''):
    x=cv2.imread(src(k)); h,l=x.shape[:2]; x=x[int(a[1]*h):int(a[3]*h),int(a[0]*l):int(a[2]*l)].astype(np.float32); h,l=x.shape[:2]
    if h>1900: e=1900/h; x=cv2.resize(x,(int(l*e),1900),interpolation=cv2.INTER_AREA); h,l=x.shape[:2]
    m=int(l*(f-1)/2); flou=lambda c: cv2.GaussianBlur(c.mean(1,keepdims=True),(1,(h//6)|1),h/22)
    g=flou(x[:,gm[0]:gm[1]]); d=flou(x[:,-dm[1]:-dm[0]])
    if 'g' in plat: g[:]=np.median(x[:int(h*.3),gm[0]:gm[1]] if 'p' not in plat else x[:,-60:],(0,1))
    if 'd' in plat: d[:]=np.median(x[:int(h*.5),-dm[1]:-dm[0]],(0,1)) if 'n' not in plat else np.array([16,16,16])
    n=int(l*doux); w=np.clip(np.arange(l)/n,0,1); w=(w*w*(3-2*w))[None,:,None]
    y=x*w+g*(1-w); y=y*w[:,::-1]+d*(1-w[:,::-1]); o=np.concatenate([np.repeat(g,m,1),y,np.repeat(d,m,1)],1)
    gr=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,o.shape[:2]).astype(np.float32),(3,3),.8)*5.; u=np.clip(1-np.minimum(np.arange(o.shape[1])-m,m+l-np.arange(o.shape[1]))/n,0,1)[None,:]; o+= (gr*u)[...,None]
    if nuit is not None:
        L=o.shape[1]; v=np.clip(np.minimum(np.arange(L),L-np.arange(L))/(m+n),0,1); v=(v*v*(3-2*v))[None,:,None]; o=o*v+np.array(nuit,np.float32)*(1-v)
    cv2.imwrite(f'images/o_{k}_l.jpg',np.clip(o,0,255).astype(np.uint8),[1,93]); print(k,o.shape)
large('na_veil',(.0,.10,1.,.86),1.9); large('na_schuman',(.09,.165,.825,.80),2.2,nuit=(16,17,18),plat='dn'); large('na_ceca',(.035,.06,.935,.80),1.35,nuit=(14,18,20)); large('na_baker',(.01,.03,.955,.80),1.5,nuit=(16,16,16),plat='dn')
large('cl_sand',(.02,.02,.98,.90),1.9,plat='gp'); large('lc_debussy',(.10,.075,.86,.62),1.6,nuit=(22,22,22)); large('na_piaf',(.0,.20,.97,.86),1.8,nuit=(14,14,14)); large('na_yourcenar',(.0,.06,.98,.78),1.6,nuit=(14,14,14),plat='g'); large('na_moustaki',(.0,.06,1.,.94),1.5)
large('lc_briand',(.07,.085,.895,.64),1.85,doux=.16,gm=(20,120),dm=(30,140),plat='gd',nuit=(92,92,92)); large('cl_baudelaire',(.06,.045,.95,.545),1.6)
