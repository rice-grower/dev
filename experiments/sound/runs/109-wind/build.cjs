const fs=require('fs'),sp=require('child_process')
const {choices,mix,wave,count}=require('./sound.js')
const tmp='../../../../tmp/komachi109/'
const files={},stems={}
for(const key of 'WRIF'){
 const data=fs.readFileSync(tmp+key+'.pcm')
 files[key]=data.toString('base64')
 stems[key]=new Int16Array(data.buffer,data.byteOffset,data.length/2)
 if(stems[key].length!==(key==='F'?96000:count*2))throw Error(key)
}
if(!process.argv.includes('panel')){
 const all=new Int16Array(7*count*2)
 function save(name,pcm){
  fs.writeFileSync(name+'.wav',Buffer.from(wave(pcm)))
  sp.execFileSync('ffmpeg',['-v','error','-y','-i',name+'.wav','-c:a','libmp3lame','-q:a','2',name+'.mp3'])
 }
 for(const [j,k] of [...'ABCDEFG'].entries()){
  const {out,peak}=mix(k,choices[j].slice(2),stems)
  console.log(k,peak)
  save(k,out);all.set(out,j*count*2)
 }
 save('A-G',all)
}
if(fs.existsSync('panel.html')){
 const read=f=>fs.readFileSync(f,'utf8')
 fs.writeFileSync('index.html',read('panel.html')
 .replace('ARTWORK',fs.readFileSync('../../../design/runs/100-mac/autumn.png').toString('base64'))
 .replace('SOUND_ENGINE',()=>read('sound.js'))
 .replace('SOURCES',()=>JSON.stringify(files))
 .replace('PLAYER_CODE',()=>read('player.js')))
}
