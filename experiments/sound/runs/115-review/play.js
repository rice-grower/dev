const $=id=>document.getElementById(id),intro=document.querySelector('aside'),message=document.querySelector('output')
let ac,clips,bus={},nodes=[],mode='idle',startAt,decision=Infinity,choice='',raf,version=0,extra=0,bedGain
function ticket(r,phase,choice){
 c.save()
 c.translate(1080,502);c.rotate(-.059)
 c.shadowColor='#35190785';c.shadowBlur=16;c.shadowOffsetY=12
 const h=393
 c.fillStyle='#a78a56';c.fillRect(-4,4,521,h)
 c.shadowColor='transparent';c.drawImage(paper,0,0,514,h)
 c.fillStyle='#39695c';c.fillRect(36,0,36,61)
 label(phase==='春'?'昨秋の収穫':phase==='冬'?'冬の手帳':'収穫の控え',99,56,29,'#56674a')
 line(40,84,427)
 label('山霞',46,162,55);label('第２世代',222,159,28)
 if(r.mark){
  c.save();c.translate(124,-143);c.scale(.53,.53);seal(1);c.restore()
 }
 const pending=!choice||choice==='take'&&!r.mark
 label(pending?'１年目　 第33週':r.mark?'採取済み　　２単位':'未採取　　　０単位',47,238,35)
 line(44,261,427)
 label(pending?'自殖':r.mark?'種籾と収穫記録':'収穫記録あり',48,311,28,'#586450')
 if(phase==='春')label(r.mark?'使用期限　第16週末':'採取期限　第16週末',48,360,27)
 if(phase==='冬')label('甘みと粘りが増した年',48,360,27)
 c.restore()
}
function paint(t,delta){
 const r=record(choice,delta,extra),phase=season(delta,extra)
 draw(t)
 if(t>10)leaf(t,90,-32,.66,10+Math.floor((t-10)/13)*13)
 // The paper record stays opaque across the two dissolves.
 const snow=smooth((delta-7)/2),spring=smooth((delta-13.9-extra)/2.4)
 if(snow){c.globalAlpha=snow;c.drawImage(pictures[2],0,0,W,H)}
 if(spring){c.globalAlpha=spring;c.drawImage(pictures[3],0,0,W,H)}
 c.globalAlpha=1
 if(snow&&!spring){
  c.save()
  for(let j=0;j<45;j++){
   const u=(j*.137+delta*.106)%1
   c.fillStyle='rgba(255,255,255,'+snow*.65*sin(PI*u)+')'
   c.beginPath();c.arc(220+(j*139+delta*19)%1420,590*u,1.9,0,2*PI);c.fill()
  }
  c.restore()
 }
 if(r.bag)c.globalAlpha=1-smooth((delta-9)/.6)*smooth((13.9+extra-delta)/.6)
 if(c.globalAlpha)ticket(r,phase,choice)
 c.globalAlpha=1
 if(phase==='秋')entry(t,delta,choice)
 $('season').textContent=phase==='秋'?'１年目　秋　第33週':phase==='冬'?'１年目　冬':'２年目　春　第13週'
}
prepared.then(()=>{paint(0,-Infinity);$('begin').disabled=false})
function levels(){
 for(const id of ['field','fx'])if(bus[id])bus[id].gain.setTargetAtTime($(id).value/90,ac.currentTime,.015)
}
for(const id of ['field','fx'])$(id).oninput=levels
function sound(id,at,vol){
 const b=ac.createBufferSource(),v=ac.createGain()
 b.buffer=clips[id];v.gain.value=vol
 if(id==='field'){b.loop=true;b.loopStart=8;b.loopEnd=15}
 b.connect(v).connect(bus[['field','year','long'].includes(id)?'field':'fx']);nodes.push(b);b.start(at)
 return v
}
function reset(){
 version++;cancelAnimationFrame(raf)
 nodes.forEach(n=>n.stop());nodes=[]
 mode='idle';choice='';decision=Infinity;extra=0
 intro.hidden=false;$('options').hidden=$('actions').hidden=$('detail').hidden=true
 $('extra').disabled=false;$('book').setAttribute('aria-expanded','false');$('detail').textContent=''
 message.textContent='収穫のあと、来年の種籾をどうするか選べます。'
 prepared.then(()=>paint(0,-Infinity))
}
async function begin(fast=false){
 reset();const v=version;mode='loading';intro.hidden=true;message.textContent='秋の縁側へ……'
 try{
  ac??=new AudioContext();await ac.resume()
  clips??=Object.fromEntries(await Promise.all(Object.entries(audioData).map(async([k,a])=>[k,await ac.decodeAudioData(Uint8Array.from(atob(a),x=>x.charCodeAt(0)).buffer)])))
  if(v!==version)return
  for(const id of ['field','fx']){bus[id]??=ac.createGain();bus[id].disconnect();bus[id].connect(ac.destination)}
  levels();startAt=ac.currentTime+.08
  if(fast){
   const b=ac.createBufferSource();b.buffer=clips.field;b.loop=true;b.loopStart=8;b.loopEnd=15
   bedGain=ac.createGain();bedGain.gain.value=0;bedGain.gain.linearRampToValueAtTime(1,startAt+.3)
   b.connect(bedGain).connect(bus.field);nodes.push(b);b.start(startAt,8);startAt-=14.3
  }else{
   bedGain=sound('field',startAt,1);sound('page',startAt+8.5,.56);sound('note',startAt+11,1)
  }
  mode='harvest';tick()
 }catch(e){if(v===version){reset();message.textContent='再生できませんでした。もう一度お試しください。'}}
}
function choose(k){
 if(mode!=='wait')return
 mode='ending';$('options').hidden=true
 choice=k;decision=ac.currentTime+.05;extra=Number($('extra').checked);$('extra').disabled=true
 if(k==='take')sound('seal',decision,.86)
 bedGain.gain.setValueAtTime(1,decision+6.6);bedGain.gain.linearRampToValueAtTime(0,decision+8)
 sound(extra?'long':'year',decision+8,1)
}
function tick(){
 const t=Math.max(0,ac.currentTime-startAt),delta=ac.currentTime-decision
 if(mode==='harvest'&&t>=14.2){mode='wait';$('options').hidden=false}
 let text=t<3?'山霞　／　第２世代':t<8.5?'刈り取りを終えて。':t<11?'農業手帳　／　山霞':t<14.2?record('',0).note:'山霞の種籾を、今、採りますか？'
 if(mode==='ending'){
  const phase=season(delta,extra),r=record(choice,delta,extra)
  text=choice==='skip'?'今年は採らず、山霞の記録を残しました。':r.mark?'山霞の種籾を２単位、採りました。':'山霞の種籾を採っています。'
  if(phase==='冬')text=r.mark?'冬の縁側。山霞の種籾は、包みの中。':'冬の縁側。手帳に残る、山霞の秋。'
  if(phase==='春')text=r.mark?'山霞の種籾　２単位　／　まだ植えていません。':'山霞の種籾　０単位　／　まだ採れる収穫です。'
  if(delta>=22+extra){nodes.forEach(n=>n.stop());nodes=[];mode='done';$('actions').hidden=false;$('extra').disabled=false}
 }
 if(message.textContent!==text)message.textContent=text
 paint(t,delta)
 if(mode!=='done')raf=requestAnimationFrame(tick)
}
$('begin').onclick=()=>begin();$('again').onclick=()=>begin(true)
$('take').onclick=()=>choose('take');$('skip').onclick=()=>choose('skip');$('reset').onclick=reset
$('book').onclick=()=>{
 const r=record(choice,23)
 $('detail').textContent='１年目 第33週　山霞　第２世代 ／ 自殖　　'+r.note+'　'+(r.mark?'昨秋に２単位を採取。使用期限は今春の第16週末。':'昨秋は未採取。今春の第16週末まで採取できます。')+'　収穫記録は期限後も読めます。'
 $('detail').hidden=!$('detail').hidden;$('book').setAttribute('aria-expanded',String(!$('detail').hidden))
}
