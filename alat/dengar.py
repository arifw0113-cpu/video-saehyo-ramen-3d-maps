# cek pelafalan: semua baris radio digabung, lalu ditranskrip sekali
from faster_whisper import WhisperModel
import glob,numpy as np,soundfile as sf
from scipy.signal import resample_poly
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3)
w=np.concatenate([np.r_[resample_poly(sf.read(f)[0],160,441),np.zeros(6400)] for f in sorted(glob.glob('audio/vo/*.wav'))]).astype('float32')
s,_=m.transcribe(w,language='id',beam_size=1)
for x in s:print(round(x.start,1),x.text,flush=True)
