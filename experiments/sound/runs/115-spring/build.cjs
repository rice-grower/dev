const fs=require('fs'),tmp='../../../../tmp/komachi115/',read=f=>fs.readFileSync(f,'utf8'),write=fs.writeFileSync
const raw={},encoded={}
for(const k of 'ABCDEFGWT'){
 const b=fs.readFileSync(tmp+k+'.pcm')
 raw[k]=new Int16Array(b.buffer,b.byteOffset,b.length/2)
 encoded[k]=b.toString('base64')
}
const sound=read('sound.js')
eval(sound+`
const reel=new Float32Array(56*sr*2)
for(const [i,k] of [...keys].entries()){
 const a=mix(layers(k))
 write(k+'.wav',wav(a));reel.set(a,i*16*sr)
}
write('A-G.wav',wav(reel))
write('winter-G.wav',wav(mix(transition('G'))))`)
if(fs.existsSync('ui.js'))write('index.html',read('page.html').replace('@ART@',fs.readFileSync(tmp+'spring.jpg').toString('base64')) .replace('@WINTER@',fs.readFileSync(tmp+'winter.jpg').toString('base64')).replace('@SCRIPT@',()=>sound+'\nconst sources='+JSON.stringify(encoded)+'\n'+read('ui.js')))
