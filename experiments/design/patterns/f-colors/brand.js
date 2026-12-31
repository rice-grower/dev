'use strict';
// 第88回。第32回の入力・設立と、第87回の田んぼを同じ一枚に。
window.brand88=(()=>{
  const seasons=villageSeason;
  const tones={
    8: {paper:['#f8c7a9','#fff6de','#fff6df','#edc3a8'],leaves:['#c3b461','#6c8754','#3e6453'],silk:'#755639',ridge:'#926568',trim:'#553238',light:'#ffc0aa'},
    21:{paper:['#cee1d9','#ffffef','#fffeed','#deeddf'],leaves:['#c3db70','#559452','#1a614c'],silk:'#675631',ridge:'#416b67',trim:'#193f3b',light:'#e7ffff'},
    33:{paper:['#e0a56d','#fff2c4','#ffe9bd','#f3bb83'],leaves:['#f9ce74','#bb873e','#6d562c'],silk:'#935122',ridge:'#995037',trim:'#5c3427',light:'#ffb551'},
    45:{paper:['#99accd','#eff4f7','#fffbe7','#e1e6ee'],leaves:['#b7d7d6','#519193','#214d70'],silk:'#51607b',ridge:'#4e6684',trim:'#192f50',light:'#bcdfff'}
  };
  const outline='M222 42L212 11Q230 6 245 12T283 11Q300 6 317 12T351 9L341 43Q362 60 362 90L370 235Q373 252 353 252Q280 260 211 252Q192 253 194 235L202 90Q202 60 222 42Z';
  const grad=(name,colors,x=1,y=0)=>'<linearGradient id="'+name+'" x2="'+x+'" y2="'+y+'">'+
    colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  // 和紙の繊維は絵の中に留める。同じ袋なので、紙を漉いた跡も動かさない。
  function fibers(){
    let n=3288;
    const rand=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
    const d=['','',''];
    for(let i=0;i<1050;i++){
      const x=194+rand()*176,y=9+rand()*247;
      const w=rand()*7-3.5,h=rand()*5-1;
      d[i%3]+='M'+x.toFixed(1)+' '+y.toFixed(1)+'q'+(w*.4).toFixed(1)+' '+(h*.7).toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1);
    }
    return d.map((part,i)=>'<path d="'+part+'" stroke="'+['#ffffff','#916445','#ffffeb'][i]+'" stroke-width="'+[.72,.48,.45][i]+'" opacity="'+[.53,.26,.74][i]+'" fill="none"/>').join('');
  }
  const threads=fibers();
  // 袋の下端の絵は、窓から見た稜線を小さく刷ったもの。八文字の印の下は空ける。
  const woodcut=`<g fill="var(--ridge88)">
    <path opacity=".32" d="M213 228L233 218L244 211L255 217L263 212L277 222L293 225L309 214L313 217L328 209L353 226V242H213Z"/>
    <path opacity=".54" d="M213 217L233 224L251 219L278 229L294 222L309 225L337 215L354 211V239H213Z"/>
    <path opacity=".68" d="M212 225Q238 215 267 229T352 219V238Q315 242 282 237T212 237Z"/>
    <path fill="var(--slip88)" d="M219 230Q251 224 273 232T348 227Q301 242 273 234T219 230M218 235Q241 231 279 237T347 234Q309 245 278 239T218 235"/>
    <path d="M306 227v-4h-3l6-5h8l6 5h-3v4Z"/>
    <path fill="var(--slip88)" d="M309 223h3v3h-3z"/>
  </g>`;
  const cache=new Map();
  function bag(){
    const week=seasons.week;
    if(!cache.has(week)){
      const s=tones[week];
      const art=`<svg class="paper88" viewBox="0 0 564 272" aria-hidden="true" stroke-linejoin="round">
        <defs>
          <clipPath id="paper88"><path d="${outline}"/></clipPath>
          ${grad('wash88',s.paper,1,.16)}
          ${grad('fold88',['#6941224d','#ffefc700','#fff7d100','#64391433'])}
          ${grad('glint88',[s.light+'96',s.light+'00'],1,week===45?-.36:.45)}
        </defs>
        <ellipse cx="281" cy="256" rx="106" ry="8" fill="#101524" opacity=".36"/>
        <path d="${outline}" fill="url(#wash88)" stroke="${s.silk}" stroke-width="1.4"/>
        <g clip-path="url(#paper88)">
          <path d="M218 58L209 229L222 241L228 225L221 207L223 84ZM354 69L342 85L344 224L337 237L358 247L365 235Z" fill="${s.silk}" opacity=".17"/>
          <path d="M219 48Q280 59 346 47L335 59L239 61Z" fill="${s.silk}" opacity=".13"/>
          <path d="M213 66H352V240H213Z" fill="url(#fold88)" opacity=".48"/>
          ${woodcut}${threads}
        </g>
        <image href="../f-album/assets/45-bag.svg" x="187" y="2" width="190" height="266" opacity=".86"/>
        <path d="${outline}" fill="url(#glint88)" opacity=".46"/>
      </svg>`;
      cache.set(week,art);
    }
    return cache.get(week);
  }
  function sack(seal){
    return '<div class="sack">'+inscription87.landscape()+bag()+'<span class="bagName">山霞</span>'+seal+'</div>';
  }
  function setup(draw){
    seasons.setup(draw);
    document.querySelector('#defs').insertAdjacentHTML('beforeend',
      grad('leaf88',['var(--shine88)','var(--mid88)','var(--edge88)'],.52,1)+
      grad('stem88',['var(--stem)','var(--shine88)','var(--mid88)'],.88,.24)+
      grad('grain88',['var(--husk)','var(--gold)','var(--grain)','var(--gold)'],.9,.18));
  }
  function paint(board,state){
    seasons.paint(board);
    board.dataset.state=state;
    const s=tones[seasons.week];
    const style=document.body.style;
    ['shine','mid','edge'].forEach((key,i)=>style.setProperty('--'+key+'88',s.leaves[i]));
    style.setProperty('--slip88',s.paper[1]);
    style.setProperty('--trim88',s.trim);
    style.setProperty('--ridge88',s.ridge);
  }
  return {sack,paint,setup};
})();
