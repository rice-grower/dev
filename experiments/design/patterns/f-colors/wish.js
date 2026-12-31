'use strict';
// 第90回。第42回の六軸と第56回Dの水鏡。星や景色の座標を季節で動かさない。
window.moonStudy=(()=>{
  const seasons=villageSeason;
  const rgen=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const ell=(x,y,rx,ry,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+o+'"/>';
  const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>';
  const line=(d,c,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>';
  const group=(t,a)=>'<g transform="'+t+'">'+a+'</g>';
  const grad=(name,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return '<'+tag+' id="'+name+'" '+(radial?'':'x2="0" y2="1"')+'>'+colors.map((c,i)=>
      '<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>';
  };
  const tones={
    8:{sky:['#455178','#959aca','#fbada2','#ffddac','#f7c2a3'],water:['#f1b7a4','#b38ca2','#524a75'],glow:'#fff4d0',tint:'#ba7393',bank:'#3f4253',stem:'#618257',tip:'#b3d273',filter:'saturate(.64) hue-rotate(23deg)'},
    21:{sky:['#093967','#087bbc','#3dbce8','#abe8f2','#fff8de'],water:['#74c6d1','#378eb1','#135073'],glow:'#f1ffff',tint:'#1b85ab',bank:'#103e48',stem:'#278153',tip:'#abd855',filter:'hue-rotate(38deg) saturate(1.25)'},
    33:{sky:['#281e44','#75405a','#dc5b47','#ff9b3e','#fff09d'],water:['#ffbc61','#d56a3c','#6a364c'],glow:'#fff1aa',tint:'#d74924',bank:'#482138',stem:'#a75221',tip:'#ffe384',filter:'saturate(1.26) sepia(.3)'},
    45:{sky:['#030a21','#0b1b49','#1c396f','#445e92','#b9ccec'],water:['#7097cb','#344e85','#112454'],glow:'#fff8da',tint:'#133670',bank:'#101c39',stem:'#273555',tip:'#c1ddf6',filter:'saturate(.1) brightness(.83)'}
  };
  const cache=new Map();
  // 背景の星は、夜になって初めて見えるものもある。願いの◆とは大きさ、形を分ける。
  function skyDetail(w,s){
    const r=rgen(903),night=w===45;
    let a=path('M0 0H564V268H0Z','url(#sky90)');
    if(night)a+=series(280,i=>{
      const x=r()*564,y=r()*202;
      if(Math.hypot(x-188,y-148)<46)return '';
      const z=.25+r()*.75;
      return ell(x,y,z,z,s.glow,.3+r()*.7)+(i%25?'':line('M'+x+' '+(y-2.1)+'v4.2m-1.6 -2.1h3.2',s.glow,.85,.67));
    });
    if(w===21){
      for(const [x,y,k] of [[-6,161,1.19],[84,170,.64],[315,175,.49],[465,153,.81],[552,139,1.24]])
        a+=group('translate('+x+' '+y+')scale('+k+')',
          path('M-114 1Q-110 -33 -68 -30Q-67 -55 -46 -54C-42 -91 13 -116 29 -67Q62 -67 65 -35Q91 -42 113 -2Z','url(#cloud90)')+
          path('M-77 -1Q-76 -32 -39 -28Q-16 -68 13 -40Q45 -53 55 -27Q64 -21 79 -2Z','url(#cloud90)',.65));
    }
    a+=ell(188,148,131,131,'url(#luna90)',night?.69:.85)+ell(188,148,44,44,'url(#disc90)',night?.92:w===21?.34:.89);
    if(night)a+=path('M153 125q7-12 29-16l9 6-12 6 5 5-9 3-8-4-8 7-1 11-10-3zM221 124l7 16-3 7-5-4-6-14-6-5zM159 153l9 7 10 1 3 10-11-3z','#bd9566',.18);
    a+=path('M0 118Q52 113 95 117L195 119L129 122L167 123H0ZM188 164Q250 157 314 164L255 165 284 169 169 167 211 165Z',s.glow,night?.22:.49);
    if(!night)a+=series(26,()=>ell(r()*564,92+r()*98,6+r()*92,.25+r()*1.52,s.glow,.06+r()*.23));
    if(w===33)a+=series(5,i=>group('translate('+(310+i*25)+' '+(70+Math.abs(i-3)*9+r()*8)+')scale('+(.5+r()*.63)+')',line('M-8 -4Q-3 -4 0 0Q4 -5 8 -4',s.bank,1.4)));
    return a;
  }
  function terrace(w,s){
    // 第50回Dの里を同じ画角に固定。空と水面の間で家の灯りが見えるところだけ残す。
    const night=w===45;
    let a='<g mask="url(#hills90)"><image href="../f-title/art/D.jpg" x="0" y="56" width="564" height="376" style="filter:'+s.filter+'"/>'+
      path('M0 90H564V268H0Z',s.tint,night?.71:w===21?.19:.27)+'</g>';
    if(night)a+=path('M385 230L398 220H429L444 230H412L399 222ZM439 219L453 209H472L486 219H462L453 211ZM475 229L491 219H511L527 229H498L490 222Z','#c8daf6',.64);
    if(night||w===33)a+=ell(412,242,29,19,'url(#room90)')+
      series(3,i=>path('M'+(404+5*i)+' 240h3v4h-3Z','#ffdc88'));
    const r=rgen(901);
    a+=path('M0 222Q76 236 137 252Q197 236 252 246Q354 255 451 249Q495 253 564 236V268H0Z',s.bank,.38);
    a+=series(86,i=>{
      const x=i*3.1,y=249-23*((x-184)/184)**2+r()*4;
      return group('translate('+x+' '+y+')scale('+(.18+r()*.51)+')',
        path('M-7 7L-10 1H-6L-8 -5H-5L-6 -11L0 -24L5 -13H3L8 -4H5L10 5Z',s.bank,.71));
    });
    a+=path('M0 236Q45 228 130 251T306 253Q328 253 357 267H0Z',s.bank,.67);
    if(w===8)a+=series(18,()=>ell(r()*352,202+r()*40,24+r()*110,.36+r()*1.44,s.glow,.28));
    if(night)a+=line('M0 236Q45 228 130 251T306 253Q328 253 357 267','#a3bcdc',1.5,.8);
    if(w===21||w===33)a+=series(140,()=>ell(262+r()*300,250+r()*9,1+r()*4,.37+r()*.63,s.tip,.61));
    return a;
  }
  function banks(w,s){
    const r=rgen(904);
    const bank='M0 258Q94 253 175 260T382 258Q458 250 564 253';
    let a=path(bank+'V312H0Z',s.bank)+path('M0 263Q94 258 175 264T382 262Q458 255 564 257V312H0Z','url(#water90)');
    if(w===45)a+=line(bank,'#e5f3ff',3.5);
    a+=series(155,()=>ell(r()*564,266+r()*44,1+r()*28,.2+r()*.5,s.glow,r()*.41))+
      '<image href="../f-album/assets/48-reflection.svg" x="126" y="258" width="124" height="48" opacity=".85"/>'+
      line('M0 285L118 260M459 256L564 281M0 304Q131 299 160 310M436 308L564 292',s.bank,2.3);
    for(const flip of [false,true]){
      const shoots=series(39,i=>{
        const x=r()*149,z=r(),h=(1-x/165)*(12+z*42);
        if(w===45)return line('M'+x+' 310q-1 -8 '+(z*23-12)+' -'+h*.6,s.stem,1.65);
        if(w===33&&i%3===0)return group('translate('+x+' '+(302-h)+')scale('+(.4+z*.6)+')',
          line('M-4 84Q-10 -14 9 2Q20 7 23 31',s.tip,1.5)+series(8,j=>ell(9+1.94*j,4+j*1.4+j*j*.34,1.92,3.7,s.tip))+
          series(7,j=>ell(8+1.62*j,10+j*1.25+j*j*.35,1.73,3.48,'#e59233')));
        return group('translate('+x+' 313)scale('+(h/(w===8?108:61))+')rotate('+(z*38-20)+')',
          path('M0 0Q-2 -38 -27 -49Q-12 -36 -6 0M0 0Q12 -52 38 -56Q13 -37 6 0M0 0Q3 -55 -5 -78Q8 -60 4 0',i%2?s.stem:s.tip)+line('M-1 0Q6 -43 -5 -78',s.glow,1,.45));
      });
      a+=group(flip?'translate(564 0)scale(-1 1)':'translate(0 0)',
        path('M0 286Q101 300 150 311H0Z',w===45?'#cedff7':s.bank)+shoots);
    }
    return a+path('M0 308H564V352H0Z',s.bank)+path('M0 0H564V44H0Z','url(#shade90)');
  }
  function backdrop(w){
    if(cache.has(w))return cache.get(w);
    const s=tones[w];
    const defs=grad('sky90',s.sky)+grad('water90',s.water)+grad('luna90',[s.glow+'ed',s.glow+'6a',s.glow+'00'],true)+
      grad('disc90',['#fffdea',s.glow])+grad('cloud90',['#fffefa','#d3f9ff18'])+grad('room90',['#ffc875b3','#ffac4100'],true)+
      grad('shade90',['#0a163e83','#0b163800'])+'<linearGradient id="veil90" gradientUnits="userSpaceOnUse" x1="0" y1="181" x2="13" y2="260">'+
      '<stop stop-color="#000"/><stop offset=".52" stop-color="#888"/><stop offset="1" stop-color="#fff"/></linearGradient>'+
      '<mask id="hills90" maskUnits="userSpaceOnUse"><path d="M0 0H564V266H0Z" fill="url(#veil90)"/></mask>';
    const scene='<svg class="view90" viewBox="0 0 564 352" aria-hidden="true"><defs>'+defs+'</defs>'+
      skyDetail(w,s)+terrace(w,s)+banks(w,s)+'</svg>';
    cache.set(w,scene);
    return scene;
  }
  function sky(){
    return '<defs>'+grad('halo42',['#fffeda','#ffca5ba6','#ffd24900'],true)+
      grad('ray90',['#fff8aa','#ffd572a1','#ffe59b39','#fff0a9af'])+
      grad('pool90',['#fffbd2e6','#ffb02291','#ffbf1900'],true)+'</defs>';
  }
  function guide(k,x,y){
    if(y==null)return '';
    const r=rgen(x);
    return '<g class="ray90" transform="translate('+x+' 0)">'+
      path('M0 '+y+'L-7 292H7Z','url(#ray90)',.81)+
      line('M0 '+y+'V291','#fff4a1',1.45,.89)+ell(0,292,34,15,'url(#pool90)')+
      series(13,i=>ell((r()-.5)*(2+i),284+i*1.58,2+r()*(i*1.6+3),.48+r()*.7,i%3?'#fff6b3':'#ffcd4d',.95-i*.032))+
      series(9,()=>ell(r()*51-25,285+r()*20,.9,.9,'#fff9c3'))+'</g>';
  }
  // ● と □ の位置は分けない。◆が重なったら、同じ中心のまま外側に二親の縁を残す。
  function parents(a,b,actual,wish){
    const equal=p=>wish&&wish[1]===p[1];
    const dot=p=>'<circle class="parent90" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(equal(p)?11:5)+'" fill="#83e6ef" stroke="#133952" stroke-width="1.7"/>';
    if(actual)return dot(actual);
    const d=equal(b)?13.5:6.7;
    return dot(a)+group('translate('+b.join(' ')+')',
      '<rect x="-'+d+'" y="-'+d+'" width="'+2*d+'" height="'+2*d+'" stroke="#192d42" stroke-width="3.7" fill="none"/>'+
      '<rect x="-'+d+'" y="-'+d+'" width="'+2*d+'" height="'+2*d+'" stroke="#fff9e3" stroke-width="1.75" fill="none"/>');
  }
  function accent(k,x,y,active){
    if(y==null)return '';
    const flare='M0 -24L1.3 -9H-1.3ZM24 0L9 1.3V-1.3ZM0 24L-1.3 9H1.3ZM-24 0L-9 -1.3V1.3Z';
    return '<g class="wish90" transform="translate('+x+' '+y+')">'+
      (active?path(flare,'#fff9bd')+group('rotate(45)scale(.58)',path(flare,'#ffea8e')):'')+
      path('M0 -10L10 0 0 10 -10 0Z','#603511')+
      path('M0 -8L8 0 0 8 -8 0Z','#ffd054')+path('M0 -5L5 0 0 5 -5 0Z','#ffffe2')+'</g>';
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board,{reading}){
    brand88.paint(board,reading?'read':'edit');
    board.querySelector('.macbar').lastChild.textContent=reading?'収穫の秋':'春の配合';
    const w=seasons.week,light=w===8||w===21;
    const style=document.body.style;
    style.setProperty('--ruling',light?'#52685b0e':'#ffe0a60a');
    style.setProperty('--rails',light?'#18325580':'#ffeec58f');
    style.setProperty('--axis90',light?'#283550':'#fff2bf');
    style.setProperty('--parent90',w===45?'#97e2ff':w===33?'var(--ink)':'#16556a');
    // 背景はドラッグ中に作り直さない。
    if(board.dataset.panel==='D')board.querySelector('.plate42').insertAdjacentHTML('beforebegin',backdrop(w));
    document.querySelector('#question').textContent=reading?
      '実績は比較用の固定値。下書きに戻っても願いは残ります。':
      '好きな軸だけに◆を置けます。目盛りを押すか、下の欄に数値を入力。光を替えても願いは残ります。';
  }
  function sync(draft,sets){
    for(const b of document.querySelectorAll('[data-set]')){
      const preset=sets[b.dataset.set];
      b.setAttribute('aria-pressed',draft.every((v,i)=>v===(preset[i]??null)));
    }
  }
  return {titles:{D:'水鏡の一番星'},cover:'D',initial:'empty',sets:{near:[,,65]},setup,paint,sync,sky,guide,parents,accent};
})();
