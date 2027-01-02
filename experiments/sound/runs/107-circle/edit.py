"""python3 edit.py [A〜Gの原音フォルダがある場所]"""
from pathlib import Path
import os, sys, wave, array, math, subprocess
base = Path(__file__).resolve().parent
source = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else base/'../../../../tmp/komachi107'
os.chdir(base)
rate=48000
size=2*rate*2
def layer(k,start,end,db,delay=0,fade=.045,attack=.012,filters='anull'):
    p,=(source/k).glob('*.wav')
    buf=array.array('f',subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-af',filters,'-f','f32le','-']))
    x=[0.0]*size
    data=buf[2*round(rate*start):2*round(rate*end)]
    for i,v in enumerate(data):
        t=(i//2)/rate
        f=min(1,t/attack,max(0,(end-start-t)/fade))
        x[2*round(delay*rate)+i]=v*10**(db/20)*math.sin(math.pi*f/2)**2
    return x
def mix(*tracks):
    return list(map(sum,zip(*tracks)))
def brush(gain=0):
    swish=layer('B',.393,.538,17+gain,0,.024,.027,'highpass=f=240')
    tail=[0.0]*round(.112*rate)*2+list(reversed(swish[:round(.145*rate)*2]))
    tail.extend([0.0]*(size-len(tail)))
    return mix(swish,[v*.64 for v in tail],layer('A',.442,.774,13+gain,.01,.086,.074,'lowpass=f=3400'))
def export(k,x):
    peak=max(map(abs,x))
    print(k,round(peak,3))
    assert peak<.96
    with wave.open(k+'.wav','wb') as w:
        w.setparams((2,2,rate,0,'NONE','NONE'))
        w.writeframes(array.array('h',(round(32767*v) for v in x)).tobytes())
    subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.wav','-codec:a','libmp3lame','-q:a','2',k+'.mp3'],check=True)
clips=[
 layer('A',.274,.98,22,filters='highpass=f=340'),
 brush(),
 layer('C',.145,.47,-2),
 layer('D',.286,.675,-8),
 layer('E',.218,.94,3),
 layer('F',.332,.992,1),
 mix(brush(-2),layer('G',.352,1.055,0,.279,.115))
]
for k,x in zip('ABCDEFG',clips): export(k,x)
export('A-G',sum(clips,[]))
