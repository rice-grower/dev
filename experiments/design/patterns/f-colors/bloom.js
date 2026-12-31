'use strict';
// 第89回。光は手帳、開花は確立の記録から。枝の座標はヨリの原画のまま使う。
window.bloom89=(()=>{
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>';
  const line=(d,c,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>';
  const oval=(x,y,w,h,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" opacity="'+o+'"/>';
  const g=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
  const grad=(id,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return '<'+tag+' id="'+id+'" '+(radial?'':'x2="0" y2="1"')+'>'+colors.map((c,i)=>
      '<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>';
  };
  const tones={
    8:{sky:['#8da2c9','#f2c5ca','#ffd1a8','#fff3cd'],rim:'#fff2d6',far:'#aa8399',near:'#725b7c',wood:'#594659',field:['#ffe8ba','#ebb3a5','#838cab'],grass:['#769254','#b6c452'],ink:'#3e4955',veil:'#ffecd8'},
    21:{sky:['#07679e','#49b8e6','#99e1f2','#ffffda'],rim:'#f5fffb',far:'#6193ad',near:'#336d76',wood:'#154e53',field:['#bfd95e','#52984b','#126956'],grass:['#99ca3c','#37905b'],ink:'#0f4850',veil:'#b4ebfc'},
    33:{sky:['#36234b','#9b4152','#f67b45','#ffd77c'],rim:'#fff2af',far:'#9e5457',near:'#6d3948',wood:'#472337',field:['#ffcd5c','#dc8129','#793122'],grass:['#ffd468','#cc6829'],ink:'#502331',veil:'#411932'},
    45:{sky:['#020a23','#13285a','#3b5488','#aec4d6'],rim:'#fff7d3',far:'#556b94',near:'#2b446f',wood:'#142649',field:['#e6f2ff','#96b4da','#4b679e'],grass:['#597696','#253357'],ink:'#121d38',veil:'#0b193b'}
  };
  function sky(w,s){
    const r=random(891),night=w===45;
    let a=path('M0 0H564V215H0Z','url(#sky89)');
    if(night)a+=repeat(194,i=>{
      const x=r()*564,y=r()*183,z=r();
      if(Math.hypot(x-133,y-67)<49)return '';
      return i%17?oval(x,y,.25+z*.62,.25+z*.62,s.rim,.25+r()*.75):
        g('translate('+x+' '+y+')',path('M-3 0L-.6 -.5L0 -4L.6 -.5L3 0L.5 .5L0 4L-.5 .5Z',s.rim,.88));
    });
    if(w===21)a+=repeat(4,i=>g('translate('+[21,208,392,559][i]+' '+[115,128,150,106][i]+')scale('+[1,.55,.81,1.2][i]+')',
      path('M-92 4Q-104 -30 -65 -35Q-58 -64 -40 -58C-39 -105 24 -108 30 -69Q57 -67 56 -43Q76 -44 78 -18L124 3Z','url(#cloud89)')+
      path('M-76 -2Q-75 -26 -42 -19Q-26 -58 16 -38Q37 -52 48 -24Q78 -21 83 -3Z','url(#cloud89)')));
    a+=oval(133,67,156,156,'url(#halo89)')+oval(133,67,48,48,'url(#disc89)',night?1:w===21?.43:.87);
    if(night)a+=path('M95 44q8-13 29-19l12 5-10 6 4 7-9 4-9-3-7 7-1 10-10-3zM168 43l9 14-3 8-6-3-4-12-7-4zM102 74l8 6 10 2 3 9-11-3zM136 103l15-11 8 3-12 7z','#ba986d',.15);
    a+=path('M0 56Q23 52 51 54L106 55L58 58L87 59H0ZM140 89Q200 86 270 92L221 93L244 95L122 93L181 91Z',s.rim,night?.37:.66);
    if(!night)a+=repeat(19,()=>oval(r()*564,38+r()*98,r()*56+12,r()*.98+.25,s.rim,.21+r()*.35));
    if(w===33)a+=repeat(4,i=>g('translate('+(297+22*i)+' '+[71,56,45,50][i]+')scale('+(.5+r()*.56)+')',
      line('M-9 -4Q-3 -4 0 0Q4 -5 9 -5',s.ink,1.6)));
    return a;
  }
  function valley(w,s){
    const r=random(892),snow=w===45;
    const far='M0 165L47 141L86 169L137 173L177 153L188 154L229 129L242 137L268 123L288 137L304 136L353 170L406 163L493 120L509 125L535 104L564 128';
    const near='M0 152L39 162L53 160L124 189L172 175L203 182L251 165L274 173L324 149L344 157L360 156L403 181L448 171L486 159L502 163L564 132';
    let a=path(far+'V211H0Z',s.far)+path('M229 129l-24 16 18-9 4 4 4-6 11 3zM268 123l-22 13 15-4 9 4-2-7 19 8zM535 104l-26 21 22-11 5 4 2-7 21 13z','#fff5e2',snow?.91:.26)+
      path(near+'V209H0Z',s.near)+(snow?line(near,'#bddef8',1.55):'')+
      path('M0 143H564V208H0Z','url(#fog89)',w===8?.68:.33);
    a+=repeat(170,i=>{
      const x=i*3.4,y=206-24*((x-268)/282)**2+Math.sin(x/36)*4;
      return g('translate('+x+' '+y+')scale('+(.22+r()*.65)+')',path('M0 5h-9l5-11h-3l5-10h-2l4-11 5 12h-2l5 10h-3l5 10Z',s.wood));
    });
    a+=path('M0 175Q91 210 194 201T380 197Q491 196 564 180V232H0Z',s.wood)+
      path('M0 222Q216 197 564 214V301H0Z','url(#field89)');
    // 水田の畦は同じ家へ。窓の灯りも、名前を変えた後まで残す。
    for(const [x,y] of [[-170,280],[25,300],[297,300],[540,300],[744,282]])
      a+=line('M308 208L'+x+' '+y,s.wood,1.5,.46);
    for(const y of [220,230,247,277])
      a+=line('M0 '+(y+8)+'Q192 '+(y-6)+' 564 '+y,s.wood,(y-202)/20,.65)+
        line('M0 '+(y+7)+'Q192 '+(y-7)+' 564 '+(y-1),snow?'#f4ffff':s.rim,.85,.7);
    a+=repeat(w===8?200:590,i=>{
      const y=214+r()*87,x=r()*564;
      if(snow||w===8)return oval(x,y,r()*18,.21+r()*.54,snow?'#fff':s.rim,.16+r()*.6);
      return line('M'+x+' '+y+'l2 -5',i%4?s.grass[0]:s.rim,.81,r()*.53);
    });
    a+=g('translate(143 0)',path('M130 215V192H207V215L176 218Z',s.ink)+path('M120 195L141 177H192L218 195H163L144 181L128 195Z',s.ink)+
      path('M117 195Q132 187 140 176L191 175Q202 188 220 194L164 195L143 180Z',snow?'#dfedfc':s.near)+
      line('M118 195L142 177L165 194H218',snow?'white':s.rim,1.3,.81)+
      repeat(4,i=>path('M'+[136,144,152,193][i]+' 199h6v9h-6Z',snow||w===33?'#ffcf73':s.rim))+
      oval(147,204,33,24,'url(#lamp89)',snow?.81:.25));
    return a;
  }
  function edge(w,s){
    const r=random(893);
    return [0,1].map(side=>g(side?'translate(564 0)scale(-1 1)':'translate(0 0)',
      path('M0 238Q54 242 157 307H0Z',w===45?'#d5e3f5':s.wood)+
      repeat(22,i=>{
        const x=r()*128,y=303-.21*(125-x)*r();
        if(w===33){
          const stem=s.grass[i%2];
          return g('translate('+x+' '+(y-72+x*.32+r()*19)+')scale('+(.52+r()*.6)+')',
            line('M-8 128Q-20 -29 16 4Q39 22 44 51',stem,1.7)+
            path('M-12 99Q-2 63 32 45Q0 58 -12 79Q-18 36 -32 24Q-18 60 -18 108',s.ink)+
            repeat(9,j=>g('translate('+(12+3.6*j)+' '+(2+j*1.4+j*j*.49)+')rotate('+(j*4-35)+')',
              repeat(3,k=>oval(k%2?2:-1,5*k,1.85,4.15,k===0?'#ffe89e':stem)))));
        }
        if(w===45)return g('translate('+x+' '+y+')rotate('+(r()*44-20)+')',
          line('M0 8Q-9 -40 -18 -38M-3 -10l13 -10M0 5l8 -35',s.grass[i%2],1.35)+
          line('M-19 -39q4 -2 9 4M6 -30h4','#fffbf5',1.8));
        return g('translate('+x+' '+y+')scale('+((w===8?.28:.68)+r()*.46)+')rotate('+(r()*29-14)+')',
          path('M0 4Q4 -53 -11 -78Q0 -50 -4 -18Q-5 -39 -28 -49Q-11 -36 -4 5',s.grass[i%2])+
          path('M-3 5Q1 -56 35 -64Q8 -44 2 5',i%3?s.grass[0]:s.wood)+line('M-1 0Q6 -49 35 -64',s.rim,.7,.77));
      }))).join('');
  }
  function blossom(){
    const petal='M0 3C-4 -2 -15 -11 -8 -20Q-5 -25 -1 -22L1 -20Q6 -26 10 -18C14 -9 6 -2 0 3Z';
    return '<g class="flower89" transform="translate(219 20)rotate(8)">'+
      oval(0,0,43,43,'url(#bloom89)')+
      repeat(5,i=>g('rotate('+[0,71,143,216,285][i]+')scale(1 '+[1,.96,1.06,.92,.99][i]+')',
        path(petal,'url(#petal89)')+line(petal,'#a6575d',.52,.72)+
        line('M0 -3Q-6 -8 -6 -16M1 -2Q6 -9 5 -18M0 -5L0 -16','#cc8181',.44,.65)+
        line('M-8 -19Q-5 -25 -1 -22M2 -21Q7 -24 9 -18','#fff',1.24)))+
      oval(0,0,4.4,4,'#aa492b')+
      repeat(16,i=>g('rotate('+22.5*i+')',line('M0 0L0 -'+(7+i%4),'#f5c560',.78)+
        oval(0,-7-i%4,.98,1.21,'#a64e1f')+oval(.21,-7.42-i%4,.8,.85,'#ffdf6d')))+oval(0,0,2,2,'#fff2a3')+'</g>';
  }
  function branch(w,born){
    const twig='<image href="../f-album/assets/46-twig.svg" width="236" height="160"/>';
    let weather='';
    if(w===8)weather=[[66,107],[117,69],[166,91],[199,111],[45,137]].map(([x,y])=>
      g('translate('+x+' '+y+')',path('M0 0Q-7 9 0 10Q7 9 0 0','url(#dew89)')+oval(-1,6,1,1.4,'white'))).join('');
    if(w===21||w===33){
      const forms=w===21?[[68,78,140],[69,69,-45],[115,51,-97],[115,56,-55],[151,93,139],[175,91,55],[147,50,-18],[89,109,146]]:
        [[70,76,-52],[114,61,-102],[148,96,143],[183,87,68]];
      weather=forms.map(([x,y,a],i)=>g('translate('+x+' '+y+')rotate('+a+')scale('+(i%2?.81:1)+')',
        path('M0 0Q-17 -16 -3 -37Q13 -27 0 0','url(#vein89)')+
        line('M0 0Q-5 -21 -3 -36M-2 -10L-8 -19M-3 -16L3 -24','#fff5a0',.82,.69))).join('');
    }
    if(w===45)weather=path('M1 138Q29 123 33 130Q46 122 55 126L72 112Q71 132 1 141ZM88 95Q109 66 137 55Q151 45 161 50Q107 72 88 95ZM82 109Q102 96 129 99Q150 94 175 89Q162 101 122 102ZM180 41Q198 25 212 25L179 44Z','#edf9ff')+
      line('M65 42Q86 75 71 104M106 21Q119 46 114 62','#e3f6ff',1.7);
    return g('translate(-11 51)scale(1.26)',twig+g('translate(1 6)scale(.99 .97)',weather+(born?blossom():'')));
  }
  const cache=new Map();
  function backdrop(w){
    if(cache.has(w))return cache.get(w);
    const s=tones[w],r=random(894);
    const defs=grad('sky89',s.sky)+grad('field89',s.field)+grad('disc89',['#fffef2',s.rim])+
      grad('halo89',[s.rim+'de',s.rim+'64',s.rim+'00'],true)+grad('cloud89',['#ffffff','#cbf6ff25'])+
      grad('fog89',[s.rim+'00',s.rim])+grad('lamp89',['#ffcf72db','#ffa93a00'],true)+
      grad('petal89',['#fffdf6','#fff8e9','#ffe2de','#ef979b'])+grad('bloom89',['#fff8beed','#ffffe600'],true)+
      grad('vein89',w===21?['#dbe751','#67a338','#135538']:['#ffc85d','#c3431f','#703021'])+
      grad('dew89',['#ffffed','#708ea7','#fbffff']);
    let a='<defs>'+defs+'</defs>'+sky(w,s)+valley(w,s)+edge(w,s);
    if(w===45)a+=repeat(82,()=>oval(r()*564,111+r()*188,1,1,'#fff',.3+r()*.69));
    if(w===21)a+=repeat(28,()=>oval(r()*193,103+r()*122,1+r()*4,1+r()*4,'#fbff9b',.12+r()*.41));
    a+='<linearGradient id="page89"><stop stop-color="'+s.veil+'" stop-opacity="0"/><stop offset=".64" stop-color="'+s.veil+'" stop-opacity=".82"/></linearGradient>'+
      path('M329 0H564V300H329Z','url(#page89)');
    cache.set(w,a);
    return a;
  }
  function picture(note,title,born){
    const w=villageSeason.week;
    return '<div class="night '+(w<33?'day':'dusk')+'"><svg viewBox="0 0 564 300" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+
      backdrop(w)+branch(w,born)+'</svg><div class="verse '+(born?'born':'')+(Array.from(title).length>5?' long':'')+'"><span>'+note+'</span><strong>'+title+'</strong></div></div>';
  }
  function paint(board,stage){
    brand88.paint(board,stage);
    document.querySelector('#question').textContent='光だけを切り替えて、同じ一作を見比べます。［獲得］から［確立後］までの場面ボタンで入力と記録をリセットします。保存はしません。';
  }
  return {setup:brand88.setup,paint,picture};
})();
