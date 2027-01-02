const raw={},$=id=>document.getElementById(id),bar=document.querySelector('progress')
for(const [k,b] of Object.entries(sources))raw[k]=new Int16Array(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer)
let ctx,voice,timer,selected='G',token=0,values=init.slice()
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
 $('r'+i).value=v;$('v'+i).textContent=i?v+'%':v===0?'標準':(v<0?'柔らかめ ':'硬め ')+Math.abs(v)
}
;['芯の硬さ','鉛筆の音量','書く速さ','和紙をめくる音','秋の風と虫の声'].forEach((name,i)=>{
 const label=document.createElement('label')
 label.innerHTML=name+'<output id="v'+i+'"></output><input id="r'+i+'" type="range" min="'+[-100,0,75,0,0][i]+'" max="'+[100,180,145,180,100][i]+'" step="5">'
 $('mix').append(label);paint(i)
 $('r'+i).oninput=async e=>{
  values[i]=+e.target.value;paint(i)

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
function cancel(){
 token++;clearTimeout(timer)
 if(voice){voice.stop();voice=null}
}
async function play(seq,field=false){
 cancel();const id=token;await start();if(id!==token)return
 let i=0
 function next(){
  const k=seq[i++];pick(k)
  voice=buffer(field?autumn(k,values):render(k,values))
  voice.connect(ctx.destination);voice.start()
  bar.max=seq.length;bar.value=i
  $('state').textContent=(field?'秋の手帳　':'')+k+'　'+names[keys.indexOf(k)]+'　'+i+' / '+seq.length
  if(i<seq.length)timer=setTimeout(next,Math.max(3000,voice.buffer.duration*1000))
  else voice.onended=()=>{if(id===token)$('state').textContent+='　完了'}
 }
 next()
}
$('one').onclick=()=>play(selected)
$('all').onclick=()=>play(keys)
$('scene').onclick=()=>play(selected,true)
$('stop').onclick=()=>{cancel();bar.value=0;$('state').textContent='停止しました。'}
$('reset').onclick=()=>{values=init.slice();values.forEach((v,i)=>paint(i));$('include').checked=false}
$('save').onclick=()=>{
 const a=document.createElement('a'),field=$('include').checked
 a.href=URL.createObjectURL(new Blob([wav(field?autumn(selected,values):render(selected,values))],{type:'audio/wav'}))
 a.download='112-'+(field?'autumn-':'')+selected+'.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
