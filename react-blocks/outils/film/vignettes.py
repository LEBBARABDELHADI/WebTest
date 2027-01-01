import cv2,numpy as np,assembler as a
D='/home/user/WebTest/react-blocks/public/film/'; f=lambda t:(np.clip(a.image(int(t*24)),0,1)[...,::-1]*255).astype(np.uint8); M=[]
cv2.imwrite(D+'affiche.jpg',cv2.resize(f(30.2),(1280,536),interpolation=cv2.INTER_AREA),[1,86,2,1,3,1])
for i,t in enumerate((10.5,61,112,161.5,187,255,302.5,340.5,394,425,506,578,602,640)):
    x=cv2.resize(f(t),(384,161),interpolation=cv2.INTER_AREA); cv2.imwrite(D+f'ch{i:02d}.jpg',x,[1,84,2,1,3,1]); M.append(x)
M+=[M[0]*0]*(-len(M)%4); cv2.imwrite('p.jpg',np.vstack([np.hstack(M[k:k+4]) for k in range(0,len(M),4)]),[1,92])
