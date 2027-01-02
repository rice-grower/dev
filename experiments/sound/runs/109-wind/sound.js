const rate=48000, seconds=8, cut=3, count=seconds*rate
const choices=[
 ['そのまま','刈り取りの後も、同じ穂擦れが続く。',100,100,65,0,0],
 ['ぴたり。','鎌を入れた瞬間、穂擦れが止まる。',100,100,65,0,0],
 ['名残り','穂擦れが短い余韻を残して消える。',100,100,65,0,.85],
 ['向こうの田','遠くの一枚だけ、稲が揺れ続ける。',100,100,65,0,.65],
 ['虫時雨','穂擦れが引き、虫の声が近くなる。',100,100,65,0,.8],
 ['風の帰り道','一瞬、静まりかえる。風が先に帰ってくる。',100,100,65,.85,.95],
 ['最後のひと束','穂がひと擦れ。あとは風と、遠くの虫の声。',100,100,65,0,.65]
]
const clamp=x=>Math.max(0,Math.min(1,x))
function fade(x){x=clamp(x);return x*x*(3-2*x)}
function mix(key,values,stems){
 const [wind,rice,distance,hush,transition]=values
 const {W,R,I,F}=stems
 const out=new Int16Array(2*count), profile=[]
 const dur=Math.max(.012,transition)
 let peak=0,far=[0,0],bands=[0,0,0]
 for(let n=0;n<count;n++){
  const t=n/rate, since=t-cut, after=since>=0
  const slope=fade(since/dur)
  const edge=fade(t/.17)*fade((seconds-t)/.43)
  const quiet=(hush>0||key==='F')?1-.985*fade(since/.085)*(1-fade((since-.085-hush)/dur)):1
  const stalk=(key==='A'?1:1-slope)*rice/100
  const distant=key==='D'?slope*.62*rice/100:0
  const insects=(1-distance/100)*(.85+(key==='E'?1.35*slope:0))*quiet
  const last=key==='G'&&after?Math.round((since-.27)*rate)*2:-1
  for(let ch=0;ch<2;ch++){
   const j=n*2+ch
   far[ch]+=.24*(R[j]-far[ch])
   const w=W[j]*wind/100*quiet
   const h=R[j]*stalk*(key==="F"?1-fade(since/.105):1)+far[ch]*distant+(last>=0&&last<F.length?F[last+ch]*1.05*rice/100:0)
   const i=I[j]*insects
   const sum=(w+h+i)*edge
   const v=Math.abs(sum)<21000?sum:Math.sign(sum)*(21000+11000*Math.tanh((Math.abs(sum)-21000)/11000))
   out[j]=Math.round(v);peak=Math.max(peak,Math.abs(out[j]))
   bands[0]+=w*w*edge*edge;bands[1]+=h*h*edge*edge;bands[2]+=i*i*edge*edge
  }
  if(n%960===959){profile.push(bands.map(v=>Math.sqrt(v/1920)));bands=[0,0,0]}
 }
 return {out,profile,peak}
}
function wave(pcm){
 const a=new ArrayBuffer(44+pcm.byteLength),d=new DataView(a)
 for(const [s,i] of [['RIFF',0],['WAVEfmt ',8],['data',36]])[...s].forEach((v,j)=>d.setUint8(i+j,v.charCodeAt(0)))
 for(const [i,v] of [[4,36+pcm.byteLength],[16,16],[24,rate],[28,rate*4],[40,pcm.byteLength]])d.setUint32(i,v,true)
 for(const [i,v] of [[20,1],[22,2],[32,4],[34,16]])d.setUint16(i,v,true)
 new Int16Array(a,44).set(pcm)
 return a
}
if(typeof module!=='undefined')module.exports={choices,mix,wave,count}
