const sr=48000,N=sr*2*8,keys='ABCDEFG',names=['枯れ草を撫でる風','雪の降る気配','軒先の雫','遠くの冬鳥','障子の小さな揺れ','湯呑みを置く','遠い風、湯呑み、静けさ']
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>clamp(v)**2*(3-2*clamp(v))
function layers(k){
 const bed=new Float32Array(N),cue=new Float32Array(N)
 const x=(a,i)=>raw[a][i]/32768
 const drops=[0,0],soft=[0,0];const air=[.47,.3,.38,.36,.66,.39,.36][keys.indexOf(k)]
 for(let i=0;i<N;i++){
  const t=i/96000,env=ease(t/.43)*ease((8-t)/.68)
  soft[i%2]+=.14*(x('B',i)-soft[i%2]);const snow=soft[i%2]*8,wind=x('G',i)*23
  bed[i]=env*air*(snow+wind)*(k==='G'?1-.57*ease((t-3)/2):1)
  let y=0
  if(k==='A')y=14*x('A',i)
  if(k==='B')y=13*x('B',i)*(1-ease((t-6.7)/.65))
  if(k==='C'){drops[i%2]+=.23*(x('C',i)-drops[i%2]);y=29*drops[i%2]}
  if(k==='D')y=11*x('D',i)
  if(k==='E'){
   const j=i-96000
   if(j>=0)y=x('E',j)*(1.17+4*ease((t-2)/.3))*ease((t-1)/.35)
  }
  if(k==='F'||k==='G'){
   const j=i-(k==='F'?240000:360000)
   if(j>=0&&j<raw.F.length)y=x('F',j)*(k==='F'?.92:.67)*ease(j/6000)*ease((raw.F.length-j)/58000)
   if(k==='G')y+=wind*1.45*ease(t/1.6)*(1-ease((t-2)/1.96))
  }
  cue[i]=env*y
 }
 return [bed,cue]
}
function mix([a,b],bg=1,fg=1){return a.map((v,i)=>Math.max(-1,Math.min(1,v*bg+b[i]*fg)))}
function wav(a){
 const u=new Uint8Array(44+a.length*2),v=new DataView(u.buffer)
 u.set(new TextEncoder().encode('RIFF    WAVEfmt '));u.set([16,0,0,0,1,0,2,0],16)
 v.setUint32(4,u.length-8,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true)
 u.set([4,0,16,0,100,97,116,97],32);v.setUint32(40,u.length-44,true)
 a.forEach((x,i)=>v.setInt16(44+i*2,Math.round(32767*x),true))
 return u
}
