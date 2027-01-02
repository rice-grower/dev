const sr=48000,keys='ABCDEFG',names=['硬い芯で、カリカリ','柔らかな芯で、さらさら','短い一筆','考えながら、途切れ途切れに','紙に芯を置いてから','そっと鉛筆を離す','少し間を置いて、最後の一筆']
const init=[0,100,100,56,43]
// Source, in, out, offset in seconds, gain, playback rate
const recipes={
 A:[['A',.09,.4,.06,5,1.19],['F',.16,1.04,.29,24,1.32],['A',1.26,1.53,.99,4,1.16]],
 B:[['B',.55,.929,.04,11,.94],['D',.42,1.11,.38,35,.84],['B',1.04,1.4,1.14,23,.92]],
 C:[['C',.74,1.29,.03,12,1.1]],
 D:[['D',.41,1.12,.02,38,1],['D',1.27,1.76,1,40,1],['D',1.8,2.49,1.81,30,1]],
 E:[['B',.95,1.09,.06,4,1.04],['E',.14,1.48,.26,29,1]],
 F:[['F',.08,1.66,.05,29,1.06],['F',1.83,2.6,1.49,17,.98]],
 G:[['G',.2,.59,.02,13,.94],['E',.19,.54,.35,23,.91],['D',.81,1.13,.7,29,.92],['C',.77,1.23,1.43,7,.9]]
}
function render(k,[hard,level,speed]){
 const rate=speed/100,parts=recipes[k],end=Math.max(...parts.map(([,a,b,t,g,r])=>t+(b-a)/r))
 const out=new Float32Array(2*Math.ceil((end+.12)*sr/rate))
 for(const [key,a,b,t,g,r] of parts){
  const data=raw[key],start=Math.round(t*sr/rate),len=Math.floor((b-a)*sr/(r*rate))
  for(let i=0;i<len;i++){
   const x=a*sr+i*r*rate,n=Math.floor(x),f=x-n
   const env=Math.min(1,i/530,(len-1-i)/1450)
   for(let c=0;c<2;c++)out[2*(start+i)+c]+=env*g*((1-f)*data[2*n+c]+f*data[2*n+c+2])/32768
  }
 }
 for(let c=0;c<2;c++){
  let low=0
  for(let i=c;i<out.length;i+=2){
   low+=.32*(out[i]-low)
   const h=hard/100+({A:.34,B:-.48,G:-.3}[k]||0)
   out[i]=.78*Math.tanh((out[i]+h*(out[i]*.65-low*.91))*level/78)
  }
 }
 return out
}
function autumn(k,v){
 const a=new Float32Array(6*sr*2),p=render(k,v)
 for(let i=0;i<a.length;i++){
  const t=i/(2*sr),f=Math.min(1,t/.42,(6-t)/.8)
  const page=raw.P[i-sr*2]||0,pen=p[i-5*sr]||0
  a[i]=Math.max(-1,Math.min(1,pen+(page*v[3]+(raw.W[i]+.46*raw.I[i])*v[4]*f)/3276800))
 }
 return a
}
function wav(a){
 const u=new Uint8Array(44+a.length*2),v=new DataView(u.buffer)
 u.set(new TextEncoder().encode('RIFF    WAVEfmt '));u.set([16,0,0,0,1,0,2,0],16)
 v.setUint32(4,u.length-8,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true)
 u.set([4,0,16,0,100,97,116,97],32);v.setUint32(40,u.length-44,true)
 a.forEach((x,i)=>v.setInt16(44+i*2,Math.round(32767*x),true))
 return u
}
