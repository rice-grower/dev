const W=1672,H=941
const c=document.querySelector('canvas').getContext('2d')
const stage=document.createElement('canvas')
stage.width=W;stage.height=H
const d=stage.getContext('2d')
const pictures=urls.map(src=>Object.assign(new Image(),{src}))
const ready=Promise.all(pictures.map(im=>im.decode()))
const {sin,cos,PI}=Math
const unit=x=>Math.min(1,Math.max(0,x)),smooth=x=>unit(x)**2*(3-2*unit(x))
function move(t){return smooth((t-2.76)/.98)}
const breeze=t=>t-.88*Math.min(1,Math.max(0,t-3.6))
function sky(t){
 c.drawImage(pictures[0],0,0)
 const p=move(t)
 if(p>=1)c.drawImage(pictures[1],0,0)
 else if(p>0){
  d.globalCompositeOperation='source-over'
  d.drawImage(pictures[1],0,0)
  const x=-580+(W+1160)*p
  const mask=d.createLinearGradient(x-490,400,x+490,620)
  mask.addColorStop(0,'#fff');mask.addColorStop(1,'#ffffff00')
  d.globalCompositeOperation='destination-in';d.fillStyle=mask;d.fillRect(0,0,W,H)
  c.drawImage(stage,0,0)
 }
 const glow=c.createRadialGradient(732,166,5,732,166,435)
 glow.addColorStop(0,'rgba(255,222,136,'+(.16+.04*sin(t*1.3)+.27*sin(PI*p))+')')
 glow.addColorStop(1,'#ffc38800')
 c.fillStyle=glow;c.fillRect(0,0,W,H)
}
let state=810
function rand(){state=state*16807%2147483647;return state/2147483647}
const dust=Array.from({length:46},()=>[rand()*1390,rand()*342,rand(),rand()*PI*2])
function air(t){
 c.save()
 for(const [x,y,z,f] of dust){
  const a=sin(f+t*(1+z))**4
  c.globalAlpha=a*(.4+z*.5)
  const u=180+(x+breeze(t)*(14+31*z))%1450,v=y+225-8*t+11*sin(t+f)
  c.fillStyle='#ffeba1';c.beginPath();c.arc(u,v,.7+z*1.5,0,2*PI);c.fill()
 }
 c.restore()
}
// A few foreground stalks, bent at the culm and weighted by the grains.
function ears(t){
 const a=1-smooth((t-2.81)/.46)
 if(!a)return
 c.save();c.globalAlpha=a
 c.beginPath();c.moveTo(201,400);c.lineTo(640,392);c.lineTo(601,678);c.lineTo(200,628);c.closePath();c.clip()
 for(let i=0;i<5;i++){
  const x=252+i*69,y=687,h=135+40*sin(i*7.7)
  const theta=t*2-i*.54
  const bend=28+13*sin(theta)+5*sin(theta*2.6)
  const u=x+bend,v=y-h+3*sin(theta)
  c.strokeStyle='#805315';c.lineWidth=4
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-12,v+40,u,v);c.stroke()
  c.strokeStyle='#efc25a';c.lineWidth=2;c.stroke()
  for(let j=0;j<18;j++){
   const s=j/18,dx=88*s-24*s*s,dy=96*s*s-27*s+6*s*sin(theta-.4)
   const off=(j%2?1:-1)*5
   c.save();c.translate(u+dx-off*s,v+dy+off*(1-s));c.rotate(.42+s*1.15+off*.058)
   c.beginPath();c.ellipse(0,0,9,3.8,0,0,PI*2)
   c.fillStyle=j%2?'#f6bb40':'#e6951d';c.strokeStyle='#915016';c.lineWidth=1.2;c.fill();c.stroke()
   c.beginPath();c.moveTo(-6,-1);c.quadraticCurveTo(-1,-4,6,-1);c.strokeStyle='#fff2aa';c.stroke()
   c.restore()
  }
 }
 c.restore()
}
const maple=new Path2D('M0 7L-12 13L-8 6L-23 4L-16 1L-27 -9L-10 -6L-17 -23L-4 -12L0 -33L5 -13L18 -23L12 -5L27 -9L19 0L24 3L8 6L13 13Z')
function leaf(t,x,y,size,delay,land=false){
 const f=t-delay;if(f<0)return
 const q=land?Math.min(1,f/5.55):f/6
 const phase=q*PI*9
 const px=x+q*262+42*sin(phase*.62)*sin(PI*q)
 const py=y+q*820-14*sin(phase)*sin(PI*q)
 const flatten=land?smooth((q-.96)/.04):0
 if(land&&q>.91){
  c.save();c.globalAlpha=.45*smooth((q-.91)/.09);c.fillStyle='#502515'
  c.beginPath();c.ellipse(px+8,775,29,7,-.05,0,2*PI);c.fill();c.restore()
 }
 c.save();c.translate(px,py);c.scale(size,size)
 c.rotate(-.56+.81*sin(phase*.7));c.scale(1,(1-flatten)*cos(phase+.5)+flatten*.5)
 c.fillStyle=cos(phase+.5)>0?'#bd4520':'#e07327';c.strokeStyle='#84331c';c.lineWidth=1.2
 c.fill(maple);c.stroke(maple)
 c.strokeStyle='#ffc267';c.lineWidth=.9
 c.stroke(new Path2D('M2 22L0 6V-27M0 6L-14 -18M0 6L15 -17M0 6L-22 -7M0 6L22 -7'))
 c.restore()
}
function draw(t){
 sky(t);ears(t);air(t)
 leaf(t,1263,-22,.48,.28)
 leaf(t,179,-45,1.05,1.13,true)
 leaf(t,486,-24,.41,4.68)
}
