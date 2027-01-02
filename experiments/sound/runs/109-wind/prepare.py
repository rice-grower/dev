"""Prepare the local Sound recordings for both offline export and Web Audio."""
from pathlib import Path
import subprocess,wave
here=Path(__file__).resolve().parent
tmp=here/'../../../../tmp/komachi109'
for key,fx in [('W','highpass=f=65,volume=7'),('R','highpass=f=170,volume=0.95'),('I','bandpass=f=5100:width_type=h:width=900,bandpass=f=5100:width_type=h:width=1250,volume=74')]:
    src,=(tmp/key).glob('*.wav')
    subprocess.run(['ffmpeg','-v','error','-y','-i',str(src),'-af',fx,'-f','s16le',str(tmp/(key+'.pcm'))],check=True)
with wave.open(str(here/'../107-circle/F.wav')) as w:(tmp/'F.pcm').write_bytes(w.readframes(48000))
