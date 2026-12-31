'use strict';
// 四案とも8件の抄録。横の位置や線の長さに経過年数を割り当てない。
const archiveViews=(()=>{
  const svg=body=>`<svg class="art" viewBox="0 0 564 360" aria-hidden="true">${body}</svg>`;
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,fill,stroke='none',w=1,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const line=(d,c,w=1,dash='')=>path(d,'none',c,w,dash?`stroke-dasharray="${dash}"`:'');
  const circle=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const label=(x,y,t,c,z=13)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="${c}">${t}</text>`;
  const group=(t,b)=>`<g transform="${t}">${b}</g>`;
  const tag=(x,y)=>`left:${x}px;top:${y}px`;
  function tree({records,edges,item,active}){
    const xy={3:[68,71],12:[68,206],36:[215,161],51:[215,257],64:[215,71],85:[364,257],86:[364,116],87:[497,188]};
    return svg([68,215,364,497].map((x,i)=>label(x,26,['古い記録','途中の枝','二つの親','今年'][i],'#4b5f56')+
      line(`M${x-49} 36h98`,'#a9afa0')).join('')+
      edges.map(([a,b])=>{
        const [x,y]=xy[a],[u,v]=xy[b],m=(x+u)/2;
        const d=`M${x} ${y}H${m}V${v}H${u}`;
        return line(d,active(a,b)?'#9b3b22':'#668478',active(a,b)?2.5:1.5)+
          (b===87?'':circle(m,(y+v)/2,7,'#f6f3e8')+label(m,(y+v)/2+4,'···','#364e46',14));
      }).join('')+line('M20 303H544','#b3b9ab')+
      label(282,335,'左から子孫へ　　··· 途中の代を省略　　枠は一粒に一つ','#45574d',14))+
      records.map(r=>item(r,tag(...xy[r.year]),`<b>${r.short}</b><small>${r.year}年・${r.name?r.v:r.intro?'導入':'収穫'}</small>`)).join('');
  }
  function ledger({records,item}){
    const cells=a=>a.map(t=>`<span>${t}</span>`).join('');
    return `<div class="columns">${cells(['年目','呼び名','品種','世代','在庫','親の枝'])}</div>`+
      records.map(r=>item(r,'',cells([r.year,r.title,r.v,r.g??'—',r.raw?'未採取':r.units+' 単位',r.branch]))).join('');
  }
  function compass({records,item,active,edges}){
    const xy={3:[80,316],12:[282,180],36:[86,207],51:[478,207],64:[84,261],85:[461,93],86:[103,93],87:[282,35]};
    return svg(times(3,i=>circle(282,180,84+i*29,'none','#477085',.9))+
      times(72,i=>group(`rotate(${i*5} 282 180)`,line('M282 59v'+(i%3?3:9),'#6c94a4')))+
      line('M12 180H552M282 0V360','#6691a77a',1,'2 5')+
      edges.map(([a,b])=>{
        const [x,y]=xy[a],[u,v]=xy[b],right=a===51||a===85||b===51;
        const d=a===64?'M84 261H13V93H103':`M${x} ${y}C${x} ${v} ${u} ${y} ${u} ${v}`;
        return line(d,active(a,b)?'#fcda88':'#81b5be',active(a,b)?2.6:1.6,right?'6 5':'');
      }).join('')+
      label(82,38,'基 幹 親','#b6e0e8',15)+label(482,38,'提 供 親','#b6e0e8',15)+
      line('M48 48H116','#90bdc6',2)+line('M448 48H516','#90bdc6',2,'6 5')+
      label(289,344,'両親から遡る　／　途中の代を省略','#bad7dd',13))+
      records.map(r=>item(r,tag(...xy[r.year]),r.year===12?
        `<small>共通の一粒</small><strong>月 白</strong><b>12年目</b><small>${r.id}</small>`:
        `<b>${r.year}年　${r.short}</b>${r.name==='初香'?'<small>'+r.v+'</small>':''}`)).join('');
  }
  function valley(){
    let n=41;
    const rand=()=>{n=n*16807%2147483647;return n/2147483647};
    const sky=`<defs><linearGradient id="dusk41" x2="0" y2="1">
      <stop stop-color="#10233d"/><stop offset=".49" stop-color="#5b547d"/>
      <stop offset=".81" stop-color="#d98670"/><stop offset="1" stop-color="#ffd98c"/>
    </linearGradient><radialGradient id="glow41"><stop stop-color="#fff1a9" stop-opacity=".7"/>
      <stop offset="1" stop-color="#ffcd8c" stop-opacity="0"/></radialGradient>
    <linearGradient id="river41" x2="0" y2="1"><stop stop-color="#ffe6a1"/><stop offset=".6" stop-color="#de8873"/><stop offset="1" stop-color="#55476a"/></linearGradient></defs>`+
      path('M0 0H564V207H0Z','url(#dusk41)')+
      times(115,()=>circle(rand()*564,rand()*148,.28+rand()*.86,'#fff3d5bb'))+
      circle(282,89,114,'url(#glow41)')+circle(282,89,51,'#fff4c8')+
      times(19,i=>line(`M${i%2?rand()*184:350+rand()*166} ${77+rand()*93}h${15+rand()*97}`,'#ffbd9966',rand()*2))+
      path('M0 164L72 102 96 118 126 109 189 156 224 145 265 163 331 147 344 150 452 102 475 118 506 94 564 137V210H0Z','#8a6276')+
      path('M0 122L54 142 82 133 143 169 195 158 277 193 343 167 362 174 443 139 460 143 564 111V215H0Z','#524665')+
      path('M0 145Q50 152 108 177T290 200L429 171 482 171 564 123V221H0Z','#2e354e')+
      times(118,i=>{
        const x=i*5,y=208-38*Math.pow((x-282)/282,2)-rand()*13;
        return path(`M${x} ${y}l-9 32h18Z`,'#192e3d');
      });
    const village=path('M0 208H564V360H0Z','#1b2e39')+
      times(24,i=>{
        const x=i<12?rand()*233:318+rand()*241,y=201+rand()*23;
        return group(`translate(${x} ${y}) scale(${.39+rand()*.54})`,
          path('M-14 0V-13H14V0Z','#3f3841')+path('M-20 -12L-9 -23H10L21 -12Z','#121e2e')+
          line('M-20 -12L-9 -23H10','#db9967')+path('M-10 -10h4v7h-4ZM-4 -10h4v7h-4ZM5 -9h5v4H5Z','#ffcd71'));
      })+
      times(20,i=>{
        const z=i/20;
        return line(`M0 ${212+i*5}Q178 ${222+z*135} 293 ${211+i*5}T564 ${204+i*5}`,i%3?'#c4804680':'#f6be63',1.2+z*2);
      })+
      path('M275 200C199 220 358 219 269 239S117 270 196 320H360C168 257 425 238 316 218Q244 205 299 200Z','url(#river41)')+
      times(24,()=>line(`M${223+rand()*90} ${204+rand()*70}h${rand()*29}`,'#ffdc9caa',1));
    const reeds=times(36,i=>{
      const x=rand()*160;
      return group(`translate(${i%2?x:564-x} 312) scale(${i%2?1:-1} 1) rotate(${rand()*31-16}) scale(${.4+rand()*.64})`,
        path('M-2 0Q-8 -49 25 -69Q-2 -48 0 0Q-8 -51 -37 -58Q-10 -43 2 0','#101e28')+
        line('M0 0Q-8 -97 28 -80Q46 -74 50 -47','#f0b858',1.4)+
        times(9,j=>group(`translate(${24+3.15*j} ${-81+.42*j*j}) rotate(${j*3-24})`,
          line('M0 0v19','#cf8c38',.7)+times(4,k=>path(`M0 ${k*4}q${k%2?6:-6} 1 ${k%2?3:-3} 7Q0 ${k*4+6} 0 ${k*4}`,i%3?'#e79943':'#ffc66c')))));
    });
    const lights=times(32,i=>{
      const x=rand()*564,y=165+rand()*118;
      return circle(x,y,i%2?5:10,'url(#glow41)')+circle(x,y,i%2?.65:1.4,'#fff6a9');
    });
    return sky+village+reeds+lights;
  }
  function landscape({records,item,chosen}){
    const trail=(d,side)=>line(d,'#152431',4)+line(d,'#ffe8a7',1.9,side?'5 5':'');
    const art=window.villageSeason?.landscape()??valley();
    return svg(art+trail('M282 89Q170 72 101 121T282 279',false)+
      trail('M282 89Q394 72 463 121T282 279',true)+
      [101,463].map(x=>circle(x,121,6,'#ffe8a7','#453d42',2)).join('')+
      line('M282 269V295','#ffe8a7',2))+
      [12,86,85,87].map((y,i)=>{
        const r=records.find(t=>t.year===y);
        return item(r,tag(...[[282,89],[101,166],[463,166],[282,274]][i]),
          `<small>${['共通の祖先','基幹親','提供親','今年の収穫'][i]}</small><b>${r.short}　${y}年</b>`);
      }).join('')+
      `<div class="years">${records.map(r=>item(r,'',r.year+'年')).join('')}</div>`;
  }
  return {A:tree,B:ledger,C:compass,D:landscape};
})();
