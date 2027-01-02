// 透過題字の筆画を、同じ場所・同じ時刻に生まれる霧へ引き継ぐ。
// 30秒版も同じ筆画を使い、季節の速度と風の速度を分ける。
const windEdit=[[0,47],[.25,48],[2.75,54],[5.3,58],[8.1,63],[9.6,68],
 [12.6,72],[15.14,85],[18.35,94],[19.8,104],[23.3,114],[24.45,120],[27.25,126],[30,129]];
const windTitle=(()=>{
 const x0=820,y0=0,w=680,h=350;
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
 const c=sheet.getContext('2d',{willReadFrequently:true});
 const puff=document.createElement('canvas');puff.width=puff.height=48;
 const q=puff.getContext('2d'),g=q.createRadialGradient(24,24,0,24,24,24);
 g.addColorStop(0,'#fff6df');g.addColorStop(.36,'#ffefcf97');g.addColorStop(1,'#fff5ea00');
 q.fillStyle=g;q.fillRect(0,0,48,48);
 let original,live,arrival,release,indices=[],drops=[];
 function init(){
  c.drawImage(logo,-x0,-y0,W,H);
  original=c.getImageData(0,0,w,h);live=c.getImageData(0,0,w,h);
  release=new Float32Array(w*h);arrival=new Float32Array(w*h);
  const d=original.data;
  for(let i=0;i<w*h;i++){
   const x=i%w,y=Math.floor(i/w),a=d[4*i+3];
   if(!a)continue;
   // 筆画を左から結び、同じ風で右へほどく。星だけは一拍残す。
   const wave=.11*sin(x*.036+y*.057)+.061*sin(y*.094-x*.06)+.08*random(i);
   const tip=1-ease(31,50,Math.hypot(x-62,y-132));
   const join=2.08+1.48*x/w+.18*y/h+wave;
   const leave=6.25+1.37*x/w+.22*y/h+wave+1.68*tip;
   release[i]=leave;arrival[i]=join;indices.push(i);
   if(d[4*i]<125||a<50||random(i+113)>.39)continue;
   drops.push({x:x+x0,y,join,leave,life:1.27+.78*random(i+3),alpha:a/255,
     drift:310+237*random(i+421),swirl:random(i+653)-.5,
     phase:x*.012+y*.032,fine:random(i+511)>.86});
  }
 }
 return function(t){
  if(t<.25||t>10.65&&t<24.6)return;
  if(t>=24.6 && window.quietFinale){
   ctx.save();
   ctx.globalAlpha=ease(26.35,28.55,t);
   ctx.drawImage(logo,0,0,W,H);
   ctx.restore();
   return;
  }
  if(!original)init();
  const finale=t>=24.6,local=finale?t-24.6:t;
  const incoming=local<5.5;
  if(local>4.32&&local<6){
   ctx.drawImage(logo,0,0,W,H);
  }else{
   for(const i of indices){
    const opacity=incoming?ease(-.21,.22,local-arrival[i]):1-ease(-.22,.2,local-release[i]);
    live.data[4*i+3]=original.data[4*i+3]*opacity;
   }
   c.putImageData(live,0,0);ctx.drawImage(sheet,x0,y0);
   ctx.save();
   for(const p of drops){
    const u=((incoming?p.join-local:local-p.leave)+.16)/p.life;
    if(u<=0||u>=1)continue;
    // 粒は文字の近くで減速し、高さごとに異なる風の筋をたどる。
    const sign=incoming?-1:1;
    const travel=sign*u*(.48+.52*u);
    const x=p.x+travel*p.drift;
    const y=p.y+u*(32*sin(p.phase*.6+travel*6)+18*cos(p.phase-travel*10)+p.swirl*55-11);
    const alpha=p.alpha*ease(0,.145,u)*(1-ease(.26,1,u));
    if(p.fine){
     ctx.globalAlpha=alpha*.91;ctx.fillStyle='#fff3c1';
     ctx.fillRect(x,y,1.65+u*4,1.48);
    }else{
     const r=2.1+u*11+u*u*15;
     ctx.globalAlpha=alpha*.39/(1+u*10+u*u*15);
     ctx.drawImage(puff,x-r*1.55,y-r*.72,r*3.1,r*1.44);
    }
   }
   ctx.restore();
  }
  glint(882,132,38,span(local,2.37,2.97,3.1,4.25)+span(local,7.27,7.78,7.86,8.14));
 };
})();
