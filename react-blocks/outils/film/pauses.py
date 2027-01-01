import soundfile as sf,numpy as np,glob,json,os
o={}
for f in sorted(glob.glob('voix/*.wav')):
    x,r=sf.read(f); n=int(r*.02); e=np.sqrt(np.convolve(x**2,np.ones(n)/n,'same'))[::n]; s=e>.012; L=[];i=0
    while i<len(s):
        if not s[i]:
            j=i
            while j<len(s) and not s[j]: j+=1
            if (j-i)*.02>.16 and i>0 and j<len(s): L.append(round(j*.02,2))
            i=j
        else: i+=1
    o[os.path.basename(f)[:-4]]=L
json.dump(o,open('pauses.json','w')); print(' | '.join(f'{k}:{v}' for k,v in o.items()))
