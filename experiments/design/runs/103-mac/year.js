'use strict';
const $=id=>document.getElementById(id),canvas=$('view'),ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
const W=1672,H=941,TAU=2*Math.PI,{sin,cos}=Math;
const layer=document.createElement('canvas');layer.width=W;layer.height=H;
const l=layer.getContext('2d');
const load=async url=>{const im=new Image();im.src=url;await im.decode();return im};
const pictures=['spring','summer','autumn','moon','winter'].map(k=>load('../100-mac/'+k+'.png'));
const clamp=x=>Math.max(0,Math.min(1,x));
function ease(a,b,x){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
const span=(t,a,b,c,d)=>ease(a,b,t)*(1-ease(c,d,t));
const cycle=t=>(t%72+72)%72;
const random=i=>{const u=sin(i*872.42+53.9)*12761;return u-Math.floor(u)};
let art,logo;
function glow(x,y,r,color,power){
 if(power<=0)return;
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=power;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
}
function glint(x,y,r,alpha){
 if(alpha<=.002)return;
 glow(x,y,r*2,'#ffcb74',alpha*.55);
 ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.globalAlpha=alpha;ctx.fillStyle='#fffde4';ctx.beginPath();
 ctx.moveTo(0,-1);for(let i=0;i<4;i++){ctx.quadraticCurveTo(.05,-.06,1,0);ctx.rotate(TAU/4)}
 ctx.fill();ctx.restore();
}
// The light crosses the ridge first. Each painting stays fixed in world space.
const cuts=[[13,22],[32,42],[48,54],[58,63],[68,72]];
function landscape(t,soft){
 let k=cuts.findIndex(([,b])=>t<b);if(k<0)k=0;
 const [a,b]=cuts[k],p=ease(a,b,t);
 ctx.drawImage(art[k],0,0,W,H);
 if(soft&&p>0){
  // Fade across the entire picture. The ridge leads the journal slightly.
  const lead=.95*p*(1-p);
  const m=l.createLinearGradient(0,0,0,H);
  m.addColorStop(0,'rgba(255,255,255,'+(p+lead)+')');
  m.addColorStop(1,'rgba(255,255,255,'+(p-lead)+')');
  l.globalCompositeOperation='source-over';l.drawImage(art[(k+1)%5],0,0,W,H);
  l.globalCompositeOperation='destination-in';l.fillStyle=m;l.fillRect(0,0,W,H);
  ctx.drawImage(layer,0,0);
 }else if(p>0){
  // Project the lower right corner onto the gradient axis so both
  // endpoints clear the entire page without clipping the feather.
  const dx=W*.32,dy=H,extent=(W*dx+H*dy)/(dx*dx+dy*dy);
  const width=1.16,edge=p*(extent+width);
  l.globalCompositeOperation='source-over';l.drawImage(art[(k+1)%5],0,0,W,H);
  const m=l.createLinearGradient(dx*(edge-width),dy*(edge-width),dx*edge,dy*edge);
  m.addColorStop(0,'white');m.addColorStop(1,'transparent');
  l.globalCompositeOperation='destination-in';l.fillStyle=m;l.fillRect(0,0,W,H);
  ctx.globalAlpha=ease(0,.2,p);ctx.drawImage(layer,0,0);ctx.globalAlpha=1;
 }
 // Preserve the warm desk at night while cooling the sky.
 const night=span(t,57,64,67,72);
 const dusk=span(t,42,49,51,54);
 const g=ctx.createLinearGradient(0,0,0,850);
 g.addColorStop(0,'rgba(7,16,55,'+(.42*night+.25*dusk)+')');
 g.addColorStop(.7,'rgba(12,23,65,'+(.18*night+.12*dusk)+')');g.addColorStop(1,'transparent');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 glow(730,169,420,'#ffb44d',.2*span(t,0,6,10,18)+.32*span(t,35,45,47,52));
 glow(422,301,170,'#ff9932',(.21+.025*sin(t*3))*span(t,49,53,68,72));
}
function air(t,snow,seconds=t){
 const opacity=snow?span(t,59,63,69,72):span(t,0,3,12,18);
 if(!opacity)return;
 ctx.save();
 for(let i=1;i<=(snow?170:32);i++){
  const z=.35+random(i)*.95,age=seconds*z+random(201+i)*15;
  const y=(age*(snow?63:68))%765-40;
  const x=205+((random(99+i)*1450+age*(snow?13:48)+32*sin(age*1.9)+1500)%1510);
  const a=opacity*ease(-40,35,y)*(1-ease(460,660,y))*(1-ease(650,750,x)*ease(452,520,y))*(snow ? .8 : .94);
  if(a<=0)continue;
  ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(sin(age*2)*1.8+age);
  ctx.scale(z,z);ctx.beginPath();
  if(snow){ctx.arc(0,0,1+z*2,0,TAU);ctx.fillStyle='#fff'}
  else{ctx.scale(.25+.75*Math.abs(cos(age*3)),1);ctx.moveTo(0,8);ctx.bezierCurveTo(-11,-1,-5,-12,0,-7);ctx.bezierCurveTo(6,-11,9,1,0,8);ctx.fillStyle=i%2?'#ffbbca':'#fff0e6'}
  ctx.fill();ctx.restore();
 }
 ctx.restore();
}
function water(t,seconds=t){
 const a=span(t,0,2,12,18);if(!a)return;
 ctx.save();ctx.strokeStyle='#fff3ca';ctx.lineWidth=2;
 for(let i=0;i<7;i++){
  const u=(seconds/4+i*.38)%1;
  ctx.globalAlpha=a*.55*sin(Math.PI*u);ctx.beginPath();
  ctx.ellipse(i%2?1095:627,i%2?385:490,1+u*(i%2?170:75),1+u*12,0,0,TAU);ctx.stroke();
 }
 for(let i=0;i<48;i++){
  const x=928+(random(i)-.5)*147,y=360+random(i+90)*167;
  ctx.globalAlpha=a*.7*Math.max(0,sin(seconds*3+i*51))**4;ctx.fillStyle='#fffce1';
  ctx.fillRect(x+sin(i+seconds)*9,y,6+random(i)*22,2);
 }
 ctx.restore();glint(1354,646,14,span(t,5,5.8,6,7));
}
function wind(t,seconds=t){
 const a=span(t,17,22,32,40);if(!a)return;
 ctx.save();
 for(let i=0;i<580;i++){
  const x=210+random(i)*1450,y=389+random(i+670)*(x<610?228:115);
  if(x<816&&y<433-(x-210)*.08)continue;
  const height=(y-342)*(.18+.2*random(i+1280));
  const breeze=sin(seconds*2.5-x*.013+y*.032),dx=height*(.79+breeze*.46);
  ctx.globalAlpha=a*(.23+.18*breeze);ctx.fillStyle=i%3?'#d2f666':'#146d34';
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.32,y-height*.63,x+dx,y-height*.72);
  ctx.quadraticCurveTo(x+dx*.29,y-height*.48,x+9,y);ctx.fill();
 }
 ctx.restore();
}
function frost(t,seconds=t){
 const a=span(t,60,63,68,71);if(!a)return;
 ctx.save();ctx.lineCap='round';ctx.strokeStyle='#fffbee';
 for(let i=0;i<15;i++){
  const u=(seconds*.32+i/15)%1;
  ctx.globalAlpha=a*.24*sin(u*Math.PI);ctx.lineWidth=3+u*12;ctx.beginPath();
  for(let j=0;j<14;j++){
   const f=u+j*.005;
   ctx.lineTo(468+sin(f*8+seconds*1.7)*(8+28*f)+sin(i*28)*6,618-f*137);
  }ctx.stroke();
 }
 ctx.restore();
}
function title(t,short,soft){
 const blown=soft&&typeof windTitle==="function";
 const morning=window.summerCopy?span(t,12,13.05,20.65,22.45):span(t,12,13.05,15.42,16.53);
 const copy=blown?morning:soft?span(t,18.1,19.65,22.6,24.3):short?span(t,7.86,8.42,10.5,11.18):span(t,0,1.3,4.8,6.4);
 if(copy){
  ctx.save();ctx.globalAlpha=copy;ctx.fillStyle='#fff8df';ctx.shadowColor='#13203c';ctx.shadowBlur=9;ctx.shadowOffsetY=2;
  ctx.font='500 44px "Hiragino Mincho ProN",serif';ctx.textAlign='center';
  const lines=window.narratorCopy?['朝になっても星は、','またたいている。']:['朝になっても、','星は、またたいている。'];
  lines.forEach((s,i)=>{ctx.strokeStyle='#19244099';ctx.lineWidth=3;ctx.strokeText(s,1160,185+i*69);ctx.fillText(s,1160,185+i*69)});
  ctx.restore();
 }
 if(blown)return windTitle(t);
 const logoAlpha=soft?span(t,2.48,4.32,10.8,13.9)+ease(40.2,42.25,t):short?span(t,1.56,2.48,5.42,6.7)+ease(17.61,18.38,t):span(t,6.4,9,13,16)+span(t,51,54.5,67,70.5);
 if(soft && typeof disperse==="function" && t>=9.9 && t<15.6)disperse(t);
 else if(logoAlpha){ctx.globalAlpha=logoAlpha;ctx.drawImage(logo,0,0,W,H);ctx.globalAlpha=1}
 glint(882,132,38,soft?span(t,4,5,5.2,6.6)+span(t,41.9,42.9,43.1,44.7):short?span(t,2.31,2.93,3.04,3.9)+span(t,18.26,18.8,18.93,19.78):span(t,8.4,9.1,9.3,10.4)+span(t,54,55,55.2,57));
}
function paint(time,shortTime,soft=false){
 const short=shortTime!==undefined,seconds=soft?shortTime*.8:short?shortTime:cycle(time);
 const t=cycle(time);ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 landscape(t,soft);water(t,seconds);wind(t,seconds);air(t,false,seconds);air(t,true,seconds);frost(t,seconds);
 const light=span(t,40,43,56,60);
 for(const [j,[x,y]] of [[272,510],[694,489],[1001,499],[1367,456],[465,560]].entries()){
  glint(x,y,12+j*2,light*Math.max(0,sin(.87*seconds+j*23))**12);
 }
 glint(465,560,31,span(t,51,52.5,53,54.8));
 const night=span(t,49,53,68,72);
 if(night)for(let i=0;i<48;i++){
  const x=640+random(i)*710,y=10+random(60+i)*(x<1050?145:86);
  if(x<816&&y>77)continue;
  glint(x,y,3+random(180+i)*6,night*Math.max(0,sin(seconds*1.8+i*36))**4);
 }
 title(short?shortTime:t,short,soft);
}
let time=0,playing=false,last=0;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const buttons=document.querySelectorAll('[data-at]');
function draw(){
 paint(time);
 const w=1+Math.floor(time/1.5),m=day74.minutes(w)%1440;
 $('clock').textContent='第'+w+'週　'+day74.pad(Math.floor(m/60))+':'+day74.pad(m%60);
 $('seek').value=time;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===[17.5,37,51,60.5,70,72].findIndex(v=>time<v)%5));
}
function toggle(on){
 playing=on;last=performance.now();$('play').textContent=on?'一時停止':'再生';
}
function jump(t){toggle(false);time=cycle(t);draw()}
function step(now){
 if(playing&&!document.hidden){time=cycle(time+Math.max(0,now-last)*Number($('rate').value)/1000);draw()}
 last=now;requestAnimationFrame(step);
}
window.ready=Promise.all([...pictures,load('logo.png'),document.fonts.ready]).then(values=>{
 art=values.slice(0,5);logo=values[5];
 $('play').onclick=()=>toggle(!playing);
 $('seek').oninput=e=>jump(Number(e.target.value));
 buttons.forEach(b=>b.onclick=()=>jump(Number(b.dataset.at)));
 $('full').onclick=()=>canvas.requestFullscreen();
 document.addEventListener('visibilitychange',()=>{last=performance.now()});
 document.addEventListener('keydown',e=>{
  if(e.target.matches('button,select,input'))return;
  if(e.code==='Space'){e.preventDefault();toggle(!playing)}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(time+(e.key==='ArrowRight'?1.5:-1.5))}
 });
 const auto=!motion.matches&&!location.search.includes('capture');
 if(!auto)time=55;draw();toggle(auto);requestAnimationFrame(step);
});
