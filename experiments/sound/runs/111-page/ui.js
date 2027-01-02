const raw={},$=id=>document.getElementById(id),bar=document.querySelector('progress')
for(const [k,b] of Object.entries(sources))raw[k]=new Int16Array(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer)
let ctx,wind,gain,voice,timer,selected='G',token=0,values=init.slice()
function pick(k){
 selected=k
 for(const x of keys)$(x).setAttribute('aria-pressed',x===k)
 $('one').textContent=k+'を聴く'
}
for(const [i,k] of [...keys].entries()){
 const b=document.createElement('button');b.id=k;b.innerHTML='<b>'+k+'</b>'+names[i]
 b.onclick=()=>play(k);$('list').append(b)
}
pick(selected)
function paint(i){
 const v=values[i]
 $('r'+i).value=v;$('v'+i).textContent=i?v+'%':v===0?'標準':(v<0?'薄め ':'厚め ')+Math.abs(v)
}
;['紙の厚み','指先の擦れ','めくる速さ','着地の強さ','田んぼの風'].forEach((name,i)=>{
 const label=document.createElement('label')
 label.innerHTML=name+'<output id="v'+i+'"></output><input id="r'+i+'" type="range" min="'+[-100,0,65,0,0][i]+'" max="'+[100,180,145,180,100][i]+'" step="5">'
 $('mix').append(label);paint(i)
 $('r'+i).oninput=async e=>{
  values[i]=+e.target.value;paint(i)
  if(i===4){await start();ambience()}
 }
})
function buffer(a){
 const b=ctx.createBuffer(2,a.length/2,sr)
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=a[i*2+c]}
 const s=ctx.createBufferSource();s.buffer=b;return s
}
async function start(){
 if(!ctx)ctx=new AudioContext()
 if(ctx.state!=='running')await ctx.resume()
}
function ambience(){
 if(!wind&&values[4]){
  const w=raw.W,n=sr*2,a=new Float32Array(w.length-n)
  for(let i=0;i<a.length;i++){
   const t=Math.max(0,(i-a.length+n)/n)
   a[i]=((1-t)*w[i+n]+t*w[i%n])/32768
  }
  wind=buffer(a);gain=ctx.createGain();gain.gain.value=0
  wind.loop=true;wind.connect(gain).connect(ctx.destination);wind.start()
 }
 if(wind)gain.gain.setTargetAtTime(values[4]/100,ctx.currentTime,.04)
}
function cancel(){
 clearTimeout(timer);token++
 if(voice){voice.stop();voice=null}
}
async function play(seq){
 cancel();const id=token;await start();if(id!==token)return
 ambience();let i=0
 function next(){
  const k=seq[i++];pick(k)
  voice=buffer(render(k,values));voice.connect(ctx.destination);voice.start()
  bar.max=seq.length;bar.value=i
  $('state').textContent=k+'　'+names[keys.indexOf(k)]+'　'+i+' / '+seq.length
  if(i<seq.length)timer=setTimeout(next,seq===keys?Math.max(2000,voice.buffer.duration*1000):Math.max(950,voice.buffer.duration*850))
  else voice.onended=()=>{if(id===token)$('state').textContent+='　完了'}
 }
 next()
}
$('one').onclick=()=>play(selected)
$('all').onclick=()=>play(keys)
$('ten').onclick=()=>play(selected.repeat(10))
$('stop').onclick=()=>{
 cancel();if(wind){gain.gain.setTargetAtTime(0,ctx.currentTime,.012);wind.stop(ctx.currentTime+.08);wind=null}
 bar.value=0;$('state').textContent='停止しました。'
}
$('reset').onclick=()=>{values=init.slice();values.forEach((v,i)=>paint(i));ambience()}
$('save').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([wav(render(selected,values))],{type:'audio/wav'}))
 a.download='111-'+selected+'.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
