'use strict';
// 第95回。絵葉書の中の田園線は第48回の春のまま。季節を渡すのは、その向こうの里。
window.mail95=(()=>{
  const palette={
    8:{sky:['#75a8d1','#f7c7c5','#fff4bf'],orb:'#fffbe1',far:'#a78eaa',hill:'#776989',pine:'#4d5a68',
       field:['#fff4c6','#8cc4ce','#536887'],grass:['#4c6a45','#98b655','#ffe581'],road:['#e1ac83','#ffdcab'],flowers:['#e08591','#ffaeb8','#fff0e6']},
    21:{sky:['#06589a','#26b4ec','#d2f5ef'],orb:'#fffde9',far:'#569abc',hill:'#276d89',pine:'#124f54',
       field:['#e8f475','#92c739','#216f53'],grass:['#104837','#319048','#bce563'],road:['#cd9663','#ffe49f'],flowers:['#0a4843','#248453','#9cc94d']},
    33:{sky:['#562853','#eb634a','#ffb442','#ffea90'],orb:'#fffbc9',far:'#b65751',hill:'#7e354e',pine:'#482238',
       field:['#ffed91','#ffb62a','#ad4520'],grass:['#792b22','#d86716','#ffd14a'],road:['#ce6135','#ffb755'],flowers:['#7d2220','#ce381c','#ff9b19']},
    45:{sky:['#030923','#102868','#355697','#cbadc0'],orb:'#fff7d5',far:'#405d98',hill:'#243c72',pine:'#101d43',
       field:['#e3f1ff','#89afe0','#567ab1'],grass:['#162443','#486391','#99bce1'],road:['#94b3da','#edf5ff']}
  };
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=n=>()=>((n=n*16807%2147483647)/2147483647);
  const path=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const line=(d,c,w,a=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linecap="round"/>`;
  const oval=(x,y,rx,ry,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
  const dot=(x,y,r,c,a)=>oval(x,y,r,r,c,a);
  const at=(x,y,k,g,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${g}</g>`;
  const grad=(id,colors,radial=false)=>{
    const el=radial?'radialGradient':'linearGradient';
    return `<${el} id="${id}95" ${radial?'':'x2="0" y2="1"'}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${el}>`;
  };
  function horizon(w,s){
    const night=w===45,r=random(957);
    const [x,y,size]=({8:[263,72,23],21:[308,29,13],33:[245,91,29],45:[246,58,37]})[w];
    let sky=path('M0 0H564V149H0Z','url(#sky95)');
    if(night)sky+=many(328,()=>dot(r()*564,r()*117,r()*.81+.2,s.orb,.28+r()*.69))+
      many(8,i=>at(33+i*71,10+r()*53,.44+r()*.53,path('M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1',s.orb)));
    sky+=dot(x,y,night?111:144,'url(#halo95)')+dot(x,y,size,s.orb);
    if(w===21){
      const cloud='M-83 0Q-83-9-64-9Q-61-24-47-18Q-51-41-29-40C-37-77 8-92 17-58Q40-58 36-32Q61-37 63-14Q84-12 90 0Z';
      for(const [cx,cy,k] of [[62,104,.76],[167,98,1.14],[358,105,.69],[505,104,1.32]]){
        sky+=at(cx,cy,k,path(cloud,'#9dd4ed')+at(-3,-5,1,path(cloud,'#fffef3'))+
          path('M-76-6Q-74-15-57-12Q-55-23-38-18Q-44-34-31-37Q-3-27 8-54Q33-54 26-28Q49-30 52-13L77-6Z','#d0edfb'));
      }
    }
    sky+=many(night?8:32,()=>oval(564*r(),32+r()*73,12+r()*104,.24+1.5*r(),s.orb,night ? .09 : .32));
    const snowy=night?'#c3ddff':s.orb;
    sky+=path('M0 90L74 57 91 64 127 44 157 65 173 62 229 99 243 93 260 102 303 79 316 81 365 47 389 60 406 54 498 93 564 67V151H0Z',s.far)+
      path('M86 68L127 44 157 65 133 54 129 60 123 52 109 63 111 58Z M317 81L365 47 389 60 367 54 375 65 358 56 350 70 349 61Z',snowy,night ? .89 : .48)+
      path('M0 62Q87 86 106 77L143 92 156 91 227 117 288 110 329 92 347 95 410 72 441 88 564 42V154H0Z',s.hill)+
      many(13,()=>oval(r()*560,98+r()*32,r()*140,1+r()*4,s.orb,.09));
    sky+=many(168,i=>at(i*3.45,132-28*Math.pow((i-75)/90,2)+r()*6,.34+r()*.78,
      path('M-10 11L-5 3-8 4-3-4-5-4 0-17 5-4 3-5 8 4 5 3 10 11Z',s.pine)))+
      path('M0 110Q134 145 319 129T564 102V169H0Z',s.pine);
    for(const [hx,hy,k] of [[32,128,1],[91,133,.8],[182,144,.55],[313,134,.96],[507,125,1.1]]){
      sky+=at(hx,hy,k,path('M-21 3V-10L-10-18H13L23-9V3Z',night?'#5773a4':s.road[1])+
        path('M-29-8L-13-22H13L29-8H-3L-13-18-23-8Z',s.pine)+
        line('M-28-9L-13-22H14L29-9',night?'#ebf6ff':s.far,night?4:1.4)+
        many(4,i=>path('M'+(i*8-14)+' -6h5v8h-5Z',night||w===33?'#ffe09b':s.hill))+
        (night?dot(2,-1,32,'url(#lamp95)'):''));
    }
    return sky;
  }
  function paddies(w,s){
    const r=random(4848),night=w===45;
    let g=path('M0 130Q231 163 564 124V301H0Z','url(#field95)')+
      many(260,()=>oval(r()*564,146+r()*137,1+r()*27,.3+r()*1.4,s.orb,r()*.53));
    for(let j=0;j<5;j++){
      const y=150+j*j*7;
      if(w===21||w===33)g+=many(120,i=>at(i*4.8,y+r()*6,.38+j*.2,
        path('M0 1L-6-11 -1-5 1-17 2-4 9-10 3 2',s.grass[i%3],.63)));
      const d='M-6 '+y+' Q186 '+(y+9+j*6)+' 574 '+(y-13-j*7);
      g+=line(d,night?s.hill:s.grass[0],2+j*1.45,.75)+line(d,night?'#edf6ff':s.grass[2],1+j*.53);
    }
    g+=path('M18 325Q168 222 307 156Q190 233 128 321Z',s.road[1])+
      path('M0 265Q175 286 352 260T564 252V336H0Z','url(#road95)')+
      many(173,()=>oval(r()*564,277+r()*60,r()*8,.38+r(),r()>.4?s.road[1]:s.hill,.27));
    if(w===33)g+=path('M399 288L470 299L564 334V336H507Z',s.pine,.64);
    if(night)g+=path('M0 266Q179 285 352 260T568 250V263Q420 251 298 277T0 277','#e6f5ff')+
      many(7,i=>at(283+i*14,326-i*4+(i%2?5:-5),1,oval(0,0,4.6,2.4,s.hill,.53),-25));
    return g;
  }
  const petal=path('M0 0Q-9-5-3-12L0-10 2-13Q10-9 0 0','#fff1f0')+line('M0 0L0-6','#f58c96',1.2);
  function branch(w,s){
    const r=random(497),night=w===45;
    let b=path('M-5 81Q49 51 72 31L137 11 183-4 129 7 88 17 119-5H94L54 24 0 46Z',s.pine)+
      line('M21 59L54 51 102 58 145 43M70 32L46 13 27-8M100 58L129 66M125 16L152 24 199 7M152 24L171 31',s.pine,3)+
      line('M24 61L54 51 102 58 144 43M96 56L106 43 120 32M145 22L129 10M60 52L79 75 97 82M40 54L36 83 19 102',s.pine,1.6);
    if(night)return b+line('M0 46L54 24 94-4M93 17L135 8 171-4M23 58L54 50 98 57M152 23L185 12','#d5eaff',3.4);
    const clusters=[[14,32,50],[49,5,57],[122,3,48],[181,7,27],[87,57,22],[141,44,16],[11,88,26]];
    for(const [x,y,size] of clusters){
      b+=many(size*2,i=>{
        const a=r()*6.28,k=Math.sqrt(r())*size;
        return at(x+Math.cos(a)*k,y+Math.sin(a)*k*.58,.52+r()*.7,
          w===8?many(5,j=>at(0,0,1,oval(0,-4.4,3.6,5.4,s.flowers[i%3]),j*72))+dot(0,0,1.5,'#ffdc84'):
          path(w===21?'M0 0Q-11-10 0-21Q10-13 0 0':'M0 0L-12-5-6-6-9-14-2-9 0-22 3-9 11-15 6-6 13-6Z',s.flowers[i%3])+
          line('M0 1L0-15',s.orb,.6,.46),r()*310);
      });
    }
    if(w===8)b+=many(32,()=>at(r()*540,r()*330,.23+r()*.56,petal,r()*360));
    return b;
  }
  function roadside(w,s){
    const r=random(951),winter=w===45;
    const stems=many(winter?14:36,i=>{
      const x=490+r()*107,scale=.54+r()*.7;
      const head=w===33?line('M0-90Q5-121 30-76',s.grass[2],1.4)+
        many(11,j=>at(4+j*2.4,-99+.26*j*j,.92,oval(0,0,1.7,4,'#ffdf6a')+oval(-2,6,1.8,4,'#fca834'),-58+j*5)):
        w===8?many(9,j=>at(r()*11-5,-92+j*2,.65+r()*.52,dot(0,0,3.4,j%3?'#ffe147':'#fffca9'))):'';
      return at(x,354,scale,line('M0 0Q10-62 0-90',s.grass[0],1.8)+
        path('M0-1Q3-82-23-100Q1-56 0-1M2-16Q10-71 32-74Q12-53 2-16',s.grass[i%3])+head,
        winter?15+r()*24:r()*28-5);
    });
    return winter?stems+path('M467 336Q487 308 512 317Q547 286 574 306V336Z','#d3e7fa'):stems;
  }
  function mailbox(w){
    // 第64回の原画 148 × 244 のまま。雪は庇の縁まで。投函口は覆わない。
    const snow=path('M12 49Q10 37 21 29Q28 12 54 10Q60 0 75 1Q88 0 92 10Q130 14 135 43Q141 49 133 53Q125 57 118 49Q80 54 54 48Q17 57 12 49','#d4e7fa')+
      path('M13 45Q23 15 57 11Q67-6 92 11Q117 15 124 29Q110 26 99 33Q84 30 63 37Q38 36 13 45','#fffdf2')+
      line('M31 72L37 64H111L118 71M23 167Q74 172 102 168M39 217L63 216','#edf8ff',3.5);
    return at(349,55,1.07,`<image class="box95" href="../f-album/assets/57-post.svg" width="148" height="244"/>`+
      line('M65 122H83M65 127H83M74 127V137','#6c2925',2.6)+
      (w===45?snow:w===8?at(99,82,.96,petal,48):''));
  }
  const cache=new Map();
  function scene(){
    const w=villageSeason.week,s=palette[w];
    if(!cache.has(w)){
      const r=random(5581);
      const defs=grad('sky',s.sky)+grad('field',s.field)+grad('road',s.road)+
        grad('halo',[s.orb+'ec',s.orb+'45',s.orb+'00'],true)+grad('lamp',['#ffed80cb','#ff973800'],true);
      const snow=w===45?many(98,()=>dot(r()*564,r()*336,r()*1.2+.42,'#f6fbff',.26+r()*.68)):'';
      cache.set(w,`<svg class="post95" width="564" height="336" viewBox="0 0 564 336" aria-hidden="true">
        <defs>${defs}</defs>${horizon(w,s)}${paddies(w,s)}${branch(w,s)}
        ${at(32,9,1,post48.bicycle())}${mailbox(w)}${roadside(w,s)}${snow}</svg>`);
    }
    return cache.get(w);
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board){
    brand88.paint(board,'mail');
    board.dataset.season=villageSeason.week;
  }
  return {scene,setup,paint};
})();
