'use strict';
// 画面の稲と同じ籾を、系譜の節と25シーズンの目盛りに使う。
const rightArt=(()=>{
  document.querySelector('#defs').innerHTML=hull+
    '<clipPath id="sliver"><path d="M-6 -122Q100 -42 16 103Q60 -40 -6 -122Z"/></clipPath>'+
    '<g id="plant">'+panicle({layered:true,nextHull:()=>'hull'})+'</g>'+
    '<g id="grain33">'+seed(.13)+'</g>'+
    '<g id="mini33">'+panicle({layered:true,nextHull:()=>'hull'}).replaceAll('stroke="#222"','stroke="#555"')+'</g>';
  const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
  const label=(x,y,s,size=14,color='#ddd')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle">${s}</text>`;
  function ruler(current){
    const at=n=>40+4.84*n;
    return svg(564,136,`
      <path d="M40 68H524" stroke="#aaa"/>
      <path d="${series(51,i=>'M'+at(i*2)+' 68v'+(i%5?6:12))}" stroke="#aaa"/>
      ${series(6,i=>label(at(i*20),102,i*20,13))}
      <path d="M${at(current)} 48V32H${at(75)}V48" stroke="#aaa" fill="none" stroke-dasharray="3 3"/>
      <path d="M${at(current)} 68H${at(75)}" stroke="#eee" stroke-width="4"/>
      <circle cx="${at(current)}" cy="68" r="8" stroke="#222" stroke-width="2" fill="white"/>
      <path d="M${at(75)} 58l10 10 -10 10 -10 -10z" fill="#222" stroke="white" stroke-width="2"/>
      ${label(at(current),22,'この一作　'+current,15,'#fff')}${label(at(75),22,'山霞　75',15)}
      ${label(282,129,'甘み　／　収穫値と品種標準',13)}`);
  }
  function lineage(values){
    // 左から右へ五代、右端で折り返して十代目へ。数値は年でなく収穫の順。
    return svg(564,244,`
      <path d="M66 60H498C560 60 560 184 498 184H66" stroke="#777" stroke-width="1.4" fill="none"/>
      ${series(8,i=>`<path d="M-4 -4L2 0 -4 4" stroke="#444" stroke-width="1.5" fill="none" transform="translate(${120+108*(i%4)} ${i<4?60:184}) rotate(${i<4?0:180})"/>`)}
      ${values.slice(0,10).map((n,i)=>{
        const x=66+108*(i<5?i:9-i),y=i<5?60:184;
        return `<g transform="translate(${x} ${y})">
        <circle r="26" fill="${i===9?'#202020':'#fafaf8'}" stroke="#777"/>
        <use href="#grain33"/>
        ${label(0,-33,'第'+(i+1)+'世代',13,'#555')}
        ${label(0,48,n,17,'#222')}</g>`;
      }).join('')}
      <path d="M538 118l5 6 4 -7" stroke="#444" fill="none"/>`);
  }
  function dial(weeks){
    const passed=weeks/12;
    return svg(264,264,`
      <circle cx="132" cy="132" r="91" fill="none" stroke="#666" stroke-dasharray="2 5"/>
      ${series(25,i=>`<g transform="rotate(${(i+.5)*14.4} 132 132)" opacity="${i < passed ? .22 : 1}">
      <use href="#hull" transform="translate(132 7) scale(.78)"/><path d="M132 40v6" stroke="#aaa"/></g>`)}
      <path transform="rotate(${passed*14.4} 132 132)" d="M125 43h14l-7 10Z" fill="white"/>
      ${label(132,101,weeks===300?'行使期限':'期限まで',14)}
      ${label(132,158,weeks===300?'今週末':25-passed,weeks===300?34:60,'#fff')}
      ${label(132,186,weeks===300?'行使できます':'シーズン',14)}`);
  }
  function axis(){
    return svg(564,110,`
      <path d="M32 52H532M32 47V24M112 58V80M532 47V24" fill="none" stroke="#ccc"/>
      <path d="${series(26,i=>'M'+(32+i*20)+' 48v8')}" stroke="#888"/>
      <circle cx="32" cy="52" r="6" fill="white"/>
      <circle cx="112" cy="52" r="6" stroke="white" fill="#222" stroke-width="2"/>
      <path d="M532 44l8 8 -8 8 -8 -8Z" fill="white"/>
      ${label(42,18,'獲得',14)}${label(112,100,'次の秋　48週後',14)}${label(488,18,'期限　300週後',14)}`);
  }
  // 山と水田、同じ家の明かり。最終週は刈り跡を残す。
  function night(winter=false){
    const ridge=(base,amp,f,shade)=>{
      let d='M0 300';
      for(let x=0;x<=564;x+=3){
        const y=base+amp*(.48*Math.sin(x/68+f)+.37*Math.cos(x/26+f)+.15*Math.sin(x/10+f))+(x*17%5);
        d+='L'+x+' '+y.toFixed(1);
      }
      return '<path d="'+d+'V300Z" fill="'+shade+'"/>';
    };
    return svg(564,300,`
      <rect width="564" height="300" fill="#242424"/>
      ${series(125,i=>`<circle cx="${(i*137+49)%564}" cy="${(i*i*17+i*31)%182}" r="${i%11 ? .65 : 1.3}" fill="#bcbcbc"/>`)}
      <circle cx="140" cy="88" r="53" fill="#f4f3ee"/>
      <path d="M42 104h158m-24 4h63M68 65h60M10 71h75M163 89h93m-16 4h46" stroke="#999" fill="none"/>
      ${ridge(168,52,2,'#777')}${ridge(190,43,5,'#555')}${ridge(201,26,1,'#393939')}
      <path d="M0 218Q144 242 564 205V300H0Z" fill="#181818"/>
      ${series(10,i=>`<path d="M-8 ${230+i*9} Q220 ${232+i*6} 580 ${210+i*6}" stroke="#626262" stroke-width=".9" fill="none"/>`)}
      ${series(14,i=>`<path d="M220 214L${i*69-225} 310" stroke="#555" stroke-width=".75"/>`)}
      <path d="M145 211h92v23h-92zm-10 4 16-19h65l30 19Z" fill="#151515"/>
      <path d="M156 218h12v10h-12zm15 0h13v10h-13zm44 0h8v10h-8z" fill="#f7f7f0"/>
      <path d="M156 223h28m-22-5v10m15-10v10" stroke="#777"/>
      ${winter?series(24,i=>`<path d="M${15+i*24} 307l-4 -25m4 25 6 -34" stroke="#ccc"/>`):`
      <g transform="translate(140 125) scale(-.32 .32)"><use href="#mini33"/></g>
      <g transform="translate(584 168) scale(-.26 .26)"><use href="#mini33"/></g>`}`);
  }
  return {ruler,lineage,dial,axis,night};
})();
