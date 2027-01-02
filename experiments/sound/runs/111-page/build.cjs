const fs=require('fs'),tmp='../../../../tmp/komachi111/',read=f=>fs.readFileSync(f,'utf8'),write=fs.writeFileSync
const raw={},encoded={}
for(const k of 'ABCDEFGW'){
 const b=fs.readFileSync(tmp+k+'.pcm')
 raw[k]=new Int16Array(b.buffer,b.byteOffset,b.length/2)
 encoded[k]=b.toString('base64')
}
const sound=read('sound.js')
eval(sound+`
const reel=new Float32Array(14*sr*2)
for(const [i,k] of [...keys].entries()){
 const a=render(k,init)
 write(k+'.wav',wav(a));reel.set(a,i*4*sr)
}
write('A-G.wav',wav(reel))`)
if(fs.existsSync('ui.js'))write('index.html',read('page.html').replace('@ART@',fs.readFileSync(tmp+'bg.jpg').toString('base64')).replace('@SCRIPT@',()=>sound+'\nconst sources='+JSON.stringify(encoded)+'\n'+read('ui.js')))
