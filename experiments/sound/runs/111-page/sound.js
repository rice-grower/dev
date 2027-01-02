const sr=48000,keys='ABCDEFG',names=['薄い上質紙','厚手の画用紙','柔らかな和紙','使い込んだ手帳','指先でひと擦り','反って、静かに着地','使い込んだ和紙']
const init=[0,100,100,100,0]
// take, in, out, placement, gain, rate, control (1 finger, 3 landing)
const finger=['E',.28,.81,0,8,1.32,1],pat=['F',1.475,1.93,.8,.19,.88,3]
const recipes={
 A:[['A',0,.8,0,2.2,1.08]],
 B:[['B',.16,1.15,0,.75,.93]],
 C:[['C',.06,1.28,0,9,.9]],
 D:[['D',0,1.49,0,3.5,1]],
 E:[['E',.2,.81,0,16,1.13,1],['A',.1,.82,.44,1.55,.86]],
 F:[['C',.1,.69,0,6,.93],['F',1.24,2.17,.27,.37,.94,3]],
 G:[finger,['G',.36,1.19,.22,8.6,.91],pat]
}
function render(k,[weight,touch,speed,fall]){
 const rate=speed/100*2**(-weight/650), out=new Float32Array(Math.ceil(1.56*sr/rate)*2)
 for(const [id,from,to,at,gain,pitch,ctrl] of recipes[k]){
  const data=raw[id],len=Math.floor((to-from)*sr/(pitch*rate)),start=Math.round(at*sr/rate)
  for(let i=0;i<len;i++){
   const p=from*sr+i*pitch*rate,n=Math.floor(p),f=p-n
   let g=gain*Math.min(1,i/500,(len-1-i)/2500)
   if(ctrl)g*=(ctrl===1?touch:fall)/100
   else{
    if(!'EG'.includes(k))g*=1+(touch/100-1)*Math.min(1,Math.max(0,(.30-i/len)*10))
    if(!'FG'.includes(k))g*=1+(fall/100-1)*Math.min(1,Math.max(0,(i/len-({A:.42,B:.25,C:.38,D:.42,E:.39}[k]))*10))
   }
   for(let c=0;c<2;c++)out[(i+start)*2+c]+=g*((1-f)*data[n*2+c]+f*data[n*2+c+2])/32768
  }
 }
 for(let c=0;c<2;c++){
  let low=0
  for(let i=c;i<out.length;i+=2){
   low+=.19*(out[i]-low)
   out[i]=Math.tanh(out[i]+weight/100*(low-.65*out[i]))
  }
 }
 return out
}
function wav(a){
 const u=new Uint8Array(44+a.length*2),v=new DataView(u.buffer)
 u.set(new TextEncoder().encode('RIFF    WAVEfmt '));u.set([16,0,0,0,1,0,2,0],16)
 v.setUint32(4,u.length-8,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true)
 u.set([4,0,16,0,100,97,116,97],32);v.setUint32(40,u.length-44,true)
 a.forEach((x,i)=>v.setInt16(44+i*2,Math.round(32767*x),true))
 return u
}
