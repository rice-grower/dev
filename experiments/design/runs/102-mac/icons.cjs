// 第102回　原画は正方形。角の丸みは比較画面だけに付ける。
const fs=require('node:fs');
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const path=(d,f,attrs='')=>`<path d="${d}" fill="${f}" ${attrs}/>`;
const stroke=(d,c,w)=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`);
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const group=(t,s)=>`<g transform="${t}">${s}</g>`;
const paint=id=>'url(#'+id+')';
function grad(id,colors,rad=false){
 const tag=rad?'radialGradient':'linearGradient';
 return `<${tag} id="${id}" ${rad?'':'x2=".28" y2="1"'}>`+colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c.slice(0,6)}" stop-opacity="${c.length>6?parseInt(c.slice(6),16)/255:1}"/>`).join('')+`</${tag}>`;
}
const defs=Object.entries({
 amber:'fff9bf ffda6b e69324 a34a0f',foil:'c17728 fff5ba f4ab3b fff3a8 d98a26',
 jade:'053139 08605b 123438',sky:'060f32 19366a 5883a3 f6ae67',
 leaf:'c7eb48 78b528 287d31 0a4637',mist:'4199b2 aae8de fcf9bd 7da044',
 paper:'fffbdf fdeabb e2bb80',blue:'30537c 192f54 081833',sun:'fffaf1 ffe3ad f3ac66',
 sea:'071537 203478 29639c 94b6bb',space:'070e36 192762 334e9e 76cdd1',
 cloth:'163344 0c2339 081431',water:'f9ffff 5ec9dc 166490 053851 8be8fa',
 red:'ff6a39 ce3321 9c170e'
}).map(([id,v])=>grad(id,v)).join('')+grad('halo','fffbc8ff ffc54c70 f8a54a00',true)+grad('neb','fff0d9de e8a2fa66 8261fa00',true)+grad('pool','62eccebb 1a9a9200',true)+
`<filter id="under" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#050e21" flood-opacity=".55"/></filter>
<pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3H6M3 0V6" stroke="#fff" stroke-opacity=".085" stroke-width="1.7"/></pattern>`;
const shadow=s=>'<g filter="url(#under)">'+s+'</g>';
const star=(x,y,r)=>group(`translate(${x} ${y}) scale(${r/20})`,path('M0-24Q2-2 17 0Q2 2 0 24Q-2 2-17 0Q-2-2 0-24','#fffbd9'));
let seed=102;
const random=()=>((seed=seed*16807%2147483647)/2147483647);
const stars=n=>rep(n,()=>dot(512*random(),512*random(),.5+random()**5*2.4,['#fff8d7','#bae9ff','#ffffffa1'][Math.floor(3*random())]));
const husk='M-4 -219C20 -184 100 -170 108 -46C116 78 66 167 7 214Q-1 222 -9 211C-88 145 -124 29 -99 -82Q-84 -152 -4 -219Z';
const pivot=s=>group('translate(256 256) rotate(35)',s);
const grain=path(husk,paint('amber'),'stroke="#ffeb99" stroke-width="6"')+
 path('M-4 -213 Q-145 -26 5 209Q-76 -1 -4 -213','#fff2ab')+
 path('M-4 -211Q139 2 7 212Q93 -9 -4 -211','#b46312')+
 path('M-4 -211C27 -159 46 -35 5 202Q74 -37 -4 -211','#ffef89')+
 path('M-4 -187Q-35 14 6 207Q-9 0 -4 -187','#d38721')+
 stroke('M-65 -112Q-112 4 -37 144','#fff6ba',5)+stroke('M54 -144Q119 -47 63 113','#ffd262',5)+
 path('M5 209L25 189L17 216L7 226L-8 217L-18 197Z','#cd7d25');
const A=dot(134,138,260,paint('pool'))+shadow(pivot(grain))+star(266,111,19)+dot(322,139,5,'#fff5b5');
function spike(x,y,r,s){
 let p=stroke('M0 0 Q-5 -323 -271 -242','#f4b347',8);
 for(let j=0;j<6;j++){
  const X=-260+j*37,Y=-245+2.1*j*j;
  const t=1-j*.103;
  const u=-10*t*(1-t)-271*t*t,v=-646*t*(1-t)-242*t*t;
  p+=stroke(`M${u} ${v} Q${X+15} ${v+3} ${X} ${Y+10} l-34 62`,'#fed378',4);
  for(let i=0;i<3;i++)p+=group(`translate(${X-i*17} ${Y+10+i*31}) rotate(${i*15-14})`,path('M0 0Q-25 21 0 54Q24 21 0 0',paint('amber'),'stroke="#8c4515" stroke-width="1.6"')+stroke('M-4 10Q-11 23 -2 41','#fff1aa',3));
 }
 return group(`translate(${x} ${y}) rotate(${r}) scale(${s})`,p);
}
const B=stars(95)+dot(191,181,211,paint('halo'))+dot(191,181,116,paint('paper'))+
 path('M0 337L66 292L127 311L243 229L312 284L416 220L512 278V512H0','#305087')+
 path('M0 308L134 351L238 311L322 322L512 284V512H0','#15295a')+
 path('M0 370Q200 333 512 371V512H0',paint('sea'))+
 rep(14,i=>stroke(`M${153+random()*55} ${365+i*10}h${12+random()*52}`,'#ffe6a0',3))+
 path('M512 515H300Q362 402 512 342Q396 425 382 466Q442 393 512 408','#f6ac31')+
 path('M0 512V392Q68 397 132 488Q89 448 38 440L122 512','#db8525')+
 shadow(spike(456,534,-4,1.02))+star(363,88,14)+star(397,127,7);
const C=rep(14,i=>dot(random()*512,random()*380,random()*43,'#fffddd55'))+
 path('M0 425Q213 283 512 360V512H0','#7eb330')+path('M0 430Q340 419 512 242V512H0','#286e41')+
 path('M-18 388Q360 326 519 83Q472 375 0 507Z',paint('leaf'))+
 path('M0 391Q365 324 518 85Q351 375 0 417','#e7f564')+stroke('M0 453Q377 339 490 151','#cce854',5)+
 group('translate(249 210)',shadow(dot(0,0,114,paint('water')))+dot(0,0,113,'none').replace('fill="none"','fill="none" stroke="#e9fffc" stroke-width="6"')+
 path('M-94 25Q-45 99 82 33Q30 113-53 84Z','#a4fbcd')+path('M-97 -17Q-69 -119 44 -85Q-58 -80 -97 -17','#fff')+dot(-62,-50,17,'white')+dot(-79,-18,7,'white'))+star(329,130,48)+dot(329,130,59,paint('halo'));
const D=group('rotate(-12 256 256)',shadow(
 `<rect x="96" y="62" width="320" height="401" rx="27" fill="#0c1933"/><rect x="106" y="75" width="305" height="376" rx="19" fill="url(#paper)"/><rect x="91" y="48" width="314" height="384" rx="23" fill="url(#blue)"/><rect x="91" y="48" width="314" height="384" rx="23" fill="url(#weave)"/>`+
 path('M311 425H352V483L332 467L311 483Z','#ca311a')+stroke('M136 50V428','#0c1d3b',8)+
 rep(5,i=>stroke(`M92 ${90+i*74}h39`,'#fdd685',6))+
 `<rect x="175" y="111" width="188" height="246" rx="7" fill="url(#paper)"/>`+
 group('translate(270 233) rotate(37) scale(.25)',path(husk,'#dfa83c','stroke="#754223" stroke-width="10"')+stroke('M-3 -188Q52 4 5 194','#844b2b',9))+
 path('M324 184C224 107 145 289 262 317C356 340 389 147 249 161C306 137 358 176 354 242C349 348 202 362 187 254C177 166 273 114 324 184',paint('red'),'fill-rule="evenodd"')+
 stroke('M324 184C224 107 145 289 262 317C356 340 389 147 249 161','#c7331a',12)));
const E=shadow(group('translate(18 44) scale(4.76)',path('M23 34Q24 5 50 5Q77 5 77 34L88 47H70L65 34',paint('amber'))+
 path('M24 26Q50 33 76 26V34H24Z','#50764a')+path('M7 38Q51 26 92 38Q68 47 7 38','#72412a')+stroke('M7 38Q51 26 92 38','#ffe493',2)+stroke('M29 22Q32 11 47 10','#fff3ac',1.5)))+
 '<text x="256" y="365" text-anchor="middle" font-family="Georgia,serif" font-size="139" font-weight="bold" fill="#152844">r(i.c)o</text>';
// 第101回の穂先の座標を保ち、切り離した茎を右下に伸ばす。
const grains=[[-259,5,35],[-246,-5,44],[-228,-16,57],[-207,-22,67],[-240,10,16],[-231,-4,20],[-220,8,-4],[-208,16,8],[-197,1,5],[-187,5,-7],[-179,-5,-17],[-167,-6,-24],[-213,-48,78],[-196,-44,73],[-177,-36,68]];
const F=stars(48)+group('translate(654 238) scale(1.96)',stroke('M-109 141 Q-84 52 -137 -7 M-109 18 Q-177 -77 -267 13 M-137 -7 Q-173 -24 -210 18 M-163 -19 Q-191 -14 -186 10 M-197 -23 Q-229 -22 -247 25 M-140 -9 Q-179 -58 -221 -48','#efb855',4)+
 grains.map(([x,y,a])=>group(`translate(${x} ${y}) rotate(${a})`,path('M0 0C-9 5-7 19 0 26C8 16 8 5 0 0M0 3Q-3 10 0 21Q-1 10 0 3',paint('foil'),'fill-rule="evenodd"'))).join('')+
 path('M-110 18Q-144 -51 -180 -66Q-127 -47 -110 18M-105 136Q-146 65 -229 49Q-148 83 -105 136M-106 138Q-95 84 -67 50Q-80 96 -106 138',paint('foil'))+
 dot(-278,40,53,paint('halo'))+star(-278,40,28));
const night=dot(380,80,350,paint('pool'))+stars(38);
const skySeed=
 `<defs><clipPath id="inside">${path(husk,'white','transform="translate(256 256) rotate(35)"')}</clipPath></defs>`+
 shadow(pivot(path(husk,paint('foil'),'stroke="#ffc963" stroke-width="18"')))+
 '<g clip-path="url(#inside)">'+path('M0 0H512V512H0',paint('space'))+dot(270,283,147,paint('pool'))+
 group('rotate(21 256 256)',`<ellipse cx="255" cy="245" rx="190" ry="52" fill="url(#neb)"/>`+
 rep(230,()=>dot(70+random()*360,243+(random()+random()+random()-1.5)*35,random()*1.9,'#fffce1c0')))+stars(440)+
 path('M60 367L134 295L168 323L208 308L249 352L317 310L409 388V491H0','#374575')+
 path('M84 371L127 345L161 366L208 337L274 378L339 360V492H84','#142248')+
 dot(273,203,50,paint('halo'))+star(273,203,32)+star(203,281,16)+star(333,146,11)+star(291,291,8)+'</g>'+
 pivot(stroke('M-3 -201Q-164 -19 5 207','#fff2b5',5)+path('M-9 -212Q145 -97 6 211Q179 -38 -9 -212',paint('foil'))+stroke('M5 211L9 223','#ffc755',10));
// G2 は同じ星空と籾の間に、左へ垂れた一穂だけを差し込む。
const ripe=stroke('M274 204C223 43 90 63 69 223','#e6ad48',6)+
 stroke('M218 115Q126 78 103 226M179 96Q120 88 76 164M201 105Q156 113 142 187M226 124Q193 121 175 154','#e7b04b',3.8)+
 [[91,143,48],[80,168,36],[73,194,25],[69,217,12],
 [108,121,6],[97,147,-9],[84,174,-14],[75,202,-23],
 [144,102,31],[137,123,11],[121,152,9],[111,179,6],[104,206,-7],
 [174,105,17],[159,133,-4],[145,157,-14],[141,182,-15],
 [200,117,-3],[187,134,-2],[172,155,-10]].map(([x,y,a])=>
 group(`translate(${x} ${y}) rotate(${a})`,
 path('M0 0C-12 9 -15 26 0 42C13 29 13 13 0 0',paint('amber'),'stroke="#91521c" stroke-width="1.5"')+
 path('M0 3Q-9 21 -1 36Q-5 18 0 3','#fff2ad'))).join('');
const G=night+skySeed, G2=night+ripe+skySeed;
for(const [k,content] of Object.entries({A,B,C,D,E,F,G,G2})){
 const bg={A:'jade',B:'sky',C:'mist',D:'sun',E:'paper',F:'cloth',G:'blue',G2:'blue'}[k];
 fs.writeFileSync(k+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024"><defs>${defs}</defs><rect width="512" height="512" fill="url(#${bg})"/>${content}</svg>`);
}
