from faster_whisper import WhisperModel
import glob
m=WhisperModel('base',device='cpu',compute_type='int8',cpu_threads=2)
for f in sorted(glob.glob('vo/*.wav')):
    s,_=m.transcribe(f,language='id');print(f[-6:-4],' '.join(x.text for x in s))
