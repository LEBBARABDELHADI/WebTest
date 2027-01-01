import cv2,numpy as np
def large(x,f,n,doux=90):
    h,l=x.shape[:2]; m=int(l*(f-1)/2); g=np.repeat(cv2.GaussianBlur(x[:,20:60].mean(1,keepdims=True).astype(np.float32),(1,0) if 0 else (1,301),40),m,1); d=np.repeat(cv2.GaussianBlur(x[:,-60:-20].mean(1,keepdims=True).astype(np.float32),(1,301),40),m,1); o=np.concatenate([g,x.astype(np.float32),d],1)
    for i in range(doux): w=(i+1)/doux; w=w*w*(3-2*w); o[:,m+i]=o[:,m+i]*w+g[:,0]*(1-w); o[:,m+l-1-i]=o[:,m+l-1-i]*w+d[:,0]*(1-w)
    r=np.random.default_rng(1).normal(0,2.4,o.shape[:2])[...,None]; o[:,:m]+=r[:,:m]; o[:,m+l:]+=r[:,m+l:]; cv2.imwrite(f'images/o_{n}.jpg',np.clip(o,0,255).astype(np.uint8),[1,94]); print(n,o.shape)
def c(k,a): x=cv2.imread(f'images/o_{k}.jpg'); h,l=x.shape[:2]; return x[int(a[1]*h):int(a[3]*h),int(a[0]*l):int(a[2]*l)]
large(c('hugo',(.13,.06,.85,.90)),1.9,'hugo_l',160)
x=cv2.imread('images/o_hugo_l.jpg').astype(np.float32); H,L=x.shape[:2]; m=int(L*(1-1/1.9)/2); u=np.minimum(np.arange(L)-m,L-m-np.arange(L)); w=np.clip(u/420,0,1); w=(w*w*(3-2*w))[None,:,None]; r=np.random.default_rng(2).normal(0,2.,(H,L,1)); x=x*w+(np.array([14,16,18],np.float32)+r)*(1-w); cv2.imwrite('images/o_hugo_l.jpg',np.clip(x,0,255).astype(np.uint8),[1,94])
large(c('petain2',(.06,.05,.94,.94)),1.5,'petain_l',60)
