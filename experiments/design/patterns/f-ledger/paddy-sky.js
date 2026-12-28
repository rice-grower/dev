'use strict';
// 第36回。紙の上の364 × 668の一景を描く。景色の乱数は育種の状態を参照しない。
function paintPaddy({light,cloud,weather,wind=0}){
  const W=364,H=668,S=2,water=482;
  const canvas=document.createElement('canvas');
  canvas.width=W*S;canvas.height=H*S;
  const c=canvas.getContext('2d');
  c.scale(S,S);
  const snow=weather==='snow',rain=weather==='rain',fog=weather==='fog',night=light==='night';
  const palettes={
    // 空、地平、山、杉、畦、草、光、壁
    day:['#66adc4','#fff3c9','#668e91','#254e4a','#687538','#cbba5f','#fff5d5','#f4e6be'],
    dusk:['#9686a5','#ffca8a','#975c59','#4d3942','#774830','#d39a48','#ffe7aa','#e7b57b'],
    overcast:['#91a3a6','#ebe8d8','#647b7e','#344e4a','#6b7146','#a19663','#f6eeda','#ded3b4'],
    rain:['#5d7d91','#c9d9d2','#527078','#233f47','#425745','#889953','#f4de92','#bdbeb0'],
    fog:['#a2b7ba','#f7f3e0','#94aaa1','#456361','#66735b','#a3a684','#fff6ce','#d3d6c3'],
    snow:['#8aa7bd','#eef1ee','#7995a4','#3b5362','#9fb2b5','#f1f4f2','#ffce74','#bd9c7a'],
    night:['#122041','#7482a5','#364469','#172439','#303651','#757286','#ffdb8f','#57627a']
  };
  const [sky,haze,hill,wood,bank,grass,glow,wall]=palettes[night?'night':weather==='clear'?light:weather];
  function generator(n){return ()=>((n=n*16807%2147483647)/2147483647)}
  const rand=generator(3708),air=generator(1816),grain=generator(9621);
  const hash=(x,y=0)=>{
    const h=Math.sin(x*127.1+y*311.7)*43758.5453;
    return h-Math.floor(h);
  };
  function noise(x,y){
    const a=Math.floor(x),b=Math.floor(y);
    let u=x-a,v=y-b;
    u*=u*(3-2*u);v*=v*(3-2*v);
    const row=j=>hash(a,j)*(1-u)+hash(a+1,j)*u;
    return row(b)*(1-v)+row(b+1)*v;
  }
  const fade=(a,b,v)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
  function layer(color,alpha=1){c.globalAlpha=alpha;c.fillStyle=color}
  function ramp(top,bottom,...colors){
    const g=c.createLinearGradient(0,top,0,bottom);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function path(color,points,alpha=1){
    layer(color,alpha);c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fill();
  }
  function stroke(color,width,points,alpha=1){
    c.strokeStyle=color;c.lineWidth=width;c.globalAlpha=alpha;c.beginPath();
    for(const [x,y] of points)c.lineTo(x,y);c.stroke();
  }
  function oval(x,y,rx,ry,color,alpha=1){
    layer(color,alpha);c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
  }
  function wash(x,y,r,color,alpha){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color+'00');
    layer(g,alpha);c.fillRect(x-r,y-r,2*r,2*r);
  }
  layer(ramp(160,420,sky,haze));c.fillRect(0,0,W,H);
  const sunX=night?268:light==='dusk'?217:269,sunY=light==='dusk'?365:night?262:295;
  const lit=weather==='clear';
  if(night&&lit){
    for(let i=0;i<136;i++)oval(air()*W,170+air()*197,air()*.95,.64,'#fffde2',.3+air()*.68);
    stroke('#fff8db',.8,[[346,260],[327,292],[306,304]],.52);
  }
  if(lit){
    const size=night?44:light==='dusk'?29:23;
    wash(sunX,sunY,night?size*2.5:134,night?'#f1edca':'#fff2c1',.68);
    const disc=night?ramp(sunY-size,sunY+size,'#fffef0','#fff6d3','#efd8aa'):'#fffbe3';
    oval(sunX,sunY,size,size,disc);
  }
  // 雲の大きな流れとちぎれた縁を異なる波長で作る。
  for(let y=90;y<434;y+=2) for(let x=0;x<W;x+=2){
    const a=x/84+y*.006,b=y/24;
    const n=.54*noise(a,b)+.27*noise(a*2,b*2)+.13*noise(a*4,b*4)+.06*air();
    const opacity=fade(.68-cloud*.36,.89-cloud*.36,n);
    if(opacity){layer(night?'#ccd3e3':'#fffaed',opacity*(night?.19:.56));c.fillRect(x,y,2,2)}
  }
  // 稜線と集落はどの空でも同じ位置。離れた峰から先に霞ませる。
  function ridge(x,k){
    return 384+21*k+17*Math.sin(x/60+k*2)+12*Math.cos(x/26+k)+
      24*(noise(x/26,k+2)-.5)+8*(noise(x/5,k)-.5)+2*noise(x*.8,k);
  }
  for(let k=0;k<4;k++){
    const peaks=Array.from({length:W+1},(_,x)=>[x,ridge(x,k)]);
    path(k<3?hill:wood,[[0,water],...peaks,[W,water]],.44+.13*k);
    for(const [x,y] of peaks){
      const h=3+noise(x/5,k)*18;
      stroke(snow?'#edf4fa':wood,.9,[[x,y],[x-h*.48,y+h*.46],[x-h*.9,y+h]],snow?.42:.074);
      if(k>=2){
        const h=rand()*(k===2?4:8);
        path(wood,[[x-1,y+1],[x,y-h],[x+2,y+1]],.55);
      }
    }
    layer(ramp(364+21*k,422+18*k,haze+'00',haze),fog?.86:.54);c.fillRect(0,340,W,144);
    for(let j=0;j<85;j++)oval(air()*W,395+k*19+air()*30,air()*80,air()*2,haze,.08);
  }
  function cedar(x,y,h){
    stroke(wood,.9,[[x,y],[x,y-h]]);
    for(let n=1;n<10;n++){
      const dy=y-h+n*h/11,w=h*(.026+n*.014);
      path(wood,[[x,dy-h*.18],[x-w,dy+h*.08],[x,dy+h*.04],[x+w,dy+h*.08]],.93);
      stroke(snow?'#edfafb':grass,.84,[[x-w,dy+h*.08],[x,dy-h*.08]],snow?.85:.34);
    }
  }
  for(let i=0;i<138;i++){
    const x=rand()*W;
    cedar(x,477,8+rand()*(Math.abs(x-218)>38?36:14));
  }
  function cottage(x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    layer(wall);c.fillRect(0,-22,47,22);
    layer(wood);c.fillRect(34,-22,13,22);
    path(wood,[[-6,-18],[6,-34],[39,-34],[53,-18]]);
    stroke(snow?'#fafcfd':wall,snow?4:1.2,[[-6,-18],[6,-34],[39,-34],[53,-18]]);
    stroke(wood,2,[[-6,-18],[54,-18]]);
    for(const a of [3,16,29,43]){layer(wood);c.fillRect(a,-18,1.5,18)}
    for(const a of [6,19,36]){
      layer(wood);c.fillRect(a,-15,9,11);
      layer(night||rain||snow||light==='dusk'?glow:sky);c.fillRect(a+1,-14,7,8);
      layer(wood);c.fillRect(a+4,-14,1,8);
    }
    c.restore();
  }
  cottage(42,477,.48);cottage(189,475,.57);cottage(213,478,.86);cottage(306,477,.69);
  for(let i=0;i<265;i++)oval(rand()*W,478+rand()*4,rand()*4,rand()*2,rand()>.5?bank:wood);
  if(fog||rain){layer(haze,fog?.55:.2);c.fillRect(0,410,W,72)}
  // 先に水際までを描き、田面だけに上下を返す。走査線のずれは風の向きと強さに連動。
  layer(ramp(water,H,haze,sky));c.fillRect(0,water,W,H-water);
  for(let i=0;i<(H-water)*S;i++){
    const d=i/S;
    const shift=(1+d/36)*(Math.sin(d*1.6)+wind*air());
    c.globalAlpha=(.55-.38*d/(H-water))*(.52+air()*.48);
    c.drawImage(canvas,0,Math.floor((water-1-d*.86)*S),W*S,1,-10+shift,water+d,W+20,1/S);
  }
  for(let i=0;i<640;i++){
    const x=air()*W,y=water+air()*141;
    stroke(Math.abs(x-sunX)<24&&lit?'#fffad8':haze,air()+.2,[[x,y],[x+air()*22,y]],.22+air()*.52);
  }
  if(snow){layer('#e4edef',night?.3:.78);c.fillRect(0,water,W,H-water)}
  const berms=[[[0,501],[W,489]],[[0,557],[W,510]],[[0,650],[W,554]],[[10,488],[264,668]],[[314,484],[W,583]]];
  for(const [[x,y],[xx,yy]] of berms){
    const w=(Math.max(y,yy)-water)*.076+2;
    stroke(wood,w+2,[[x,y+2],[xx,yy+2]]);
    stroke(bank,w,[[x,y],[xx,yy]]);
    for(let i=0;i<420;i++){
      const t=rand(),u=x+(xx-x)*t,v=y+(yy-y)*t;
      stroke(rand()<.5?grass:bank,.45+rand(),[[u,v],[u-2+wind*2,v-1-rand()*w]],.9);
    }
    if(snow)stroke('#f6fcff',w*.65,[[x,y-1],[xx,yy-1]],.89);
  }
  for(let i=0;i<460;i++){
    const x=rand()*W,y=610+rand()*72,h=rand()*(x>285?112:48);
    stroke(rand()<.5?grass:wood,rand()*1.8,[[x,y],[x+h*.11,y-h*.68],[x+h*.26+wind*5,y-h]],.77);
  }
  if(lit&&!night){
    for(const [x,y,w] of [[167,304,8],[189,292,6],[202,281,4]]){
      stroke(wood,1.4,[[x-w,y-2],[x-3,y],[x,y+3],[x+3,y-1],[x+w,y-4]],.84);
    }
  }
  if(rain||snow){
    for(let i=0;i<510;i++){
      const x=air()*W,y=air()*H;
      if(snow)oval(x,y,.65+air()*1.8,.8+air()*1.7,'#fffefa',.42+air()*.58);
      else stroke('#e6f5fa',.7,[[x,y],[x+wind*4,y+6+air()*14]],.16+air()*.36);
    }
    if(rain)for(let i=0;i<84;i++){
      c.beginPath();c.ellipse(air()*W,water+air()*88,2+air()*9,air()*2,0,0,2*Math.PI);
      c.strokeStyle='#e6f5fa';c.globalAlpha=.48;c.lineWidth=.75;c.stroke();
    }
  }
  // ここで紙へ戻す。所感、印、しおり、稲そのものには空の処理を掛けない。
  const im=c.getImageData(0,0,W*S,H*S),pixels=im.data;
  for(let y=0;y<H*S;y++)for(let x=0;x<W*S;x++){
    const i=4*(y*W*S+x),fiber=grain()-.5;
    const edge=noise(x/68,y/76)*16+fiber*6;
    const amount=fade(112,224,y/S+edge)*fade(679,568,y/S+edge);
    const opacity=amount*(.9-.18*fade(282,80,x/S));
    for(let ch=0;ch<3;ch++){
      const base=[254,251,242][ch];
      pixels[i+ch]=base+(pixels[i+ch]-base)*opacity+fiber*(4+14*amount);
    }
  }
  c.putImageData(im,0,0);
  // 紙目を含む画像が CSS カスタムプロパティの長さ制限を超えないよう圧縮する。
  return canvas.toDataURL('image/jpeg',.92);
}
