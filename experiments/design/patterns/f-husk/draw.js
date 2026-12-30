// 比較案10。元の原図を読み取るだけにして、比較中も他の画面の描画は変えない。
'use strict';
const plate71=(()=>{
  const ns='http://www.w3.org/2000/svg';
  const parse=markup=>{
    const svg=document.createElementNS(ns,'svg');
    svg.innerHTML=markup;
    return svg;
  };
  const grain=el=>{
    el.setAttribute('class','grain71');
    el.setAttribute('fill','url(#bran71)');
    el.setAttribute('stroke','#61431d');
  };
  function hull71(key){
    const glyph=parse(riceHusk71.tip(key)).firstElementChild;
    glyph.id='tip71'+key;
    const [edge,line,seam]=glyph.children;
    grain(edge);
    line.setAttribute('stroke','#835724');
    if(seam)seam.setAttribute('stroke','#ffefb6');
    return glyph.outerHTML;
  }
  // 四案とも同じ色と光を当てる。
  document.querySelector('#hull').parentElement.insertAdjacentHTML('beforeend',`
    <linearGradient id="bran71" x1="0" x2="1" y1=".4" y2=".55">
      <stop stop-color="#bd873c"/><stop offset=".12" stop-color="#eac069"/>
      <stop offset=".32" stop-color="#fff0bc"/><stop offset=".58" stop-color="#f5d687"/>
      <stop offset=".84" stop-color="#dfac57"/><stop offset="1" stop-color="#ad7035"/>
    </linearGradient>
    <pattern id="dot71" patternUnits="userSpaceOnUse" width="16" height="16">
      <circle cx="8" cy="8" r=".8" fill="#b6c8b9"/>
    </pattern>
    ${[...'ABCD'].map(hull71).join('')}`);
  function specimen(key,tiny){
    const svg=parse(tiny?mark(true,key):seed(1.09,key));
    if(tiny){
      svg.firstElementChild.setAttribute('transform','translate(104 68)');
      svg.firstElementChild.lastElementChild.setAttribute('stroke','#b84128');
    }
    const figure=svg.querySelector('g[transform^="rotate"]');
    const [edge,join,ridges,hatch,lip]=figure.children;
    grain(edge);
    join.setAttribute('stroke','#64431a');
    ridges.setAttribute('stroke','#96672a');
    if(hatch)hatch.setAttribute('stroke','#a37836');
    if(lip)lip.setAttribute('stroke','#ffefbd');
    return svg.innerHTML;
  }
  // 第6枝の最後の粒。拡大窓にも同一の図形と角度を使う。
  const cluster=parse(earDrawing);
  // この切り取りでは葉と稈が窓を横切るので、枝梗と籾だけを抜き出す。
  const firstStem=cluster.querySelector('use').previousElementSibling;
  while(cluster.firstElementChild!==firstStem)cluster.firstElementChild.remove();
  const tip=cluster.querySelectorAll('use')[41];
  const angle=tip.transform.baseVal.getItem(1).angle;
  const scale=tip.transform.baseVal.getItem(2).matrix.a;
  const end=tip.transform.baseVal.getItem(0).matrix;
  const circle=(x,y,r,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${attrs}/>`;
  function branch(key){
    const group=cluster.innerHTML.replaceAll('href="#hull"',`href="#tip71${key}"`).replaceAll('#555','#8f712f');
    const x=16+end.e-16*scale*Math.sin(angle*Math.PI/180),y=end.f-256+16*scale*Math.cos(angle*Math.PI/180);
    return `<g transform="translate(16 -256)">${group}</g>
      <g fill="none" stroke="#195f5c" stroke-width="1.1">
      ${circle(x,y,26)}<path d="M${x+18.4} ${y+18.4}L101 196H148L180 164"/>
      ${circle(229,116,79,'fill="#fafaf0" stroke="#b5c7b8"')}
      ${circle(229,116,74)}
      <path d="M164 116h9m112 0h9M229 52v6m0 115v6" stroke="#88a89d"/></g>
      <use href="#tip71${key}" transform="translate(229 116) rotate(${angle}) scale(${3*scale}) translate(0 -18)"/>
      <text x="300" y="211" text-anchor="end" font-family="Menlo,monospace" font-size="11" fill="#41665f">×3</text>`;
  }
  function study(key){
    return `<g transform="translate(160 156)">
      <g fill="none" stroke="#99b5a8" stroke-width=".9">
      ${circle(0,0,132,'fill="#fcfcf4"')}
      ${series(72,i=>`<path transform="rotate(${5*i})" d="M0 -140v${i%9?3:8}"/>`)}
      <path d="M-152 0H152M0 -148V148" stroke-dasharray="4 5"/>
      </g>${specimen(key,false)}</g>`;
  }
  function saved(key){
    return `<path d="M40 68H50 M158 68H180 M188 84H284" stroke="#91ab9d"/>
      ${specimen(key,true)}
      <text x="188" y="72" fill="#284b44" letter-spacing="2" font-family="Hiragino Mincho ProN,serif" font-size="19">採取済み</text>`;
  }
  return (key,row)=>{
    const h=[224,304,136][row];
    return `<svg xmlns="${ns}" class="plate71" viewBox="0 0 320 ${h}" aria-hidden="true">
      <rect width="320" height="${h}" fill="url(#dot71)" opacity=".72"/>
      ${[branch,study,saved][row](key)}</svg>`;
  };
})();
