// 山霞の定点。600 × 360 の同じ紙に、空から手前の一株まで順に重ねる。
'use strict';
const valley74=(()=>{
  const {mix}=day74;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const seed=n=>()=> (n=n*16807%2147483647)/2147483647;
  function paper(){
    const el=document.createElement('canvas');el.width=el.height=300;
    const c=el.getContext('2d'),data=c.createImageData(300,300),r=seed(171);
    for(let i=0;i<data.data.length;i+=4){
      const v=r()*255;
      data.data.set([v,v,v,255],i);
    }
    c.putImageData(data,0,0);
    return el;
  }
  let grain;
  function draw(canvas,f,discRatio=1){
    const {w,top,sky,haze,far,near,field,shade,sun}=f;
    const c=canvas.getContext('2d'),ink=f.ink??Number(f.key==='C');
    c.setTransform(canvas.width/600,0,0,canvas.height/360,0,0);
    const rect=(x,y,b,h,color,a=1)=>{c.fillStyle=color;c.globalAlpha=a;c.fillRect(x,y,b,h)};
    function oval(x,y,rx,ry,color,a=1,angle=0){
      c.globalAlpha=a;c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,7);c.fill();
    }
    const path=(d,color,a=1,line=0)=>{
      c.globalAlpha=a;const p=new Path2D(d);
      if(line){c.strokeStyle=color;c.lineWidth=line;c.stroke(p)}
      else{c.fillStyle=color;c.fill(p)}
    };
    function wash(y,h,stops){
      const g=c.createLinearGradient(0,y,0,y+h);
      stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
      return g;
    }
    function glow(x,y,r,color,opacity){
      const g=c.createRadialGradient(x,y,1,x,y,r);
      g.addColorStop(0,color);g.addColorStop(1,color+'00');
      rect(x-r,y-r,2*r,2*r,g,opacity);
    }
    const dark=clamp(Math.max((6.6-f.minute/60)/2,(f.minute/60-17)/2));
    const snow=clamp(Math.min((w-42)/3,(51-w)/4));
    const autumn=clamp((w-24)/8)*clamp((44-w)/5);
    const hour=day74.minutes(w)/60;
    const night=w>39;
    const arc=night?(hour-18)/12:(hour-5)/13;
    const x=night?342-196*arc:328-198*arc;
    const y=night?167-121*Math.sin(Math.PI*arc):149-105*Math.sin(Math.PI*arc)+44*clamp((hour-17.5)*2.5);
    const shine=night?'#fff4d0':sun;
    // 天体の通り道。太陽が稜線に沈んだ後、月は反対側の山から。
    rect(0,0,600,216,wash(0,175,[top,sky,haze]));
    let r=seed(888);
    for(let i=0;i<186;i++){
      const px=r()*600,py=r()*168,size=r()*.9+.25,a=ink*.16+dark*.8;
      oval(px,py,size,size,'#fffde7',a*(1-py/205)*r());
      if(i%26===0){rect(px-3,py-.38,6,.76,'#fff9de',a);rect(px-.38,py-3,.76,6,'#fff9de',a)}
    }
    const rad=(21+ink*5)+autumn*6+dark*10;
    glow(x,y,rad*4.4,shine,night?.3:.62);
    oval(x,y,rad*discRatio,rad,shine,night?clamp((hour-17.9)*2):.97);
    if(ink<1&&!night)oval(x,y,rad*discRatio,rad,'#d7542d',(1-ink)**2*.46*clamp((Math.abs(hour-12)-2)/3));
    // 雲の薄い筆跡。夏の遠雷のように高くなる雲も同じ位置から育てる。
    const summer=clamp(1-Math.abs(w-21)/10);
    r=seed(343);
    for(let i=0;i<22;i++){
      const cx=r()*740-90,cy=12+r()*119,scale=r()*86+22;
      for(let j=0;j<12;j++){
        const sx=cx+r()*scale,sy=cy+r()*9;
        oval(sx,sy,r()*scale*.69,r()*2.4+.1,haze,(.06+.14*r())*(1-dark*.82),-.026);
      }
    }
    r=seed(845);
    for(let i=0;i<160;i++){
      const u=r(),cx=216*u,cy=149-summer*(r()*36+63*Math.sin(Math.PI*u)**4);
      oval(cx,cy,6+r()*24,1+summer*r()*18,'#fffce8',summer*.32);
    }
    // 決まった鞍部を四度の距離から見る。谷の底だけ霞ませる。
    const peaks=[[112,139,119,155,125,109,81,110,86,127,107],[141,123,159,165,151,128,132,102,128,141,98],
      [155,164,178,157,173,179,153,141,156,131,143],[170,183,187,193,188,186,177,160,167,172,157]];
    peaks.forEach((row,j)=>{
      const tone=mix(far,near,[0,.3,.64,1][j]),rr=seed(212+j);
      let d='M0 224',noise=0;
      const edge=[];
      for(let px=0;px<600;px++){
        const k=Math.floor(px/60),t=px/60-k;
        noise=.88*noise+(rr()-.5)*2;
        const py=row[k]+t*(row[k+1]-row[k])+noise+2*Math.sin(px/9+j);
        edge.push(py);d+='L'+px+' '+py;
      }
      path(d+'L600 224Z',wash(110+j*20,80,[tone,mix(tone,haze,j===3?.08:.62)]));
      for(let i=0;i<180;i++){
        const xx=rr()*600,yy=edge[Math.floor(xx)],len=rr()*45;
        if(j<2)path('M'+xx+' '+yy+'l'+(-len*.9)+' '+len+'l'+(len+12)+' 0Z',haze,.038);
        else{
          const h=(rr()*8+2)*(j===2?.68:1);
          path('M'+xx+' '+(yy-h)+'l-3 '+(h+3)+'h6Z',tone,.9);
        }
      }
      if(j<3)for(let i=0;i<42;i++)oval(rr()*600,157+j*19+rr()*27,rr()*90,rr()*1.7,haze,.085);
    });
    if(!night)glow(x,Math.min(152,y),114,'#ffbd60',autumn*.47);
    // 村の窓 → 田園線 → 水を引く畦
    r=seed(623);
    for(let i=0;i<52;i++){
      const px=r()*608,py=202+r()*8,width=6+r()*18;
      oval(px,py-5,width*.65,4+r()*9,mix(near,shade,.25),.85);
      rect(px,py-6,width,7,mix(haze,near,.24+dark*.6));
      path('M'+(px-2)+' '+(py-6)+'l4 -5h'+(width-4)+'l4 5Z',near);
      for(let k=2;k<width-2;k+=4)rect(px+k,py-5,2.5,3,r()<.64?mix(near,'#ffdd87',dark):near);
    }
    rect(0,208,600,152,wash(208,152,[field,mix(field,shade,.55)]));
    const water=mix(sky,haze,.48);
    r=seed(919);
    for(let n=0;n<10;n++){
      const dy=150*(n/10)**1.9,py=209+dy;
      const h=150*((n+1)/10)**1.9-dy;
      const flooded=w<=16;
      rect(0,py,600,h,flooded?mix(water,field,n*.045):mix(field,shade,.04+r()*.38));
      for(let i=0;i<200;i++){
        const px=r()*600,yy=py+r()*h;
        rect(px,yy,r()*26+.5,.4+r()*.7,i%3?shade:shine,.22);
      }
      rect(0,py,600,h*.12+.6,shade,.82);
      rect(0,py,600,.7,haze,.72);
      const out=py-210;
      path('M'+(270-1.8*out)+' '+py+'l'+(-1.8*h)+' '+h,near,.4,1+out*.03);
    }
    r=seed(37);
    for(let i=0;i<3550;i++){
      const t=r(),px=r()*600,py=215+t*156;
      const h=(1+8*t)*r()*clamp((w-12)/11);
      if(w>12&&w<39)path('M'+px+' '+py+'l'+h*.47+' -'+h,i%3?shade:haze,.47,.5+t*.7);
      else if(w>38)rect(px,py,.7,1+t*2,shade,.5);
    }
    // 一筋の流れに、同じ空と低い光を映す。
    const channel='M260 208C256 233 84 225 122 247S400 295 229 360H65C349 288 85 286 96 248S260 227 248 208Z';
    path(channel,shade,.97,7);path(channel,wash(208,152,[haze,sky,mix(sky,near,.42)]));
    c.save();c.clip(new Path2D(channel));r=seed(971);
    for(let i=0;i<1050;i++){
      const px=r()*310,py=r()*154+208;
      rect(px,py,2+r()*23,.5+r()*.9,i%4?shine:near,.12+r()*.45);
    }
    glow(x,290,80,shine,.55);c.restore();
    if(snow)rect(0,208,600,152,'#dfedff',snow*.31);
    rect(0,213,600,2.6,near);
    for(let i=0;i<600;i+=42)rect(i,215,4,5,near,.7);
    // 一両の列車。位置も暦を一周すると元に戻る。
    const train=-76+10*(w-1)+16*Math.max(0,w-33);
    rect(train,200,75,13,near);
    rect(train+1,198,73,12,mix(haze,'#fff3d9',.65));
    rect(train+1,206,73,4,mix('#b74727','#a94339',ink));
    for(let i=0;i<11;i++)rect(train+3+i*6.5,200,5,5,mix(near,'#ffcc72',dark));
    rect(train+7,196,27,2,near);
    for(let i=4;i<600;i+=94){
      rect(i,185,1.5,29,near);rect(i-4,188,11,1.5,near);
      path('M'+i+' 189q47 7 94 0',near,.88,.8);
    }
    // 右手の桜。春には花房、収穫の後は枝と残り葉に。
    if(w<15||w>=39){
      c.save();
      c.translate(Math.max(0,w<15?w-11:42-w)*74,0);
      r=seed(122);
      const petals=clamp(1-Math.abs(w-7)/6);
      const green=clamp((w-7)/4)*clamp((14-w)/3);
      const rust=clamp((44-w)/4)*Number(w>=39);
      function twig(tx,ty,angle,size,depth){
        const ex=tx+Math.cos(angle)*size,ey=ty+Math.sin(angle)*size;
        path('M'+tx+' '+ty+'q'+(size*Math.cos(angle-.18)*.5)+' '+(size*Math.sin(angle-.18)*.5)+' '+(ex-tx)+' '+(ey-ty),near,.97,depth**2*.33+.68);
        if(snow>0)path('M'+tx+' '+(ty-depth)+'q'+(size*Math.cos(angle-.18)*.5)+' '+(size*Math.sin(angle-.18)*.5)+' '+(ex-tx)+' '+(ey-ty),'#e5f1ff',snow*.86,depth*.55+.7);
        if(depth>0){
          twig(ex,ey,angle-.28-r()*.42,size*(.58+r()*.28),depth-1);
          twig(ex,ey,angle+.22+r()*.6,size*(.63+r()*.17),depth-1);
          if(depth===3)twig(ex,ey,angle,size*.81,depth-1);
        }else for(let i=0;i<23;i++){
          const xx=ex+30*(r()-.5),yy=ey+24*(r()-.5),s=1+r()*3.8;
          oval(xx,yy,s*1.25,s,green>.4?mix('#80a969',near,r()):rust?mix('#e78131',shade,r()):mix('#fffbee','#da8292',r()),Math.max(petals,green,rust)*.94,r()*3);
          if(i<6)oval(ex+(xx-ex)*.5,ey+(yy-ey)*.24-1,s*.85,1.1,'#fffaf2',snow*.94,-.2);
        }
      }
      twig(662,3,2.9,110,5);twig(627,-18,2.24,81,4);c.restore();
    }
    r=seed(114);
    for(let i=0;i<96;i++){
      const px=(r()*600+7*w)%600,py=(r()*360+16*w)%360;
      oval(px,py,1+r()*1.4,1,snow?'#fff':'#ffdadc',snow*.82+clamp(1-Math.abs(w-9)/4)*.86,r()*5);
    }
    for(let i=0;i<4;i++)path('M'+(77+16*i)+' '+(84-i*5+Math.sin(w*.4+i)*5)+'q4 0 6 4q3 -4 7 -4',near,.8*(1-dark),1.4);
    // 近景の畦草。植えた田には扇状に分かれる株を描く。
    r=seed(354);
    for(let i=0;i<90;i++){
      const px=i<18?r()*79-18:305+r()*317,py=362+r()*28;
      const h=(11+r()*50)+(w>=13&&w<39?clamp((w-12)/9)*r()*108:0);
      const lean=(r()-.55)*h;
      const color=mix(near,shade,r());
      path('M'+px+' '+py+'q0 -'+h*.7+' '+lean+' -'+h+'q'+(-lean+9)+' '+h*.47+' 7 '+h+'Z',color,.9);
      path('M'+px+' '+py+'q0 -'+h*.7+' '+lean+' -'+h,haze,.46,.9);
    }
    c.globalCompositeOperation='overlay';c.globalAlpha=.15;
    c.fillStyle=c.createPattern(grain??=paper(),'repeat');c.fillRect(0,0,600,360);
    c.globalCompositeOperation='source-over';c.globalAlpha=1;
  }
  return draw;
})();
