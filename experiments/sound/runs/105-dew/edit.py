"""python3 edit.py [A〜G の各フォルダがある原音ディレクトリ]"""
import sys, subprocess, wave
from pathlib import Path
import numpy as np

base = Path(__file__).resolve().parent
source = Path(sys.argv[1]) if len(sys.argv)>1 else base/'../../../../tmp/komachi105'
rate = 48000
t = np.arange(int(2.5*rate))/rate

def read(k):
    p, = (source/k).glob('*.wav')
    with wave.open(str(p)) as w:
        assert (w.getframerate(),w.getnchannels(),w.getsampwidth()) == (rate,2,2)
        return np.frombuffer(w.readframes(len(t)), '<i2').reshape(-1,2)/32768

def export(name, x):
    path = base/(name+'.wav')
    assert np.max(abs(x)) < .94
    with wave.open(str(path),'wb') as w:
        w.setparams((2,2,rate,len(x),'NONE','NONE'))
        w.writeframes(np.round(x*32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(path),'-c:a','libmp3lame','-q:a','2',str(path.with_suffix('.mp3'))],check=True)

def fade(start,end):
    return (.5+.5*np.cos(np.pi*np.clip((t-start)/(end-start),0,1)))[:,None]

clips=[]
for k,db,tail in zip('ABCDEFG',[-3,-5,26,7,6,11,-4],[.55,.85,1.35,.65,1.98,.68,.82]):
    x=read(k)*10**(db/20)*fade(tail,tail+.2)
    if k=='C':
        x=.63*np.tanh(x/.63)
    if k=='G':
        # 水の立ち上がりを残し、Eの光を後ろに薄く重ねる。
        x+=np.roll(read('E'),round(.072*rate),axis=0)*10**(-10/20)*fade(.91,1.22)
    x*=1-fade(0,.015)
    clips.append(x)
    export(k,x)
export('A-G',np.concatenate(clips))
