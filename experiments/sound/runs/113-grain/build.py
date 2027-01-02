from pathlib import Path
import array,base64,io,wave,subprocess,json
tmp=Path('../../../../tmp/k113')
tmp.mkdir(parents=True,exist_ok=True)
def enc(b):return base64.b64encode(b).decode()
def wav(p):
 with wave.open(p) as f:
  assert f.getparams()[:3]==(2,2,48000)
  return array.array('h',f.readframes(f.getnframes()))
def pack(a):
 b=io.BytesIO()
 with wave.open(b,'wb') as w:
  w.setparams((2,2,48000,0,'NONE',''));w.writeframes(a.tobytes())
 return b.getvalue()
S=96000
wind,insects=[array.array('h',(tmp.parent/'komachi109'/(k+'.pcm')).read_bytes()) for k in 'WI']
field=wav('../110-harvest/FG.wav')
def blend(x):
 x=min(1,max(0,x));return x*x*(3-2*x)
def bed(i):return .8*wind[i]+.29*insects[i]
# Uninterrupted harvest and a seven second loop beginning at 8 s.
for i in range(7*S,8*S):
 f=blend((i-7*S)/S)
 field[i]=round(field[i]*(1-f)+bed(i-7*S)*f)
field.extend(round(bed(i+S)*(1-blend(i/S-6))+bed(i%S)*blend(i/S-6)) for i in range(7*S))
tracks=dict(field=field,page=wav('../111-page/G.wav'),note=wav('../112-pencil/G.wav'),seal=wav('../107-circle/G.wav'))
mix=array.array('f',field+field[8*S:]*2+field[8*S:9*S])
for name,at,g in [('page',8.5,.56),('note',11,1),('seal',22,.86)]:
 for i,x in enumerate(tracks[name]):mix[int(at*S)+i]+=x*g
assert max(map(abs,mix))<32767
(tmp/'mix.wav').write_bytes(pack(array.array('h',(round(x*blend((30-i/S)/1.4)) for i,x in enumerate(mix)))))
urls=['data:image/jpeg;base64,'+enc(subprocess.check_output(['magick',p,'-quality','95','jpg:-'])) for p in ['../../../design/runs/100-mac/autumn.png','../110-harvest/after.png']]
def read(p):return Path(p).read_text()
js='const urls='+json.dumps(urls)+',audioData='+json.dumps({k:enc(pack(a)) for k,a in tracks.items()})+';\n'
js+='\n'.join(map(read,['../../../design/patterns/f-husk/grain.js','../110-harvest/scene.js','story.js','play.js']))
Path('index.html').write_text(read('template.html').replace('@JS@',js))
