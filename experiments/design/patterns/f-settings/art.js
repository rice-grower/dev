'use strict';
const art47=(()=>{
  const p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(d,c,w)=>p(d,'none',c,w);
  const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const g=(t,a)=>`<g transform="${t}">${a}</g>`;
  const svg=(w,h,art)=>`<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${art}</svg>`;
  let n=47;
  const r=()=>((n=n*16807%2147483647)/2147483647);
  const drop=svg(264,120,`
    <defs>
      <linearGradient id="pond47" x2="0.83" y2="1"><stop stop-color="#21454a"/><stop offset=".55" stop-color="#449192"/><stop offset="1" stop-color="#aad3b2"/></linearGradient>
      <radialGradient id="dew47" cx=".3" cy=".2" r=".83"><stop stop-color="#daffed"/><stop offset=".33" stop-color="#92d6c6"/><stop offset=".78" stop-color="#22636a"/><stop offset="1" stop-color="#aee6cd"/></radialGradient>
    </defs>`+p('M0 0H264V120H0Z','url(#pond47)')+
    series(26,()=>oval(r()*264,r()*100,r()*26,r()*19,'#c1f1c218'))+
    series(35,()=>oval(264*r(),80+r()*40,r()*36,.3+r()*.8,'#cbf7c96e'))+
    series(4,i=>`<ellipse cx="152" cy="93" rx="${16+i*i*8}" ry="${3+i*i*1.2}" fill="none" stroke="#fffbc2" stroke-width="${1.6-i*.23}"/>`)+
    p('M-4 13Q54-5 152 43Q82 24-4 51','#91b450')+p('M-4 26Q65 6 152 43Q82 24-4 51','#447b48')+
    line('M-4 24Q52 10 152 43M-4 13Q52-4 152 43','#def09c',1.4)+
    p('M152 47Q150 54 143 62C128 87 174 88 162 63Q154 52 152 47','url(#dew47)','#ddffec',1.2)+
    oval(146,65,2.8,4.1,'#fffef2')+oval(156,75,2,1.4,'#dfffca')+
    series(7,i=>g(`translate(${195+i*13} 136) rotate(${i*6})`,p('M0 0Q-2-70 26-108Q5-54 10 0',i%2?'#40774b':'#669841'))));
  const field=`<div class="field47">${scenery46.sunset}</div>`;
  // 夕景を引き継ぎ、切符のある秋を音の表札にも置く。
  const scale=svg(270,58,
    series(51,i=>line(`M${10+i*5} 22v${i%5?5:10}`,'#f6d889',i%5?.8:1.3))+
    series(6,i=>`<text x="${10+i*50}" y="15" text-anchor="middle" fill="#ffe4a3" font-size="10">${i*20}</text>`)+
    line('M10 36H260','#ebc978',1)+series(38,i=>line(`M${97+i*4.4} 43v5`,'#c7bc827a',1))+
    '<text x="10" y="51" fill="#f5d180" font-family="serif" font-size="11" letter-spacing="2">田 園 受 信 機</text>');
  const sprig=(x,y,z,angle)=>g(`translate(${x} ${y}) rotate(${angle}) scale(${z})`,
    line('M0 182Q-4 30 2 10Q8-28 24-33','#6e3d18',2)+
    p('M0 123Q-40 43-10-6Q-28 59 0 123M0 95Q6 10 46-10Q9 33 0 95','#bc842c','#8c5921',1)+
    series(15,i=>g(`translate(${(i%2?-2:7)+i} ${20-i*3.6}) rotate(${i*2+(i%2?28:-16)})`,
      oval(0,0,3.8,9,'#a46521')+oval(0,-1,3.4,8,'#f5c360')+line('M-1 -6V4','#ffe19c',1.1))));
  const desk=svg(564,360,
    p('M0 0H564V360H0Z','#b27548')+
    series(140,()=>line(`M${640*r()-200} ${360*r()}q80 2 ${r()*245} 0`,r()<.5?'#86431d63':'#ffdda446',r()*2))+
    line('M0 85H564M0 255H564','#663a28',2)+line('M0 88H564M0 258H564','#ffcd86',1.4)+
    g('translate(433 223) rotate(14)',p('M0 0H163V162H0Z','#ffe3ad')+series(11,i=>line('M8 '+(i*14+14)+'h160','#b5aca3',1)))+
    p('M-38 0H100L-36 207ZM348 0H440L191 360H95Z','#63321430')+
    sprig(23,104,.98,-12)+sprig(5,63,1.3,4)+sprig(15,155,.86,11)+
    g('translate(505 337) rotate(-54)',p('M0 0L18-6H138V6H18Z','#f7cb9c')+p('M0 0L7-2V2Z','#3a2520')+
      p('M18-6H138V6H18Z','#a53625')+line('M20-3H138','#ff8460',3)));
  const ticks=svg(88,88,series(21,i=>g(`rotate(${i*13.5-135} 44 44)`,line('M44 3v'+(i%5?4:7),'#f5dd9f',i%5?1:2))));
  // 田園線の切符を見ながら寄り道する、古い車載画面の地図。
  const road='M156 113L201 82H240L296 45H358L401 20';
  const sign=(x,y,t)=>`<text x="${x}" y="${y}" font-size="13" font-weight="700" fill="#283246" stroke="#fffde3" stroke-width="3" paint-order="stroke">${t}</text>`;
  const map=svg(508,112,
    p('M0 0H508V112H0Z','#dde6b1')+
    series(13,i=>series(6,j=>p(`M${i*42-20+j*4} ${j*20-8}h38l3 17h-38Z`,['#bed78e','#f6edb8','#ccd88d','#c2dc9f'][Math.floor(r()*4)])))+
    p('M165 -8L206 17 257 10 266 23 322 6 339 17 358 11 383 -8Z M421 120L451 66 499 46 516 37V120Z','#83b778')+
    line('M198 -6C280 26 254 49 304 70S419 54 440 120','#92c8ee',17)+
    line('M198 -6C280 26 254 49 304 70S419 54 440 120','#c4e5fa',3)+
    series(48,()=>g(`translate(${r()*330+147} ${r()*117}) rotate(-25)`,p('M0 0h9v5h-9Z','#c6b69d')))+
    line('M138 15L230 61 383 61 457 25 521 36 M305 -8V36L353 115M222 120L393 5M184 -9L182 123','#fbf9ed',5)+
    line('M129 121L263 34 345 34 410 -8M472 -6L438 29 457 128','#655f5a',4)+
    '<path d="M129 121L263 34 345 34 410 -8M472 -6L438 29 457 128" fill="none" stroke="white" stroke-width="2" stroke-dasharray="6 5"/>'+
    line('M123 75H180L235 108H358L470 53 527 48 M359 -9L348 130','#be8666',10)+
    line('M123 75H180L235 108H358L470 53 527 48 M359 -9L348 130','#ffe177',7)+
    line(road,'#fff',11)+line(road,'#912a87',8)+line(road,'#ff5d9d',4)+
    sign(182,20,'山霞駅')+sign(368,98,'第一圃場')+sign(412,25,'田園線')+
    g('translate(401 19)',line('M0 5V-16','#383545',2)+p('M1-16H18V-5H1Z','#e34938'))+
    g('translate(242 80) rotate(52)',oval(0,0,15,15,'#fff')+oval(0,0,13,13,'#28549b')+p('M0-11L10 8 0 4-10 8Z','#ff4542','#fff',1.5))+
    p('M0 0H140V112H0Z','#102f65')+p('M0 83H140V112H0Z','#175486')+
    line('M26 64V39H50','#91f5ed',8)+p('M44 26L59 39 44 52Z','#91f5ed')+
    '<g fill="#fff"><text x="14" y="18" font-size="12">巡りの契り</text><text x="65" y="56" font-size="30" font-weight="700">28</text><text x="108" y="55" font-size="14">週</text><text x="12" y="102" font-size="13">2年目　夏　4月</text></g>'+
    g('translate(486 19)',oval(0,0,15,15,'#162746')+p('M0-12L6 9 0 6-6 9Z','#fff')+p('M0-12L4 1H-4Z','#fb4b31')));
  // 右のスキン見本は実物と同じ面色・計器の配置にする。
  const frame=(color,body)=>svg(40,28,'<rect width="40" height="28" rx="4" fill="'+color+'"/>'+body);
  const mini={
    A:frame('#253839',series(3,i=>line('M6 '+(7+7*i)+'h28','#8db5ae',1.5)+oval([24,13,20][i],7+7*i,2.5,2.5,'#dcf6e8'))),
    D:frame('#ab6736','<rect x="3" y="3" width="34" height="22" rx="2" fill="#20443e" stroke="#e1ad5e"/>'+
      p('M6 6h8v6H6Z','#c48d4e')+line('M17 9H34','#ecd178',2)+line('M27 7v4','#ff7246',1.5)+
      oval(11,18,4,4,'#f7d692')+oval(29,18,4,4,'#f7d692')+line('M18 16v5M21 16v5','#e5d7ae',1)),
    F:frame('#b6bcc1',p('M3 3H37V15H3Z','#0d2126')+series(10,i=>line('M'+(6+i*3)+' 12v-'+[6,7,4,3,5,8,5,3,2,4][i],'#6cfad7',2))+
      oval(9,21,4,4,'#344251')+oval(31,21,4,4,'#344251')+line('M16 21h8','#3b4855',3))
  };
  return {drop,field,desk,scale,ticks,map,mini};
})();
