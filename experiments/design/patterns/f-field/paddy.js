'use strict';
// 同じ場所を同じ角度から。作付の前後では、水面に映る苗だけが増える。
function paddy(planted, {season='夏',description,fieldArt}={}) {
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const tuft='<path d="M0 0Q-4-16-14-22Q-3-19 0-8Q-2-27 4-35L1-9Q6-21 13-22Q6-17 1 0M0-2Q10-13 17-11Q6-8 0 0"/>';
  const rows=fieldArt??repeat(8,r=>{
    const t=(r+2)/9, y=228+250*t*t, scale=.12+t*t*.94;
    return repeat(21,i=>{
      const x=174+(i-10)*scale*76+38*t;
      if(x<0||x>364)return '';
      return `<g transform="translate(${x} ${y}) scale(${scale})">
        <path d="M-19 2h28m-12 5h26" stroke="#aaa" fill="none"/>
        ${planted?`<g fill="#999" transform="scale(1 -.52)">${tuft}</g><g fill="#252525">${tuft}</g>`:''}</g>`;
    });
  });
  return `<svg viewBox="0 0 364 504" role="img" aria-label="${season}の第一圃場。${description??(planted?'水面に若い苗が並ぶ':'作付前の水田に山が映る')}">
    <circle cx="248" cy="88" r="36" fill="#ececec"/>
    <path stroke="#ccc" d="M24 72h80m-43 6h67m88 6h96m-52 5h80M80 118h156"/>
    <g fill="none" stroke="#444" stroke-width="1.4"><path d="M99 49q6-2 9 3q3-6 10-6M126 60q3-1 6 2q2-3 7-3M78 58q3-1 6 2q3-3 6-3"/></g>
    <path fill="#dedede" d="M0 104l36 12 28 16 34 12 47-25 13 2 21-12 15 1 21-8 30 17 36 8 56-29 27-5v111H0Z"/>
    <path fill="#bababa" d="M0 129l27-5 26 8 15-2 23 12 71 24 48-24 13 1 39-18 16-1 54-30 32-6v115H0Z"/>
    <path fill="#929292" d="M0 146l20-4 69 17 40-5 64 15 34-12 20-1 44-21 17 2 56-28v98H0Z"/>
    <path fill="#efefef" d="M0 194h364v310H0z"/>
    <path fill="#dedede" d="M0 195h364v105l-50-24-38-9-41-22-45 7-70-15-65 14-55 28Z"/>
    <g fill="#555">${repeat(70,i=>`<path transform="translate(${i*5.5} 194) scale(1 ${.25+Math.cos(i/8)**2*.51+Math.sin(i*11)*.16})" d="M-8 0l5-20h-2l5-19 6 23H4L9 0Z"/>`)}</g>
    <g stroke="#333" fill="#fff"><path d="M233 174h64v21h-64z"/><path d="M225 177l16-13h46l18 13Z" fill="#383838"/><path d="M227 177l15-12 15 12v17h-26z"/><path stroke-width="6" d="M240 185v10m23-11v8m8-8v8m8-8v8m8-8v8"/>
    <path stroke-width="2" d="M60 198V103m-10 7h20m-18 5h16m76 79v-42m-6 5h12"/>
    <path fill="none" stroke-width=".8" d="M-20 129Q25 133 60 110Q99 151 144 157Q178 174 222 181M-20 136Q24 139 60 115Q97 155 144 160"/></g>
    <path fill="#444" d="M0 191l364 4v3L0 196Zm0 15l364-6v4l-201 5 201 7v5L0 211ZM0 224l364-3v4L0 229Z"/>
    <path stroke="white" stroke-width="2" d="${repeat(78,i=>`M${(i*107)%364} ${232+(i*61)%266}h${8+i%9*4}`)}"/>
    <path fill="#777" d="M0 323l98-97h5L0 346zm364-9l-96-89h5l91 74Z"/>
    ${rows}
    <path fill="#383838" d="M0 471l364-32v65H0z"/>
    <g fill="#383838">${repeat(125,i=>`<path transform="translate(${3*i} ${474-i*.26}) scale(1 ${.2+Math.cos(i*24)**2*.7})" d="M0 0q-2-19-8-34Q1-25 2-8q2-28 8-36L4 0Z"/>`)}</g>
  </svg>`;
}
