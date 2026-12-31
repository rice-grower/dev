'use strict';
// 夕景は第46回の道。春の葉書には同じ田園線の水田を描く。
const post48=(()=>{
  const p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const l=(d,c,w)=>p(d,'none',c,w);
  const g=(t,a)=>`<g transform="${t}">${a}</g>`;
  const at=(x,y,z,a)=>g(`translate(${x} ${y}) scale(${z})`,a);
  const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const o=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  const svg=(w,h,a)=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${a}</svg>`;
  const grad=(id,colors,y=false)=>`<linearGradient id="${id}" x2="${y?0:1}" y2="${y?1:0}">`+
    colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+'</linearGradient>';
  let n=48;
  const r=()=>((n=n*16807%2147483647)/2147483647);
  const type=(x,y,t,c,size)=>`<text x="${x}" y="${y}" font-size="${size}" font-family="serif" text-anchor="middle" fill="${c}">${t}</text>`;
  const stamp=g('rotate(11 0 0)',
    series(2,i=>`<circle r="${36-i*5}" stroke="#99372b" stroke-width="${2-i}" fill="none"/>`)+
    l('M-31-11H31M-31 11H31','#99372b',1)+type(0,-15,'稲 星 霜','#99372b',10)+type(0,6,'1.0.0','#99372b',16)+type(0,25,'初 便','#99372b',10)+
    series(3,i=>l('M35 '+(i*6-8)+' q10-5 20 0t20 0t20 0','#99372b',1.3)));
  const stalk=(x,y,z,a,c)=>g(`translate(${x} ${y}) scale(${z}) rotate(${a})`,
    p('M0 0Q10-96-28-142Q16-107 0 0M3-32Q12-97 35-102Q15-78 3-32',c)+
    l('M0 0Q10-110-2-146Q-16-193-49-120',c,2)+
    series(11,i=>g(`translate(${-5-4*i} ${-151-i*5+i*i*.75}) rotate(${-44+7*i})`,
      o(0,0,3,7,c)+o(-6,-9,3,6,c)+l('M0 -3L-5-19',c,.7))));
  const franks=svg(172,100,rect(10,8,71,84,'#ffffe7')+
    series(9,i=>o(10,10+i*10,2,2,'#f2ddb3')+o(81,10+i*10,2,2,'#f2ddb3'))+
    rect(15,13,61,74,'#276057')+o(39,40,16,16,'#f7ce77')+stalk(62,76,.37,1,'#ffe4a5')+
    type(33,79,'稲便り','#fff6cc',10)+at(88,58,.85,stamp));
  const pressed=svg(170,300,stalk(110,295,1.4,4,'#ac7736')+stalk(140,281,1.1,6,'#d3a55a')+
    g('rotate(-12 104 240)',rect(55,229,100,25,'#f3c87299')));
  function spring(){
    const train=rect(5,8,141,26,'#224350',4)+rect(4,2,142,26,'#fffbe2',4)+
      rect(4,21,142,6,'#2d8478')+rect(4,19,142,2,'#e1a53b')+
      series(9,i=>rect(8+i*15,6,12,10,'#334f62',1)+rect(9+i*15,7,10,4,'#5b8798'))+
      l('M46 1l10-8-8-4h18','#345462',1.6)+rect(72,3,4,27,'#37605c')+o(143,20,1.9,2,'#fff7ae');
    const cloud=(x,y,s)=>at(x,y,s,p('M-75 0Q-55-10-35-9Q-24-29-5-22Q9-57 41-29Q66-34 69-15Q85-16 92-9L127-4Q80 1-75 0','#fffedf'));
    const tree=(x,y,z)=>at(x,y,z,l('M0 16V-6M-10-9L0 7 12-8','#55475a',3)+
      series(14,i=>o(r()*38-19,-r()*18,9,8,i%2?'#ee9d9f':'#f8c5b8')));
    return svg(536,268,grad('sky48',['#4685b1','#91ccda','#fff1cc'],true)+grad('water48',['#a8d3cb','#478699'],true)+
      rect(0,0,536,150,'url(#sky48)')+cloud(200,66,1.1)+cloud(53,74,.47)+cloud(460,53,.7)+
      series(17,()=>o(r()*550,12+r()*74,7+r()*50,r()+.25,'#fff7dd94'))+
      p('M0 96L80 44 128 78 164 70 229 109 260 90 326 63 359 82 450 39 480 61 510 58 536 68V146H0Z','#628da6')+
      p('M20 84L80 44 117 71 88 61 82 67 74 55 54 74 60 63ZM397 64L450 39 486 65 448 47 441 54 435 51Z','#e9f2e7')+
      p('M0 66Q126 112 170 106T290 105T536 73V145H0Z','#437579')+
      series(64,i=>o(i*9,126,11,6+r()*19,i%2?'#467b5a':'#56915d'))+
      series(6,i=>l(`M${i*108-10} 144v-63h-8m5 4h12`,'#395356',2))+l('M0 86Q53 96 98 86T206 86T314 86T422 86T530 86','#244656',1)+
      at(183,97,1,train)+rect(0,130,536,15,'#506d3c')+l('M0 132H536','#3d4253',3)+
      tree(52,118,1)+tree(99,125,.85)+tree(403,120,1.3)+tree(457,117,1)+
      rect(0,145,536,123,'url(#water48)')+
      '<g opacity=".45">'+at(183,178,1,g('scale(1 -1)',train))+tree(410,168,1)+'</g>'+
      series(108,()=>o(r()*536,146+r()*118,4+40*r(),r()+.4,'#dbf6e28c'))+
      p('M0 156L140 148 0 171ZM536 143L336 194 536 192V211H264L490 143Z','#54693f')+
      l('M536 147L310 198H536M0 158L113 151','#9db94f',5)+
      series(8,j=>series(14,i=>at(184+(i-4)*(13+5*j),161+1.82*j*j,.5+j*.17,
        p('M0 2l-4-9 4 5 2-9 1 10 5-5-6 8','#426a2f')+l('M0 0L-1-6','#acd35f',1))))+
      p('M-20 82Q22 76 65 36L110 9 127-6H95Q39 49-3 49Z','#483b4a')+
      series(74,()=>o(174*r()-10,r()*41-9,8+9*r(),6+r()*9,r()<.42?'#ee909a':'#ffcdca'))+
      series(54,()=>g(`translate(${r()*535} ${r()*265}) rotate(${r()*180})`,o(0,0,3.4,1.5,'#ffdfdb'))));
  }
  function bicycle(){
    const wheel=series(12,i=>g('rotate('+i*15+')',l('M0-32V32','#ffe5aa',.7)))+
      '<circle r="33" fill="none" stroke="#2c2233" stroke-width="5"/><circle r="30" fill="none" stroke="#fedaa0"/>'+o(0,0,4,4,'#2c2233');
    return at(88,256,.75,wheel+at(115,0,1,wheel)+
      l('M0 0L32-55 53 0H0L30-40M53 0L93-29M33-48L97-39 115 0M42-32L55-3M92-42L87-66H72M33-48L26-65M-18-41H38','#372638',5)+
      l('M0-2L30-55 53-2 92-31M35-50L94-41','#72b6b0',3)+
      rect(14,-69,27,7,'#442430',3)+o(53,0,9,9,'#382338')+l('M54 0L63 12h7','#f2c58a',2)+
      p('M95-65L131-70 126-45 101-43Z','#a5602b','#3e2932',3)+series(4,i=>l('M99 '+(-60+i*4)+'l28-3','#f5be71',1.6)));
  }
  const postbox=svg(564,296,grad('red48',['#9a2823','#ef5930','#e33c21','#a72223','#6a1c21'])+
    grad('cap48',['#942622','#ff7442','#e73726','#741c2b'])+
    p('M0 261Q205 248 275 255L564 236V296H0Z','#b36837')+
    p('M0 267Q228 254 350 246L564 240V296H0Z','#e49750')+
    series(80,()=>o(r()*564,266+r()*32,r()*10,1,'#f6c97780'))+
    o(427,279,112,9,'#53293880')+o(115,282,98,4,'#53293890')+bicycle()+
    at(373,54,1,rect(10,184,64,37,'#382132',5)+o(42,220,49,8,'#322031')+
    rect(-2,39,88,163,'url(#red48)',9)+o(42,196,44,7,'#862020')+
    rect(-6,183,96,11,'#7f2122',4)+rect(-6,183,96,5,'#c23a24',3)+
    p('M-9 40Q-6 9 35 7V1H49V7Q88 12 93 40Z','url(#cap48)','#742130',1.5)+
    l('M-1 30Q6 14 34 11M3 52V175','#ffb566',2)+
    rect(-12,37,108,10,'#78232b',5)+rect(-11,36,106,6,'#ed512a',3)+
    rect(10,51,64,25,'#851e22',4)+rect(13,56,58,14,'#301928',3)+
    p('M6 55L13 48H71L78 55Z','#ff8352')+l('M31 88H53M31 94H53M42 94V109','#fff4ce',4)+
    type(42,124,'P O S T','#fff8ce',10)+rect(19,134,46,32,'#762624',2)+rect(22,137,40,26,'#fff1c7')+
    type(42,154,'稲便り','#5d332e',11))+
    series(32,()=>stalk(470+100*r(),326,.32+r()*.48,-9+r()*33,r()<.5?'#89402c':'#f3ac3e')));
  return {spring:spring(),postbox,pressed,franks,bicycle};
})();
