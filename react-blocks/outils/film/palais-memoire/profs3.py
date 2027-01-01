import glob,os,time; from tableau import profondeur
L=[f for f in sorted(glob.glob('images/o_*.jpg'))]
for f in L:
    c='prof/'+os.path.basename(f)[:-4]+'.npy'
    if os.path.exists(c) and os.path.getmtime(c)>os.path.getmtime(f): continue
    if os.path.exists(c): os.remove(c)
    a=time.time(); profondeur(f); print(f,round(time.time()-a,1),flush=True)
print('FIN')
