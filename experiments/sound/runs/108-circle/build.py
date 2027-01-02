import wave,sys,subprocess as sp
from pathlib import Path
tmp=Path('../../../../tmp/k108')
tmp.mkdir(exist_ok=True,parents=True)
def sound(k):
    with wave.open('../107-circle/'+k+'.wav') as w:
        assert w.getparams()[:4]==(2,2,48000,96000)
        return bytes(60000*4)+w.readframes(96000)+bytes(12000*4)
def write(p,data):
    with wave.open(str(p),'wb') as w:
        w.setparams((2,2,48000,0,'NONE','NONE'))
        w.writeframes(data)
write('compare.wav',sound('B')+sound('G'))
if 'audio' in sys.argv:sys.exit()
def run(*args):sp.run(['ffmpeg','-v','error','-y',*args],check=True)
for i in range(210):
    f=tmp/('f%03d.png'%i)
    if not f.exists():f.symlink_to(str(max(0,min(24,i-75)))+'.png')
run('-framerate','60','-i',str(tmp/'f%03d.png'),'-vf','scale=out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-c:v','libx264','-crf','15',str(tmp/'silent.mp4'))
for k in 'BG':
    write(tmp/(k+'.wav'),sound(k))
    run('-i',str(tmp/'silent.mp4'),'-i',str(tmp/(k+'.wav')),'-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',k+'.mp4')
    sp.run(['magick','-size','90x90','xc:#2d2020e6','-font','/System/Library/Fonts/Supplemental/Georgia.ttf','-pointsize','52','-gravity','center','-fill','#ffebc7','-annotate','+0+0',k,str(tmp/(k+'-tag.png'))],check=True)
run('-stream_loop','1','-i',str(tmp/'silent.mp4'),'-i',str(tmp/'B-tag.png'),'-i',str(tmp/'G-tag.png'),'-i','compare.wav','-filter_complex',"[0:v][1:v]overlay=44:44:enable='lt(t,3.5)'[a];[a][2:v]overlay=44:44:enable='gte(t,3.5)'[v]",'-map','[v]','-map','3:a','-c:v','libx264','-crf','15','-colorspace','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart','B-G.mp4')
