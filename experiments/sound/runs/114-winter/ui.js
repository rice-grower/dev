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
 serial++;playing=false
 for(const n of nodes)n.stop()
 nodes=[];gains=[];bar.value=0;bar.max=8
 $('clock').textContent='0 / 8 秒';$('status').textContent='停止しました。'
}
async function play(seq){
 stop();const id=serial;order=seq;select(seq[0])
 ctx??=new AudioContext();await ctx.resume();if(serial!==id)return
 const parts=[...seq].map(layers)
 for(let ch=0;ch<2;ch++){
  const b=ctx.createBuffer(2,N/2*seq.length,sr)
  for(let i=0;i<2;i++){
   const a=b.getChannelData(i)
   parts.forEach((p,j)=>{for(let n=0;n<N/2;n++)a[j*N/2+n]=p[ch][n*2+i]})
  }
  const s=ctx.createBufferSource(),g=ctx.createGain()
  s.buffer=b;s.loop=seq.length===1&&$('repeat').checked
  g.gain.value=volumes()[ch];s.connect(g).connect(ctx.destination)
  gains.push(g);nodes.push(s)
 }
 bar.max=8*seq.length;origin=ctx.currentTime+.035;playing=true
 nodes[0].onended=()=>{if(id===serial){playing=false;bar.value=bar.max;select(seq.at(-1));$('status').textContent=chosen+'　'+names[keys.indexOf(chosen)]+'　完了';$('clock').textContent=bar.max+' / '+bar.max+' 秒'}}
 nodes.forEach(n=>n.start(origin))
}
$('repeat').onchange=()=>{if(order.length===1)nodes.forEach(n=>n.loop=$('repeat').checked)}
$('all').onclick=()=>play(keys);$('play').onclick=()=>play(chosen);$('stop').onclick=stop
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([wav(mix(layers(chosen),...volumes()))],{type:'audio/wav'}))
 a.download='114-'+chosen+'.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const c=document.querySelector('canvas').getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let last=-100
function tick(ms){
 requestAnimationFrame(tick)
 if(ms-last<33)return
 last=ms
 if(playing){
  const time=Math.max(0,ctx.currentTime-origin),t=order.length===1?time%8:Math.min(55.999,time)
  const k=order[Math.floor(t/8)]
  if(chosen!==k)select(k)
  bar.value=t
  const title=k+'　'+names[keys.indexOf(k)]
  if($('status').textContent!==title)$('status').textContent=title
  $('clock').textContent=Math.floor(t)+' / '+bar.max+' 秒'
 }
 c.clearRect(0,0,1440,810)
 if(reduced.matches)return
 const t=ms/1000
 for(let i=0;i<87;i++){
  const z=(i*79%97)/97,y=(i*199+t*(12+22*z))%540
  const x=186+(i*317+t*(6+4*z)+Math.sin(t*.9+i)*12)%1240
  c.fillStyle='rgba(255,254,249,'+(.68*z*Math.sin(Math.PI*y/540))+')'
  c.beginPath();c.arc(x,y,.6+z*1.65,0,7);c.fill()
 }
 for(let j=0;j<3;j++){
  for(let n=0;n<44;n++){
   const u=(n/44+t*.38+j*.27)%1
   const x=401+(j-1)*8+u*(15*Math.sin(u*8-1.4*t+j)+13*Math.sin(t*.88))+15*u*u
   const y=540-110*u
   const r=4+15*u
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'rgba(255,248,225,'+.058*Math.sin(Math.PI*u)+')');g.addColorStop(1,'rgba(255,251,239,0)')
   c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
 }
}
requestAnimationFrame(tick)
