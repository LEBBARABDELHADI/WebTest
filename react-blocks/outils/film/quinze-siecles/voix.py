import asyncio,certifi,os,re,sys,subprocess,json; certifi.where=lambda:'/root/.ccr/ca-bundle.crt'
import edge_tts; from textes import T; from concurrent.futures import ThreadPoolExecutor as E
V={'R':('fr-FR-RemyMultilingualNeural','-9%','-3Hz'),'V':('fr-FR-VivienneMultilingualNeural','-7%','-1Hz')}
RO=[('Louis XVI','Louis seize'),('Louis XIV','Louis quatorze'),('Louis XIII','Louis treize'),('Louis XI ','Louis onze '),('Louis VII','Louis sept'),('Louis IX','Louis neuf'),('Charles VII','Charles sept'),('Charles VI,','Charles six,'),('Charles V,','Charles cinq,'),('Charles X','Charles dix'),('Henri IV','Henri quatre'),('Léon III','Léon trois'),('Urbain II','Urbain deux'),('François Ier','François premier'),('1er ','premier '),('le 8 mai','le huit mai'),('8 mars','huit mars'),('6 mars','six mars'),('6 juin','six juin'),('7 mai','sept mai'),('8 juin','huit juin'),('Alésia','Alésia'),('Gozlin','Gauzelin'),('Saint-Clair-sur-Epte','Saint-Clair sur Epte'),('Abd al-Rahman','Abderrahmane')]
def dit(s):
    s=s.replace('’',"'")
    for a,b in RO:
        if a in ('8 mai',): continue
        s=re.sub(r'(?<!\d)'+re.escape(a),b,s) if a[0].isdigit() else s.replace(a,b)
    return s
async def un(k,v,t,sem):
    f=f'voix/{k}.mp3'; m=f'voix/{k}.txt'; d=dit(t)+v
    if os.path.exists(f) and os.path.getsize(f)>2000 and os.path.exists(m) and open(m).read()==d: return
    async with sem:
        for e in range(6):
            try: await edge_tts.Communicate(dit(t),V[v][0],rate=V[v][1],pitch=V[v][2]).save(f); open(m,'w').write(d); return
            except Exception as x: err=x; await asyncio.sleep(1+2*e)
        print('ERR',k,err)
async def main():
    s=asyncio.Semaphore(5); await asyncio.gather(*(un(k,v,t,s) for k,v,p,t in T))
if __name__=='__main__':
    asyncio.run(main())
    def net(k): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'voix/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',f'voix/{k}.wav'])
    with E(4) as e: list(e.map(net,[k for k,*_ in T]))
    import soundfile as sf; D={k:sf.info(f'voix/{k}.wav').duration for k,*_ in T}; json.dump(D,open('durees.json','w')); print(len(D),'répliques',round(sum(D.values())),'s',sum(len(t.split()) for *_,t in T),'mots'); print({k:round(v,1) for k,v in D.items()})
