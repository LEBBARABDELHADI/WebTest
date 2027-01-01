import json,urllib.request,urllib.parse,os,subprocess
for i,n in (('1959-01-12_5th_Republic','rep5'),('1960-11-17_Algeria','algerie'),('111-m-61-r1','armistice'),('1962-03-22_Uneasy_Peace','algerie2'),('gov.archives.arc.649319','degaulle60')):
    d=json.load(urllib.request.urlopen(f'https://archive.org/metadata/{i}',timeout=30)); F=[f for f in d['files'] if f['name'].lower().endswith(('.mpeg','.mpg','.mp4'))]; F.sort(key=lambda f:(f['name'].lower().endswith(('.mpeg','.mpg')),int(f.get('size',0))),reverse=True)
    if not F: print(i,'-'); continue
    f=F[0]; e=f['name'].rsplit('.',1)[1]; print(i,f['name'],int(f['size'])//10**6,'Mo',flush=True)
    if int(f['size'])>900e6: f=min(F,key=lambda f:abs(int(f['size'])-3e8)); e=f['name'].rsplit('.',1)[1]
    subprocess.run(['curl','-sL','--retry','3','-o',f'{n}.{e}.part',f'https://archive.org/download/{i}/'+urllib.parse.quote(f['name'])]); os.rename(f'{n}.{e}.part',f'{n}.{e}')
