// 書き出し用。敷物も殻も座標から描く。外部の画像・フォントを使用しない。
function drawHandful(level,scale=2){
  const {W,H,random,sample}=handful;
  const {PI,sin,cos,sqrt,pow,abs,max,min}=Math;
  const canvas=document.createElement('canvas');
  canvas.width=W*scale;canvas.height=H*scale;
  const ctx=canvas.getContext('2d');
  ctx.scale(scale,scale);
  const ink=(r,g,b,a=1)=>'rgba('+r+','+g+','+b+','+a+')';
  function line(path,col,width){
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke(new Path2D(path));
  }
  function reedMat(){
    const r=random(505);
    ctx.fillStyle='#493121';ctx.fillRect(0,0,W,H);
    ctx.save();ctx.translate(500,276);ctx.rotate(-.16);
    for(let x=-600;x<610;){
      const w=13+r()*11,y=-400;
      const tone=(r()-.5)*46;
      const g=ctx.createLinearGradient(x,0,x+w,0);
      for(const [f,d] of [[0,-60],[.06,-24],[.15,20],[.35,12],[.9,-8],[1,-59]]){
        const m=tone+d;
        g.addColorStop(f,ink(153+m,109+m,61+m*.76));
      }
      ctx.fillStyle=g;ctx.fillRect(x,y,w,800);
      for(let j=0;j<45;j++){
        const dx=x+w*r(),dy=y+800*r();
        line('M'+dx+' '+dy+'q'+(r()-.5)*1.5+' 52 0 '+(r()*290-145),
          r()<.48?ink(255,228,144,r()*.22):ink(53,24,6,r()*.33),r()*1.5+.25);
      }
      x+=w+r()*.75;
    }
    // 筵を留める細い二本撚り
    for(const y of [-234,222]){
      for(const d of [0,8]){
        const top=y+d;
        line('M-622 '+(top+4)+'h1250','#2d170794',8);
        line('M-622 '+top+'h1250','#755129',7.8);
        for(let x=-620;x<620;x+=5){
          line('M'+x+' '+(top+3)+'q4 -2 5 -6',ink(222,173,103,.67+r()*.26),3.8);
          line('M'+x+' '+(top+1)+'l3 -3','#ffe9a197',1.2);
        }
      }
    }
    ctx.restore();
    const light=ctx.createRadialGradient(390,275,20,500,230,603);
    light.addColorStop(0,'#fff3ae46');light.addColorStop(.62,'#ffe6a70c');light.addColorStop(1,'#230f09ad');
    ctx.fillStyle=light;ctx.fillRect(0,0,W,H);
  }
  function kernel(grain) {
    const {x,y,angle,length,width,seed,id}=grain;
    const r=random(seed);
    const L=length/2,B=width/2,u=cos(angle),v=sin(angle);
    const lean=r()*.16-.08,roll=(r()-.5)*1.83;
    const tint=r()*26-14,red=r()*13-6;
    const tuft=6+pow(r(),3)*34,sway=r()*16-8;
    const off=(t)=>B*lean*(1-t*t);
    const radius=t=>B*pow(max(0,1-t*t),.64)*(1-.12*t+.045*sin(t*4));
    const pts=[];
    for(const sign of [-1,1])for(let i=0;i<=80;i++){
      const t=sign*(1-i/40);
      pts.push([L*t,off(t)+sign*radius(t)]);
    }
    const edge=new Path2D('M'+pts.join('L')+'Z');
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    // 接触影と右下へ流れる柔らかい影
    for(const [a,blur,dx,dy] of [[.62,13,6,12],[.86,5,1,4],[.56,1.7,0,1]]){
      ctx.shadowColor=ink(44,15,2,a);
      ctx.shadowBlur=scale*blur;ctx.shadowOffsetX=dx*scale;ctx.shadowOffsetY=dy*scale;
      ctx.fillStyle='#7d491c';ctx.fill(edge);
    }
    ctx.shadowColor='transparent';
    ctx.lineCap='round';
    const awn='M'+(L-9)+' 0 Q'+(L+5)+' '+sway+' '+(L+tuft)+' '+(sway*.6);
    line(awn,'#65391898',2.4);line(awn,'#f9d894',1.55);
    // 曲面の法線、縦稜、表皮の微細な凹凸を同じ向きの光で読む。
    const w=Math.ceil(length*scale)+4,h=Math.ceil(width*1.21*scale)+4;
    const skin=document.createElement('canvas');skin.width=w;skin.height=h;
    const c=skin.getContext('2d'),im=c.createImageData(w,h),px=im.data;
    const lx=-.37*u-.63*v,ly=.37*v-.63*u;
    for(let i=0;i<w;i++){
      const t=min(.999,max(-.999,(i-w/2)/(L*scale)));
      const a=radius(t),m=off(t);
      const dx=t*.56/sqrt(1-t*t);
      for(let j=0;j<h;j++){
        const f=min(.999,max(-.999,((j-h/2)/scale-m)/a));
        const phi=Math.asin(f);
        const q=phi+roll+.05*sin(4*t+roll);
        const rib=cos(q*8),rib2=cos(q*16);
        const fiber=sin(q*105+sin(t*6+q*4))*1.4+cos(q*32)*1.8;
        const n=phi-.25*sin(q*8)-.075*sin(q*16);
        const den=sqrt(1+dx*dx);
        const l=(lx*dx+ly*sin(n)+.68*cos(n))/den;
        const spec=pow(max(0,(lx*.53*dx+ly*.53*sin(n)+.92*cos(n))/den),20);
        const edgeLight=pow(abs(f),10)*11;
        const grit=(r()+r()+r()-1.5)*12;
        const val=tint+fiber+grit+11*rib+3*rib2+edgeLight-26*t*t;
        const k=.53+.51*l+.055*cos(q*3);
        const p=(j*w+i)*4;
        px[p]=133+105*k+val*.74+spec*23;
        px[p+1]=66+129*k+val+red+spec*37;
        px[p+2]=20+99*k+val+red+spec*41;
        px[p+3]=255;
      }
    }
    c.putImageData(im,0,0);
    ctx.save();ctx.clip(edge);
    ctx.drawImage(skin,-w/scale/2,-h/scale/2,w/scale,h/scale);
    const seam=(delta)=>{
      let path='';
      for(let i=0;i<=46;i++){
        const t=i/23-1,z=off(t)+radius(t)*sin(.85-roll*.57+.12*t)*(id%3===0?-1:1)+delta;
        path+=(i?'L':'M')+(t*L)+' '+z;
      }
      return path;
    };
    line(seam(0),'#66320785',1.55);line(seam(-1.25),'#fff3ad99',1.45);
    for(let k=0;k<410;k++){
      const t=r()*1.96-.98,x=t*L,y=off(t)+(r()*2-1)*radius(t);
      const len=.6+r()*4;
      line('M'+x+' '+y+'l'+len+' '+(-y*t*len*.012),r()>.3?'#fff7cc4d':'#7b3f132e',.2+r()*.7);
    }
    ctx.restore();
    ctx.lineWidth=1.08;ctx.strokeStyle='#62341391';ctx.stroke(edge);
    // 付け根の護穎、短い柄。尖る側には細い芒を残す。
    ctx.save();ctx.translate(-L+1,0);
    ctx.scale(B/36,B/36);
    const stem='M4 0Q-4 2 -12 '+(r()*7-3);
    line(stem,'#653b18',5);line(stem,'#d4a467',3.6);line(stem,'#ffe6a6',1.1);
    for(const flip of [-1,1]){
      ctx.save();ctx.scale(1,flip);
      const g=new Path2D('M-4 0Q-2 -8 14 -13Q6 -3 -4 1Z');
      ctx.fillStyle=flip>0?'#f7d899':'#d7a258';ctx.fill(g);
      ctx.strokeStyle='#78461bb0';ctx.lineWidth=.95;ctx.stroke(g);
      line('M-3 0Q2 -7 12 -12','#fff3bf',1.2);ctx.restore();
    }
    ctx.restore();
    for(let i=0;i<74;i++){
      const t=r()*1.92-.96,sign=r()>.5?1:-1;
      const tx=L*t,ty=off(t)+sign*radius(t);
      line('M'+tx+' '+ty+'l'+(1+r()*3)+' '+sign*(r()*2+.25),'#ffe7a881',.52);
    }
    ctx.restore();
  }
  reedMat();
  sample(level).forEach(kernel);
  // 奥の粒はわずかにぼかし、手前を見せる。
  const soft=document.createElement('canvas');soft.width=canvas.width;soft.height=canvas.height;
  const blur=soft.getContext('2d');blur.filter='blur('+scale*3.5+'px)';
  blur.drawImage(canvas,0,0);blur.filter='none';
  blur.globalCompositeOperation='destination-in';
  const fade=blur.createLinearGradient(0,0,0,scale*215);
  fade.addColorStop(0,'#000');fade.addColorStop(1,'#0000');
  blur.fillStyle=fade;blur.fillRect(0,0,soft.width,soft.height);
  ctx.drawImage(soft,0,0,W,H);
  return canvas;
}
