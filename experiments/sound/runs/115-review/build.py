from pathlib import Path
import re,base64,json,wave,io
def read(p):return Path(p).read_text()
base=read('../113-grain/index.html')
urls,tracks=map(json.loads,re.search(r'const urls=(\[.*?\]),audioData=(\{.*?\});',base).groups())
for season,src in [('winter','../114-winter'),('spring','../115-spring')]:
 urls.append('data:image/jpeg;base64,'+re.search(r'<img src="data:image/jpeg;base64,([^"]+)"',read(src+'/index.html'))[1])
def enc(b):return base64.b64encode(b).decode()
audio=Path('../115-spring/winter-G.wav').read_bytes()
tracks['year']=enc(audio)
with wave.open(io.BytesIO(audio)) as w:
 assert w.getparams()[:3]==(2,2,48000)
 a=w.readframes(w.getnframes())
# Extend the quiet gap at 5.5 seconds with a short crossfade at each end.
import array
x=array.array('h',a)
s=96000
start=int(5.5*s);fade=int(.05*s)
y=x[:start]+x[start-s:start]+x[start:]
for n in range(fade):
 for ch in range(2):
  i=start+2*(n//2)+ch
  if n%2==0:y[i]=round(x[i]*(1-n/fade)+x[i-s]*n/fade)
b=io.BytesIO()
with wave.open(b,'wb') as w:
 w.setparams((2,2,48000,0,'NONE',''));w.writeframes(y.tobytes())
tracks['long']=enc(b.getvalue())
js='const urls='+json.dumps(urls)+',audioData='+json.dumps(tracks)+';\n'
js+='\n'.join(map(read,['../../../design/patterns/f-husk/grain.js','../110-harvest/scene.js','../113-grain/story.js','state.js','play.js']))
Path('index.html').write_text(read('template.html').replace('@JS@',js))
