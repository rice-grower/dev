'use strict';
// 第84回。年と食味は selectionStudy のまま、二膳と手帳に同じ光を当てる。
const meal84=(()=>{
  const {mix}=day74;
  const lights={8:'春の朝',21:'夏の昼',33:'秋の西日',45:'星霜の夜'};
  let week=Number(new URLSearchParams(location.search).get('light'))||8;
  if(!lights[week])week=8;
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const dice=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const shape=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const line=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${o}"/>`;
  const group=(t,art)=>`<g transform="${t}">${art}</g>`;
  const grad=(id,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return `<${tag} id="${id}" ${radial?'':'x2="0" y2="1"'}>`+
      many(colors.length,i=>`<stop offset="${i/(colors.length-1)}" stop-color="${colors[i]}"/>`)+`</${tag}>`;
  };
  function paint(board){
    const f=passage74(week),t=f.tone,deep=f.ink>=.5;
    const dark=colorRoles73.contrast(t.paper,'#ffffff')>colorRoles73.contrast(t.paper,'#000000');
    const a=colors66[dark?'C':'A'],c=colors66[deep?'C':'A'];
    const base=deep?'#151731':'#fff9e8';
    const body=mix(t.body,base,deep ? .75:.55),face=mix(t.face,base,deep ? .54:.42);
    const palette={
      table:settings[week].wood[2],glint:settings[week].gleam,seal:dark?'#ff9982':'#a83122',
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,onNav:a.navInk,body,face,ink:c.ink,unit:c.muted,grid:mix(body,c.ink,.52),
      accent:deep?'#ffdfa0':c.nav,stem:a.stem,leafEdge:a.leaf[2],leafShine:a.leaf[0],
      mid:a.leaf[1],grain:a.grain[2],gold:a.grain[1],husk:a.grain[0]
    };
    for(const [key,value] of Object.entries(palette))document.body.style.setProperty('--'+key,value);
    const bar=board.querySelector('.macbar .push');
    bar?.insertAdjacentHTML('beforebegin',`<span class="hour84">光の見本　${lights[week]}　${f.time}</span>`);
    for(const b of document.querySelectorAll('[data-light]'))b.setAttribute('aria-pressed',Number(b.dataset.light)===week);
  }
  function setup(redraw){
    document.querySelector('#hull').parentNode.insertAdjacentHTML('beforeend',
      grad('rice84',['var(--husk)','var(--gold)','var(--grain)','var(--gold)'])+
      grad('blade84',['var(--leafShine)','var(--mid)','var(--leafEdge)'])+
      grad('stalk84',['var(--gold)','var(--stem)']));
    for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>{
      week=Number(b.dataset.light);
      const url=new URL(location.href);
      url.searchParams.set('light',week);
      history.replaceState(null,'',url);
      redraw();
    };
  }
  // 障子の内側から。光源の高さと窓外の色だけを替え、山の形・家・畦は同じ座標に置く。
  const settings={
    8:{sky:['#819ac0','#ffb3a0','#ffe3ac'],y:99,r:28,wood:['#774039','#b36948','#33202b'],gleam:'#ffdfa6',paper:'#fff1d2',glaze:'none'},
    21:{sky:['#0e68b2','#55bdea','#c4f2e7'],y:23,r:0,wood:['#46342f','#946044','#24252b'],gleam:'#ffebb1',paper:'#e1f7e9',glaze:'saturate(.84) brightness(1.01)'},
    33:{sky:['#583d68','#ed7552','#ffb44d'],y:106,r:35,wood:['#582132','#9d4328','#281726'],gleam:'#ffd389',paper:'#ffcb88',glaze:'sepia(.16) saturate(1.18) brightness(.98)'},
    45:{sky:['#030924','#142957','#465c91'],y:55,r:47,wood:['#0a1327','#253459','#10182d'],gleam:'#fff0c2',paper:'#889cb9',glaze:'saturate(.68) hue-rotate(12deg) brightness(.95)'}
  };
  function sky(f,s){
    const rand=dice(13),night=week===45;
    let a=shape('M0 0H564V165H0Z','url(#sky84)');
    if(night)a+=many(92,i=>{
      const x=rand()*520+20,y=rand()*116;
      return dot(x,y,.25+rand()*.67,s.gleam,.3+rand()*.7)+(i%17?'':line('M'+x+' '+(y-3)+'v6m-2-3h4',s.gleam,.6,.72));
    });
    if(s.r){
      a+=dot(282,s.y,s.r*3.2,'url(#halo84)')+dot(282,s.y,s.r+4,s.gleam,.1)+dot(282,s.y,s.r,'#fff9db');
      if(night)a+=group('translate(282 55)',shape('M-37 -25Q-18 -48 13 -42Q0 -38 6 -31T-9 -18Q-21 -15 -15 3Q-35 3 -37 -25M12 10Q30 -5 40 8Q30 32 18 31Z','#d8b67e',.085));
    }
    if(week===21){
      for(const [x,y,z] of [[105,86,.75],[358,100,1],[429,94,.68],[226,93,.35]]){
        a+=group('translate('+x+' '+y+')scale('+z+')',
          shape('M-84 0Q-81 -12 -58 -12Q-55 -27 -36 -26Q-30 -52 -10 -49C-13 -85 44 -85 42 -53Q63 -53 62 -32Q87 -31 86 -14Q113 -15 119 0Z','url(#cloud84)')+
          shape('M-33 -23Q-13 -40 5 -31Q10 -56 35 -49Q21 -43 22 -27Q46 -28 54 -12L-33 -5Z','#ffffff',.54));
      }
    }
    a+=many(15,i=>{
      const x=rand()*564,y=40+i*5.4,w=26+rand()*111;
      return shape('M'+x+' '+y+'q'+w*.68+' -5 '+w+' 0q-'+w*.8+' 2 -'+w+' 0',night?'#bacbed':'#fffadd',night ? .1:.25);
    });
    if(week===33)a+=many(5,i=>group('translate('+(173+i*14)+' '+(52+Math.abs(2-i)*6)+')scale('+(.45+rand()*.6)+')',line('M-8 -2Q-3 -3 0 1Q2 -5 8 -5','#372334',1.5)));
    return a;
  }
  function valley(f,s){
    const night=week===45,summer=week===21,autumn=week===33,rand=dice(110);
    let a='';
    const ridges=[
      [80,97,71,91,85,106,117,107,119,104,80,94,63,99,81],
      [85,82,102,117,105,114,124,135,121,114,123,100,93,96,79],
      [98,119,127,121,136,139,145,145,142,136,128,134,116,108,95]
    ];
    ridges.forEach((ys,k)=>{
      const pts=Array.from({length:141},(_,i)=>{
        const j=Math.floor(i/10),t=i/10-j;
        return (i*4.03).toFixed(1)+','+(ys[j]*(1-t)+(ys[j+1]||0)*t+rand()*2).toFixed(1);
      });
      a+=shape('M'+pts.join(' ')+'V168H0Z',mix(f.far,f.near,k*.43));
      if(night)a+=line('M'+pts.join(' '),'#abbfdc',k===0?2:1,.53);
      if(k===1)a+=many(67,i=>group('translate('+i*8.7+' 149)scale('+(rand()+.3)+')',shape('M-6 0L0 -22L6 0',f.near,.43)));
    });
    a+=shape('M0 110H564V155H0Z','url(#mist84)');
    a+=many(200,()=>dot(rand()*564,148+rand()*5,rand()*5+2,f.near,.65));
    a+=shape('M0 150H564V213H0Z','url(#paddy84)');
    for(const [x,y,z] of [[75,150,.88],[115,153,1.15],[209,152,.73],[332,151,.87],[363,154,1.05],[480,151,1.1]]){
      const lit=night&&x===332;
      a+=group('translate('+x+' '+y+')scale('+z+')',
        shape('M-13 1V-9H13V1Z',night?'#26304b':s.paper)+
        shape('M-19 -7L-10 -15H10L19 -7Z',f.near)+
        (night?line('M-19 -7L-10 -15H10L19 -7','#a6bdda',2):'')+
        shape('M-6 0V-5H5V0ZM-1 -5V0',lit?'#ffd47d':f.near)+line('M0 -5V0',f.near,1)+
        (lit?dot(0,-3,10,'url(#halo84)')+line('M0 -5V0',f.near,.85,.75):''));
    }
    // 水田 → 青田 → 稲波 → 雪田。畦をまたぐ光に手前ほど幅を持たせる。
    if(week===8)a+=many(36,i=>{
      const x=36+(i%12)*45+(i%12-5)*Math.floor(i/12)*2,y=[162,173,190][Math.floor(i/12)];
      return group('translate('+x+' '+y+')scale('+(i/48+.42)+')',shape('M0 0L-3 -6L0 -2L2 -9L2 -3L5 -5L2 0Z','#64844b'));
    });
    if(summer||autumn)a+=many(460,()=>{
      const x=rand()*564,y=157+rand()*49;
      return line('M'+x+' '+y+'l3 -4',rand()>.5?s.gleam:f.shade,1.2,.56);
    });
    a+=many(125,i=>{
      const t=i/125,y=153+t*55,x=282+(rand()-.5)*(35+t*100);
      return line('M'+x+' '+y+'h'+(rand()*21+1),s.gleam,.5+rand()*1.2,summer ? .15:.65);
    });
    for(const [i,y] of [156,163,174,191].entries()){
      const x=178-i*37;
      a+=line('M0 '+y+'Q282 '+(y+4)+' 564 '+(y-4),f.shade,1+i*.7)+line('M'+x+' '+y+'l-'+(15+i*12)+' '+(6+i*3),f.shade,1+i*.55);
    }
    a+=dot(282,week===21?196:s.y+20,112,'url(#air84)');
    return a;
  }
  function branch(){
    const r=dice(127),night=week===45;
    const bark=night?'#060e21':'#422333';
    let a=shape('M0 98Q28 50 80 32L149 -6H135L79 26Q43 30 0 75Z',bark)+
      line('M4 50Q52 50 68 -12M62 36Q106 20 157 33M89 26Q105 45 137 55M45 47Q77 49 83 83M111 15L174 5',bark,2.3);
    if(night)return a+line('M83 83L89 71M122 50L154 41M139 45L142 34M71 57L59 61M119 17L141 12L157 16',bark,1.1)+line('M26 51Q48 34 79 28L139 -5M67 35Q105 20 142 30','#abc6df',3,.78);
    const clusters=[[36,31],[48,9],[80,29],[111,11],[141,28],[127,49],[77,61],[54,49],[176,6],[103,38]];
    const palette=week===21?['#183d38','#215b43','#49854c','#96bb51']:['#682432','#a63226','#e75426','#ffa435'];
    return a+clusters.map(([x,y])=>many(11,i=>{
      const t=r()*6.28,d=r()*21;
      const place='translate('+(x+d*Math.sin(t))+' '+(y+d*Math.cos(t))+')rotate('+(t*57)+')scale('+(.45+r()*.72)+')';
      if(week===8)return group(place,many(5,j=>group('rotate('+j*72+')',shape('M0 0Q-6 -6 -1 -9L0 -8L1 -9Q6 -6 0 0',r()>.45?'#fff1df':'#ffbdc5')))+dot(0,0,1.8,'#e87866'));
      const leaf=week===21?'M0 -5Q10 2 0 19Q-10 5 0 -5':'M0 -12L3 -3L10 -7L6 1L14 3L5 5L6 11L0 7L-6 11L-5 5L-14 3L-6 1L-10 -7L-3 -3Z';
      return group(place,shape(leaf,palette[i%4])+line('M0 -4V8','#ffdb84',.6,.45));
    })).join('');
  }
  function room(s){
    const wood=s.wood[2],r=dice(37);
    const frame=shape('M0 0H33V204H0Z',s.paper)+line('M2 0V204M33 0V204',wood,6)+
      many(5,i=>line('M0 '+(18+i*40)+'H33',wood,3));
    return frame+group('translate(564 0)scale(-1 1)',frame)+
      shape('M0 200H564V380H0Z',wood)+
      shape('M0 207H564V302H0Z','url(#board84)')+
      '<ellipse cx="282" cy="220" rx="205" ry="81" fill="url(#halo84)" opacity=".69"/>'+
      many(90,()=>{
        const x=r()*609-50,y=209+r()*82;
        return line('M'+x+' '+y+'q40 -1 '+(10+r()*134)+' 0',r()>.4?wood:s.gleam,r()+.3,.19);
      })+many(3,i=>line('M0 '+(226+i*27)+'h564',wood,1.4,.63));
  }
  function dish(x,s){
    const steam=week===45?group('translate('+x+' 175)',
      shape('M-28 0C-5 -49 -72 -50 -12 -107C-53 -44 1 -50 -28 0M23 0C58 -41 -2 -46 32 -84C10 -40 67 -48 23 0','url(#vapour84)',.42)):'';
    return steam+'<ellipse cx="'+x+'" cy="283" rx="112" ry="11" fill="url(#shadow84)"/>'+
      '<image href="../f-bowl/art/breakfast.svg" x="'+(x-108)+'" y="118" width="216" height="180" style="filter:'+s.glaze+'"/>';
  }
  const scenes=new Map();
  function illustration(paired){
    const key=week+'-'+paired;
    if(scenes.has(key))return scenes.get(key);
    const s=settings[week],f=passage74(week),night=week===45;
    const defs=grad('sky84',[...s.sky,f.haze])+grad('cloud84',['#fffffb','#f1feff','#c0e5f2'])+
      grad('mist84',[f.haze+'00',f.haze+'aa'])+grad('paddy84',[f.field,mix(f.field,f.shade,.4)])+
      grad('board84',s.wood)+grad('halo84',[s.gleam+'ee',s.gleam+'00'],true)+
      grad('air84',[s.gleam+(night?'20':'8c'),s.gleam+'00'],true)+
      grad('shadow84',['#0c0714de','#0c071400'],true)+grad('vapour84',['#fffffe00','#fffffeb0','#fffffe14']);
    const art='<svg class="scene84" width="564" height="380" viewBox="0 0 564 380" aria-hidden="true"><defs>'+defs+'</defs>'+
      sky(f,s)+valley(f,s)+branch()+group('translate(564 -12)scale(-.78 .86)',branch())+room(s)+
      dish(145,s)+(paired?dish(419,s):'')+'</svg>';
    scenes.set(key,art);
    return art;
  }
  return {illustration,paint,setup};
})();
