'use strict';
// 思案の栞 D。引き戸の向こうに朝の棚田。紙と湯呑みは手前の机に置く。
const window45=(()=>{
  let n=45;
  const r=()=>((n=n*16807%2147483647)/2147483647);
  const p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const l=(d,c,w)=>p(d,'none',c,w);
  const e=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const g=(t,a)=>`<g transform="${t}">${a}</g>`;
  const f=(x,y,z,a)=>g(`translate(${x} ${y}) scale(${z})`,a);
  const blossom=(x,y,z)=>f(x,y,z,series(5,i=>g('rotate('+i*72+')',p('M0 0C-9-3-5-14-2-12L0-10 2-12Q9-7 0 0',i%2?'#fff6dc':'#ffdbcc','#ffc7af',.6)))+e(0,0,2,2,'#d87955'));
  const swallow=(x,y,z)=>f(x,y,z,p('M-24-12Q-10-13 0-2Q5-19 22-24Q9-14 6-5L4 0 8 11 1 5-6 12-2 2Q-12-9-24-12','#344657'));
  const hill=(y,c)=>p('M0 '+y+series(19,i=>'L'+(32*i+5)+' '+(y-12*Math.sin(i*1.2)-r()*13))+'V143H0Z',c);
  const house=(x,y,z)=>f(x,y,z,p('M-11 1V-10H10V1','#ffebbd')+p('M-16-9L-8-17H6L15-9','#445553')+p('M-8 0V-6H2V0','#936c54'));
  const gradient=(id,c,d)=>`<linearGradient id="${id}45" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
  const deskPaint=gradient('desk','#b66b40','#764132')+gradient('cup','#fff1cd','#76a0a2');
  const sky=gradient('air','#83baca','#ffdfad')+gradient('lake','#abd3c2','#6fadb1')+
    '<radialGradient id="glow45"><stop stop-color="#ffefa3"/><stop offset="1" stop-color="#fffbd200"/></radialGradient>'+
    p('M0 0H564V118H0Z','url(#air45)')+e(363,58,104,94,'url(#glow45)')+e(363,54,30,30,'#fff9d8')+
    series(17,()=>e(r()*558,25+r()*54,14+r()*63,.4+r()*1.2,'#fff6db83'))+
    hill(95,'#bbada0')+hill(105,'#7e9894')+hill(119,'#4f7773')+
    p('M0 116H564V200H0Z','url(#lake45)')+
    series(99,i=>e(i*6,119-r()*4,3+r()*7,4+r()*5,i%3?'#56806a':'#799065'))+
    house(202,124,.63)+house(226,123,.92)+house(243,124,.52)+house(427,121,.65)+
    series(100,()=>e(363+(r()-.5)*60,125+r()*59,r()*18,r()*1.1,'#fff9c2a0'))+
    series(48,()=>e(r()*558,125+r()*62,3+r()*36,r(),'#fffbda75'))+
    series(4,i=>p(`M0 ${123+i*14}Q${224-i*27} ${126+i*13} ${323-i*26} ${132+i*19}Q${170-i*16} ${129+i*21} 0 ${128+i*24}`,'#a8b750','#628552',1.8))+
    p('M564 125Q460 129 400 142L537 138 385 181H564Z','#69864c')+
    l('M558 126Q465 131 400 142M537 138L385 181','#cbd071',3)+
    swallow(258,48,.92)+swallow(301,37,.47);
  const branch=l('M-8 68Q67 61 119 25L170-9M51 53L88 11M93 38L159 43 208 27M131 18L120-6','#643c36',4)+
    series(34,i=>{const x=20+r()*164;return blossom(x,(i%3?65-x*.32:38)+(r()-.5)*39,.38+r()*.65)})+
    blossom(64,75,1.15)+blossom(97,32,1.22)+blossom(172,39,1.06)+
    series(8,()=>g(`translate(${r()*182+42} ${r()*80+46}) rotate(${r()*100})`,e(0,0,4,1.9,'#ffe0d3')));
  const wood=p('M0 0H13V180H0ZM547 0H564V180H547ZM502 0H513V180H502ZM64 0H72V180H64Z','#663f32')+
    l('M13 0V168M72 0V168M501 0V168M547 0V168','#e9ad65',2)+
    p('M0 170H564V364H0Z','url(#desk45)')+p('M0 168H564V185H0Z','#eaa25e')+p('M0 180H564V190H0Z','#6d382b')+
    series(65,()=>l(`M${r()*630-100} ${193+r()*174}q60 -2 ${100+r()*55} 0`,'#ffcb7e40',r()*1.9))+
    p('M52 191H371L536 364H120Z','#ffcf7c22');
  const cup=f(481,239,1,e(10,37,63,21,'#45233285')+e(0,33,58,20,'#493134')+e(0,30,57,19,'#813e29')+e(0,29,47,15,'#44242b')+
    p('M-40-8Q-39 35-23 39Q0 47 23 39Q39 33 40-8Z','url(#cup45)','#634232',1.2)+
    series(7,i=>l(`M${-35+i*10} 4l${(3-i)*3} 29`,'#427a83',1.3))+
    e(0,-8,40,14,'#fff3cc')+e(0,-8,36,11,'#997548')+e(0,-6,35,9,'#8b9036')+e(-9,-9,18,3,'#ede6799a')+
    l('M0-23C-29-54 31-53 3-93M-12-27Q-25-40-12-58','#fff9e4ae',3));
  const pencil=g('translate(410 345) rotate(-25)',p('M0 0L22-6H139V6H22Z','#ffd49f')+p('M0 0L7-2V2Z','#302128')+
    p('M22-6H139V6H22Z','#ac352a')+l('M23-3H136','#f4764e',3)+p('M123-6H133V6H123Z','#ffd486'));
  // 窓の内側は一枚だけ。風景は上端168pxに収める。
  const front=wood+cup+pencil+blossom(428,211,.76)+blossom(51,343,.7);
  const wash=(id,c,d)=>gradient(id,c,d)+p('M0 0H564V168H0Z','url(#'+id+'45)');
  function railway(){
    const cloud=(x,y,z)=>f(x,y,z,p('M-80 0Q-74-10-48-10Q-39-30-18-22C-10-55 31-58 39-22Q51-29 60-13Q93-12 96 0Z','#fffce9')+
      p('M-68 0Q-48-4-31-5Q-23-19-7-14Q20-24 36-8L82 0Z','#d6ecec'));
    const bank=series(94,i=>e(i*6,86-r()*8,5+r()*5,6+r()*8,i%3?'#41766a':'#628e69'));
    const pole=(x,y,z)=>f(x,y,z,l('M0 0V-78M-10-71H10M-6-70V-76M6-70V-76','#334a48',3)+l('M2-1V-68','#eab56c',1.6));
    const flowers=series(136,i=>{
      const x=r()*564,y=135+r()*50,z=.25+(y-135)/72;
      return f(x,y,z,l('M0 20Q-2 8 0 0','#427439',1.6)+p('M0 17Q-9 14-11 5Q-3 5 0 17Q3 8 10 9Q7 15 0 17','#5f9836')+
        series(5,j=>e((j%2?1:-1)*(2+r()*3),j*3-6,2+r()*2,3,j<2?'#fffaa4':'#ffcf32')));
    });
    return wash('blue','#3a98c8','#f9f6ce')+cloud(134,58,1.35)+cloud(235,56,.71)+cloud(478,38,.86)+
      hill(76,'#79a4a7')+hill(87,'#517e7b')+bank+
      p('M0 88H564V169H0Z','#c0ca4d')+p('M97 94L438 117 503 168H113L267 142Z','#abd5c5')+
      series(42,()=>e(215+r()*226,110+r()*42,2+r()*20,1,'#ffffdaaf'))+
      p('M0 92L229 89 564 115V146L226 108 0 114Z','#5c703f')+
      p('M173 91L564 113V124L173 95Z','#655446')+l('M173 91L564 113','#ebcb8f',3)+
      l('M174 88L564 111M170 90L564 116','#423e39',1.5)+
      pole(117,95,.6)+pole(203,96,.74)+pole(430,119,1.18)+pole(528,130,1.56)+
      l('M0 44Q62 70 117 51Q163 66 203 42Q315 66 430 34Q475 50 528 17L584 11','#4e6364',1.2)+
      timeCovers.localTrain(294,48,1.25)+
      p('M0 105Q94 113 187 140L70 168H0ZM564 123Q470 128 384 168H564Z','#6e9c38')+
      series(130,()=>e(r()*570,132+r()*39,3+r()*6,2,r()<.6?'#e1c53b':'#b8c13c'))+flowers;
  }
  function shower(){
    const bamboo=(x,y,z,c)=>f(x,y,z,l('M0 32Q8-80-28-190',c,9)+
      series(5,i=>l(`M${-2-i*i*.63} ${-i*32}l10 -1`,'#98baa591',2))+
      series(4,i=>g(`translate(${-i*i*2} ${-i*42}) scale(${i%2?-1:1} 1)`,
        l('M0 1Q30-29 73-36',c,2)+series(8,j=>g(`translate(${14+j*8} ${-11-j*3.6}) rotate(${-47+r()*85})`,
          p('M0 0Q19-5 33 17Q14 12 0 0',c))))));
    const parasol=f(327,58,1.05,
      l('M1 3L-1 17','#422e36',1.4)+e(-4,5,4,4,'#38303c')+
      p('M-6 8L-2 8L1 20H-10Z','#563345')+l('M-2 10L0 14M-8 20L-9 23M-2 20L0 23','#30283b',1.8)+
      p('M-27 3Q-2-24 26 4Q15 1 10 5Q0 2-8 5Q-20 0-27 3','#d94b37')+
      l('M-16 1Q-10-7 0-10Q8-8 14 1M-3 2L0-10V-13','#ffb16c',1.3));
    return wash('mist','#729b9f','#f3ecd5')+hill(74,'#92b4b1')+hill(91,'#649393')+
      series(100,i=>e(5.7*i,107,6,14+r()*25,'#426f72aa'))+
      series(25,()=>e(564*r(),67+r()*42,40+r()*114,2+r()*3,'#dbebde4a'))+
      p('M0 110H564V168H0Z','#568484')+series(84,()=>e(564*r(),111+57*r(),1+r()*28,r(),'#b5d5c7b5'))+
      l('M148 115Q287 199 432 115','#324f5480',9)+
      series(3,i=>l(`M${151+i*4} 116Q287 ${43+i*6} ${432-i*4} 116`,i===1?'#efb98c':'#6e3b30',5))+
      parasol+series(15,i=>l(`M${151+i*20} ${115-34*(1-((i-7)/7)**2)}v-19`,'#853b31',3))+
      l('M151 100Q291 30 432 100','#ac4931',4)+
      p('M0 89L100 95 217 121 178 128 0 149ZM564 86L461 94 367 119 411 129 564 150Z','#305c52')+
      series(14,i=>bamboo(i%2?442+r()*138:r()*135,110+r()*23,.42+r()*.49,'#2a655ccb'))+
      bamboo(29,153,1.23,'#143d3d')+bamboo(111,188,1.24,'#1c4943')+bamboo(539,140,1.13,'#1c4943')+
      series(82,()=>l(`M${r()*580} ${r()*176-20}l-4 16`,'#d8fffa59',1))+
      series(20,()=>g(`translate(${134+r()*322} ${120+r()*46})`,l('M-10 0q10 4 20 0q-10 -3-20 0','#d1efe2ae',.9)));
  }
  function moon(){
    const village=series(14,i=>{
      const x=i*28+80,y=121+r()*6,z=.32+r()*.48;
      return f(x,y,z,p('M-13 0V-14H13V0','#283244')+p('M-18-12L-8-23H8L18-12','#151d37')+
        p('M-9-3V-9H-4V-3ZM0-3V-9H7V-3','#ffca76')+e(0,-7,24,21,'url(#light45)'));
    });
    return wash('night','#172348','#9d8bb5')+
      '<radialGradient id="light45"><stop stop-color="#f9dc8744"/><stop offset="1" stop-color="#fff2b100"/></radialGradient>'+
      series(118,()=>e(r()*564,r()*99,.3+r(),.8,'#fff8daa8'))+
      e(229,57,113,107,'url(#light45)')+e(229,57,41,41,'#fff1bc')+
      series(12,()=>e(230+r()*134,46+r()*36,30+r()*76,.4+r()*1.1,'#fbe2bd66'))+
      hill(99,'#61567e')+hill(115,'#3c4467')+hill(124,'#1b2f49')+
      p('M0 125H564V168H0Z','#293c5a')+village+
      series(92,()=>e(229+(r()-.5)*69,126+r()*44,r()*19,.2+r(),'#ffe9adba'))+
      series(76,()=>e(r()*554,126+r()*45,r()*25,.2+r(),'#ecd7cb53'))+
      p('M0 117Q98 124 169 150L80 168H0ZM564 105Q477 122 314 168H564Z','#102439')+
      g('translate(564 0) scale(-1.1 1.1)',branch)+
      series(23,()=>g(`translate(${315+r()*250} ${102+r()*70})`,e(0,0,8,8,'url(#light45)')+e(0,0,1,1,'#ffc780')));
  }
  const views=[['朝の燕',sky+branch],['菜の花の田園線',railway()],['春雨の橋',shower()],['朧月の里',moon()]];
  const svg=index=>`<svg width="564" height="364" viewBox="0 0 564 364" aria-hidden="true">
    <defs>${deskPaint}</defs>
    <svg width="564" height="168" overflow="hidden">${views.map(([,art],i)=>
      `<g data-pane="${i}" opacity="${i===index?1:0}">${art}</g>`).join('')}</svg>
    ${front}</svg>`;
  return {names:views.map(([name])=>name),svg,cup,pencil};
})();

// 栞が見えている間だけ自動送り。手帳の状態と窓の時刻は切り離す。
const scenery45=(()=>{
  const {names,svg}=window.desk93??window45;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const trainFirst=new URLSearchParams(location.search).get('window')==='train';
  let index=window.desk93?.start??(trainFirst?1:0),playing=!reduced.matches,timer,fade;
  const controls=()=>`<div class="scenery45" role="group" aria-label="窓の風景">
    <button data-slide="prev" aria-label="前の風景" title="前の風景">${icon('left',16)}</button>
    <span class="scene45"></span>
    <button data-slide="next" aria-label="次の風景" title="次の風景">${icon('right',16)}</button>
    <button data-slide="play"></button></div>`;
  function refresh(){
    clearTimeout(timer);
    const bar=document.querySelector('.scenery45');
    if(!bar)return;
    const toggle=bar.querySelector('[data-slide=play]');
    bar.querySelector('.scene45').textContent=names[index];
    toggle.title=playing?'スライドショーを止める':'スライドショーを再生';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.innerHTML=playing?'<svg width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3 2h4v12H3zM10 2h4v12h-4z"/></svg>':
      '<svg width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4 1L15 8L4 15Z"/></svg>';
    if(playing&&!document.hidden&&!document.querySelector('dialog[open]')){
      timer=setTimeout(()=>step(1),8000);
    }
  }
  function step(by){
    const panes=document.querySelectorAll('.desk45 [data-pane]');
    if(!panes.length)return;
    if(fade)fade.finish();
    index=(index+by+names.length)%names.length;
    const next=document.querySelector('.desk45 [data-pane="'+index+'"]');
    next.parentNode.append(next);
    // 前の一枚を下地に保ち、切り替え中も背景が透けないようにする。
    const finish=()=>{for(const pane of panes)pane.setAttribute('opacity',pane===next?'1':'0')};
    next.setAttribute('opacity','1');
    if(reduced.matches)finish();
    else {
      const animation=next.animate([{opacity:0},{opacity:1}],{duration:1200,easing:'ease-in-out'});
      fade=animation;
      animation.onfinish=()=>{if(fade===animation){finish();fade=null}};
    }
    refresh();
  }
  function select(action){
    if(action==='play'){
      playing=!playing;
      if(!playing&&fade)fade.finish();
      refresh();
    }else{
      playing=false;
      step(action==='prev'?-1:1);
    }
  }
  reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;fade?.finish();refresh()}});
  document.addEventListener('visibilitychange',refresh);
  document.querySelector('dialog').addEventListener('close',refresh);
  return {picture:()=>svg(index),controls,select,refresh};
})();
