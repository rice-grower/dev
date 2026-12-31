'use strict';
// 第93回。引き戸の向こうに二景。手帳を閉じた日の事実は第45回が持つ。
window.desk93=(()=>{
  const lights={
    8:{sky:['#7bb1cc','#ffd3c5','#ffeab6'],orb:'#fff8d7',ridge:'#9791ac',hill:'#687c8b',wood:'#304f52',field:'#86ae58',tips:'#f7d33c',water:['#fff3d3','#70a7b1'],desk:['#d19262','#8b4842'],frame:'#673835',edge:'#ffcd95',china:['#fff1ce','#81a7aa']},
    21:{sky:['#0863ab','#52c7ef','#e6ffeb'],orb:'#ffffe7',ridge:'#5897aa',hill:'#246479',wood:'#12474a',field:'#55a436',tips:'#c7ea64',water:['#8cdde2','#18788b'],desk:['#ba8455','#71412c'],frame:'#533431',edge:'#ffd593',china:['#fffbe6','#57958c']},
    33:{sky:['#603755','#f57c47','#ffe386'],orb:'#fff4b4',ridge:'#b15650',hill:'#754053',wood:'#402337',field:'#bd631e',tips:'#ffd776',water:['#ffb34b','#772947'],desk:['#d06b37','#682232'],frame:'#451e29',edge:'#ffbe5e',china:['#ffe9af','#ba7553']},
    45:{sky:['#040d33','#183e79','#a2c4e3'],orb:'#fff4cb',ridge:'#47639a',hill:'#233e73',wood:'#0b1b40',field:'#9fbde1',tips:'#e3f4ff',water:['#698dc0','#152958'],desk:['#566489','#22213f'],frame:'#12172c',edge:'#899ecc',china:['#edf7ff','#7187b1']}
  };
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const seed=n=>()=>((n=n*16807%2147483647)/2147483647);
  const path=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const line=(d,c,w=1,a=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linecap="round"/>`;
  const oval=(x,y,rx,ry,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
  const dot=(x,y,r,c,a=1)=>oval(x,y,r,r,c,a);
  const at=(x,y,k,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${art}</g>`;
  const grad=(id,colors,radial=false)=>{
    const el=radial?'radialGradient':'linearGradient';
    return `<${el} id="${id}" ${radial?'':'x2="0" y2="1"'}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${el}>`;
  };
  function definitions(s){
    return grad('sky93',s.sky)+grad('river93',s.water)+grad('sun93',[s.orb+'f8',s.orb+'55',s.orb+'00'],true)+
      grad('beam93',['#ffed92dc','#ffab3952','#ff873900'],true)+grad('desk93',s.desk)+grad('cup45',s.china);
  }
  // 二景共通の向こう岸。橋では雨の薄墨を重ね、雲の切れ間に光を残す。
  function distance(w,s,wet){
    const r=seed(933),night=w===45;
    const [x,y,a]=({8:[162,38,20],21:[241,19,14],33:[157,59,24],45:[164,36,28]})[w];
    let g=path('M0 0H564V112H0Z','url(#sky93)');
    if(night){
      g+=many(377,()=>dot(r()*564,r()*80,.24+r()*.69,s.orb,.28+r()*.67))+
        many(6,i=>at(101+i*73,8+r()*42,.48+r()*.5,path('M0-5L.8-1 4 0 1 1 0 5-1 1-4 0-1-1',s.orb)));
    }
    g+=dot(x,y,night?89:116,'url(#sun93)')+dot(x,y,a,s.orb);
    if(w===21){
      for(const [cx,cy,k] of [[140,76,1.25],[329,67,.87],[442,71,1.16]]){
        const cloud='M-95 0Q-91-10-71-8Q-65-19-48-16Q-47-36-23-30C-24-58 11-61 18-39Q36-46 40-23Q63-26 67-13Q79-14 94 0Z';
        g+=at(cx,cy,k,path(cloud,'#a5deed')+at(-3,-6,1,path(cloud,'#ffffef'))+
          path('M-61-9Q-44-16-32-14Q-22-33 2-23Q8-14 14-16Q28-21 41-9Z','#d5eff3'));
      }
    }
    g+=many(night?6:20,()=>oval(r()*564,16+r()*50,10+r()*76,.23+r()*1.46,s.orb,night ? .1:.32));
    g+=path('M0 61L85 32 115 47 128 44 193 76 242 54 266 61 306 46 324 52 383 19 438 51 455 46 564 75V106H0Z',s.ridge)+
      path('M323 53L383 19 425 44 387 28 394 37 379 30 354 50 364 34Z M50 45L85 32 115 47 84 38Z',night?s.tips:s.orb,night ? .9:.38)+
      path('M0 42L116 62 129 59 188 76 251 69 280 80 352 64 393 67 466 46 564 30V107H0Z',s.hill);
    if(wet&&!night)g+=path('M0 0H564V96H0Z',w===21?'#174264':'#7c6081',.37);
    const pines=many(155,i=>{
      const x=i*3.7;
      return at(x,86+5*Math.sin(i/18),.36+r()*.81,path('M-9 10L-4 1-7 2-3-5-5-5 0-14 5-5 3-6 8 3 4 1 10 10Z',s.wood));
    });
    g+=pines+path('M0 89H564V110H0Z',s.wood);
    if(wet||w===8)g+=many(18,()=>oval(r()*564,52+r()*42,r()*130,1+r()*4,s.orb,wet ? .13:.08));
    return g;
  }
  function rail(w,s){
    const r=seed(813),night=w===45;
    let g=distance(w,s,false)+path('M0 90H564V175H0Z',s.field)+
      path('M0 91L564 100V136L0 99Z',s.wood)+
      path('M0 111L365 114 504 164H201Z',w===8?'url(#river93)':s.tips,.86)+
      many(90,()=>oval(r()*564,109+r()*47,3+r()*26,r()*.95,s.orb,.55))+
      path('M0 88L564 105V119L0 94Z',s.hill)+line('M0 88L564 106M0 91L564 112',s.wood,2)+
      line('M0 90L564 109',night?s.tips:s.edge,1.4);
    const pole=(x,y,k)=>at(x,y,k,line('M0 0V-77M-10-70H10M-6-75V-70M6-75V-70',s.wood,3)+line('M1 0V-68',s.edge,.84));
    g+=pole(106,93,.61)+pole(212,100,.76)+pole(431,111,1.23)+pole(535,123,1.57)+
      line('M0 26Q59 63 106 50Q153 67 212 47Q323 71 431 25Q480 42 535 13L564 4',s.wood,1.2);
    // 山霞駅と同じ車両。台車がレールに乗る位置を固定。夜は側窓と前照灯を点す。
    let train=timeCovers.localTrain(0,0,1);
    if(night)train+=many(5,i=>path(`M${-30+i*6} ${16-i*2}l4 -1v${6+i*2}h-4Z`,i===1?'#f9aa4b':'#ffe79c'))+
      path('M22 10H30V22H22ZM12 2H40V7H12Z','#ffc16b')+
      many(2,i=>dot(9+i*32,28,16,'url(#beam93)')+dot(9+i*32,28,2,'#ffffe6'))+
      line('M0 1H51M11-3H38',s.tips,2);
    g+=at(293,48,1.29,train);
    if(night){
      g+=path('M0 102Q114 105 256 142L383 165H0ZM564 121Q411 115 280 171H564Z',s.tips)+
        path('M0 108Q143 119 214 146L20 128ZM564 125L351 153 536 150Z','#799bcf',.73)+
        oval(365,115,66,8,'url(#beam93)');
    }else{
      g+=path('M0 99Q126 102 291 158Q457 109 564 116V175H0Z',s.field);
      g+=many(218,()=>{
        const x=r()*564,y=121+Math.sin(x/165)*16+r()*43,k=.31+(y-109)/70;
        const ear=w===8?many(7,i=>dot((i%2?1:-1)*(1+r()*3),i*2-8,1.4+r()*1.6,i<3?'#fffba9':s.tips)):
          w===33?line('M0 0Q3-9 10-9L20-3','#f7bb3d',1)+many(6,i=>oval(9+i*2,-8+i*.89,1.2,2.5,s.tips)):'';
        return at(x,y,k,line('M0 21L0 0',s.wood,.8)+path('M0 19Q-10 6-12-8Q0 3 0 19Q3 1 10-14Q8 8 0 19',r()>.6?s.tips:s.wood,.65)+ear,r()*23-8);
      });
    }
    return g;
  }
  const maple=c=>path('M0 0L-12-4-6-6-13-15-4-11-1-23 3-11 12-16 7-7 13-7Z',c)+line('M0 3L0-18','#ffdda2',.65,.67);
  const blossom=()=>many(5,i=>at(0,0,1,path('M0 0Q-8-6-3-11L0-9 3-11Q8-6 0 0',i%2?'#ffdddf':'#fff4dd'),i*72))+dot(0,0,1.9,'#e08473');
  function grove(w,s){
    const r=seed(802);
    if(w===21){
      return many(8,i=>{
        const c=i%2?'#346f59':'#123e43';
        return at(i*17,151,.74+r()*.67,line('M0 16Q7-68-30-214',c,8)+
          many(6,j=>line(`M${-3-j*j*.75} ${-j*31}l8 -1`,'#bbc982',1.6,.6))+
          many(4,j=>at(-j*j*2,-39*j,1,line('M0 0Q14-27 74-37',c,2)+
            many(11,k=>at(9+k*5,-11-k*2.55,.68+r()*.47,path('M0 0Q21-4 32 17Q13 12 0 0',k%4?c:'#64924b'),r()*97-53)))),i-6);
      });
    }
    let g=path('M8 172Q72 115 99 51L114-10 131-1 107 71 72 165Z',s.wood)+
      line('M79 102Q95 58 135 49L176 8 203-8M119 54L167 57 221 31',s.wood,4);
    for(let i=0;i<11;i++){
      const x=87+i*11,y=i%2?57-(i-5)*5:81-i*8;
      let twig=line('M0 0Q12-28-6-61M4-19L23-43 41-52M4-33L-16-46',s.wood,1.9);
      if(w===45)twig+=line('M0 0Q11-30-6-61M5-21L23-45 39-52',s.tips,1.4);
      else twig+=many(18,()=>{
        const a=r()*50-14,b=-r()*53;
        return at(a,b,.26+r()*.68,w===8?blossom():maple(['#e1431f','#b02621','#ff972e','#ffd15c'][Math.floor(r()*4)]),r()*300);
      });
      if(w===45){
        const joint=x<126?102:Math.min(x,170);
        g+=line(`M${joint} ${x<126?64:55}L${x} ${y}`,s.wood,2.6);
      }
      g+=at(x,y,.72+r()*.38,twig,r()*76-39);
    }
    if(w===45)g+=line('M74 104Q98 57 135 47L178 6M120 51L167 54 211 34',s.tips,3.4);
    return g;
  }
  function bridge(w,s){
    const r=seed(361),night=w===45;
    let g=distance(w,s,true)+path('M0 96H564V170H0Z','url(#river93)')+
      many(124,()=>oval(r()*564,98+r()*70,2+r()*16,.3+r()*.7,s.orb,.38))+
      many(47,()=>oval(169+r()*40,r()*65+104,4+r()*24,.35+r()*.9,s.orb,.53))+
      line('M129 112Q279 206 437 112',s.wood,9,.47)+
      many(13,i=>line(`M${144+i*23} ${121+36*(1-((i-6)/6)**2)}v9`,s.wood,1.7,.33))+
      many(3,i=>line(`M${127+i*3} 118Q282 ${42+i*7} ${437-i*3} 118`,i===1?'#df9563':'#613442',5));
    // 傘を欄干より上に見せる。肩と足元は手すりの向こう。
    g+=at(309,42,1.12,line('M1-4L1 18','#422333',1.45)+dot(-5,8,4.2,'#291f38')+dot(-3.5,9,2.65,'#ffbf88')+path('M-10 10Q-9 0-2 5L-1 8-6 7-6 12Z','#251d35')+
      line('M-7 25L-10 33H-8M-4 25L0 33H2','#23162c',1.95)+path('M-8 12H-3L1 26H-12Z','#31243c')+line('M-5 17L1 15','#25172c',2.4)+line('M-9 12L-3 13M-9 12L-16 15','#ffc167',1.65)+
      path('M-25 2Q0-24 25 2Q16-1 9 4Q0 1-9 4Q-18 0-25 2','#f33126')+
      path('M-23 1Q-10-13 0-10Q-10-7-10 3ZM0-10Q14-10 24 2L10 4Q8-6 0-10','#b31527')+
      line('M-24 1Q0-24 25 2M0-14V-10L-2 2M-11 1Q-9-7 0-10Q7-8 11 2',night?'#fff0da':'#ffb675',1.25));
    g+=many(17,i=>{
      const x=130+i*19,y=115-37*(1-((i-8)/8)**2);
      return line(`M${x} ${y}v-18`,'#69373b',3)+dot(x,y-18,2.3,s.edge);
    })+line('M130 98Q282 22 434 98','#813839',4)+line('M130 96Q282 20 434 96',night?s.tips:'#f6ac66',night?3:1.2)+
      path('M0 76L103 88 193 112 130 128 0 171ZM564 75L472 88 375 109 435 123 564 160Z',s.wood)+
      at(0,0,1,grove(w,s))+'<g transform="translate(564 7) scale(-.93 .93)">'+grove(w,s)+'</g>';
    if(night){
      g+=path('M0 109Q66 92 191 110L125 120 0 153ZM564 102Q492 87 375 108L460 114 564 146Z',s.tips)+
        many(110,()=>dot(564*r(),r()*168,.49+r()*1.6,'#f4faff',.4+r()*.6));
    }else{
      g+=many(w===21?185:80,()=>line(`M${r()*583} ${r()*194-25}l${w===21?-8:-3} ${8+r()*16}`,'#f6fffa',.86,.36))+
        many(26,()=>at(117+r()*332,119+r()*50,.47+r()*.83,line('M-9 0Q0-4 9 0Q0 4-9 0',s.orb,.97,.8)))+
        (w===21?'':many(19,()=>at(130+r()*277,72+r()*91,.29+r()*.43,w===8?oval(0,0,6,3,'#ffbdc5'):maple('#ff9d35'),r()*240)));
    }
    return g;
  }
  // 引き戸と机は送り替えの外。第45回の湯呑みと鉛筆、ヨリの窓影を一枚ずつ。
  function desk(w,s){
    const r=seed(939);
    const frame=many(4,i=>{
      const x=[0,62,501,548][i],d=i===0||i===3?16:11;
      return path(`M${x} 0h${d}v171h-${d}Z`,s.frame)+line(`M${x+2} 0v171M${x+d-1} 0v171`,s.edge,1.55,.9);
    });
    const wood=path('M0 168H564V364H0Z','url(#desk93)')+path('M0 168H564V182H0Z',s.edge)+
      line('M0 183H564M0 188H564',s.frame,4)+line('M0 175H564',s.frame,1,.56)+
      many(85,()=>line(`M${r()*645-128} ${192+r()*180}q80 -3 146 0`,s.edge,.3+r()*1.6,.18))+
      path(w===33?'M84 190H360L200 364H0V272Z':'M72 190H340L522 364H208Z',s.orb,.1);
    const touch=({8:at(423,210,.86,blossom()),21:'',33:at(414,234,1.28,maple('#aa3122'),26),45:''})[w];
    return frame+wood+'<image href="../f-album/assets/54-shade.svg" x="212" y="188" width="360" height="196" opacity=".5"/>'+
      window45.cup+line('M411 348L538 290',s.frame,7,.51)+window45.pencil+touch;
  }
  function svg(index){
    const w=villageSeason.week,s=lights[w];
    return `<svg width="564" height="364" viewBox="0 0 564 364" aria-hidden="true">
      <defs>${definitions(s)}</defs>
      <svg width="564" height="168" overflow="hidden">${[rail,bridge].map((scene,i)=>
        `<g data-pane="${i}" opacity="${i===index?1:0}">${scene(w,s)}</g>`).join('')}</svg>
      ${desk(w,s)}</svg>`;
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board){
    brand88.paint(board,'desk');
    board.dataset.light=villageSeason.week;
    if(board.querySelector('.desk45'))document.querySelector('#question').textContent='窓の外は8秒ごとに二景を巡ります。矢印で一枚送り、そこで停止。光を替えても下書きと残り週はそのまま。保存はこの画面内の見本です。';
  }
  return {svg,setup,paint,names:['田園線','橋と赤い傘'],start:Number(new URLSearchParams(location.search).get('window')==='bridge')};
})();
