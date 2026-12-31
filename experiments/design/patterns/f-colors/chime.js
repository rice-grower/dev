'use strict';
// 第92回。手帳を開く季節と、夏音を測った二日を切り離す。
window.chime92=(()=>{
  const seasons={
    8:{sky:['#788fbb','#ffc2b1','#fff4d1'],sun:'#fffbdc',far:'#b090a0',snow:'#ffebd3',hill:'#847794',pine:'#3e5663',field:'#859658',rim:'#d2ca85',water:['#fff1cc','#eaadb3','#648499'],leaf:['#c5758d','#efa4ab','#ffdbcf','#fff0de']},
    21:{sky:['#04558e','#25a7de','#d7f7ef'],sun:'#fffff1',far:'#6196ac',snow:'#cee6dd',hill:'#397c89',pine:'#164f53',field:'#558441',rim:'#c6de64',water:['#d4f5f4','#56bdca','#208497'],leaf:['#134b46','#347134','#86b946','#d2e97f']},
    33:{sky:['#563250','#ed7147','#ffdf7b'],sun:'#fff7ba',far:'#af534d',snow:'#ffa462',hill:'#804052',pine:'#432c44',field:'#bb6729',rim:'#ffd367',water:['#ffeb92','#ff8d37','#853851'],leaf:['#772037','#bf3624','#ec6521','#ffb938']},
    45:{sky:['#040c29','#153169','#718eb9'],sun:'#fff5cc',far:'#3a5385',snow:'#b7d1f2',hill:'#243967',pine:'#0d1c40',field:'#485e84',rim:'#c3d9f9',water:['#c4d8f4','#5e84bc','#243a6c'],leaf:['#142648','#54719c','#c8dcf2','#edf5ff']}
  };
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=seed=>()=>((seed=seed*16807%2147483647)/2147483647);
  const path=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const line=(d,c,w=1,a=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${a}" fill="none" stroke-linecap="round"/>`;
  const dot=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
  const at=(x,y,k,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${art}</g>`;
  function grad(id,colors,halo=false){
    const type=halo?'radialGradient':'linearGradient';
    return `<${type} id="${id}" ${halo?'':'x2="0" y2="1"'}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${type}>`;
  }
  const oval=(x,y,rx,ry,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
  const sheet=body=>`<svg width="564" height="332" viewBox="0 0 564 332" aria-hidden="true">${body}</svg>`;
  const petal=path('M0 0Q-8-7-3-13L0-11 2-14Q9-7 0 0','#ffa8ad')+line('M0 0L1-8','#fff0dd',.9);
  const leaf=(c,fall)=>path(fall?'M0 0L-12-5-6-6-12-14-4-10-1-22 3-11 12-16 7-7 13-7Z':'M0 0Q-12-18 1-30Q12-13 0 0',c)+line('M0 2L0-17','#ffe9a7',.5,.66);
  // ひと枝。冬は花と葉の位置を描かず、小枝に雪を残す。
  function bough(w,s){
    const r=random(9201),winter=w===45;
    let g=path('M-9 75Q38 33 85 34L140 7 90 40Q34 45-3 92Z',s.pine);
    for(const [x,y,angle] of [[14,69,-8],[27,57,58],[43,48,-33],[55,42,26],[73,40,119],[95,32,50],[106,25,105],[125,16,65]]){
      let twig=line('M0 0Q9-22 0-50M5-17L19-31M4-32L-10-42',s.pine,1.8);
      if(winter)twig+=line('M0 0Q9-22 0-50M5-17L19-31M4-32L-10-42','#6882a8',1.1)+line('M3-16L16-29M4-34L-8-42',s.snow,1.5);
      else for(const [a,b] of [[19,-31],[-10,-42],[0,-50],[4,-17]]){
        if(w===8)twig+=repeat(4,()=>at(a+r()*12-6,b+r()*12-6,.33+r()*.41,
          repeat(5,i=>at(0,0,1,path('M0 0Q-8-9-3-12L0-10 3-13Q8-5 0 0',s.leaf[Math.floor(r()*4)]),72*i))+dot(0,0,2,'#b54849'),r()*90));
        else twig+=repeat(3,i=>at(a,b,.44+.62*r(),leaf(s.leaf[Math.floor(r()*4)],w===33),i*84+70+r()*48));
      }
      g+=at(x,y,.83,twig,angle);
    }
    if(winter)g+=line('M-4 69Q32 34 84 32L109 21',s.snow,5);
    return g;
  }
  function sky(w,s){
    const r=random(927),night=w===45,x=185,y=({8:73,21:40,33:102,45:65})[w];
    let g=path('M0 0H564V170H0Z','url(#sky92)');
    if(night){
      // 星の密度は手帳の記録や星数に依存させない。
      g+=repeat(570,()=>{
        const a=r()*565,b=161-a*.42+(r()+r()+r()-1.5)*52;
        return dot(a,b,.24+r()*.59,r()<.4?'#b6bcff':'#fff1d4',.12+.63*r());
      })+repeat(114,()=>dot(r()*564,r()*140,.32+r()*.72,'white',r()*.84))+
        repeat(8,i=>at(49+i*54,8+r()*90,.36+r()*.55,path('M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1','#fffbe6')));
    }
    g+=dot(x,y,night?114:143,'url(#glow92)')+dot(x,y,night?36:w===21?19:26,s.sun);
    if(w===21){
      for(const [a,b,k] of [[45,126,.68],[265,120,1],[372,114,.51],[551,117,.8]]){
        g+=at(a,b,k,repeat(33,()=>{
          const cx=r()*150-75,cy=-r()*64*(1-Math.abs(cx)/79);
          return dot(cx,cy,8+r()*21,'#a3dcf3')+dot(cx-5,cy-7,9+r()*19,'#fffdf2',.94);
        }));
      }
    }else{
      g+=repeat(night?7:24,()=>oval(80+r()*450,45+r()*73,12+r()*92,.3+r()*1.5,s.sun,night ? .08:.25));
    }
    if(w===33)g+=repeat(5,i=>at(250+i*15,50+i*4+(i===0?9:0),.45+r()*.5,line('M-7-3Q-2-3 0 1Q3-4 8-4',s.pine,1.5)));
    return g;
  }
  function shore(w,s){
    const r=random(450),night=w===45;
    let g=path('M0 67L50 89 80 80 116 104 139 100 209 132 270 108 278 110 338 70 371 94 381 90 412 113 498 66 564 77V175H0Z',s.far)+
      path('M277 111L338 70 371 94 337 79 343 87 332 81 315 100 320 88Z M413 113L498 66 526 71 497 74 477 90 480 82Z',s.snow,night ? .94:.44)+
      path('M0 95L101 119 120 116 169 135 199 140 252 132 300 113 329 118 394 97 453 121 564 88V172H0Z',s.hill);
    g+=repeat(220,()=>{
      const x=r()*564,y=145-24*Math.pow((x-200)/340,2)+4*Math.cos(x/25);
      return at(x,y,.42+r()*.65,path('M-8 13L-5 1-8 3-4-5-5-5 0-16 6-4 4-5 9 3 5 1 11 15Z',s.pine),r()*10-5);
    });
    g+=path('M0 150L564 140V188H0Z',s.pine);
    for(const [x,y,k] of [[24,154,.9],[79,155,1.2],[111,150,.55],[298,154,.76],[353,155,1.28],[400,151,.56],[521,155,1.11]]){
      const lit=night&&x===353;
      g+=at(x,y,k,path('M-16 0V-11L-10-17H15V0Z',night?'#1f3058':s.snow)+line('M-15-9H15M-15 0H14',s.hill,1.5)+
        path('M-22-9L-12-21H13L22-9Z',s.pine)+line('M-21-10L-12-21H13L22-10',s.snow,night?3:.7)+
        path('M-12-7H-6V-2H-12ZM-5-7H1V-2H-5ZM6-7H12V-2H6Z',lit?'#ffc051':s.pine)+
        (lit?dot(-2,-5,26,'url(#lamp92)'):''));
    }
    g+=path('M0 155H564V332H0Z','url(#water92)')+
      path('M0 155H169L11 179 114 189 0 225ZM564 155H225L417 177 317 206 564 236Z',night?s.snow:s.field)+
      path('M564 155H225L411 177 317 206 564 184Z',s.hill,.6)+
      line('M564 155H225L411 177 318 206M0 156H164L10 179 114 189',s.rim,2);
    g+=repeat(160,()=>oval(r()*564,156+r()*46,r()*15,.16+r()*.61,s.sun,.1+.42*r()))+
      repeat(56,()=>oval(185+(r()-.5)*44,156+r()*53,3+r()*16,.23+r()*.8,s.sun,.4+.53*r()));
    if(w===8)g+=repeat(12,()=>oval(r()*564,119+r()*32,41+r()*100,1+r()*2,'#fff9df',.23));
    return g;
  }
  function cover(w,s){
    const winter=w===45,r=random(901);
    const defs=grad('sky92',s.sky)+grad('water92',s.water)+grad('glow92',[s.sun+'db',s.sun+'37',s.sun+'00'],true)+
      grad('lamp92',['#ffba4fbf','#ffb15800'],true);
    const roof=path('M288 0H564V49Z',s.pine)+path('M295 0H564V40Z','#151421',.58)+
      repeat(9,i=>line(`M${318+i*31} 0l-4 ${4+i*5.4}`,s.hill,4))+
      line('M293 0L564 47',winter?s.snow:s.rim,winter?4:1.3)+line('M369 3L562 36',s.hill,1.2)+dot(477,29,2.6,'#cca871');
    // 第64回・ヨリの原画をそのまま吊るす。冬だけ、硝子の口より下を描き分ける。
    const glass='<image href="../f-album/assets/52-chime.svg" width="196" height="266"/>';
    const bell=winter?'<svg width="196" height="103" overflow="hidden">'+glass+'</svg>'+
      line('M133 94V127',s.sun,1.35)+oval(133,109,8,6,'#ecc17e')+
      path('M117 120L149 120 151 257 119 258Z','#eee6ca')+line('M120 123L122 254M146 123L148 254','#b47251',1.2)+
      dot(133,126,2.8,'#a75332')+line('M133 111V126','#bf8651',1.2)+
      at(135,236,1,path('M-10-4L0 0 10-5 6 4-6 4Z','#254869')+line('M-11 8H11','#254869',1.5)):glass;
    let near=bough(w,s);
    if(w===8||w===33)near+=repeat(7,i=>at(14+i*43,r()*111+39,.44+.45*r(),w===8?petal:leaf(s.leaf[i%4],true),r()*270));
    if(!winter)near+=repeat(26,i=>at(i%2?564-r()*42:r()*48,212,.65+r()*.72,
      path('M0 0Q-8-58 19-77Q-4-41 4 0Z',i%3?s.pine:s.rim),r()*47-30));
    return sheet('<defs>'+defs+'</defs>'+sky(w,s)+shore(w,s)+near+roof+at(392,23,.64,bell));
  }
  function slips(panel,w,s){
    const r=random(922);
    const wood=repeat(85,i=>line(`M-4 ${i*4}q145 ${-8+r()*16} 275 -4t300 -4`,i%3?'#27101a':'#fff4c9',.4+r()*1.4,.14));
    panel.insertAdjacentHTML('afterbegin',sheet(wood));
    for(const svg of panel.querySelectorAll('button>svg')){
      // 第44回の丸窓は版を替えず、細い二重の箔を足す。
      svg.insertAdjacentHTML('beforeend','<circle cx="60" cy="48" r="44" stroke="#8f683d" fill="none"/><circle cx="60" cy="48" r="46" stroke="#c9a165" stroke-width=".7" stroke-dasharray="1 2" fill="none"/>');
    }
    const shadow={
      8:at(65,56,1.2,petal,63)+at(77,59,.54,petal,13),
      21:'<g opacity=".16">'+at(0,0,.83,bough(w,s))+at(564,332,.66,bough(w,s),180)+'</g>',
      33:path('M0 0H133L0 202ZM171 0H188L0 278V252ZM564 76V332H389Z','#822f28',.2),
      45:path('M0 0H564V35L0 254ZM0 266L564 47V51L0 270Z','#def4ff',.12)
    };
    panel.insertAdjacentHTML('beforeend',sheet(shadow[w]));
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board){
    brand88.paint(board,'chime');
    const w=villageSeason.week,s=seasons[w];
    board.dataset.light=w;
    const d=board.querySelector('.art44.D>svg'),b=board.querySelector('.art44.B');
    if(d)d.outerHTML=cover(w,s);
    if(b)slips(b,w,s);
    if(board.querySelector('.art44.D,.art44.B')&&board.classList.contains('one'))
      document.querySelector('#question').textContent='風鈴と本のアイコンで、表紙と栞を行き来できます。手帳を開く季節を替えても、選んだ日はそのまま。';
  }
  return {setup,paint};
})();
