# globe : Blue Marble et lumières de nuit (NASA GIBS, domaine public)
import urllib.request,os,cv2,numpy as np,concurrent.futures as cf,sys
B='https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/'; J={'jour':('BlueMarble_NextGeneration','default','500m','jpeg'),'nuit':('VIIRS_Black_Marble','default/2016-01-01','500m','png')}
def tuile(n,z,y,x):
    a,d,m,e=J[n]; f=f'tuiles/gibs/{n}_{z}_{y}_{x}.{e}'
    if not os.path.exists(f):
        for k in range(4):
            try: b=urllib.request.urlopen(urllib.request.Request(f'{B}{a}/{d}/{m}/{z}/{y}/{x}.{e}',headers={'User-Agent':'histoire-film/1.0 (educational)'}),timeout=25).read(); open(f,'wb').write(b); break
            except Exception as x_: err=x_
        else: return None
    return cv2.imread(f)
def zone(n,z,lo0,la0,lo1,la1,sortie):
    p=.5625/2**z; T=p*512; x0=int((lo0+180)//T); x1=int(np.ceil((lo1+180)/T)); y0=int((90-la1)//T); y1=int(np.ceil((90-la0)/T)); L=[(y,x) for y in range(y0,y1) for x in range(x0,x1)]
    A=np.zeros(((y1-y0)*512,(x1-x0)*512,3),np.uint8)
    with cf.ThreadPoolExecutor(12) as ex:
        for (y,x),t in zip(L,ex.map(lambda q:tuile(n,z,*q),L)):
            if t is not None: A[(y-y0)*512:(y-y0+1)*512,(x-x0)*512:(x-x0+1)*512]=t[:512,:512]
            else: print('manque',n,z,y,x)
    np.save(sortie,A); print(sortie,A.shape,'lon',x0*T-180,x1*T-180,'lat',90-y1*T,90-y0*T,'pas',p,flush=True)
os.makedirs('tuiles/gibs',exist_ok=True)
if __name__=='__main__': zone('jour',4,-180,-90,180,90,'g_jour.npy'); zone('nuit',4,-180,-90,180,90,'g_nuit.npy'); zone('nuit',7,-10,40,13,53,'g_nuit_fr.npy')
