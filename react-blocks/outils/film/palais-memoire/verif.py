import json,os,subprocess,math
from concurrent.futures import ThreadPoolExecutor as E
F=json.load(open(f"film_{os.environ['PARTIE']}.json")); R=[q for q in F['plans'] if q['type']!='noir']
def n(q):
    f=f"rendu/{q['id']}.mp4"
    if not os.path.exists(f): return q['n'],'ABSENT'
    r=subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets,width,height,pix_fmt','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(','); a=math.ceil(q['d']*24)+2
    return None if r==['1920','804','yuv420p10le',str(a)] else (q['n'],r,a)
with E(4) as e: M=[x for x in e.map(n,R) if x]
print(len(R),'plans ; anomalies :',M)
