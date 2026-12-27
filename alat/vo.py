import re,soundfile as sf,numpy as np
from supertonic import TTS
s=open('/home/user/saehyo-misi/src/jalur.js').read()
L=re.findall(r"\[(\d+(?:\.\d+)?),'([^']+\.)'\]",s[s.index('export const RADIO'):s.index('export const FASE')])
t=TTS(model="supertonic-3",model_dir="m",auto_download=False);v=t.get_voice_style(voice_name="M1")
for i,(a,x) in enumerate(L):
    y=x.replace('Saehyo Ramen','Saehyo Ramen')
    w,_=t.synthesize(y,voice_style=v,lang="id",speed=.88);w=np.asarray(w).ravel()
    n=np.where(np.abs(w)>.01)[0];w=w[max(0,n[0]-800):n[-1]+2500]
    sf.write(f'vo/{i:02}.wav',w,t.sample_rate if hasattr(t,'sample_rate') else 44100);print(a,x,round(len(w)/44100,2))
