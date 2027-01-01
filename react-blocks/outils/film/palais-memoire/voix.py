import asyncio,certifi,os,re,sys,subprocess,json; certifi.where=lambda:'/root/.ccr/ca-bundle.crt'
import edge_tts; from textes import repliques; T=list(repliques()); from concurrent.futures import ThreadPoolExecutor as E
V={'R':('fr-FR-RemyMultilingualNeural','-9%','-3Hz'),'V':('fr-FR-VivienneMultilingualNeural','-7%','-1Hz')}
RO=[('Louis XVIII','Louis dix-huit'),('Louis XVI','Louis seize'),('Louis XIV','Louis quatorze'),('Charles X ','Charles dix '),('Henri IV','Henri quatre'),('Napoléon III','Napoléon trois'),('1er ','premier '),('Schoelcher','Chœlchère'),('UNESCO','Unesco'),('IVG','I V G'),('Évin','Évin'),('26 août','vingt-six août'),('25 août','vingt-cinq août'),('10 août','dix août')]
def dit(s):
    s=s.replace('’',"'")
    for a,b in RO:
        s=re.sub(r'(?<!\d)'+re.escape(a),b,s) if a[0].isdigit() else s.replace(a,b)
    return s
async def flux(k,v,t,f):
    # son et instant de chaque mot
    c=edge_tts.Communicate(dit(t),V[v][0],rate=V[v][1],pitch=V[v][2],boundary='WordBoundary'); b=b''; M=[]
    async for x in c.stream():
        if x['type']=='audio': b+=x['data']
        elif x['type']=='WordBoundary': M.append((round(x['offset']/1e7,3),round(x['duration']/1e7,3),x['text']))
    assert len(b)>2000 and M; open(f,'wb').write(b); json.dump(M,open(f'voix/{k}.json','w'),ensure_ascii=False)
async def un(k,v,t,sem):
    f=f'voix/{k}.mp3'; m=f'voix/{k}.txt'; d=dit(t)+v
    if os.path.exists(f) and os.path.getsize(f)>2000 and os.path.exists(f'voix/{k}.json') and os.path.exists(m) and open(m).read()==d: return
    async with sem:
        for e in range(6):
            try: await flux(k,v,t,f); open(m,'w').write(d); return
            except Exception as x: err=x; await asyncio.sleep(1+2*e)
        print('ERR',k,err)
async def main():
    s=asyncio.Semaphore(5); await asyncio.gather(*(un(k,v,t,s) for k,v,p,t in T))
if __name__=='__main__':
    asyncio.run(main())
    def net(k): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'voix/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',f'voix/{k}.wav'])
    with E(4) as e: list(e.map(net,[k for k,*_ in T]))
    import numpy as np,soundfile as sf
    def tete(k):
        x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'voix/{k}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); i=int(np.argmax(np.abs(x)>10**(-45/20))); return k,i/16000
    with E(4) as e: Z=dict(e.map(tete,[k for k,*_ in T]))
    json.dump({k:[(round(max(a-Z[k],0),3),b,m) for a,b,m in json.load(open(f'voix/{k}.json'))] for k in Z},open('mots.json','w'),ensure_ascii=False)
    D={k:sf.info(f'voix/{k}.wav').duration for k,*_ in T}; json.dump(D,open('durees.json','w')); print(len(D),'répliques',round(sum(D.values())),'s',sum(len(t.split()) for *_,t in T),'mots'); print({k:round(v,1) for k,v in D.items()})
