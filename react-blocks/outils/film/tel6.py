import json,urllib.request,urllib.parse,os,subprocess,concurrent.futures as cf
def g(t):
    i,n=t
    try:
        d=json.load(urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=30)); F=[f for f in d['files'] if f['name'].lower().endswith(('.mpeg','.mpg','.mp4','.mov'))]
        m=d['metadata']; print(n,i,'|',m.get('title'),'|',m.get('licenseurl'),'|',str(m.get('creator'))[:60],[(f['name'][-22:],int(f.get('size',0))//10**6) for f in F],flush=True)
        F=[f for f in F if 2e7<int(f.get('size',0))<7e8] or F; f=max(F,key=lambda f:int(f['size'])); e=f['name'].rsplit('.',1)[1].lower()
        subprocess.run(['curl','-sL','--retry','3','-o',f'{n}.{e}.part',f'https://archive.org/download/{i}/'+urllib.parse.quote(f['name'])]); os.rename(f'{n}.{e}.part',f'{n}.{e}'); print('OK',n,flush=True)
    except Exception as x: print('ERR',n,x,flush=True)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(g,(('ADC-2222','paris_a'),('111-adc-2219','paris_dg'),('111-adc-2231','paris_b'),('111-adc-2239','paris_c'),('111-adc-10444','paris_d'),('1958-07-07_De_Gaulle_And_Dulles_Meet','dg58'))))
