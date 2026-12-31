'use strict';
// 第96回。旅の支度をする机から山霞駅まで、同じ光を通す。三冊の中身は第49回が持つ。
window.case96=(()=>{
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const random=n=>()=>((n=n*16807%2147483647)/2147483647);
  const p=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const l=(d,c,w=1,a=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linecap="round"/>`;
  const dot=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
  const oval=(x,y,w,h,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${a}"/>`;
  const at=(x,y,k,art,ang=0)=>`<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})">${art}</g>`;
  const rect=(x,y,w,h,c,b=0,a=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" opacity="${a}"/>`;
  const grad=(id,colors,dir='x')=>{
    const tag=dir==='r'?'radialGradient':'linearGradient';
    return `<${tag} id="${id}" ${dir==='r'?'':`x2="${dir==='y'?0:1}" y2="${dir==='x'?0:1}"`}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${tag}>`;
  };
  const lights={
    8:{sky:['#78aad4','#fac1be','#ffe7af'],sun:'#fffadb',far:'#a27d96',near:'#605674',wood:['#af6b51','#f1c08c','#975443'],tree:'#9e5264',
      leaf:['#e8849d','#ffb5be','#fff3ea'],cloth:['#242a64','#535792','#2d416e'],hide:['#fab26c','#ac4f2b','#692b25'],ink:['#4a3040','#191631','#120e26','#332336'],metal:['#a45b29','#ffdc86','#fff6d5','#d69751','#ffe7b4'],beam:'#ffd4b3',shadow:'#512443'},
    21:{sky:['#0760ab','#44c8ed','#e2ffe6'],sun:'#fffdeb',far:'#4395af',near:'#19586a',wood:['#906041','#dbab69','#804124'],tree:'#194c49',
      leaf:['#12624d','#47a543','#c6df54'],cloth:['#082749','#16658a','#0c3d74'],hide:['#cf873e','#944720','#682b1d'],ink:['#123449','#091e31','#0a111e','#13313c'],metal:['#ab642f','#ffcf60','#fffee2','#c78228','#f7df87'],beam:'#fffdd1',shadow:'#0a293b'},
    33:{sky:['#4c244b','#ec5b46','#ffbf4b','#ffe49f'],sun:'#fff3b1',far:'#b5534c',near:'#64304a',wood:['#772e2b','#dd7334','#672135'],tree:'#582336',
      leaf:['#911c25','#ed471e','#ffa71a'],cloth:['#241732','#533864','#192247'],hide:['#ff9e34','#b34615','#50202b'],ink:['#622631','#29102a','#130e21','#390e21'],metal:['#94411e','#ffae23','#fff3ad','#e17620','#ffc34b'],beam:'#ffac37',shadow:'#38162f'},
    45:{sky:['#010825','#132f65','#6274a0'],sun:'#fff9d0',far:'#4a6298',near:'#142c57',wood:['#182240','#634558','#22192f'],tree:'#101c37',
      leaf:['#5a73aa','#92b8dc','#e8f7ff'],cloth:['#070f2a','#283766','#0b2052'],hide:['#945436','#692825','#2c1a2d'],ink:['#18284b','#080f27','#03071b','#13172c'],metal:['#86603f','#f4be62','#ffface','#ca9045','#ffe99c'],beam:'#b5e4ff',shadow:'#030721'}
  };
  const star=c=>p('M0-8Q1-1 6 0Q1 1 0 8Q-1 1-6 0Q-1-1 0-8',c);
  const petal=c=>p('M0 0Q-11-8-3-15L0-12 3-15Q10-7 0 0',c)+l('M0-1V-6','#d76073',1,.53);
  const blossom=c=>many(5,i=>at(0,0,1,petal(c),i*72))+dot(0,0,2.7,'#ffd364');
  const maple=c=>p('M0 0L-12 2-7-3-19-7-12-8-17-16-4-9-2-17 0-29 4-12 16-20 11-10 21-10 9-4 14 1Z',c)+
    l('M0 7V-23M-13-12L0-2 14-9M-13-6L0-2 13-6','#ffdc87',.79,.78);
  const crystal=many(6,i=>at(0,0,1,l('M0 0V-13M-4-10L0-6 4-10','#d6f4ff',1.4,.84),60*i));
  const leaf=(w,c)=>w===8?blossom(c):w===45?crystal:maple(c);
  function bough(w,s){
    const r=random(169),night=w===45;
    const bark='M-5 56Q46 24 109 8L164-8M34 33L69 36 94 52M45 26L21 8M69 35L109 30 134 42M103 9L78-4';
    return p('M0 63Q46 26 161-2H128Q35 19 0 39Z',s.tree)+l(bark,s.tree,2)+
      (night?l('M0 38Q60 10 135-1M51 33L68 34 94 50M83 32L110 29 131 39','#d6eeff',3):
        many(85,i=>at(r()*143,Math.max(-8,48-r()*69),.48+r()*.55,leaf(w,s.leaf[i%3]),r()*360)));
  }
  // 机に落ちた光。格子は窓の外にあるので物の輪郭で止まる。
  function table(s){
    const r=random(361);
    return rect(0,0,564,336,'url(#wood96)')+many(175,()=>l('M'+(r()*680-130)+' '+(r()*336)+'q58 -3 129 0',r()<.5?s.shadow:s.beam,.35+r()*1.6,.26))+
      p('M42 0H195L0 218V50ZM209 0H308L22 336H0V246ZM560 33L564 154 410 336H300Z',s.beam,.22);
  }
  function valley(w,s,station){
    const r=random(3988),night=w===45;
    const x=station?348:201,y=station?({8:68,21:21,33:86,45:70})[w]:({8:33,21:15,33:40,45:24})[w];
    const radius=station?(night?29:20):(night?19:14);
    let g=rect(0,0,564,station?158:109,'url(#sky96)');
    if(night)g+=many(234,()=>dot(r()*564,r()*94,.28+r()*.7,s.sun,.42+r()*.55))+
      many(6,i=>at(80+i*80,r()*37,.4+r()*.53,star(s.sun)));
    g+=dot(x,y,94,'url(#halo96)')+dot(x,y,radius,s.sun);
    if(w===21){
      const cloud='M-102 0Q-91-17-69-13Q-54-41-27-33C-21-84 21-86 29-51Q63-51 63-22Q84-22 96 0Z';
      for(const [cx,cy,z] of [[140,62,.75],[408,69,.63],[523,84,.96]])g+=at(cx,cy,z,p(cloud,'#b6e3fa')+at(-4,-6,1,p(cloud,'#fffef1')));
    }
    g+=many(night?7:24,()=>oval(r()*564,r()*70+11,r()*61+8,r()*1.3+.26,s.sun,night ? .12:.27));
    g+=at(0,station?44:3,1,p('M0 80L93 35 114 40 142 24 194 57 215 49 265 67 306 46 358 67 403 34 421 47 459 18 534 61 564 45V138H0Z',s.far)+
      p('M114 41L142 24 181 50 149 35 142 39 136 32ZM423 47L459 18 499 42 469 31 479 45 455 29 442 40 445 33Z',night?'#cee8ff':s.sun,night ? .95:.46)+
      p('M0 45L86 67 120 57 214 89 276 78 306 81 388 60 446 77 564 47V142H0Z',s.near)+
      many(144,i=>at(i*4,101+9*Math.sin(i/13),.6+r(),p('M-6 6L0-13 6 6Z',s.tree)))+
      p('M0 99Q158 117 258 100T564 102V140H0Z',s.tree));
    if(night||w===33)g+=many(42,()=>rect(r()*564,(station?146:105)+r()*9,1+r()*5,2.5,'#ffdd84'));
    if(night)g+=many(108,()=>dot(r()*564,r()*166,.43+r()*1.22,'#effaff',r()*.62+.32));
    return g;
  }
  function wrapped(w,s,{books,knot}){
    const r=random(519),night=w===45;
    const cloth='M-10 79L337-31 580 56 580 249 501 336H43L-14 292Z';
    const knots=l(knot,'#540e25',6)+l(knot,'#ca341e',4)+l(knot,'#ff966e',1.1);
    const pattern=`<pattern id="wave96" width="36" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)">
      ${many(3,i=>at(i*18,i%2?9:18,1,many(4,j=>l('M'+(-18+j*4)+' 0a'+(18-j*4)+' '+(18-j*4)+' 0 0 1 '+(36-j*8)+' 0',s.beam,1,.38))))}</pattern>
      <pattern id="fiber96" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-11)">
      ${l('M0 0H4M0 0V4',s.beam,.8,.22)}</pattern>`;
    const scattered=night?many(43,()=>dot(24+r()*516,285+r()*50,.7+r()*1.15,s.beam,.64)):
      many(w===8?24:7,i=>at(r()*529,292+r()*44,.5+r()*.63,w===8?petal(s.leaf[i%3]):maple(s.leaf[i%3]),r()*360));
    const light=night?oval(118,177,290,228,'url(#halo96)',.21):
      w===21?many(35,()=>oval(r()*564,r()*336,r()*27,4+r()*11,s.beam,.13)):
      p('M0 0H165L0 206ZM217 0H382L99 336H0V261Z',s.beam,w===8 ? .28:.36);
    return table(s)+pattern+p(cloth,'url(#indigo96)')+
      p('M0 93L268 0 15 231 0 235ZM562 87L564 275 398 244Z',s.cloth[1])+
      p('M0 323L262 190 514 326 476 336H33Z',s.cloth[0])+
      p(cloth,'url(#wave96)')+p(cloth,'url(#fiber96)')+
      p('M12 164L46 75 161 41 47 89ZM540 304L485 244 269 295 435 273Z',s.shadow,.42)+
      light+at(63,56,1,rect(-8,11,449,225,s.shadow,7,.78)+books+
        rect(0,0,426,213,'url(#silk96)',3,.42)+knots,-2)+
      at(0,0,.81,bough(w,s))+
      at(538,80,1.15,leaf(w,s.leaf[2]),39)+at(532,115,.7,leaf(w,s.leaf[1]),-47)+scattered;
  }
  function travel(w,s,{train,bag}){
    const r=random(495),night=w===45;
    const glow=many(7,i=>rect(i*54-7,77,38,28,'url(#glass96)',3,night ? .98:.48)+l('M'+(i*54+12)+' 77v28',s.tree,2)+
      p('M'+(i*54-6)+' 78h24l-21 24h-3Z',s.sun,.27));
    const platform=rect(0,163,564,173,'url(#wood96)')+l('M0 178H564',s.sun,7,.8)+
      many(4,i=>rect(0,205+i*35,564,34,s.shadow,0,.61)+l('M0 '+(205+i*35)+'H564',s.beam,2.6,.71))+
      many(96,()=>oval(r()*564,200+r()*136,r()*59,.3+r(),s.beam,.23));
    const scuffs=many(63,i=>{
      const x=i%2?19+r()*29:267+r()*25,y=11+r()*123;
      return l('M'+x+' '+y+'l'+(r()*8-4)+' -3',s.sun,.31+r(),.42);
    });
    const stitches=many(4,i=>`<path d="M${47+195*(i%2)+20*(i>>1)} 3v140" stroke="#ffdb98" fill="none" stroke-width="1" stroke-dasharray="2 3"/>`);
    const seat=at(123,152,1.02,bag+scuffs+stitches+rect(0,0,310,147,'url(#silk96)',16,.44),-1);
    const sign=rect(488,0,17,198,s.tree)+rect(456,47,80,46,'#fff5d1',2)+
      '<text x="496" y="69" font-family="serif" font-weight="bold" text-anchor="middle" font-size="17" fill="#432930">山 霞</text>'+
      rect(458,76,76,6,'#327c72')+(night?l('M454 47Q480 42 536 47','#eff8ff',6):'');
    const memory=night?l('M0 203Q75 198 95 204M485 204Q538 200 564 202','#c8e3fa',4):
      at(68,239,1.1,leaf(w,s.leaf[1]),-27)+at(478,291,.69,leaf(w,s.leaf[2]),16);
    return valley(w,s,true)+l('M389 8V166M375 28H407M375 37H407',s.tree,4)+
      l('M0 0Q178 36 389 28T564 24M0 13Q158 51 389 37L564 33',s.tree,1.5)+
      at(-42,26,.92,train+rect(0,62,386,105,s.shadow,6,night ? .53:.08)+glow)+
      p('M0 0H305L54 49H0Z',s.shadow)+l('M0 47H55L309 0',s.beam,2.5,.66)+
      at(564,0,.74,'<g transform="scale(-1 1)">'+bough(w,s)+'</g>')+sign+platform+
      oval(286,298,203,20,s.shadow,.74)+seat+memory;
  }
  function lacquer(w,s,{lid,cord}){
    const r=random(386),night=w===45;
    const window=valley(w,s,false)+at(0,0,.74,bough(w,s))+
      l('M49 0V147M513 0V147M0 131H564',s.shadow,14)+l('M55 0V140M519 0V140M0 128H564',s.wood[1],1.6);
    const shimmer=many(92,i=>oval(r()*327+17,15+r()*158,.25+r()*.85,.32+r()*.69,i%4?s.sun:s.metal[2],.28+r()*.53));
    const gold='url(#gold49)';
    const box=rect(0,24,360,204,'#100f19',18)+rect(0,15,360,194,'#311b20',20)+
      rect(0,14,360,194,gold,18)+rect(2,16,356,190,s.shadow,18)+lid+shimmer+
      '<g clip-path="url(#lacquer96)">'+
      at(({8:32,21:133,33:245,45:175})[w],0,1,
        p('M0-10H25L-44 212H-69ZM30-10H92L23 212H-39Z',s.beam,night ? .09:.14))+
      l('M16 3H323M4 20V177',s.sun,1.6,.67)+'</g>'+
      rect(152,189,50,32,gold,8)+oval(177,206,10,8,s.shadow)+cord;
    const edge=night?many(4,i=>at(42+i*18,226+i*19,.46,star(s.beam))):
      at(51,220,1.36,leaf(w,s.leaf[1]),28)+at(72,240,.88,leaf(w,s.leaf[2]),-39)+at(521,178,.94,leaf(w,s.leaf[2]),-31);
    return table(s)+window+oval(294,273,228,27,s.shadow,.73)+at(92,57,1,box,-4)+edge;
  }
  function art(k,farms){
    const w=villageSeason.week,s=lights[w];
    const defs=grad('sky96',s.sky,'y')+grad('halo96',[s.sun+'ec',s.beam+'71',s.beam+'00'],'r')+
      grad('wood96',s.wood,'d')+grad('indigo96',s.cloth,'d')+grad('hide49',s.hide,'y')+
      grad('gold49',s.metal)+grad('ink49',s.ink,'d')+
      grad('glass96',w===45?['#ffb04d','#fff4b4']:s.sky,'y')+
      grad('silk96',[s.beam+'eb',s.sun+'19',s.shadow+'38',s.shadow+'b9'],'d')+
      '<clipPath id="lacquer96"><rect width="360" height="194" rx="18"/></clipPath>';
    const cover=craft49.finish(k,farms,parts=>({B:wrapped,C:travel,D:lacquer})[k](w,s,parts));
    // 第64回で揃えた彫りの大きさと位置。光を替えても金具は動かない。
    const [x,y]=({B:[266,226],C:[260,181],D:[260,224]})[k];
    const metal=at(x,y,1,'<image href="../f-album/assets/58-clasp.svg" width="44" height="40"/>'+
      at(w===33?33:10,10,.57,star(s.sun)));
    return `<svg class="craft96" width="564" height="336" viewBox="0 0 564 336" aria-hidden="true"><defs>${defs}</defs>${cover}${metal}</svg>`;
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board){brand88.paint(board,'case')}
  return {setup,paint,art};
})();
