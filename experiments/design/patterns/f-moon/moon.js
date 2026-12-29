'use strict';
// A は第42回の絵、B は同じ絵で月とその暈だけを弱める。
window.moonStudy=(()=>{
  const titles={A:'星を蒔く田　原景',B:'薄月の田',C:'星のものさし',D:'水鏡の一番星'};
  const sets={near:[,,65]};
  document.querySelector('#gray').onchange=e=>document.body.classList.toggle('mono-view',e.target.checked);
  document.querySelector('#quiet').onchange=e=>document.body.classList.toggle('quiet',e.target.checked);
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  // D の星空と月は地形に固定。水面に返す金色の光だけが下書きに従う。
  const night=`<defs>
    <radialGradient id="halo42"><stop stop-color="#ffc15b" stop-opacity=".9"/><stop offset="1" stop-color="#ffc15b" stop-opacity="0"/></radialGradient>
    <linearGradient id="pearl" x2=".3" y2="1"><stop stop-color="#ebf7e8"/><stop offset="1" stop-color="#7bb5bc" stop-opacity=".35"/></linearGradient>
    <radialGradient id="bloom"><stop stop-color="#a2d7d9" stop-opacity=".45"/><stop offset="1" stop-color="#a2d7d9" stop-opacity="0"/></radialGradient>
    <linearGradient id="beam" x2="0" y2="1"><stop stop-color="#ffdc76" stop-opacity=".65"/><stop offset="1" stop-color="#ffc67a" stop-opacity=".02"/></linearGradient>
    <linearGradient id="water" x2="0" y2="1"><stop stop-color="#386775"/><stop offset="1" stop-color="#0c2534"/></linearGradient>
    </defs>
    ${series(125,i=>`<circle cx="${(93.73*i*i+51)%564}" cy="${(46.3*i+7)%163}" r="${.3+(i%4)*.18}" fill="#d7fffd" opacity="${.24+(i%7)*.08}"/>`)}
    <circle cx="188" cy="148" r="104" fill="url(#bloom)"/>
    <circle cx="188" cy="148" r="44" fill="url(#pearl)" opacity=".65"/>
    <g stroke="#c0e7df" stroke-linecap="round" opacity=".24">
    ${series(12,i=>`<path d="M${76+(i*39)%145} ${137+(i*31)%52}h${12+(i*17)%81}" stroke-width="${1+i%3}"/>`)}
    </g>
    <path d="M0 269Q110 275 198 270T362 268T564 262V308H0Z" fill="#102c36"/>
    <path d="M0 274Q110 278 198 273T362 271T564 266V308H0Z" fill="url(#water)"/>
    ${series(76,i=>`<path d="M${(i*i*24.89)%564} ${278+i*.4}h${4+(i*13)%76}" stroke="#98cbcd" stroke-width=".7" opacity="${.05+.035*(i%7)}"/>`)}
    <path d="M0 297L78 279L196 276M459 272L564 293M0 299H564" fill="none" stroke="#0d2932" stroke-width="2"/>
    ${series(60,i=>`<path d="M${i<30?i*4:440+(i-30)*4} 310q-1 -6 ${6*Math.sin(i*2)} -${4+i*i%13}" stroke="#102934" stroke-width="1.6" fill="none"/>`)}
    <path d="M0 308H564V352H0Z" fill="#102934"/>`;
  function sky(k,original){
    return k==='D'?night:original;
  }
  function guide(k,x,y,active){
    if(k==='C'&&active){
      return `<rect x="${x-34}" y="4" width="68" height="340" fill="#0b1c2c" opacity=".74" rx="3"/>
        <g transform="translate(${x} 0)" stroke="#f7cd80" fill="none">
          <path d="M-34 20V4h16M18 4h16v16M-34 328v16h16M18 344h16v-16" stroke-width="2"/>
          ${series(41,i=>`<path d="M-28 ${53+i*5.625}h${i%10===0?12:i%2?4:7}" opacity="${i%10===0?1:.55}"/>`)}
        </g>`;
    }
    if(k!=='D'||y==null)return '';
    // 0.0 の下の光は水面の反射。別の値を置かない。
    return `<g transform="translate(${x} 0)">
      <path d="M0 ${y}L-6 294H6Z" fill="url(#beam)"/>
      ${series(10,i=>`<path d="M${-5-i*2+Math.sin(i*4)*4} ${286+2.1*i}h${10+i*4}" stroke="#ffe098" stroke-width="1.2" opacity="${.96-i*.085}"/>`)}
      </g>`;
  }
  function accent(k,x,y,active){
    if(y==null||k==='A'||k==='B')return '';
    const point=k==='C'?
      '<path d="M-15 0h-10m40 0h10M-9 0l9 -9 9 9-9 9Z" stroke="#ffda7d" stroke-width="1.6" fill="none"/>':
      '<path d="M0 -26L1 -12 0 -10 -1 -12ZM26 0L12 1 10 0 12 -1ZM0 26L-1 12 0 10 1 12ZM-26 0L-12 -1 -10 0 -12 1Z" fill="#ffe6a4"/>';
    return `<g transform="translate(${x} ${y})">${active?point:''}<path d="M0 -7L7 0 0 7 -7 0Z" stroke="#fffad0" stroke-width="1.5" fill="none"/></g>`;
  }
  return {titles,sets,sky,guide,accent};
})();
