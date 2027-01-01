# assemble les tuiles : relief (m), satellite, masque France, rivières (avancement le long du cours), frontières ; tout en pixels de la zone
import numpy as np, cv2, math, sys, os, shapefile
from PIL import Image, ImageDraw
W=os.path.dirname(os.path.abspath(__file__))
Z={'france':(9,246,271,169,191),'montblanc':(12,2120,2131,1454,1464)}
def px(nom,lon,lat):
    z,x0,_,y0,_=Z[nom]; n=2**z*256; return (np.asarray(lon)+180)/360*n-x0*256, (1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-y0*256
def metres(nom,lat=46.5): return 156543.034*math.cos(math.radians(lat))/2**Z[nom][0]
def assembler(nom):
    z,x0,x1,y0,y1=Z[nom]; H,L=(y1-y0+1)*256,(x1-x0+1)*256; D=np.zeros((H,L),np.float32); S=np.zeros((H,L,3),np.uint8)
    for x in range(x0,x1+1):
        for y in range(y0,y1+1):
            d=cv2.imread(f'{W}/tuiles/{nom}/d{x}_{y}.png').astype(np.float32); D[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=d[...,2]*256+d[...,1]+d[...,0]/256-32768
            S[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=cv2.imread(f'{W}/tuiles/{nom}/s{x}_{y}.jpg')[...,::-1]
    return D,S
if __name__=='__main__':
    for nom in Z:
        D,S=assembler(nom); np.save(f'{W}/c_{nom}_d.npy',D); np.save(f'{W}/c_{nom}_s.npy',S); print(nom,D.shape,D.min(),D.max(),S.mean((0,1)))
    D=np.load(f'{W}/c_france_d.npy'); H,L=D.shape; nom='france'
    r=shapefile.Reader(f'{W}/ne/ne_10m_admin_0_countries',encoding='utf-8'); ch=[f[0] for f in r.fields[1:]]; pays={}
    for s,a in zip(r.shapes(),r.records()): pays[a[ch.index('ADMIN')]]=s
    def masque(s,ss=1):
        m=Image.new('L',(L,H),0); d=ImageDraw.Draw(m); P=list(s.parts)+[len(s.points)]
        for a,b in zip(P,P[1:]):
            q=np.array(s.points[a:b]); 
            if q[:,0].max()<-8 or q[:,0].min()>12 or q[:,1].max()<40: continue
            x,y=px(nom,q[:,0],q[:,1]); d.polygon(list(zip(x,y)),fill=255)
        return np.array(m)
    F=masque(pays['France']); terre=np.zeros((H,L),np.uint8)
    for n,s in pays.items():
        b=s.bbox
        if b[2]>-9 and b[0]<13 and b[3]>40 and b[1]<53: terre=np.maximum(terre,masque(s))
    V=np.zeros((H,L),np.uint8)
    for k,n in enumerate(['Germany','Andorra','Belgium','Spain','Italy','Luxembourg','Monaco','Switzerland'],1): V[masque(pays[n])>0]=k
    np.save(f'{W}/c_france_m.npy',F); np.save(f'{W}/c_france_t.npy',terre); np.save(f'{W}/c_france_v.npy',V)
    # fleuves : tronçons mis bout à bout de la source à la mer
    cours={'loire':['Loire'],'seine':['Seine'],'garonne':['Garonne','Gironde'],'rhone':['Rhône','Rhone'],'rhin':['Rhine','Rhein','Rhin']}
    T=[]
    for f in ('ne_10m_rivers_lake_centerlines','ne_10m_rivers_europe'):
        q=shapefile.Reader(f'{W}/ne/{f}',encoding='utf-8'); c=[x[0] for x in q.fields[1:]]; i=c.index('name')
        for s,a in zip(q.shapes(),q.records()):
            if a[i] and s.points: T.append((a[i],s))
    R={}
    for k,noms in cours.items():
        g=[]
        for n,s in T:
            if n in noms and s.bbox[0]<12 and s.bbox[2]>-6 and s.bbox[3]>41:
                P=list(s.parts)+[len(s.points)]; g+=[np.array(s.points[a:b]) for a,b in zip(P,P[1:])]
        R[k]=g; print(k,len(g),[tuple(np.round(x[0],2))+tuple(np.round(x[-1],2)) for x in g][:9])
    np.save(f'{W}/fleuves.npy',np.array(R,dtype=object),allow_pickle=True)
