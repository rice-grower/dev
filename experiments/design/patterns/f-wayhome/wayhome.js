'use strict';
// どの地図も第46回の三頁と同じ順で結ぶ。道は、実際に通った履歴とは独立。
window.homeStudy=(()=>{
  const variants={A:'畦を辿る',B:'三つの丸窓',C:'折り目の風景',D:'灯りの帰り道'};
  const route={
    A:{points:[[132,100],[268,62],[404,176]],
      d:'M132 100 C168 90 190 104 210 82 S240 68 268 62 C312 59 394 98 444 116 Q467 124 452 138 L404 176'},
    B:{points:[[98,162],[282,132],[466,162]],
      d:'M98 162 C181 162 199 132 282 132 S390 162 466 162'},
    C:{points:[[90,164],[282,128],[474,164]],
      d:'M90 164 C141 164 151 124 196 133 S243 143 282 128 S340 112 384 151 S447 164 474 164'},
    D:{points:[[88,158],[264,139],[458,169]],
      d:'M88 158 C150 171 164 125 206 129 S223 148 264 139 C326 126 320 164 382 169 S424 162 458 169'}
  };
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function bridge(x,y,angle,scale){
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
      <path d="M-24 2Q0 -12 24 2L24 6Q0 -6 -24 6Z" fill="#693c23"/>
      <path d="M-24 0Q0 -14 24 0" stroke="#f4cf8b" stroke-width="4"/>
      ${series(7,i=>`<path d="M${i*8-24} ${.012*(i*8-24)**2-8}v-9" stroke="#874222" stroke-width="2.2"/>`)}
      <path d="M-26 -8Q0 -25 26 -8" stroke="#8b301c" stroke-width="3"/>
      <path d="M-26 -10Q0 -27 26 -10" stroke="#f6be73" stroke-width="1"/>
    </g>`;
  }
  // 地図の印と、その印を押せる札。現在地には外輪を足す。
  function track(k,pos){
    const {points,d}=route[k];
    const pins=points.map(([x,y],i)=>`<g transform="translate(${x} ${y})" class="pin ${pos===i?'here':''}">
      ${pos===i?'<circle r="12" stroke="currentColor" stroke-width="1.5"/>':''}
      <circle r="7" fill="currentColor" stroke="#fff4d5" stroke-width="2"/>
      <circle r="2" fill="#fffbe6"/>
      <circle r="20" class="hit" data-pin="${i}"/></g>`).join('');
    const cross={A:[201,90,-27,.68],B:[190,147,-9,.72],C:[179,137,-8,.94],D:[176,140,-20,1.1]}[k];
    return `<svg class="trail" width="564" height="296" viewBox="0 0 564 296" aria-hidden="true" fill="none">
      <path d="${d}" class="bed"/><path d="${d}" class="path"/>
      ${bridge(...cross)}${pins}</svg>`;
  }
  function dusk(){
    // 家の窓と田の映り込みを対にする。星の位置は開き直しても変えない。
    const stars=series(67,i=>{
      const x=(i*287.19+32)%564, y=(i*i*33.71+7)%78;
      return `<circle cx="${x}" cy="${y}" r="${i%8===0?1.28:.66}" fill="#fff3c3" opacity="${.42+(i%5)*.12}"/>`;
    });
    const reflection=series(15,i=>`<path d="M${82+Math.sin(i*2.7)*9-i} ${164+3*i}h${4+i*1.2}" stroke="#ffda83" opacity="${.76-i*.04}"/>`);
    const windows=series(4,i=>`<rect x="${79+i*4}" y="143" width="3" height="6" rx=".6"/>`);
    return `<svg class="night" width="564" height="296" aria-hidden="true">
      ${stars}<g fill="#ffeca8" class="lit">${windows}<rect x="51" y="145" width="7" height="5"/>
      ${series(14,i=>`<circle cx="${185+i*22+Math.cos(i)*15}" cy="${128+Math.sin(i*3)*6}" r="${.65+i%3*.4}"/>`)}
      </g>${reflection}</svg>`;
  }
  function art(k,pos,buttons){
    const scene={
      A:'<div class="paddy"></div><span class="north" aria-hidden="true">N</span>',
      B:'<div class="contours"></div>',
      C:'<div class="folds"><i></i><i></i><i></i></div>',
      D:'<div class="valley"></div>'+dusk()
    };
    return `<div class="art46 scene view-${k}">${scene[k]}${track(k,pos)}${buttons}</div>`;
  }
  function marker(k,i){
    if(k==='B')return '<i class="porthole" aria-hidden="true"></i>';
    if(k==='C')return '<i class="vertical" aria-hidden="true">'+['家','林','田'][i]+'</i>';
    return '';
  }
  // 地点を押しても同じ札へ。キーボードの停止位置は三つだけ。
  document.querySelector('#board').addEventListener('click',event=>{
    const pin=event.target.closest('[data-pin]');
    if(pin)pin.closest('.scene').querySelector('[data-page="'+pin.dataset.pin+'"]').click();
  });
  return {variants,initial:'A',map:art,marker};
})();
