'use strict';
// 第94回。第55回の水彩は原寸比のまま。光と作物だけを替え、移動・採取は第46回に任せる。
window.path94=(()=>{
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=n=>()=>((n=n*16807%2147483647)/2147483647);
  const shape=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const line=(d,c,w=1,a=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}" stroke-linecap="round"/>`;
  const oval=(x,y,rx,ry,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
  const dot=(x,y,r,c,a=1)=>oval(x,y,r,r,c,a);
  const at=(x,y,k,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${art}</g>`;
  const grad=(id,colors,radial=false)=>{
    const el=radial?'radialGradient':'linearGradient';
    return `<${el} id="${id}" ${radial?'':'x2="0" y2="1"'}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${el}>`;
  };
  // 座標は map.png の 816 × 544 の見本に合わせる。水際には土手を残す。
  const field='M35 232L397 118 745 235 390 464Z';
  const house='M44 113L93 73 145 69 158 77 218 109 211 144 114 175 60 148Z';
  const egret='M479 276L492 269Q502 265 503 278Q516 282 523 302L513 298 511 312 505 315 504 298 495 289 495 275Z';
  const tree='M111 61L136 36 194 14 229 0 283 22 329 62 315 100 233 125 222 105 166 73Z';
  const image='<image href="../f-first/art/map.png" width="816" height="544"/>';
  const url=id=>'url(#'+id+'94)';
  // 紙の白に近い部分だけ透かす。稜線、幹、畦の細部は元の明度で拾う。
  function wash(id,colors){
    const tables=['R','G','B'].map((channel,i)=>{
      const values=colors.map(c=>parseInt(c.slice(1+2*i,3+2*i),16)/255).join(' ');
      return `<feFunc${channel} type="table" tableValues="${values}"/>`;
    }).join('');
    return `<filter id="${id}94" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
      <feColorMatrix values=".26 .62 .12 0 0  .26 .62 .12 0 0  .26 .62 .12 0 0  -3 -5 -2 0 9.72"/>
      <feComponentTransfer>${tables}</feComponentTransfer></filter>`;
  }
  function base(w){
    if(w===8)return image;
    const colors={
      21:['#122d33','#23443e','#366f47','#89b943','#f2ee95'],
      33:['#291c38','#5f293a','#b24823','#f8a22f','#ffedab'],
      45:['#060d2c','#0f2144','#3b6089','#99badc','#eef7ff']
    };
    const layer=(id,clip)=>`<g ${clip?'clip-path="url(#'+clip+'94)"':''}><g filter="${url(id)}">${image}</g></g>`;
    return wash('land',colors[w])+layer('land')+
      (w===45?'':wash('walls',['#2d2231','#493839','#86634b','#e4b771','#fff5cb'])+layer('walls','house')+
       wash('leaves',w===21?['#14362f','#175336','#277039','#54a02b','#b6dd52']:['#3b1c31','#602334','#a42815','#dc3e16','#ffb13e'])+layer('leaves','tree'));
  }
  function fieldArt(w){
    const r=random(941),fall=w===33;
    const colors=fall?['#8a4011','#c36814','#ea9b24','#ffbd37','#ffea85']:['#0d5338','#1e7e35','#53a937','#92c837','#deed69'];
    const tufts=many(5,i=>{
      const blades=many(8,j=>{
        const a=(j-4)*3+r()*4,b=-11-r()*16;
        return shape(`M0 1Q${a/3} ${b*.72} ${a} ${b}Q${a*.54} ${b*.72} 2 0`,colors[(i+j)%4]);
      });
      const panicle=line('M1 0C2-21 8-28 21-13',colors[3],1.6)+many(8,j=>
        at(11+j*1.46,-21+j*j*.17,1,oval(0,0,1.4,2.9,colors[j%3===0?3:4]),j*7-28));
      return `<g id="tuft94-${i}">${blades}${fall?panicle:''}</g>`;
    });
    let rice='';
    // 水の筋が中央で曲がる。白鷺のいる浅瀬は空けておく。
    for(let y=123;y<486;y+=9){
      const half=Math.min((y-118)*3.08,(483-y)*1.57,358);
      for(let x=392-half;x<392+half;x+=11+r()*6){
        const cx=x+r()*6,cy=y+r()*9;
        if(Math.abs(cx-510-75*Math.sin((cy-310)/51))<32+(cy-100)*.083)continue;
        rice+=at(cx,cy,.52+cy*.0013+r()*.34,`<use href="#tuft94-${Math.floor(r()*5)}"/>`,7+Math.sin(x/45+y/32)*15+r()*11);
      }
    }
    const water=shape(field,fall?'#ffac38':'#008d94',.39)+many(67,()=>oval(400+r()*200,128+r()*292,2+r()*28,.4+r(),fall?'#fffbc8':'#ecfffb',.58));
    return '<defs>'+tufts+'</defs><g clip-path="url(#field94)">'+image+water+
      '<g clip-path="url(#egret94)">'+image+'</g>'+rice+'</g>';
  }
  function lamplight(w){
    const r=random(238),night=w===45;
    const pane=shape('M155 130L190 121 190 143 155 151Z','#ffd569')+
      shape('M157 132L188 124 188 137 157 145Z','#fff2af')+
      many(5,i=>line(`M${155+8.6*i} ${130-2.2*i}v21`,'#6d4222',1.5))+
      line('M155 141L189 133','#784426',1.2)+dot(174,136,58,url('lantern'),.77);
    const glimmer=many(32,i=>oval(173+Math.sin(i*.57)*10+r()*19-10,186+i*2.05,
      3+r()*21,.65+r()*1.5,i%3===0?'#ffae38':'#ffeb88',.92-i*.024));
    return '<g opacity="'+(night?1:.58)+'">'+pane+(night?glimmer:'')+'</g>';
  }
  function winter(){
    const r=random(9001);
    const water=shape(field,url('water'))+
      many(174,()=>oval(770*r(),124+342*r(),3+r()*36,.5+r()*1.55,'#a5d6ff',.06+r()*.2))+
      many(95,()=>dot(730*r(),133+r()*260,r()*1.7,'#fff6da',.27+r()*.68))+
      dot(400,266,123,url('aura'))+dot(400,266,45,'#fff5cf')+
      many(30,()=>oval(400+r()*143-70,227+r()*98,5+r()*45,r()*1.7,'#91a8cc',.56))+
      many(34,i=>oval(400+Math.sin(i*.6)*22,316+i*3.1,r()*32+4,.7+r()*1.4,'#fff1bc',.68-i*.018));
    const banks=line('M47 222L392 111 742 228M43 244L388 473 734 249','#e2f3ff',7,.78)+
      line('M54 112L94 76 153 70 216 108 131 130 94 79M63 141L112 122','#f4faff',5.5,.91)+
      many(88,()=>dot(r()*816,r()*480,.8+r()*1.55,'#f2fcff',r()*.64+.25));
    return '<g clip-path="url(#field94)">'+water+'</g>'+banks;
  }
  const scenes=new Map();
  function landscape(w){
    if(scenes.has(w))return scenes.get(w);
    const defs=[['field',field],['house',house],['egret',egret],['tree',tree]].map(([id,d])=>
      `<clipPath id="${id}94"><path d="${d}"/></clipPath>`).join('')+
      grad('water94',['#0f254b','#254276','#5775a7'])+grad('aura94',['#fff5cbae','#fcd89400'],true)+
      grad('lantern94',['#fff797d9','#ff9e28aa','#ff7d0900'],true);
    const svg=`<svg class="plot94" width="408" height="272" viewBox="0 0 816 544" aria-hidden="true">
      <defs>${defs}</defs>${base(w)}${w===45?winter():w===8?'':fieldArt(w)}${w>=33?lamplight(w):''}</svg>`;
    scenes.set(w,svg);
    return svg;
  }
  function paint(board){
    brand88.paint(board,'home');
    const w=villageSeason.week;
    board.dataset.light=w;
    const art=board.querySelector('.view-A');
    if(!art)return;
    art.querySelector('.paddy').outerHTML=landscape(w);
    art.insertAdjacentHTML('beforeend','<img class="road94" src="../f-album/assets/55-path.svg" width="132" height="72" alt="">');
    const pin=art.querySelector('.pin.here');
    pin.insertAdjacentHTML('afterbegin','<circle r="14" stroke="#fff6cb" stroke-width="4"/><circle r="13" stroke="#97331c" stroke-width="2"/>');
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  return {setup,paint};
})();
