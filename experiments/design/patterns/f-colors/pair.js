'use strict';
// 第83回。通年の二穂と、四季で稲の姿も替える別案。親・在庫・期限・作期は第24回に任せる。
const pair83=(()=>{
  const {mix}=day74;
  const lights={
    8:{name:'春の朝',y:55,r:35,moon:'#fffcf1',edge:'#fce5ca',top:'#8ca0bf',sky:'#f3bdb1',filter:'saturate(.68) brightness(1.2)'},
    21:{name:'夏の昼',y:46,r:29,moon:'#fffffa',edge:'#e0f5ff',top:'#1267b2',sky:'#67c2ee',filter:'hue-rotate(165deg) saturate(.75) brightness(1.25)'},
    33:{name:'秋の西日',y:77,r:42,moon:'#fff6bb',edge:'#ffbc63',top:'#663e66',sky:'#fb7d52',filter:'none'},
    45:{name:'星霜の夜',y:61,r:50,moon:'#fff7cc',edge:'#ffdf92',top:'#030725',sky:'#234679',filter:'hue-rotate(195deg) saturate(.8) brightness(.87)'}
  };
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
  const growth=document.querySelector('#growth');
  const helpers={many,dice,shape,line,group,grad,dot};
  const rice=seasonalRice83(helpers),winterRice=winterRice83(helpers);
  const variant=new URLSearchParams(location.search).get('growth');
  const dry=variant==='grass'||variant==='dry';
  const still=()=>growth.checked&&variant==='grass'&&week===45;
  function sky(f,l){
    if(still())return winterRice.moonlight();
    const r=dice(83),{r:size,y,moon,edge}=l,night=week===45;
    let art=`<defs>
      ${grad('sky83',[mix(f.top,l.top,.83),mix(f.sky,l.sky,.79),f.haze])}
      ${grad('moon83',[moon,edge])}
      ${grad('halo83',[moon+'d9',edge+'4a',edge+'00'],true)}
      <clipPath id="disc83">${dot(282,y,size,moon)}</clipPath>
    </defs>`+shape('M0 0H564V143H0Z','url(#sky83)');
    if(night){
      art+=many(growth.checked?178:570,i=>{
        const x=r()*564,b=i<310?r()*114:110-x*.22+(r()+r()-1)*44;
        return dot(x,b,r()**4*.98+.16,i%4?'#edf8ff':'#ffde9c',.32+r()*.68);
      });
      if(!growth.checked)art+=many(12,()=>group(`translate(${r()*564} ${r()*80})`,dot(0,0,6,'url(#halo83)')+
        shape('M0 -4L.6 -.5L3 0L.6 .5L0 4L-.6 .5L-3 0L-.6 -.5Z',moon)));
    }
    art+=dot(282,y,size*2.1,'url(#halo83)')+dot(282,y,size,'url(#moon83)')+
      `<g clip-path="url(#disc83)" opacity="${week===21 ? .16 : .115}">`+
      group(`translate(282 ${y}) scale(${size/50})`,
        shape('M-47 -37Q-36 -32 -32 -35L-27 -28Q-17 -35 -12 -29L-10 -23Q1 -22 -4 -13Q-9 -10 -15 -13Q-14 -6 -26 -9L-30 -3Q-26 3 -22 2L-14 12L-19 19Q-28 14 -35 4L-41 5L-48 -9Z M4 -20Q5 -29 17 -26Q25 -27 26 -19L20 -14Q11 -14 12 -8Q18 -16 27 -9Q31 -8 31 -1L35 0L33 8L26 10L20 5L13 6L7 1L10 -9Z M-7 -3L-2 -8L3 -5L2 1L-2 3L-8 1Z',f.near)+
        many(125,()=>dot(r()*100-50,r()*94-47,r()**4*3+.2,f.near,.52)))+'</g>'+
      `<circle cx="282" cy="${y}" r="${size}" stroke="${moon}" fill="none" stroke-width="1.2"/>`;
    if(week===21){
      for(const flip of ['','translate(564) scale(-1 1)']){
        art+=group(flip,many(35,i=>{
          const x=r()*212,b=55+Math.sin(x*.043)*11+r()*28;
          return dot(x,b,10+r()*24,i%3?'#fffcf0':'#e0f5ff',.82);
        })+many(22,()=>dot(170+r()*79,86+r()*10,r()*11+3,'#fffef1',.91))+shape('M0 73Q34 59 74 71T163 74Q194 59 226 81Q245 77 260 87Q286 86 301 102H0Z','#d2ecf9',.9));
      }
    }
    const thread=week===33?'#ffd484':moon;
    art+=many(night?6:28,()=>{
      const x=r()*620-70,b=26+r()*68,len=25+r()*115;
      return shape(`M${x} ${b}q${len*.6} -${r()*6} ${len} -2Z`,thread,night ? .2 : .3+r()*.4);
    });
    return art;
  }
  function valley(f,l){
    const r=dice(37),winter=week===45,late=week>=33;
    let art='';
    // 三段の尾根、六軒、畦の消失点を同じ場所に置く。
    for(const [j,c] of [f.far,mix(f.far,f.near,.57),f.near].entries()){
      const points=Array.from({length:143},(_,i)=>{
        const x=i*4;
        return [x,85+20*j+Math.sin(x/34+j*4)*8+Math.sin(x/11+j*7)*4+15*Math.exp(-(((x-282)/64)**2))+r()*4];
      });
      art+=shape('M0 146L'+points.join('L')+'V146Z',c);
      if(winter&&j===0)art+=shape('M'+points.join('L')+'L'+points.reverse().map(([x,y])=>[x,y+1+r()**2*9]).join('L')+'Z','#aec1e4',.6);
    }
    if(still())art+=shape('M0 85H564V144H0Z','url(#mist83)',.28);
    const quiet=winter&&growth.checked;
    const seedlings=week===8&&growth.checked;
    const water=mix(f.sky,l.sky,.54);
    art+=`<defs>${grad('water83',[f.haze,water,f.shade])}${grad('bank83',[f.near+'00',f.near])}</defs>`+
      shape('M0 144H564V228H0Z','url(#water83)')+
      many(6,i=>group(`translate(${209+26*i} ${142-r()*3})`,
        shape('M0 1V-10H18V1Z',late?f.near:'#f4dfb8')+
        shape('M-4 -8L2 -15H14L23 -8Z',mix(f.near,'#0a152a',.52))+
        (quiet?shape('M-3 -9L2 -15.5Q9 -17 14 -15.5L21 -9Q16 -10 13 -9L7 -10L2 -9L-1 -10Z',i%3?'#829cc2':'#adc0da',.91)+
          line('M-1 -12L2 -15.5Q9 -17 14 -15.5L20 -11','#cbd8ed',.94)+
          (i===3?shape('M3 -6h4v5H3Z','#ffda87'):''):
          shape('M3 -6h4v5H3Z M11 -6h4v5h-4Z',late?'#ffdb91':f.near))+
        (late&&(!quiet||i===3)?dot(9,-3,13,'url(#halo83)',.46):'')))+
      (quiet?line('M0 146H564M0 151H180M391 151H564M0 156H166M406 156H564','#8faed6',1.2,.6):
      many(9,i=>line(`M${-320+i*150} 230L${165+i*29} 144`,f.near,1.6,seedlings ? .37 : .77))+
      many(4,i=>line('M0 '+(148+6*i*i)+'h564',f.near,1.4,seedlings ? .3 : .72)))+
      many(still()?12:quiet?40:170,()=>line(`M${r()*564} ${146+r()*80}h${r()*20}`,l.moon,.7,.34))+
      shape('M0 177H564V228H0Z','url(#bank83)')+
      `<image href="../f-album/assets/28-moon.svg" x="140" y="108" width="284" height="115" style="filter:${l.filter}"/>`+
      many(still()?17:quiet?42:83,()=>line(`M${277+(r()-.5)*r()*65} ${155+r()*50}h${r()*14}`,l.moon,.3+r()*.9,.87));
    if(still())return art+winterRice.bank();
    if(growth.checked&&week!==33)return art+rice.margin(week);
    for(const flip of ['','translate(564) scale(-1 1)']){
      art+=group(flip,many(146,()=>{
        const x=r()*225,h=r()*(55-x*.19);
        return shape(`M${x} 231q5 -${h*.7} ${r()*39-14} -${h}L${x+3} 231Z`,r()>.22?f.near:f.shade,.76);
      }));
    }
    return art;
  }
  function moon(pair,ear){
    const f=passage74(week),l=lights[week],r=dice(482);
    let art=sky(f,l)+valley(f,l);
    const edge=week===45?'#543229':'#693817';
    art+='<defs>'+grad('gold83',[l.moon,'#f7d279','#dd8736'])+grad('shade83',['#ffda84','#dc923e','#a8562d'])+'</defs>';
    pair.forEach((s,i)=>{
      if(!s)return;
      const flip=i?'translate(564) scale(-1 1)':'';
      if(growth.checked&&week!==33){
        art+=group(flip,dry&&week===45?winterRice.reeds(s,still()):rice.plant(week,s,dry));
        return;
      }
      const stalk=ear(s,true).replaceAll('#ffe89a','url(#gold83)').replaceAll('#efbc61','url(#shade83)').replaceAll('#77441e',edge);
      art+=group(flip,group('translate(-12 -9) scale(1.02)',`<g class="ear83">${stalk}</g>`));
    });
    if(week===8){
      art+=many(62,()=>group(`translate(${r()*564} ${r()*215}) rotate(${r()*360}) scale(${.3+r()})`,
        shape('M0 0Q-5 -4 -1 -7L0 -6L1 -7Q4 -3 0 0Z','#fff1f4',.94)+line('M0 0l0 -5','#dd8194',.7,.7)));
    }
    if(week===21||(week===45&&!growth.checked))art+=many(32,()=>dot(r()*564,146+r()*80,r()*1.23,'#fff9bb',.83));
    return '<g class="moon83">'+art+'</g>';
  }
  function paint(board){
    const f=passage74(week),t=f.tone,deep=f.ink>=.5;
    const dark=colorRoles73.contrast(t.paper,'#ffffff')>colorRoles73.contrast(t.paper,'#000000');
    const a=colors66[dark?'C':'A'],c=colors66[deep?'C':'A'];
    const base=deep?'#151731':'#fff9e8';
    const body=mix(t.body,base,deep ? .75:.55),face=mix(t.face,base,deep ? .54:.42);
    const palette={
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,onNav:a.navInk,body,face,ink:c.ink,unit:c.muted,grid:mix(body,c.ink,.52),
      accent:deep?'#ffdfa0':c.nav,stem:a.stem,leafEdge:a.leaf[2],leafShine:a.leaf[0],
      mid:a.leaf[1],grain:a.grain[2],gold:a.grain[1],husk:a.grain[0]
    };
    for(const [key,value] of Object.entries(palette))document.body.style.setProperty('--'+key,value);
    const bar=board.querySelector('.macbar .push');
    bar?.insertAdjacentHTML('beforebegin',`<span class="hour83">${growth.checked?'季節の見本':'光の見本'}　${lights[week].name}　${f.time}</span>`);
    for(const b of document.querySelectorAll('[data-light]'))b.setAttribute('aria-pressed',Number(b.dataset.light)===week);
  }
  function setup(redraw){
    growth.checked=new URLSearchParams(location.search).has('growth');
    function mode(){
      const q=document.querySelector('#question');
      q.innerHTML=growth.checked?`<a href="parents-${dry?'grass':'growth'}.html">← 四季を並べる</a>　23年目 第12週の在庫を固定。左は収穫時の標本、中央は季節の景色。札で親を選び、中央の矢印で入れ替えます。`:original;
    }
    const original=document.querySelector('#question').innerHTML;
    mode();
    growth.onchange=()=>{
      const url=new URL(location.href);
      if(growth.checked)url.searchParams.set('growth',dry?variant:'1');
      else url.searchParams.delete('growth');
      history.replaceState(null,'',url);
      mode();
      redraw();
    };
    document.querySelector('#hull').parentNode.insertAdjacentHTML('beforeend',
      grad('rice83',['var(--husk)','var(--gold)','var(--grain)','var(--gold)'])+
      grad('blade83',['var(--leafShine)','var(--mid)','var(--leafEdge)'])+
      grad('stalk83',['var(--gold)','var(--stem)']));
    for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>{
      week=Number(b.dataset.light);
      const url=new URL(location.href);
      url.searchParams.set('light',week);
      history.replaceState(null,'',url);
      redraw();
    };
  }
  return {moon,paint,setup};
})();
