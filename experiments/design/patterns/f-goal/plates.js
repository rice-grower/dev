'use strict';
const goalCharts=(()=>{
  const paper='#f3efe2',light='#f9d077',blue='#8bd6dc',pale='#e2dfd2';
  const path=(d,c,w=1,fill='none',dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-dasharray="${dash}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const text=(x,y,t,c=paper,size=14,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="--tone:${c};font-size:${size}px">${t}</text>`;
  const diamond=([x,y])=>path(`M${x} ${y-9}l9 9-9 9-9-9Z`,'#523519',1.6,light);
  const sky=()=>{
    let n=42;
    const random=()=>{n=n*16807%2147483647;return n/2147483647};
    return `<defs><linearGradient id="dawn42" x2="0" y2="1">
    <stop stop-color="#11233f"/><stop offset=".43" stop-color="#53598a"/><stop offset=".68" stop-color="#d47a78"/><stop offset=".745" stop-color="#ffc681"/><stop offset="1" stop-color="#243653"/></linearGradient>
    <radialGradient id="halo42"><stop stop-color="#ffdf8d" stop-opacity=".75"/><stop offset="1" stop-color="#ffde8c" stop-opacity="0"/></radialGradient></defs>`+
    rect(0,0,564,352,'url(#dawn42)')+
    series(152,()=>dot(random()*564,random()*192,.2+random()*.9,'#fff9e4b0'))+
    '<g class="moon42">'+dot(188,148,114,'url(#halo42)')+dot(188,148,44,'#ffeabba8')+dot(188,148,41,'#fff2c7')+'</g>'+
    series(26,()=>path(`M${random()*520} ${133+random()*96}h${12+random()*100}`,'#ffddaa66',.5+random()*2))+
    path('M0 137L24 150 63 149 107 183 130 176 188 222 262 184 304 204 390 138 419 144 447 119 477 145 500 144 564 176V285H0Z','none',0,'#775675')+
    path('M0 176L83 204 113 200 177 237 275 214 325 222 466 167 500 183 564 156V268H0Z','none',0,'#41436a')+
    path('M0 201Q58 209 129 239T392 219L496 210 564 188V267H0Z','none',0,'#1b3249')+
    series(93,i=>{
      const x=i*6.2,y=249-38*((x-240)/310)**2-random()*12;
      return path(`M${x} ${y}l-9 22h18Z`,'none',0,'#172c40');
    })+
    series(12,i=>{
      const x=302+random()*95,y=245+random()*8;
      return path(`M${x} ${y}v-6l7-5 8 5v6Z`,'none',0,'#101f30')+rect(x+4,y-5,3,3,'#ffce84');
    })+
    rect(0,256,564,96,'#22384c')+
    series(88,i=>{
      const y=257+i*.72;
      return path(`M${188+(random()-.5)*(12+i)} ${y}h${random()*47}`,i%4?'#ffb470ad':'#ffdd92',1.2)+
        path(`M${random()*564} ${y}h${random()*95}`,'#a39aae55',1.4);
    })+
    path('M0 272H564M0 290H564M0 320H564M0 284L156 256M230 256L394 324M350 256L564 282','#142433',3)+
    series(122,i=>path(`M${i*5} 321q-1 -15 ${random()*18-12} ${-random()*30-10}`,'#122636',1.4))+
    rect(0,308,564,44,'#142235');
  };
  const landscape=sky();
  return ({k,variant,axis,labels,goals,parents,actual})=>{
    const reading=!!actual;
    const value=i=>goals[i]==null?'—':goals[i].toFixed(1);
    const mark=(i,pt)=>{
      const [a,b]=parents.map(row=>pt(row[i]));
      if(k==='D'&&variant&&window.moonStudy?.parents){
        return window.moonStudy.parents(a,b,reading?pt(actual[i]):null,goals[i]==null?null:pt(goals[i]));
      }
      const stamps=reading?dot(...pt(actual[i]),6,blue):
        dot(...a,5,blue)+path(`M${b[0]-5} ${b[1]-5}h10v10h-10Z`,paper,2);
      const pos=goals[i]==null?null:pt(goals[i]);
      return stamps+(pos?diamond(pos)+(reading&&actual[i]===goals[i]?dot(...pos,3,'#123642'):''):'');
    };
    // Transform the pointer into local chart coordinates before projecting it onto a rail.
    const rail=(i,pt,trim=0)=>{
      const [x,y]=pt(0),[u,v]=pt(100);
      return `<path data-track="${i}" data-line="${[x,y,u,v]}" d="M${pt(trim)}L${u} ${v}" stroke="transparent" stroke-width="32" stroke-linecap="round" fill="none"/>`;
    };
    const choose=(i,body)=>`<g data-axis="${i}">${body}</g>`;
    const num=i=>goals[i]==null?pale:light;
    let layer='';
    if(k==='A'){
      layer=rect(0,0,564,352,'#27292a')+series(5,i=>text(124+88*i,24,i*25,pale,13))+text(522,24,'目標',light);
      layer+=series(6,i=>{
        const y=58+i*52,pt=v=>[124+3.52*v,y];
        return choose(i,rect(4,y-23,556,46,i===axis?'#404449':'transparent')+
          text(12,y+5,labels[i],i===axis?light:paper,15,'start')+
          path(`M124 ${y}h352`,'#858a8c',2)+series(21,j=>path(`M${pt(j*5)[0]} ${y- (j%5?3:9)}v${j%5?6:18}`,'#9ba4a5'))+
          mark(i,pt)+text(548,y+6,value(i),num(i),18,'end')+rail(i,pt));
      });
    }else if(k==='B'){
      const point=(i,v)=>[220+v*1.32*Math.sin(i*Math.PI/3),176-v*1.32*Math.cos(i*Math.PI/3)];
      const poly=row=>'M'+row.map((v,i)=>point(i,v)).join('L')+'Z';
      layer=rect(0,0,564,352,'#152c34')+series(5,i=>path(poly(Array(6).fill(20*(i+1))),'#49707b'))+
        series(6,i=>path('M220 176L'+point(i,100),axis===i?light:'#517a83',axis===i?2:1))+
        (reading?path(poly(actual),blue,2,'#6bbcc933'):path(poly(parents[0]),blue,2,'#73ced530')+path(poly(parents[1]),paper,2,'none','5 4'));
      layer+=series(6,i=>{
        const pt=v=>point(i,v),[x,y]=pt(118);
        return choose(i,rect(401,24+52*i,155,44,i===axis?'#33505a':'#1b373f')+
          text(409,51+52*i,labels[i],paper,13,'start')+text(550,52+52*i,value(i),num(i),16,'end')+
          text(x,y+5,labels[i],axis===i?light:paper,14)+mark(i,pt)+rail(i,pt,16));
      });
    }else if(k==='C'){
      const pt=v=>[44+4.76*v,144];
      layer=rect(0,0,564,352,'#35322e')+rect(12,12,540,186,'#232120')+
        text(36,52,labels[axis],paper,20,'start')+text(526,60,value(axis),light,42,'end')+
        series(101,i=>path(`M${pt(i)[0]} 142v-${i%10?(i%5?8:16):26}`,'#bcad94',i%10?1:2)+(i%10?'':text(pt(i)[0],105,i,pale,13)))+
        path('M44 144H520','#aa9b86',2)+mark(axis,pt)+rail(axis,pt)+
        text(282,180,reading?'収穫の実績　'+actual[axis].toFixed(1):`● 月白　${parents[0][axis].toFixed(1)}　　　　□ 山霞　${parents[1][axis].toFixed(1)}`,paper,15);
      layer+=series(6,i=>{
        const x=12+i%3*182,y=210+Math.floor(i/3)*68;
        return choose(i,rect(x,y,176,60,i===axis?'#685537':'#444039')+text(x+8,y+28,labels[i],paper,14,'start')+
          text(x+164,y+28,value(i),num(i),18,'end')+path(`M${x+12} ${y+46}h152`,'#948674')+
          (goals[i]==null?'':diamond([x+12+1.52*goals[i],y+46])));
      });
    }else{
      const study=variant && window.moonStudy;
      layer=(study?study.sky(variant,landscape):landscape)+series(6,i=>{
        const x=47+i*94,pt=v=>[x,278-v*2.25];
        const y=goals[i]==null?null:pt(goals[i])[1];
        return choose(i,(study?study.guide(variant,x,y,i===axis):'')+rect(x-41,8,82,336,'transparent')+
          text(x,30,value(i),num(i),17)+path(`M${x} 53v225`,axis===i?'#ffe8ae':'#fff7de80',1,'none','2 4')+
          series(5,j=>path(`M${x-5} ${pt(j*25)[1]}h10`,'#fff5d5ab'))+
          (goals[i]==null?'':dot(...pt(goals[i]),28,'url(#halo42)'))+
          mark(i,pt)+(study?study.accent(variant,x,y,i===axis):'')+text(x,335,labels[i],axis===i?light:paper,14)+rail(i,pt));
      });
    }
    // 同じ空を何枚並べても、各案のグラデーションを独立させる。
    if(variant)layer=layer.replaceAll('dawn42','dawn42'+variant).replaceAll('halo42','halo42'+variant);
    return `<svg viewBox="0 0 564 352" aria-label="${labels.map((l,i)=>l+' '+value(i)).join('、')}">${layer}</svg>`;
  };
})();
