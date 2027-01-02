const $=id=>document.getElementById(id), letters='ABCDEFG', stems={}
for(const [k,s] of Object.entries(encoded))stems[k]=new Int16Array(Uint8Array.from(atob(s),v=>v.charCodeAt(0)).buffer)
const specs=[
 ['風の強さ',0,180,1,'無風','強く'],
 ['穂擦れの大きさ',0,180,1,'静かに','大きく'],
 ['虫の声の遠さ',0,100,1,'すぐそば','聞こえない'],
 ['刈った後の静けさ',0,2,.05,'間を置かず','２秒'],
 ['移ろいにかける時間',0,2,.05,'すぐに','ゆっくり']
]
const sets=choices.map(c=>c.slice(2))
let index=6,ac,source,volume,origin,frame,isAll=false,playing=false,startAt=0,current,editing=0
const canvas=document.querySelector('canvas'),nav=document.querySelector('nav')
for(const [i,k] of [...letters].entries()){
 const b=document.createElement('button')
 b.innerHTML='<b>'+k+'</b><span>'+choices[i][0]+'</span>'
 b.setAttribute('aria-label',k+' '+choices[i][0]);b.onclick=()=>begin(i,0)
 nav.append(b)
}
specs.forEach(([name,min,max,step,left,right],i)=>{
 $('sliders').insertAdjacentHTML('beforeend','<div class="field"><label class="label" for="r'+i+'">'+name+'<span class="val" id="v'+i+'"></span></label><input type="range" id="r'+i+'" min="'+min+'" max="'+max+'" step="'+step+'"><div class="ends"><span>'+left+'</span><span>'+right+'</span></div></div>')
 $('r'+i).oninput=e=>{
  sets[index][i]=+e.target.value
  labels();setAll(false)
  if(!editing)editing=requestAnimationFrame(()=>{editing=0;update()})
 }
})
function labels(){
 sets[index].forEach((x,i)=>{
  const v=i<3?x+' %':x.toFixed(2)+' 秒'
  $('v'+i).textContent=v;$('r'+i).value=x;$('r'+i).setAttribute('aria-valuetext',v)
 })
 const disabled=(!index&&!sets[index][3])
 $('r4').disabled=disabled
 if(disabled)$('v4').textContent='変化なし'
 $('title').textContent=letters[index]+'　'+choices[index][0]
 $('desc').textContent=choices[index][1]
 Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
}
function graph(){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=window.devicePixelRatio||1
 canvas.width=w*dpr;canvas.height=h*dpr
 const c=canvas.getContext('2d');c.scale(dpr,dpr)
 const x=i=>48+(w-58)*i/8
 c.font='11px sans-serif';c.fillStyle='#78614a'
 for(let i=0;i<9;i++){
  c.fillText(i===3?'刈取':i+'s',x(i)-(i===3?11:6),14)
  c.fillStyle=i===3?'#8b502e':'#e4dac8';c.fillRect(x(i),19,1,h-19);c.fillStyle='#78614a'
 }
 ;['風','穂擦れ','虫'].forEach((s,j)=>{
  const y=19+(j+.5)*(h-21)/3
  c.fillStyle=['#446e6a','#b87823','#674f87'][j];c.fillText(s,6,y+4)
  current.profile.forEach((bands,i)=>{
   const v=Math.min(1,Math.sqrt(bands[j]/2350))*(h-23)/6
   c.fillRect(x(i/50),y,(w-58)/400+.25,-v)
   c.fillRect(x(i/50),y,(w-58)/400+.25,v)
  })
 })
}
function show(t){
 $('phase').textContent=letters[index]+'　'+(t<cut?'収穫の前':t<cut+.65?'刈り取り':'収穫のあと')
 $('clock').textContent=t.toFixed(1)+' / 8 s'
 $('cursor').style.left=(48+(canvas.clientWidth-58)*t/8)+'px'
}
function refresh(){current=mix(letters[index],sets[index],stems);graph()}
function setAll(flag){isAll=flag;$('all').setAttribute('aria-pressed',String(flag))}
function release(){
 if(source){
  const now=ac.currentTime
  volume.gain.cancelScheduledValues(now);volume.gain.setTargetAtTime(0,now,.006)
  source.stop(now+.04);source=null
 }
}
function schedule(from,live){
 const buf=ac.createBuffer(2,count,rate)
 for(let ch=0;ch<2;ch++){
  const a=buf.getChannelData(ch)
  for(let i=0;i<count;i++)a[i]=current.out[i*2+ch]/32768
 }
 const at=ac.currentTime+(live?0:.015)
 if(live)from=at-origin
 if(from>=seconds)return
 release()
 source=ac.createBufferSource();source.buffer=buf
 volume=ac.createGain();volume.gain.value=0
 source.connect(volume);volume.connect(ac.destination)
 volume.gain.setTargetAtTime(1,at,.006)
 origin=at-from;source.start(at,Math.max(0,from))
}
function update(){
 refresh()
 if(playing)schedule(0,true)
 else show(0)
}
function tick(){
 if(!playing)return
 const t=Math.max(0,ac.currentTime-origin)
 if(t>=seconds){
  if(isAll&&index<6)begin(index+1,0,true)
  else if($('loop').checked)begin(isAll?0:index,startAt,isAll)
  else stop(true)
  return
 }
 show(t);frame=requestAnimationFrame(tick)
}
function begin(i,from=0,all=false){
 cancelAnimationFrame(frame);cancelAnimationFrame(editing);editing=0
 ac??=new (window.AudioContext||window.webkitAudioContext)()
 if(ac.state!=='running')ac.resume().catch(()=>$('msg').textContent='ブラウザで音声再生を許可してください。')
 index=i;startAt=from;playing=true;setAll(all)
 labels();refresh();schedule(from,false);tick()
}
function stop(ended=false){
 cancelAnimationFrame(frame);release();playing=false;setAll(false);show(ended?seconds:0)
}
$('all').onclick=()=>begin(0,0,true)
$('play').onclick=()=>begin(index)
$('near').onclick=()=>begin(index,2)
$('stop').onclick=()=>stop()
$('reset').onclick=()=>{sets[index]=choices[index].slice(2);labels();setAll(false);update();$('msg').textContent=letters[index]+'案の初期値に戻しました。'}
canvas.onclick=e=>begin(index,Math.min(7.9,8*clamp((e.offsetX-48)/(canvas.clientWidth-58))))
const key='rice-109-1'
let saved
try{saved=JSON.parse(localStorage.getItem(key))}catch{}
if(saved&&choices[saved.id]&&Array.isArray(saved.v)&&saved.v.length===5&&saved.v.every((v,i)=>Number.isFinite(v)&&v>=specs[i][1]&&v<=specs[i][2]))$('load').disabled=false
$('save').onclick=()=>{
 saved={id:index,v:sets[index].slice()};$('load').disabled=false
 try{localStorage.setItem(key,JSON.stringify(saved));$('msg').textContent=letters[index]+'案の設定を１件記憶しました。'}
 catch{$('msg').textContent='このページを開いている間だけ記憶します。'}
}
$('load').onclick=()=>{sets[saved.id]=saved.v.slice();begin(saved.id);$('msg').textContent='記憶した設定で再生中です。'}
$('export').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([wave(mix(letters[index],sets[index],stems).out)],{type:'audio/wav'}))
 link.download='wind-'+letters[index]+'-'+sets[index].join('-')+'.wav';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 $('msg').textContent=letters[index]+'案の８秒間を保存します。'
}
labels();refresh();show(0)
new ResizeObserver(()=>{graph();if(!playing)show(0)}).observe(canvas)
