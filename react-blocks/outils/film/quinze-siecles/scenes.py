# nom | source | début | durée — extraits à la source, sans télécharger les films entiers
import subprocess,sys,os; from concurrent.futures import ThreadPoolExecutor as E
A='https://archive.org/download/'
F=dict(vik=A+'the-viking_1928_202505/the-viking_1928.mp4',rob=A+'robin-hood-1922/robin%20hood%20(1922).mp4',hun=A+'The_Hunchback_of_Notre_Dame/The_Hunchback_of_Notre_Dame.mpeg',
 int=A+'INTOLERANCE_201407/Intolerance-v2.mp4',joa=A+'jeanne-d-arc-joan-the-woman-1916-muet/Jeanne%20d%27Arc%20(%20Joan%20the%20Woman%20)%20-%201916%20(%20Muet%20).mp4',
 orp=A+'Orphans3/Orphans%20of%20the%20Storm.mp4',sca=A+'scaramouche-1923-tmdb97716/Scaramouche%20(1923).mp4',mou=A+'The_Three_Musketeers/TheThreeMusketeers.avi',
 iro=A+'1929-the-iron-mask_202506/1929%20%20The%20Iron%20Mask.mp4',ben=A+'ben-hur-a-tale-of-the-christ-1925/Ben-Hur%20A%20Tale%20of%20the%20Christ%20(1925).mp4',
 bel=A+'the-beloved-rogue_1927/the-beloved-rogue_1927.mp4',fau=A+'Faust1926_201706/Faust%20(1926).mp4',
 eag=A+'the-fighting-eagle_1927/the-fighting-eagle_1927.mp4')
def prend(l):
    n,f,t,d=[x.strip() for x in l.split('|')]; o=f'films/b_{n}.mp4'
    if os.path.exists(o) and os.path.getsize(o)>20000: return n,'déjà'
    r=subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',t,'-i',F[f],'-t',d,'-an','-c:v','libx264','-crf','12','-preset','veryfast','-pix_fmt','yuv420p',o],capture_output=True,text=True,timeout=100)
    return n,os.path.getsize(o)//1000 if os.path.exists(o) else r.stderr[-200:]
if __name__=='__main__':
    L=[l for l in open(sys.argv[1]).read().strip().split('\n') if l and l[0]!='#']
    with E(4) as e:
        for r in e.map(prend,L): print(*r,flush=True)
