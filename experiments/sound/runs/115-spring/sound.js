const sr=48000,N=sr*2*8,keys='ABCDEFG',names=['雪解けの細い流れ','用水路をゆく水','田んぼに水が入る','春の小鳥と遠い水音','水面を渡る風','畦の小さな蛙','小鳥、若草、最後の一滴']
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>clamp(v)**2*(3-2*clamp(v))
function layers(k){
 const bed=new Float32Array(N),cue=new Float32Array(N)
 for(let i=0;i<N;i++){
  const t=i/96000,env=ease(t/.36)*ease((8-t)/.63)/32768
  const {A,B,C,D,E,F,G,T}=raw
  const trickle=A[i]*(1-.94*ease((t-1.6)/.51)*(1-ease((t-3.47)/.4)))
  let air=G[i]*1.6,near=0
  if(k==='A'){air+=B[i]*.26;near=trickle*10}
  if(k==='B'){air+=D[i]*3;near=B[i]*1.86}
  if(k==='C'){air+=D[i]*3;near=C[i]*(1.87-.75*ease((t-2.72)/.42)*(1-ease((t-3.95)/.55)))}
  if(k==='D'){air=B[i]*.54+G[i]*1.35;near=D[i]*15}
  if(k==='E'){air=G[i]*(3+4*Math.sin(t*Math.PI/8)**2);near=E[i]*3.2}
  if(k==='F'){
   air=E[i]*1.9+G[i]*1.5
   const j=2*Math.floor((6.16+(t-1.86)*.88)*sr)+i%2
   near=F[i]*(5+14*ease((t-5.6)/.71))+(F[j]||0)*14*ease((t-1.86)/.19)*(1-ease((t-2.9)/.27))
  }
  if(k==='G'){
   air=(D[i]*9+G[i]*(1.25+3.6*ease((t-2.6)/1.8)))*(1-.83*ease((t-5.1)/1.36))
   near=(B[i]*.88+trickle*3.3)*(1-.77*ease((t-4.8)/1.63))+(T[i-624000]||0)*.34
  }
  bed[i]=air*env;cue[i]=near*env
 }
 return [bed,cue]
}
function transition(k){
 const ab=layers(k)
 return ab.map((a,j)=>{
  const v=new Float32Array(14*sr*2)
  if(!j)for(let i=0;i<N;i++)v[i]=raw.W[i]/32768*(1-ease((i/96000-6)/2))
  for(let i=0;i<N;i++)v[6*96000+i]+=a[i]*ease(i/144000)
  return v
 })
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
