const $=id=>document.getElementById(id),intro=document.querySelector('aside'),message=document.querySelector('output')
let ac,clips,bus={},nodes=[],mode='idle',startAt,decision,choice,raf,version=0
prepared.then(()=>{frame(0);$('begin').disabled=false})
function levels(){
 for(const id of ['field','fx'])if(bus[id])bus[id].gain.setTargetAtTime($(id).value/90,ac.currentTime,.015)
}
for(const id of ['field','fx'])$(id).oninput=levels
function sound(id,at,vol){
 const b=ac.createBufferSource(),v=ac.createGain()
 b.buffer=clips[id];v.gain.value=vol
 if(id==='field'){b.loop=true;b.loopStart=8;b.loopEnd=15}
 b.connect(v).connect(bus[id==='field'?'field':'fx']);nodes.push(b);b.start(at)
 return v
}
let bedGain
function reset(){
 version++;cancelAnimationFrame(raf)
 nodes.forEach(n=>n.stop());nodes=[]
 mode='idle';choice='';decision=Infinity
 intro.hidden=false;$('options').hidden=$('again').hidden=true
 message.textContent='収穫のあと、来年の種籾をどうするか選べます。'
 prepared.then(()=>frame(0))
}
async function begin(){
 reset();const v=version;mode='loading';intro.hidden=true;message.textContent='秋の縁側へ……'
 try{
  ac??=new AudioContext()
  await ac.resume()
  clips??=Object.fromEntries(await Promise.all(Object.entries(audioData).map(async([k,a])=>[k,await ac.decodeAudioData(Uint8Array.from(atob(a),x=>x.charCodeAt(0)).buffer)])))
  if(v!==version)return
  for(const id of ['field','fx']){bus[id]??=ac.createGain();bus[id].disconnect();bus[id].connect(ac.destination)}
  levels();startAt=ac.currentTime+.08
  bedGain=sound('field',startAt,1);sound('page',startAt+8.5,.56);sound('note',startAt+11,1)
  mode='harvest';tick()
 }catch(e){if(v===version){reset();message.textContent='音を開始できませんでした。30秒の見本もご覧いただけます。'}}
}
function choose(k){
 if(mode!=='wait')return
 mode='ending';$('options').hidden=true
 choice=k;decision=ac.currentTime+.05
 if(k==='take')sound('seal',decision,.86)
 bedGain.gain.setValueAtTime(1,decision+6.6);bedGain.gain.linearRampToValueAtTime(0,decision+8)
}
function tick(){
 const t=Math.max(0,ac.currentTime-startAt),delta=ac.currentTime-decision
 if(mode==='harvest'&&t>=14.2){mode='wait';$('options').hidden=false}
 let text=t<3?'山霞　／　第２世代':t<8.5?'刈り取りを終えて。':t<11?'農業手帳　／　山霞':t<14.2?'甘みと粘りが増し、香りは少し控えめです。':'この山霞を、来年に残しますか？'
 if(mode==='ending'){
  text=choice==='skip'?'今年は採らず、山霞の記録を残しました。':delta<1/3?'山霞の種籾を採っています。':'山霞の種籾を２単位、採りました。'
  if(delta>=8){nodes.forEach(n=>n.stop());nodes=[];mode='done';$('again').hidden=false}
 }
 if(message.textContent!==text)message.textContent=text
 frame(t,delta,choice)
 if(mode!=='done')raf=requestAnimationFrame(tick)
}
$('begin').onclick=$('again').onclick=begin
$('take').onclick=()=>choose('take');$('skip').onclick=()=>choose('skip');$('reset').onclick=reset
