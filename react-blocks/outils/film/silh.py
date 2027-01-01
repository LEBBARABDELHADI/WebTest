# silhouettes d'animaux libres de droits (PhyloPic), licence lue pour chacune
import json,urllib.request,urllib.parse,concurrent.futures as cf
H={'User-Agent':'histoire-film/1.0 (educational)','Accept':'application/vnd.phylopic.v2+json'}
def j(u): return json.load(urllib.request.urlopen(urllib.request.Request('https://api.phylopic.org'+u,headers=H),timeout=20))
b=j('/')['build']; print('build',b)
def cherche(n):
    o=[]
    try:
        r=j(f'/nodes?build={b}&filter_name={urllib.parse.quote(n)}&page=0&embed_items=true'); 
        for it in r['_embedded']['items'][:2]:
            uu=it['uuid']; q=j(f'/images?build={b}&filter_clade={uu}&page=0&embed_items=true')
            for im in q['_embedded']['items'][:14]:
                l=im['_links']; lic=l['license']['href']
                if 'zero' in lic or 'mark' in lic: o.append((n,im['uuid'],lic,im.get('attribution'),l['rasterFiles'][0]['href'],l['self'].get('title')))
    except Exception as e: o.append((n,'ERR',str(e)[:90]))
    return o
with cf.ThreadPoolExecutor(6) as ex: R=sum(ex.map(cherche,['equus','bos primigenius','bos','cervus elaphus','bison','megaloceros','capra ibex']),[])
json.dump(R,open('silh/liste.json','w'),indent=1)
def dl(a):
    i,r=a
    if r[1]!='ERR': open(f'silh/{i}.png','wb').write(urllib.request.urlopen(urllib.request.Request(r[4],headers={'User-Agent':H['User-Agent']}),timeout=25).read())
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(dl,enumerate(R)))
for i,r in enumerate(R): print(i,r[0],r[2],r[3],r[-1])
