from pathlib import Path
import wave, array
def fade(t):
    t=min(1,max(0,t))
    return t*t*(3-2*t)
with wave.open('../109-wind/G.wav') as w:
    params=w.getparams()
    assert params[:4]==(2,2,48000,384000)
    samples=array.array('h',w.readframes(384000))
for n in range(384000):
    t=n/48000
    level=1-.985*fade((t-3.60)/.18)*(1-fade((t-4.42)/.84))
    for j in [2*n,2*n+1]:samples[j]=round(samples[j]*level)
with wave.open('FG.wav','wb') as w:
    w.setparams(params)
    w.writeframes(samples.tobytes())
