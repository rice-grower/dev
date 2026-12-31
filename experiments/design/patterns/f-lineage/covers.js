'use strict';
// 第39回。渡した親と子の組を、既存の一粒分の公開記録から読む。
// rows は今年から発生元へ。矢印は必ず逆向き（親から子へ）。
const lineageCovers=(()=>{
  const patterns=[['A','山霞の折り本'],['B','眠る一粒の標本箱'],['C','ふた親、一筋の水引'],['D','一粒の星座']];
  const pages=['表紙','継承線と両親','記録表'];
  const symbols={
    D:'M3 16l6-9 6 7 6-9M3 13v6m-2-3h4M9 4v6M6 7h6M15 11v6m-3-3h6M21 2v6m-3-3h5',
    A:'M2 4l7 3 6-3 7 3v14l-7-3-6 3-7-3ZM9 7v14m6-17v14',
    B:'M3 3h18v18H3zM3 12h18M12 3v18M6 9l3-3m6 3 3-3M6 18l3-3m6 3 3-3',
    C:'M2 12c0-7 7-6 10 0s10 7 10 0-7-6-10 0-10 7-10 0ZM8 21l4-9 4 9M12 12C2 0 22 0 12 12Z'
  };
  function tabs(p,page,single){
    const button=i=>`<button data-page="${i}" aria-pressed="${i===page}">${pages[i]}</button>`;
    const faces=single?Object.entries(symbols).map(([key,d])=>{
      const title=patterns.find(([k])=>k===key)[1];
      return `<button data-cover="${key}" aria-pressed="${page===0&&patterns[p][0]===key}" title="${title}" aria-label="${title}">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>
      </button>`;
    }).join(''):button(0);
    return faces+button(1)+button(2);
  }
  function setup(){
    document.title='稲星霜 ｜ 一縷の血脈の表紙';
    document.body.classList.add('covers39');
    document.querySelector('#badge-tools').innerHTML=`一粒を選ぶ
      <button data-copy="0">山霞①</button><button data-copy="1">山霞②</button>
      名前や粒を押して一代を読む　／　見出しで全景へ`;
  }
  function update(copy,p){
    document.querySelector('#badge-tools').classList.toggle('in-book39',p>=0);
    document.querySelectorAll('#badge-tools button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.copy)===copy));
  }
  function board(panel){
    return '<div class="board39 metered vF">'+patterns.map(([k,title],i)=>
      `<div data-tile="${k}"><button class="factorCaption" data-open="${k}"><b>${k}</b>${title}${icon('right')}</button>${panel(i)}</div>`).join('')+'</div>';
  }
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w)=>path(d,'none',c,w);
  const ellipse=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>ellipse(x,y,r,r,c);
  const box=(x,y,w,h,c,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const group=(t,a)=>`<g transform="${t}">${a}</g>`;
  const place=(x,y,z,a)=>group(`translate(${x} ${y}) scale(${z})`,a);
  const label=(x,y,t,c='#352f2a',size=15,cls='')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" class="${cls}">${t}</text>`;
  const wash=(id,colors,vertical=true)=>`<linearGradient id="${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((c,i)=>
    `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const seed=(x,y,z,silent=false)=>place(x,y,z,
    path('M-11 19C-23 10 -17 -15 5 -21Q14 -24 18 -13C24 5 2 28 -11 19Z',silent?'#214550':'#d49a43','#7f592c',1.2)+
    path('M-11 16Q-20 -1 0 -17Q13 -25 15 -12Q15 7 -4 17Z',silent?'#385b5c':'#f8e1a0','#ffefc6')+
    line('M-10 11Q-10 -6 7 -16M-4 15Q8 6 12 -7',silent?'#dcdbc5':'#fff9d5',1.8)+
    line('M-16 24Q-5 15 2 2M17 -24L12 -20','#bf8233',1.8));
  const gen=r=>'第'+r[0]+'世代';
  const role=(r,i)=>i===0?'今回の収穫':i===3?'突然変異で発生':r[4];
  const choose=(r,i,step,area,body)=>`<g data-row="${i}" tabindex="0" role="button" aria-pressed="${i===step}"
    aria-label="${gen(r)} ${r[1]} ${role(r,i)} 発現度${r[2]}％ 伝達率${r[3]}％">
    ${body}<rect class="hit39" x="${area[0]}" y="${area[1]}" width="${area[2]}" height="${area[3]}" rx="4"/></g>`;
  const arrow=(x,y,angle,color)=>group(`translate(${x} ${y}) rotate(${angle})`,path('M-8 -5L5 0 -8 5 -5 0Z',color));
  const pine=(x,y,h,c)=>place(x,y,h/60,path('M0 -60L-8 -34 -4 -36 -12 -22 -7 -24 -17 -6 -2 -9 -2 0 2 0 2 -9 17 -6 7 -24 12 -22 4 -36 8 -34Z',c));
  // 折り山をまたいで一本の朱線が続く。四つの面の幅は親子一組ずつ。
  function book(rows,step){
    const edge='M18 16L150 36 282 16 414 36 546 16V394L414 414 282 394 150 414 18 394Z';
    const ink='#273d40',red='#9a3525';
    return box(0,0,564,432,'#293e3a')+times(50,i=>line('M0 '+i*9+'h564','#f5d89f12'))+
      wash('fold39',['#ffffff33','#805e362e','#2d261b42'],false)+
      '<clipPath id="book39">'+path(edge,'white')+'</clipPath>'+
      place(0,6,1,path(edge,'#b39667','#493e37'))+path(edge,'#ffefd1','#c1a776')+
      '<g clip-path="url(#book39)">'+dot(449,228,49,'#e69063')+
      path('M0 249L50 225 89 213 130 236 204 177 275 222 321 199 397 253 467 208 506 231 564 196V308H0','#b9b7a0')+
      path('M0 231L51 197 154 260 220 217 237 224 260 208 375 270 410 248 432 259 564 211V310H0','#849b8e')+
      times(20,i=>ellipse(i*97%564,228+i*47%58,39+i%6*13,1+i%3,'#f9eac8ad'))+
      path('M0 206Q55 290 143 278T276 314L400 286 498 251 564 230V336H0','#426963')+
      times(68,i=>pine(i*43%564,310-Math.abs(282-i*43%564)*.18,15+i*19%32,'#365850'))+
      path('M0 281Q282 340 564 277V432H0','#eedebd')+
      times(42,i=>line(`M${i*141%500} ${312+i*33%64}h${32+i%6*12}`,'#9c856431'))+
      times(4,i=>group('translate('+(18+132*i+(i%2?132:0))+' 0) scale('+(i%2?-1:1)+' 1)',box(0,0,132,432,'url(#fold39)')))+
      line('M18 26L150 46 282 26 414 46 546 26M18 384L150 404 282 384 414 404 546 384','#b38c4e')+
      line('M84 286H480','#fff1cc',5)+line('M84 286H480',red,2)+
      times(3,i=>arrow(150+i*132,286,180,red))+
      rows.map((r,i)=>{
        const x=84+i*132,active=i===step;
        return choose(r,i,step,[x-61,42,122,342],
          (active?place(x-44,0,1,path('M-11 0H11V103L0 93 -11 103Z',red)+seed(0,64,.36)):'')+
          label(x,74,gen(r),ink,14)+
          Array.from(r[1],(ch,j)=>label(x,106+j*25,ch,ink,23,'brush39')).join('')+
          dot(x,286,active?27:22,active?red:'#fff2cd')+seed(x,286,.78,r[2]===0)+
          label(x,344,r[2]===0?'未発現 0％':role(r,i),r[2]===0?red:ink,14,'bold39')+
          (i===3?label(x,366,r[4],ink,13):''));
      }).join('')+'</g>';
  }
  // 標本箱は上段を左から右へ、下段を右から左へ読む。
  function specimens(rows,step){
    const brass='#ebc47d';
    return wash('wood39',['#482619','#9a5837','#4a2e23','#844528'],false)+
      wash('felt39',['#1c3634','#17302e','#092020'])+box(0,0,564,432,'url(#wood39)')+
      times(94,i=>line('M0 '+i*5+'q260 5 564 0','#f6d2951a'))+
      box(6,6,552,420,'none',brass,4)+times(4,i=>dot(i%2?552:12,i<2?12:420,3,brass))+
      rows.map((r,i)=>{
        const x=[18,290,290,18][i],y=i<2?18:224,active=i===step;
        return choose(r,i,step,[x,y,256,190],place(x,y,1,
          box(0,0,256,190,'url(#felt39)',active?'#fff3bc':'#30180c',3)+
          box(5,5,246,180,'none',active?brass:'#537069',2)+
          (active?path('M14 0H34V27L24 20 14 27Z',brass):'')+
          label(129,31,gen(r)+'　'+r[1],'#ffedcc',18,'brush39')+
          dot(61,99,43,'#cbb47f')+dot(61,99,41,'#132728')+dot(61,99,38,'#294741')+
          times(24,j=>group(`translate(61 99) rotate(${j*15})`,line('M0 -34v'+(j%3?2:5),'#b2bda8')))+
          seed(61,99,1.14,r[2]===0)+
          [2,3].map((k,j)=>place(120,76+j*42,1,
            label(24,0,j?'伝達率':'発現度','#c7d9c9',14)+label(89,0,r[k]+'%',brass,18,'bold39')+
            box(0,10,108,4,'#49615b')+box(0,10,1.08*r[k],4,j?'#9bcac4':brass))).join('')+
          line('M20 148H236','#56736b')+label(128,171,(r[2]===0?'未発現　／　':'')+role(r,i),r[2]===0?brass:'#cdddd5',14)));
      }).join('')+
      [[282,113,180],[418,216,-90],[282,319,0]].map(([x,y,a])=>dot(x,y,11,'#493229')+arrow(x,y,a,brass)).join('');
  }
  function knot(x,y,z){
    const d='M-51 0C-19 -3 -12 20 0 15S30 -24 13 -28S-12 9 9 10S43 0 34 -12S-7 0 -3 16';
    return place(x,y,z,[-1,1].map(sign=>group('scale('+sign+' 1)',line(d,'#653329',8)+line(d,'#e2ae54',6)+line(d,'#fff3bc',1.4))).join('')+
      dot(0,2,9,'#c54629')+dot(0,2,5,'#ffe9a9'));
  }
  // 選択した親と、その一粒を受け取った子を対にする。出発点では直前の配合。
  function cords(rows,step){
    const i=step||1,child=rows[i-1],parent=rows[i],other=[parent[5],parent[6]];
    const ink='#492635',gold='#f8dc9e',vermilion='#ae301f';
    const tag=(r,n,x,y,caption,sub)=>{
      const active=n===step;
      const tagBody=place(x,y,1,
        box(-107,-51,214,102,'#ebcf9e','#7a3939',4)+box(-103,-47,206,94,'#fff4de',active?vermilion:'#b59054',2)+
        (active?path('M-91 -52h20v35l-10 -8 -10 8Z',vermilion):'')+
        label(0,-24,caption,ink,14)+label(0,6,r[1],ink,23,'brush39')+label(0,32,sub,n<0?'#625752':vermilion,14));
      return n<0?tagBody:choose(r,n,step,[x-108,y-52,216,104],tagBody);
    };
    return '<pattern id="wave39" width="56" height="28" patternUnits="userSpaceOnUse">'+
      times(5,j=>times(3,k=>place([0,56,28][k],k===2?42:28,1,line(`M${j*5-27} 0a${27-j*5} ${27-j*5} 0 0 1 ${54-10*j} 0`,'#f6ca9830'))))+'</pattern>'+
      wash('wine39',['#69283a','#953930','#511f30'])+box(0,0,564,432,'url(#wine39)')+box(0,0,564,432,'url(#wave39)')+
      box(10,10,544,412,'none','#e4bb73')+
      '<path d="M418 251 Q418 178 325 134" fill="none" stroke="#ffddc5" stroke-width="2" stroke-dasharray="4 6"/>'+
      times(3,j=>line(`M${145+j*4} 245 C${143+j*4} 166 238 196 ${254+j*4} 125`,j===1?'#fff4cb':'#e7ae4a',3))+
      arrow(252,144,-66,'#fff4cb')+knot(193,185,.8)+
      label(88,185,'この一粒',gold,14,'bold39')+label(476,185,'親子関係','#fff3df',14)+
      tag(child,i-1,282,83,gen(child),i===1?'今回の収穫':'受け取った子')+
      tag(parent,i,148,284,gen(parent)+'　'+parent[4],parent[2]===0?'未発現のまま伝達':i===3?'突然変異で発生・伝達':'この一粒を伝達')+
      tag(other,-1,416,284,gen(other)+'　'+(parent[4]==='基幹親'?'提供親':'基幹親'),'もう一方の親')+
      rows.map((r,j)=>choose(r,j,step,[24+j*130,356,126,48],place(87+j*130,380,1,
        box(-61,-21,122,42,j===step?gold:ink,gold,3)+label(0,6,r[1],j===step?ink:gold,16,'brush39')))).join('');
  }
  function sparkle(x,y,z,c){
    return place(x,y,z,path('M0 -14Q1 -2 10 0Q1 2 0 14Q-1 2 -10 0Q-1 -2 0 -14Z',c));
  }
  // 星空の位置と明るさには発現度を割り当てない。星の輪は未発現の代にも残す。
  function night(){
    let state=39;
    const random=()=>{state=state*16807%2147483647;return state/2147483647};
    const ridge=(d,c)=>path(d+'V348H0Z',c);
    const hut=(x,y,z)=>place(x,y,z,box(-15,-14,30,15,'#2b273a')+path('M-22 -13L-11 -25H10L22 -13Z','#141d31')+
      line('M-22 -13L-11 -25H10','#d8b0a5')+times(3,j=>box(-11+j*8,-10,6,7,'#ffcd74')));
    return wash('blue39',['#0e1433','#243764','#445289','#a37ca0','#fbb382'])+
      wash('pond39',['#e6a780','#79668a','#343f68','#202b4d'])+
      box(0,0,564,328,'url(#blue39)')+
      times(760,()=>{
        const x=random()*564,y=random()*292,r=random();
        return dot(x,y,.35+1.04*r,r>.86?'#ffedcdaa':'#c4e2ff70');
      })+
      times(430,()=>{
        const x=random()*564,y=222-.4*x+(random()+random()-1)*78;
        return dot(x,y,random()*4.2,'#a2c7ff18');
      })+
      times(17,()=>sparkle(random()*564,random()*264,.18+random()*.36,'#fff5d9'))+
      times(9,i=>dot(68,62,25+i*5,'#ffe2b610'))+
      path('M86 39A28 28 0 1 0 95 77A31 31 0 0 1 86 39','#fff1c4')+
      times(20,i=>ellipse(i*59%564,248+i*31%65,14+i*7%53,1+i%3,'#ffd6b537'))+
      ridge('M0 256L64 267 105 252 155 275 202 284 288 244 317 252 334 249 417 280 471 248 491 238 564 250','#60577a')+
      path('M233 269L288 244 317 252 334 249 365 261 335 258 303 267 310 259 286 255 267 267 275 259Z','#d0aac0')+
      ridge('M0 259Q74 279 183 298L305 281 378 293 473 266 502 271 564 248','#3e4264')+
      times(100,i=>pine(i*43%564,323,random()*21+8+Math.abs(282-i*43%564)*.12,'#283650'))+
      box(0,317,564,115,'url(#pond39)')+
      times(60,i=>line(`M${random()*564} ${317+random()*115}h${8+random()*82}`,'#ffe1b270'))+
      hut(184,316,.86)+hut(214,317,.6)+hut(383,316,.94)+
      times(14,i=>line(`M${376+random()*10} ${320+i*3}h${2+random()*9}`,'#ffcf70',2))+
      times(5,i=>line(`M0 ${319+12*i}Q${264-i*17} ${326+35*i} 564 ${318+i*18}`,'#19293c',3+i))+
      path('M0 335Q154 383 252 432H0ZM564 321Q507 336 410 432H564Z','#121f32')+
      [-1,1].map(side=>group(side===1?'':'translate(564 0) scale(-1 1)',
        times(18,i=>{
          const x=random()*158,y=258+random()*100+x*.36;
          return line(`M${x-58} 438Q${x+20} ${y-45} ${x+34} ${y+14}`,'#111e30',1.5)+
            times(9,j=>group(`translate(${x+9+j*3} ${y+10-17*Math.sin(j*.35)}) rotate(${j*11-56})`,ellipse(0,0,2.4,6,'#162335')));
        }))).join('')+
      times(28,i=>{
        const x=random()*564,y=338+random()*94;
        return dot(x,y,5,'#ffca461c')+dot(x,y,1.6,'#ffe896');
      });
  }
  let sky;
  function stars(rows,step,copy){
    // ①と②は異なる継承経路。今回の収穫だけを同じ位置に残す。
    const xy=copy?[[80,148],[213,108],[353,62],[484,139]]:[[80,148],[222,72],[350,155],[484,80]],gold='#ffe197';
    const thread=xy.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('');
    const daylight=window.lineageSeason;
    const back=daylight?daylight.sky(thread,xy,copy):(sky??=night())+line(thread,'#fdd98524',8)+line(thread,gold,1.5);
    return back+
      times(3,i=>{
        const [x,y]=xy[i],[a,b]=xy[i+1];
        return arrow((x+a)/2,(y+b)/2,Math.atan2(y-b,x-a)*180/Math.PI,gold);
      })+
      rows.map((r,i)=>{
        const [x,y]=xy[i],active=i===step;
        return choose(r,i,step,[x-62,y-31,124,118],place(x,y,1,
          (daylight?.faint()?daylight.mark(active,r[2]===0):
          times(5,j=>dot(0,0,10+j*5,'#ffd27215'))+
          (active?`<circle r="24" fill="none" stroke="${gold}" stroke-width="1.5"/>`:'')+
          dot(0,0,12,'#182345')+(r[2]===0?`<circle r="11" fill="none" stroke="#fff1bf" stroke-width="2"/>`:sparkle(0,0,1.38,'#fff8cf')))+
          label(0,45,gen(r),gold,14,'sky39')+label(0,70,r[1],'white',20,'brush39 sky39')+
          (i===3||r[2]===0||i===0?label(0,93,r[2]===0?'未発現 0％':role(r,i),gold,14,'sky39'):'')));
      }).join('');
  }
  function panel(p,rows,copy,step,page,nav,chart,single){
    const r=rows[step],silent=r[2]===0;
    const sub=step?r[1]+' → '+rows[step-1][1]+(silent?'　未発現のまま伝達':''):'今回の収穫　／　'+rows[1][1]+'から';
    const title=patterns[p][1],id='山霞'+'①②'[copy];
    const pin=window.lineageSeason?'山霞由来　甘み＋'+'①②'[copy]:id+'　甘み＋';
    const content=page?chart:`<svg class="scene39" viewBox="0 0 564 432" width="564" height="432" aria-label="${title}　${id}の甘み＋">
        ${[book,specimens,cords,stars][p](rows,step,copy)}</svg>`;
    return `<main class="panel39">
      <div class="instrument mono">${icon('branch',16)} 継承元　/　LINEAGE <i></i>
        <div class="tabs39" role="group" aria-label="継承元の見方">${tabs(p,page,single)}</div>
      </div>
      <div class="row lineage-title"><h1>一縷の血脈</h1><strong class="push pin39">${pin}</strong></div>
      ${content}${nav}
      <div class="lineage-detail">${icon('info',16)}${sub}<span class="push">発現度　<b>${r[2]}%</b>　　伝達率　<b>${r[3]}%</b></span></div>
    </main>`;
  }
  return {setup,patterns,pages,update,board,panel};
})();
