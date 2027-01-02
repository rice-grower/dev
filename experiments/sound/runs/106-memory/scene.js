const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const W=1672,H=941, art='../../../design/runs/'
const pics={}, clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>clamp(x)**2*(3-2*clamp(x))
const step=(t,a,b)=>ease((t-a)/(b-a))
const ready=Promise.all(['spring','summer','autumn','winter','moon','logo'].map(async key=>{
  const img=pics[key]=new Image()
  img.src=art+(key==='logo'?'103':'100')+'-mac/'+key+'.png'
  await img.decode()
}))
function layer(alpha,paint){
  if(alpha<=0)return
  c.save();c.globalAlpha*=alpha;paint();c.restore()
}
function line(x,y,u,v,color,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function oval(x,y,a,b,color,stroke,width=1){
  c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2)
  if(color){c.fillStyle=color;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function label(s,x,y,size,color='#343c34',align='center'){
  c.font=size+'px "Hiragino Mincho ProN","Yu Mincho",serif'
  c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)
}
function sparkle(x,y,r){
  layer(1,()=>{
    c.translate(x,y);c.scale(r,r)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,'#fff');g.addColorStop(.28,'#ffe79198');g.addColorStop(1,'#ffdf7800')
    oval(0,0,1,1,g)
    c.fillStyle='#ffffef'
    c.fill(new Path2D('M0 -1 Q.03 -.04 .68 0 Q.04 .04 0 1 Q-.04 .04 -.68 0 Q-.03 -.04 0 -1'))
  })
}
function ripple(x,y,t){
  if(t<0||t>2.1)return
  layer(1-step(t,.06,1.7),()=>sparkle(x,y,22+52*step(t,0,1)))
  for(const delay of [0,.24]){
    const k=step(t,delay,delay+1.85)
    layer(.96*(1-k),()=>oval(x,y,3+97*k,1+27*k,null,'#fffce1',2.5-k))
  }
}
function drop(t){
  const k=clamp((t-2)/.5),x=1409,y=541+4*step(t,0,2)+115*k*k
  if(t<2.5)layer(1,()=>{
    c.translate(x,y);const r=6+5*step(t,0,2)
    c.scale(r,r*(1+.22*k))
    const g=c.createLinearGradient(0,-1,0,1)
    ;['#fffde3','#94aeb4','#48748d','#cef6ff','#ffffed'].forEach((v,i)=>g.addColorStop(i/4,v))
    oval(0,0,.87,1,g,'#fffee4',.09);oval(-.32,-.48,.22,.25,'white')
    sparkle(-.35,-.45,.5+1.6*Math.sin(t*1.6)**6)
  })
  ripple(1409,660,t-2.5)
}
function grain(){
  c.save();c.translate(1050,518);c.rotate(-.54)
  const g=c.createLinearGradient(0,-23,0,23)
  ;['#c78532','#ffdc7c','#e3a440','#93531c'].forEach((v,i)=>g.addColorStop(i/3,v))
  c.fillStyle=g;c.strokeStyle='#955b20';c.lineWidth=2
  const p=new Path2D('M-49 3 Q-14 -41 48 -3 Q12 37 -49 3Z')
  c.fill(p);c.stroke(p)
  c.strokeStyle='#fff1b0';c.stroke(new Path2D('M-44 3 Q-4 -13 42 -3 M-39 5 Q-11 13 39 -2'))
  line(45,-3,68,-9,'#ab712b',2);c.restore()
}
function book(t){
  const open=step(t,12.42,12.95)
  c.translate(0,24*(1-step(t,8.5,10)))
  c.shadowColor='#20160fa3';c.shadowBlur=36;c.shadowOffsetY=14
  const paper=c.createLinearGradient(895,80,1550,850)
  paper.addColorStop(0,'#fff7e3');paper.addColorStop(1,'#efdfbc')
  c.fillStyle=paper;c.fillRect(897,70,676,798)
  c.shadowColor='transparent'
  layer(.16,()=>c.drawImage(pics.spring,1420,555,58,88,897,70,676,798))
  c.strokeStyle='#aa804e99';c.strokeRect(913,86,644,766)
  label('系　譜',978,167,32,'#576e5a','left')
  label('第 100 世代',1491,167,29,'#576e5a','right')
  line(978,196,1491,196,'#ad8e5b')
  label('夕 凪',1235,291,61)
  label('祖先の月白　・　３年目に迎えた種籾',1235,352,25)
  line(978,399,1491,399,'#ad8e5b')
  label('農 場 の 始 ま り',1280,479,25,'#83582b')
  label('嚆矢の一粒',1280,557,53,'#563920')
  oval(1050,518,74,74,null,'#b5843d',2)
  oval(1050,518,68,68,null,'#b5843d99')
  grain()
  layer(1-open,()=>{
    sparkle(1073,499,17+7*Math.sin(3*t))
    label('一粒に触れる',1235,721,31,'#76542c')
    line(1125,746,1345,746,'#b28b52')
  })
  ripple(1050,518,t-12.5)
  layer(open,()=>{
    label('月 白',1235,669,46)
    label('１年目　・　導入 01',1235,723,26,'#596b56')
    label('一度も植えなかった、最初の一粒。',1235,803,29)
  })
}
function draw(t){
  c.save()
  const z=1+1.38*(1-step(t,2.53,4.9))
  c.translate(W*(1-z),H*.88*(1-z));c.scale(z,z)
  function view(key,a){layer(a,()=>c.drawImage(pics[key],0,0,W,H))}
  view('spring',1);drop(t)
  view('logo',step(t,3.7,4.95)*(1-step(t,5.35,6.2)))
  view('summer',step(t,5.5,6.6));view('autumn',step(t,6.5,7.6))
  view('winter',step(t,7.45,8.52));view('moon',step(t,8.45,9.7))
  view('spring',step(t,14.5,16.45))
  layer(step(t,8.95,10.2),()=>book(t))
  c.restore()
}
const $=id=>document.getElementById(id)
const intro=$('intro'),dew=$('dew'),start=$('start'),seed=$('seed'),mute=$('mute')
const statusLine=document.querySelector('[role=status]')
ready.then(()=>{draw(0);start.disabled=false}).catch(()=>statusLine.textContent='景色を読み込めませんでした。')
let frame
function run(sound,offset,end){
  cancelAnimationFrame(frame)
  const time=performance.now()
  sound.play().catch(()=>statusLine.textContent='音を再生できませんでした。')
  function tick(){
    const elapsed=sound.paused?(performance.now()-time)/1000:sound.currentTime
    const t=Math.min(end,offset+elapsed)
    draw(t)
    if(t<end) frame=requestAnimationFrame(tick)
    else if(sound===intro){seed.hidden=false;statusLine.textContent='系譜で「嚆矢の一粒」に触れてください。'}
    else statusLine.textContent='月白。１年目に迎え、一度も植えなかった最初の一粒。'
  }
  tick()
}
start.onclick=()=>{
  for(const s of [intro,dew]){s.pause();s.currentTime=0}
  seed.hidden=true;statusLine.textContent='';start.textContent='もう一度、朝から'
  run(intro,0,12.417)
}
seed.onclick=()=>{
  if(seed.hidden)return
  seed.hidden=true;statusLine.textContent='';run(dew,12.417,17)
}
mute.onclick=()=>{
  intro.muted=dew.muted=!intro.muted
  mute.textContent=intro.muted?'消音中':'音あり'
}
