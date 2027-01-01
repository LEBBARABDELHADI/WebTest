# chaque phrase est-elle comprise DANS le mixage final (musique et bruitages compris) ?
import torch,soundfile as sf,re,unicodedata,difflib,json,warnings; warnings.filterwarnings('ignore'); torch.set_num_threads(1)
from transformers import WhisperProcessor,WhisperForConditionalGeneration; from scipy.signal import resample_poly
p=WhisperProcessor.from_pretrained('whisper'); m=WhisperForConditionalGeneration.from_pretrained('whisper').eval(); F=json.load(open('film.json')); X,SR=sf.read('mix.wav'); R=[]
def n(s): s=unicodedata.normalize('NFD',s.lower()); return re.sub(r'[^a-z0-9]+',' ',''.join(c for c in s if unicodedata.category(c)!='Mn')).strip()
import sys; T=[q for q in F['voix'] if len(sys.argv)<2 or q['cle'] in sys.argv[1].split(',')]; PAS=8 if len(sys.argv)<2 else 1
for i in range(0,len(T),PAS):
    L=T[i:i+PAS]; A=[resample_poly(X[int((q['t']-.3)*SR):int((q['t']+q['d']+.4)*SR)].mean(1),1,3) for q in L]; x=p(A,sampling_rate=16000,return_tensors='pt').input_features
    with torch.no_grad(): o=m.generate(x,language='fr',task='transcribe',max_new_tokens=120)
    for q,r in zip(L,p.batch_decode(o,skip_special_tokens=True)):
        s=difflib.SequenceMatcher(None,n(q['texte']),n(r)).ratio(); R.append(s); print(f"{s:.2f} {q['cle']} {'' if s>.93 else '| '+q['texte']+' → '+r}",flush=True)
print('FINI moyenne',sum(R)/len(R))
