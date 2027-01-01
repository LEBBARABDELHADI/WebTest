import asyncio,certifi,os,re,sys,subprocess; certifi.where=lambda:'/root/.ccr/ca-bundle.crt'
import edge_tts; from textes import T
V={'R':('fr-FR-RemyMultilingualNeural','-9%','-3Hz'),'V':('fr-FR-VivienneMultilingualNeural','-7%','-1Hz')}
def dit(s): return s.replace('’',"'").replace('XIV','quatorze').replace('XVI','seize').replace('Henri IV','Henri quatre').replace('Napoléon III','Napoléon trois').replace('5 500','cinq mille cinq cents').replace('4 810','quatre mille huit cent dix').replace('18 000','dix-huit mille').replace('15 000','quinze mille').replace('6 juin','six juin').replace('8 mai','huit mai').replace('9 mai','neuf mai').replace('9 déc','neuf déc')
async def un(k,v,t,sem):
    f=f'voix/{k}.mp3'
    if os.path.exists(f) and os.path.getsize(f)>2000: return
    async with sem:
        for e in range(5):
            try: await edge_tts.Communicate(dit(t),V[v][0],rate=V[v][1],pitch=V[v][2]).save(f); return
            except Exception as x: err=x; await asyncio.sleep(1+e)
        print('ERR',k,err)
async def main():
    s=asyncio.Semaphore(6); await asyncio.gather(*(un(k,v,t,s) for k,v,p,t in T))
asyncio.run(main())
for k,*_ in T: subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'voix/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',f'voix/{k}.wav'])
import soundfile as sf; D={k:sf.info(f'voix/{k}.wav').duration for k,*_ in T}; print(len(D),'répliques',round(sum(D.values())),'s',sum(len(t.split()) for *_,t in T),'mots'); print({k:round(v,1) for k,v in D.items()})
