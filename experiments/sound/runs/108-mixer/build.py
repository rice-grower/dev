"""Build a portable local player, using only adopted artwork and recordings."""
import base64, wave, array
from pathlib import Path
root=Path(__file__).resolve().parent
design=root/'../../../design'
def encode(b): return base64.b64encode(b).decode()
def pcm(name):
    with wave.open(str(root/f'../107-circle/{name}.wav')) as w:
        assert w.getparams()[:4]==(2,2,48000,96000)
        return array.array('h',w.readframes(96000))
g=pcm('G')
b=pcm('B')
# Before the overlap the adopted mix is entirely brush. In the overlap
# recover the -2 dB brush from B and retain the PCM residual for the grain.
for i,v in enumerate(b):
    b[i]=g[i] if i<2*13392 else round(v*10**(-2/20))
    g[i]-=b[i]
assert not any(b[34000:]) and not any(g[96000:])
old=(root/'../108-circle/index.html').read_text()
scene=old[old.index('<svg width'):old.index('<nav>')].replace(' aria-live="polite"','')
css=old[old.index('main{'):old.index('nav{')].replace('min(100vw,150vh,1600px)','100%').replace('../../../design/runs/100-mac/autumn.png','data:image/png;base64,'+encode((design/'runs/100-mac/autumn.png').read_bytes()))
drawing=old[old.index('// 第78回'):old.index('let raf,active')]
html=(root/'panel.html').read_text()
for k,v in dict(css=css,scene=scene,grain=(design/'patterns/f-husk/grain.js').read_text(),drawing=drawing,brush=encode(b[:34000].tobytes()),seed=encode(g[26784:96000].tobytes()),js=(root/'mix.js').read_text()).items():
    html=html.replace('{{'+k+'}}',v)
(root/'index.html').write_text(html)
