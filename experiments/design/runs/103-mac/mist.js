// 透過題字の筆画を、同じ場所・同じ時刻に生まれる霧へ引き継ぐ。
const disperse=(()=>{
 const x0=820,y0=0,w=680,h=350;
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
 const c=sheet.getContext('2d',{willReadFrequently:true});
 const puff=document.createElement('canvas');puff.width=puff.height=48;
 const q=puff.getContext('2d'),g=q.createRadialGradient(24,24,0,24,24,24);
 g.addColorStop(0,'#fff6df');g.addColorStop(.36,'#ffefcf97');g.addColorStop(1,'#fff5ea00');
 q.fillStyle=g;q.fillRect(0,0,48,48);
 let original,live,release,indices=[],drops=[];
 function init(){
  c.drawImage(logo,-x0,-y0,W,H);
  original=c.getImageData(0,0,w,h);live=c.getImageData(0,0,w,h);
  release=new Float32Array(w*h);
  const d=original.data;
  for(let i=0;i<w*h;i++){
   const x=i%w,y=Math.floor(i/w),a=d[4*i+3];
   if(!a)continue;
   // 風上の右端から崩す。穂先の一粒は最後まで残す。
   const wave=.13*sin(x*.039+y*.052)+.075*sin(y*.081-x*.097)+.045*sin(x*.23+y*.15);
   const t=10.4+1.95*(1-x/w)+.34*y/h+wave+.16*random(i)+.52*(1-ease(29,48,Math.hypot(x-62,y-132)));
   release[i]=t;indices.push(i);
   if(d[4*i]<125||a<50||random(i+113)>.36)continue;
   const n=random(i+421);
   drops.push({x:x+x0,y,t,life:1.28+.92*random(i+3),alpha:a/255,
    drift:92+72*n,rise:45+46*random(i+929),swirl:random(i+653)-.5,
    fine:random(i+511)>.91});
  }
 }
 return function(t){
  if(!original)init();
  for(const i of indices)live.data[4*i+3]=original.data[4*i+3]*(1-ease(-.24,.23,t-release[i]));
  c.putImageData(live,0,0);ctx.drawImage(sheet,x0,y0);
  ctx.save();
  for(const p of drops){
   const a=t-p.t+.18,u=a/p.life;
   if(u<=0||u>=1)continue;
   const bend=p.x*.019+p.y*.043+u*4;
   const x=p.x+u*(p.drift+26*sin(bend)+u*64*p.swirl);
   const y=p.y-u*(p.rise+27*cos(bend)+36*sin(p.x*.035-u*6)+u*85*p.swirl);
   const alpha=p.alpha*ease(0,.16,u)*(1-ease(.15,1,u));
   if(p.fine){
    ctx.globalAlpha=alpha*.84;ctx.fillStyle='#fff0bd';ctx.fillRect(x,y,1.7,1.7);
   }else{
    const r=2.1+u*12+u*u*17;
    ctx.globalAlpha=alpha*.38/(1+u*10+u*u*18);
    ctx.drawImage(puff,x-r,y-r,r*2,r*2);
   }
  }
  ctx.restore();
 };
})();
