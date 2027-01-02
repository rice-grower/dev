'use strict';
// 第99回。第57回に袋と注文を預け、絵と光だけを差し替える。
(()=>{
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const p=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
 const l=(d,c,w=1,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`;
 const box=(x,y,w,h,c,b=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}"/>`;
 const oval=(x,y,w,h,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${o}"/>`;
 const dot=(x,y,r,c,o=1)=>oval(x,y,r,r,c,o);
 const at=(x,y,k,g,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${g}</g>`;
 const grad=(id,cs,dir='v')=>{
  const tag=dir==='r'?'radialGradient':'linearGradient';
  return `<${tag} id="${id}" ${dir==='r'?'':dir==='h'?'x2="1" y2="0"':'x2="0" y2="1"'}>`+
   cs.map((c,i)=>`<stop offset="${i/(cs.length-1)}" stop-color="${c}" stop-opacity="${dir==='r'?1-i/(cs.length-1):1}"/>`).join('')+`</${tag}>`;
 };
 const palette={
  45:{sky:['#030722','#152f6b','#8091bb'],far:'#465f97',hill:'#1f3569',pine:'#101d41',field:['#dbf2ff','#82a9db','#607bb7'],cloth:['#080e2d','#203467','#0d193e','#273967','#101633'],paper:['#ffe0a4','#ffeeca','#deb996','#97a4c2'],wood:['#20182d','#5c3940','#986044','#362337'],lamp:'#ffb350',light:'#def6ff'},
  8:{sky:['#7cb1d8','#ffc7ba','#fff2be'],far:'#ad8ba6',hill:'#6d6586',pine:'#354f58',field:['#ffe8ac','#9ac8d2','#5488a0'],cloth:['#1c2650','#434574','#29335d','#52557a','#1e2c50'],paper:['#f9cb86','#ffefcf','#f2d2b4','#c79879'],wood:['#512c36','#ac6744','#e9ac70','#63333a'],lamp:'#ffe29d',light:'#ffede2'},
  21:{sky:['#035caa','#3cc7f3','#dbffe8'],far:'#4d9bbd',hill:'#286986',pine:'#144e51',field:['#e1f57b','#84c446','#22844d'],cloth:['#063351','#185e83','#074369','#226f93','#0b2e56'],paper:['#f6ca8c','#fff5d6','#f3e2bd','#adbaa9'],wood:['#342134','#976246','#d49654','#42272a'],lamp:'#ffe1a0',light:'#fffde1'},
  33:{sky:['#582554','#ed5633','#ffcd4b'],far:'#bf5352',hill:'#7f3749',pine:'#441e37',field:['#fff091','#ffb32e','#b44b16'],cloth:['#1a1339','#59355b','#2e224b','#594367','#1e1637'],paper:['#ffb347','#fff0ae','#f6b868','#bc6350'],wood:['#461c2a','#9d3724','#f38731','#58192d'],lamp:'#ffbd45',light:'#fff496'}
 };
 function shop(w){
  const s=palette[w],night=w===45,spring=w===8,summer=w===21,fall=w===33;
  let seed=9927;
  const r=()=> (seed=seed*16807%2147483647)/2147483647;
  const defs=grad('sky',s.sky)+grad('field',s.field)+grad('cloth',s.cloth,'h')+grad('wood',s.wood,'h')+
   grad('desk',[s.wood[0],s.wood[1],s.wood[3],s.wood[0]])+grad('bag',s.paper,'h')+
   grad('moon',['#fffcd5',s.light],'r')+grad('fire',['#fffcbd','#ff9932','#f64308'],'r')+
   grad('lamp',['#ffad37','#fff9bc','#ffc057'],'h')+grad('gold',['#ffdf8a','#fff1b0','#d58a2c'])+
   grad('box',['#ffc369','#ba602c','#8c3923']);
  const star=p('M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6',s.light);
  const x=fall?455:summer?514:528,y=fall?263:202;
  const sky=box(0,0,760,350,'url(#sky)')+(night?many(220,()=>dot(150+r()*610,134+r()*150,r()*1.2,'white',r()))+
   many(13,()=>at(174+r()*548,146+r()*102,.4+r()*.5,star)):many(31,()=>oval(170+r()*600,178+r()*107,r()*72,r()*2,s.light,r()*.62)))+
   dot(x,y,95,'url(#moon)',.68)+dot(x,y,night?29:26,'#fff7cb')+
   (night?many(10,()=>dot(x+r()*34-17,y+r()*32-16,1+r()*7,'#e4c791',.25)):'')+
   p('M90 238L211 198 241 216 255 211 346 260 413 237 497 280 620 217 743 260 760 346H90Z',s.far)+
   p('M157 216L211 198 241 216 255 211 300 237 252 220 240 226 215 209 209 216 198 210Z',s.light,night?1:.42)+
   p('M82 257Q160 220 287 260L327 254 454 300 532 274 601 280 760 213V360H90Z',s.hill)+
   many(118,()=>{const a=r()*650+135,b=316-r()*28-Math.abs(453-a)*.14;
    return at(a,b,.48+r()*.58,p('M0 0L-12 29H-7L-21 54H-13L-26 79V220H26V79L13 54H21L7 29H12Z',s.pine)+
      (night?p('M0 0L-12 29 0 24 12 29ZM-7 29L-21 54 1 45 21 54 0 40Z',s.field[1],.68):''))});
  const house=box(-45,-36,90,36,s.wood[0])+box(-37,-28,72,23,night||fall?s.lamp:s.paper[2])+
   many(8,i=>l('M'+(i*9-36)+' -28v23',s.wood[0],i%2?1:3))+l('M-40-17H37',s.wood[0],2)+
   p('M-56-31L-24-56H26L59-31Z',night?s.field[0]:s.hill)+l('M-56-31H59',s.wood[0],3)+
   (night?oval(0,-14,64,39,'url(#fire)',.34):'');
  const fields=box(90,333,670,160,'url(#field)')+at(286,335,1,house)+at(465,335,.53,house)+at(651,335,.78,house)+
   many(6,i=>p(`M133 ${338+i*i*5}q347 ${13-i*8} 670 -6v${i+2}Q565 ${352+i*i*4} 133 ${341+i*i*5}`,night?s.field[2]:s.pine,.68))+
   (summer||fall?many(560,()=>at(140+r()*630,340+r()*121,.4+r(),p('M0 2L-6-10 0-5 3-17 3-4 7-8 3 2Z',fall?'#ad4314':'#116443',.66))):
    many(86,()=>oval(x+(r()-.5)*93,338+r()*117,1+r()*20,r()*1.4,s.light,r()*.86)));
  const petal=p('M0 0Q-10-7-4-14L0-11 4-14Q11-8 0 0','#ffd9de')+p('M0-1L-2-8 2-8Z','#ff8396');
  const flower=many(5,i=>at(0,0,1,petal,72*i))+dot(0,0,2.6,'#ed9532');
  const leaf=p('M0 0L-14-3-8-7-20-19-6-13 0-32 6-11 20-20 11-8 17-6Z',fall?'#e34318':'#3dae3a')+p('M0 0V-29L2-9 17-17Z',fall?'#ffc438':'#abe850');
  const branch=l('M780 142Q690 200 678 253T591 332',s.wood[0],9)+l('M737 176L668 181 624 216M695 214L638 250 599 250M651 299L721 253 733 229',s.wood[0],4)+
   (night?l('M757 146Q690 190 675 245T592 328M731 170L666 178 631 207M683 215L631 245H602M658 290L716 250',s.field[0],6):
    many(78,()=>{const t=r();return at(749-139*t+r()*77-36,156+161*t+r()*48-24,.48+r()*.7,spring?flower:leaf,r()*360)}));
  const twigs=l('M713 187L696 145 670 129M644 203L621 184M702 270L672 288 643 283M686 230L731 214 749 190M630 319L609 290 588 283',s.wood[0],2);
  const outside=sky+fields+twigs+branch+(night||spring?many(72,()=>at(165+r()*590,135+r()*313,.25+r()*.62,night?dot(0,0,2.7,'white',.8):petal,r()*360)):'');
  const ear=color=>l('M0 0Q15-88 92-52M0 0Q27-62 54-43M0 0Q-4-34 5-50',color,2)+
   many(10,i=>at(26+i*7,-46-Math.sin(i*.38)*16,.92,oval(0,0,6,2.6,color),-44+i*10))+
   many(8,i=>at(38+i*7,-46-Math.sin(i*.39)*9,.88,oval(0,0,6,2.5,color),-22+i*12));
  const curtain=many(3,i=>{
   const dx=summer?30-i*16:4;
   return at(162+202*i,35-i*10,1,
    many(4,j=>box(11+j*48,-18,12,26,s.cloth[0],3))+
    p(`M0 0H198L${196+dx} 128q-83 ${summer?-37:6} -193 12Z`,'url(#cloth)')+
    many(65,j=>l(`M${j*3} 0l${dx} ${summer?112:124}`,s.light,.46,.11))+
    l(`M7 5H192L${190+dx} 122q-83 ${summer?-37:6} -181 12Z`,s.light,.9,.45)+
    at(46+dx,summer?100:114,1.14,ear(s.paper[1]),-7));
  });
  const interior=box(0,0,150,480,'url(#wood)')+box(0,0,760,21,s.wood[0])+
   box(134,0,16,450,s.wood[0])+box(151,0,4,455,s.wood[2])+
   many(58,()=>l(`M${r()*135} 0v480`,s.wood[0],r()*3,.4))+
   l('M150 26L760 1',s.wood[0],14)+l('M150 23L760 -2',s.wood[2],3)+curtain+
   box(135,449,625,31,s.wood[3])+box(135,449,625,5,s.wood[2])+
   box(0,471,760,329,'url(#desk)')+many(172,()=>oval(r()*760,471+r()*329,r()*134,r()*1.6,r()>.4?s.wood[2]:s.wood[0],r()*.33))+
   many(4,i=>l(`M0 ${501+i*92}l760 ${-4+i*3}`,s.wood[0],2,.78))+
   p('M438 455L750 467 760 680 58 739Z',s.light,night?.13:.19);
  const lamp=at(130,402,1,
   oval(27,137,246,153,'url(#fire)',night||fall?.94:.42)+
   box(-45,-74,90,147,s.wood[0],3)+box(-36,-61,72,121,'url(#lamp)')+
   many(3,i=>l(`M${i*29-29}-61V62`,s.wood[0],4))+l('M-37-24H37M-37 25H37',s.wood[0],4)+
   box(-50,-75,100,9,'url(#wood)')+box(-50,64,100,12,'url(#wood)')+
   dot(0,0,133,'url(#fire)',night||fall?.67:.23));
  const book=at(161,558,1,oval(0,11,162,20,s.wood[0],.7)+
   p('M-148-59Q-76-89 0-48Q65-94 154-83L164-9Q75-20 0 10Q-82-13-131 7Z',s.wood[0])+
   many(4,i=>at(0,-i*4,1,p('M-146-53Q-80-85 0-42Q65-90 155-73L158-6Q76-16 0 8Q-83-12-128 4Z','url(#bag)')+
    l('M-129 4Q-83-12 0 8Q76-16 158-6','#9b5725',1)))+
   many(7,i=>l(`M-118 ${-65+i*6}q61 -12 105 9`,'#985935',.9,.42))+l('M0-59V-8','#a15b27',3));
  const rice=oval(0,0,8,3.9,'#bb681f')+oval(0,-.4,7.4,3.4,'url(#gold)')+l('M-4 -1H4','#fff3bd',.9);
  const masu=at(617,537,1,oval(10,89,136,24,s.wood[0],.65)+
   p('M-117-24L-26-72 124-44 22 7Z','#ffbc66')+p('M-99-26L-22-64 105-42 21 0Z','#5e3025')+
   p('M-99-26Q-12-121 105-42L21 0Z','#c5852e')+
   many(145,()=>{const a=r()*135-66;return at(a,-10-Math.abs(a)*.34-r()*25,.67+r()*.35,rice,15+r()*170)})+
   many(245,()=>{const a=r()*175-87;return at(a,-29-r()*(65-Math.abs(a)*.48),.75+r()*.6,rice,r()*160)})+
   p('M-117-29L25-2V104L-117 76Z','url(#box)')+p('M25-2L124-46V55L25 104Z',s.wood[1])+
   many(33,i=>l(`M-113 ${-22+i*3}l134 25 98-44`,s.wood[0],.74,r()*.42))+
   many(4,i=>at(25,4+i*25,1,p('M0 0L14-7V4L0 11Z','#d67d32')+p('M0 12l-13-3v11l13 3Z','#91421e')))+
   l('M-115-29L25-2 123-46','#ffcf85',5));
  const crest=dot(0,0,57,'#18294e')+dot(-15,-15,20,'#ffcf6d')+dot(-8,-21,19,'#18294e')+
   at(-25,47,.81,ear('#ffdb83'),-10)+at(-14,54,.58,ear('#edb357'),7)+
   many(13,()=>dot(3+r()*32,-17-r()*16,r()*1.3,'#ffe5a6'));
  const cord='M-105-4Q-57-11 0 0Q48-3 104 7M0 0C-86-6-43-56 0 0C79 16 78-65 0 0L-52 67M0 0L54 75';
  const bag=at(371,531,1,oval(23,119,167,20,'#130e23',.59)+
   p('M-70-161L104-162 120-124 110 125-116 115Z','url(#bag)')+
   p('M104-162L120-124 110 125 86 85Z','#925433',.7)+p('M-116 115L-74-140-81 77Z','#fff1bc',.58)+
   p('M-116 115L-84 86 88 85 110 125Z','#a16338',.25)+p('M-70-161H104L89-138-52-141Z','#fff5d8',.64)+
   l('M-67-157L99-157 89-138-53-141Z','#c49862',1.3)+l('M-110 112L-85 85M108 121L83 84 91-128','#a37251',2,.61)+
   at(8,-72,1,crest)+at(2,4,1,l(cord,'#4e2928',9,.36))+
   l(cord,'#a42a1d',8)+at(0,-2,1,l(cord,'#ffead0',3.5))+at(0,2,1,l(cord,'#f15e2c',1.3))+
   many(5,i=>l('M'+(i*3-7)+' -7l-2 14',i%2?'#d19759':'#fff3cb',3)));
  const near=at(790,584,1.65,ear('#f5b842'),202)+at(770,619,1.48,ear('#ffe196'),186)+
   many(26,()=>at(471+r()*264,661+r()*59,.85+r()*.4,rice,r()*148));
  return `<svg class="shop99" viewBox="0 0 760 800" aria-hidden="true"><defs>${defs}</defs>${outside+interior+lamp+book+masu+bag+near}</svg>`;
 }
 const board=document.querySelector('#board');
 let light=Number(new URLSearchParams(location.search).get('light'));
 if(!Object.hasOwn(palette,light))light=8;
 function paint(){
  board.dataset.light=light;
  document.querySelectorAll('button[data-light]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.light)===light));
  const scene=board.querySelector('[data-key="E"] .viewD');
  if(!scene)return;
  scene.querySelector('.shop99')?.remove();
  scene.insertAdjacentHTML('afterbegin',shop(light));
 }
 document.querySelector('#mono').onclick=e=>{
  const b=e.currentTarget;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 };
 document.querySelector('nav').onclick=e=>{
  if(!e.target.dataset.light)return;
  light=Number(e.target.dataset.light);
  const url=new URL(location.href);
  url.searchParams.set('light',light);
  history.replaceState(history.state,'',url);
  paint();
 };
 new MutationObserver(paint).observe(board,{childList:true});
 paint();
})();
