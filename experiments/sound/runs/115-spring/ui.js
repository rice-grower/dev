const raw={},$=id=>document.getElementById(id),bar=document.querySelector('progress')
for(const [k,b] of Object.entries(sources))raw[k]=new Int16Array(Uint8Array.from(atob(b),v=>v.charCodeAt(0)).buffer)
let ctx,nodes=[],gains=[],chosen='G',serial=0,playing=false,order='',origin=0
function select(k){
 chosen=k
 for(const id of keys)$(id).setAttribute('aria-pressed',id===k)
 $('play').textContent=k+'を聴く'
}
for(const [i,k] of [...keys].entries()){
 const b=document.createElement('button');b.id=k;b.innerHTML='<b>'+k+'</b>'+names[i]
 b.onclick=()=>play(k);$('list').append(b)
}
select(chosen)
const volumes=()=>['bed','cue'].map(id=>$(id).value/100)
function adjust(){gains.forEach((g,i)=>g.gain.setTargetAtTime(volumes()[i],ctx.currentTime,.02))}
$('bed').oninput=$('cue').oninput=adjust
$('reset').onclick=()=>{$('cue').value=$('bed').value=100;adjust()}
function stop(){
 serial++;playing=false;$('snow').style.opacity=0
 for(const n of nodes)n.stop()
 nodes=[];gains=[];bar.value=0;bar.max=8
 $('clock').textContent='0 / 8 秒';$('status').textContent='停止しました。'
}
async function play(seq,winter=false){
 stop();const id=serial;order=seq;select(seq[0])
 ctx??=new AudioContext();await ctx.resume();if(serial!==id)return
 const parts=winter?[transition(seq)]:[...seq].map(layers)
 const frames=parts[0][0].length/2
 $('snow').style.opacity=winter?1:0
 for(let ch=0;ch<2;ch++){
  const b=ctx.createBuffer(2,frames*seq.length,sr)
  for(let i=0;i<2;i++){
   const a=b.getChannelData(i)
   parts.forEach((p,j)=>{for(let n=0;n<frames;n++)a[j*frames+n]=p[ch][n*2+i]})
  }
  const s=ctx.createBufferSource(),g=ctx.createGain()
  s.buffer=b;s.loop=!winter&&seq.length===1&&$('repeat').checked
  g.gain.value=volumes()[ch];s.connect(g).connect(ctx.destination)
  gains.push(g);nodes.push(s)
 }
 bar.max=frames/sr*seq.length;origin=ctx.currentTime+.035;playing=true
 nodes[0].onended=()=>{if(id===serial){playing=false;$('snow').style.opacity=0;bar.value=bar.max;select(seq.at(-1));$('status').textContent=chosen+'　'+names[keys.indexOf(chosen)]+'　完了';$('clock').textContent=bar.max+' / '+bar.max+' 秒'}}
 nodes.forEach(n=>n.start(origin))
}
$('repeat').onchange=()=>{if(order.length===1&&bar.max===8)nodes.forEach(n=>n.loop=$('repeat').checked)}
$('thaw').onclick=()=>play(chosen,true)
$('all').onclick=()=>play(keys);$('play').onclick=()=>play(chosen);$('stop').onclick=stop
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([wav(mix(layers(chosen),...volumes()))],{type:'audio/wav'}))
 a.download='115-'+chosen+'.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const c=document.querySelector('canvas').getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let last=-100
function tick(ms){
 requestAnimationFrame(tick)
 if(ms-last<33)return
 last=ms
 if(playing){
  const time=Math.max(0,ctx.currentTime-origin),t=bar.max===14?Math.min(14,time):order.length===1?time%8:Math.min(55.999,time)
  const k=order.length===1?order:order[Math.floor(t/8)]
  if(bar.max===14)$('snow').style.opacity=1-ease((t-5.9)/2.4)
  if(chosen!==k)select(k)
  bar.value=t
  const title=bar.max===14&&t<7?'冬　／　湯呑みの余韻':k+'　'+names[keys.indexOf(k)]
  if($('status').textContent!==title)$('status').textContent=title
  $('clock').textContent=Math.floor(t)+' / '+bar.max+' 秒'
 }
 c.clearRect(0,0,1440,810)
 if(reduced.matches)return

 const sec=ms/1000
 c.globalAlpha=1-Number($('snow').style.opacity)
 for(let i=0;i<17;i++){
  const t=(sec*.106+i*.371)%1
  c.save()
  c.translate(216+i*27+465*t+Math.sin(11*t+i)*49,15+405*t+14*Math.sin(i+14*t))
  c.rotate(6*t+Math.sin(t*11+i));c.scale(.72+.45*Math.cos(i),Math.sin(20*t+i))
  c.fillStyle='rgba(255,224,219,'+Math.sin(t*Math.PI)+')'
  c.fill(new Path2D('M-9 0Q-4 -7 6 -4L5 0L8 2Q3 7 -9 0'));c.restore()
 }
 for(let i=0;i<25;i++){
  c.fillStyle='rgba(255,249,199,'+Math.pow(Math.sin(sec*1.45+i*17),6)*.72+')'
  c.fillRect(753+Math.sin(i*12)*65+9*Math.sin(sec+i),336+i*4.1,5+i%9,1.7)
 }
}
requestAnimationFrame(tick)
