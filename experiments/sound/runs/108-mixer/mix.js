const rate=48000, samples=rate*2
const unpack=s=>new Int16Array(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer)
const brush=unpack(brush64),grainSound=unpack(seed64)
const fields=[
 ['pen','朱筆の音量',0,180,1,100,'無音','180 %'],
 ['rice','種籾の音量',0,180,1,100,'無音','180 %'],
 ['fall','種籾が落ちるまで',160,620,1,333,'早め　0.160 秒','遅め　0.620 秒'],
 ['tail','種籾の余韻',50,200,5,100,'短く　0.50 倍','長く　2.00 倍']
]
const defaults=fields.map(f=>f[5])
const settings=()=>fields.map(([id])=>+el(id).value)
fields.forEach(([id,title,min,max,step,value,left,right])=>{
 el('controls').insertAdjacentHTML('beforeend','<div class="control"><label class="label" for="'+id+'">'+title+'<span class="val" id="'+id+'Val"></span></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'" step="'+step+'"><div class="ends"><span>'+left+'</span><span>'+right+'</span></div></div>')
})
// Keep both impacts intact. Align overlapping windows of the resonance
// by stereo correlation so changing its length does not retune the seed.
let lastRatio, stretched
function resonance(ratio){
 if(ratio===1)return grainSound
 if(lastRatio===ratio)return stretched
 const src=grainSound, cut=8000, hop=864, n=src.length/2
 const end=cut+Math.round((n-cut)*ratio)
 const y=new Float32Array(2*(end+hop*2))
 y.set(src.subarray(0,2*(cut+hop)))
 for(let pos=cut;pos<end;pos+=hop){
  const wanted=cut+Math.round((pos-cut)/ratio)
  let best=wanted,score=-Infinity
  for(let i=wanted-210;i<=Math.min(wanted+210,n-hop);i+=3){
   let xy=0,xx=1
   for(let j=0;j<hop;j+=12){
    const a=src[(i+j)*2],b=src[(i+j)*2+1]
    xy+=a*y[(pos+j)*2]+b*y[(pos+j)*2+1];xx+=a*a+b*b
   }
   const s=xy/Math.sqrt(xx)
   if(s>score){best=i;score=s}
  }
  for(let j=0;j<2*hop;j++){
   const w=j>=hop?1:.5-.5*Math.cos(Math.PI*j/hop)
   for(let ch=0;ch<2;ch++){
    const d=2*(pos+j)+ch
    y[d]+=( (src[2*(best+j)+ch]||0)-y[d])*w
   }
  }
 }
 for(let i=0;i<960;i++)y[end*2-1-i]*=i/960
 lastRatio=ratio;stretched=y.subarray(0,2*end)
 return stretched
}
function mix([p,r,fall,tail]){
 const seed=resonance(tail/100), offset=2*(13392+48*(fall-333))
 const pcm=new Int16Array(samples*2)
 for(let i=0;i<brush.length;i++)pcm[i]=Math.round(brush[i]*p/100)
 for(let i=0;i<seed.length;i++)pcm[i+offset]+=Math.round(seed[i]*r/100)
 return {pcm,p,r,offset,seed}
}
const adopted=mix(defaults)
let tuned=adopted,displayed=tuned
const canvas=document.querySelector('canvas')
const span=1.9
function graph(m){
 displayed=m
 const width=canvas.clientWidth,height=canvas.clientHeight
 if(!width)return
 const dpr=window.devicePixelRatio||1
 canvas.width=width*dpr;canvas.height=height*dpr
 const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr)
 ctx.font='11px sans-serif'
 for(let i=0;i<8;i++){
  const x=i*.25/span*width
  ctx.fillStyle='#eae1ce';ctx.fillRect(x,0,1,height-18)
  ctx.fillStyle='#715e49'
  if(!(i%2))ctx.fillText(i?i*.25+' s':'0',x+4,height-5)
 }
 const mid=(height-18)/2
 ctx.fillStyle='#cebea3';ctx.fillRect(0,mid,width,1)
 for(const [data,start,gain,color] of [[brush,0,m.p,'#346863'],[m.seed,m.offset,m.r,'#ae4025']]){
  const stride=rate*2*span/width
  ctx.fillStyle=color
  for(let i=0;i<width;i++){
   let v=0
   for(let j=Math.max(0,Math.floor(i*stride)-start);j<Math.min(data.length,(i+1)*stride-start);j++)v=Math.max(v,Math.abs(data[j]))
   if(v*gain){const a=mid*.96*Math.sqrt(v*gain/(32768*60));ctx.fillRect(i,mid-a,1,2*a)}
  }
 }
 ctx.fillStyle='#473d31'
 for(let y=0;y<height-18;y+=6)ctx.fillRect(width/3/span,y,1,3)
}
new ResizeObserver(()=>graph(displayed)).observe(canvas)
let ac,node,level,frame,repeatTimer,previewTimer,request=0,playing=false,lastStart=0
function halt(){
 request++;playing=false
 cancelAnimationFrame(frame);clearTimeout(repeatTimer);clearTimeout(previewTimer)
 if(node){
  const now=ac.currentTime
  level.gain.setTargetAtTime(0,now,.003)
  node.stop(now+.02);node=null
 }
 el('cursor').hidden=true
}
function stop(){
 halt();draw(-1);graph(tuned);el('mode').textContent='試聴待ち'
}
async function play(original=false){
 halt();const id=request
 playing=true
 try{
  ac??=new (window.AudioContext||window.webkitAudioContext)()
  if(ac.state!=='running')await ac.resume()
  if(id!==request)return
  const m=original?adopted:tuned
  const buf=ac.createBuffer(2,samples,rate)
  for(let ch=0;ch<2;ch++){
   const a=buf.getChannelData(ch)
   for(let i=0;i<samples;i++)a[i]=m.pcm[2*i+ch]/32768
  }
  graph(m);draw(-1)
  el('mode').textContent=original?'採用版 G':'調整版'
  level=ac.createGain();level.connect(ac.destination)
  node=ac.createBufferSource();node.buffer=buf;node.connect(level)
  const start=ac.currentTime+.024
  node.start(start);lastStart=performance.now()
  const period=Math.max(1.32,(m.offset+m.seed.length)/(2*rate)+.16)
  function tick(){
   if(id!==request)return
   const t=ac.currentTime-start
   draw(t)
   el('cursor').hidden=t<0||t>span
   el('cursor').style.left=Math.min(100,t/span*100)+'%'
   if(t<period)frame=requestAnimationFrame(tick)
   else{
    el('cursor').hidden=true
    if(el('loop').checked)play(original&&m===displayed)
    else playing=false
   }
  }
  tick()
 }catch(e){stop();el('msg').textContent='音声を開始できません。再生ボタンを押してください。'}
}
function refresh(){
 const v=settings()
 fields.forEach(([id],i)=>{
  const s=i===2?(v[i]/1000).toFixed(3)+' 秒':i===3?(v[i]/100).toFixed(2)+' 倍':v[i]+' %'
  el(id+'Val').textContent=s;el(id).setAttribute('aria-valuetext',s)
 })
 const d=v[2]-333
 el('timing').textContent=!v[1]?'種籾は消音中です。':d===0?'朱の丸が閉じる瞬間に、ことん。':'輪が閉じる'+Math.abs(d)+'ミリ秒'+(d>0?'後':'前')+'に、ことん。'
 tuned=mix(v);graph(tuned)
 el('mode').textContent='調整版'
}
function apply(v){fields.forEach(([id],i)=>el(id).value=v[i]);refresh();if(el('preview').checked)play();else stop()}
el('controls').oninput=()=>{
 refresh()
 clearTimeout(previewTimer)
 if(!el('preview').checked){if(playing)stop();return}
 if(el('loop').checked&&playing)return
 if(!playing||performance.now()-lastStart>750)play()
 else previewTimer=setTimeout(()=>play(),Math.max(140,700-(performance.now()-lastStart)))
}
el('play').onclick=()=>play()
el('original').onclick=()=>play(true)
el('reset').onclick=()=>apply(defaults)
el('stop').onclick=stop
el('loop').onchange=()=>{if(el('loop').checked&&!playing)play()}
el('preview').onchange=()=>clearTimeout(previewTimer)
let saved
const storageKey='rice-grower-108-mix-v1'
try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
if(Array.isArray(saved)&&saved.length===4&&saved.every(Number.isFinite))el('recall').disabled=false
el('save').onclick=()=>{
 saved=settings();el('recall').disabled=false
 try{localStorage.setItem(storageKey,JSON.stringify(saved));el('msg').textContent='このブラウザに１件記憶しました。'}
 catch{el('msg').textContent='このページを閉じるまで記憶します。'}
}
el('recall').onclick=()=>{apply(saved);el('msg').textContent='記憶した設定に戻しました。'}
function wav(pcm){
 const data=new ArrayBuffer(44+pcm.byteLength),view=new DataView(data)
 const tag=(i,s)=>Array.from(s,(ch,n)=>view.setUint8(i+n,ch.charCodeAt(0)))
 tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data')
 for(const [i,x] of [[4,36+pcm.byteLength],[16,16],[24,rate],[28,rate*4],[40,pcm.byteLength]])view.setUint32(i,x,true)
 for(const [i,x] of [[20,1],[22,2],[32,4],[34,16]])view.setUint16(i,x,true)
 pcm.forEach((v,i)=>view.setInt16(44+2*i,v,true))
 return data
}
el('export').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([wav(tuned.pcm)],{type:'audio/wav'}))
 a.download='G-'+settings().join('-')+'.wav'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 el('msg').textContent='調整版の保存を開始しました。 '+a.download
}
refresh();stop()
