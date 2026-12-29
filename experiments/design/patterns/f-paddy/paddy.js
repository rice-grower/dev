'use strict';
(()=>{
const $=s=>document.querySelector(s);
const main=$('main'), dialog=$('dialog');
const names={A:'一筋の道',B:'畦の手帳',C:'水田の見取図',D:'水鏡に浮かべて'};
const paths={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 seed:'M3 21Q13 18 17 6M7 19Q1 7 21 3Q21 20 7 19Z',
 field:'M3 5H21L23 19H1ZM12 5V19M2 12H22',
 next:'M2 12H22M15 5L22 12L15 19',
 time:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 6V12L16 14',
 check:'M4 12L10 18L20 5',
 rice:'M12 21V15Q4 15 3 6Q11 7 12 15Q12 5 21 3Q20 12 12 15'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const btn=(op,label,cl='')=>'<button class="'+cl+'" data-op="'+op+'">'+label+'</button>';
const title=()=>location.hash.slice(1);
let scene,rows,pick,week,year,planted,confirmAction;
const early=()=>week===1;
const multi=()=>rows.length>1&&!planted;
const loss=()=>rows.length>1&&!pick.pair;
const stamp=()=>year+'年目　'+(week===1?'1':week===9?'3':'4')+'月 第1週　｜　第'+week+'週';
const range=r=>'第'+(Math.max(week,r.open)+r.duration)+'〜'+r.final+'週';
const units=r=>r.pair?'追加消費なし':planted?'残り '+r.units+' 単位':r.units+' → '+(r.units-1)+' 単位';
const kind=r=>r.pair?'成立済み':r.v===r.name?'導入種籾　初代':r.v+'　第'+r.g+'世代';
const state=()=>planted?'作付済み':early()?'作期前':'未作付';
function start(key){
  // 第30回の作付週・収穫予定・在庫を、見本を開くたびに読み直す。
  const later=plantingStudy('spring').current();
  scene=key;
  if(key==='two')rows=[later.find(r=>r.pair),later[0]];
  else if(key==='five')rows=later;
  else rows=[{id:'boat',name:'笹舟',v:'笹舟',open:9,end:12,units:1,duration:15,final:29}];
  week=key==='welcome'?1:rows[0].open;
  year=rows.length>1?23:1;
  pick=rows[0];planted=false;
  render();
}
function emblem(r,bowl=false){
  const i=varieties52.findIndex(v=>v.name===r.v);
  if(r.pair&&bowl)return emblem({v:r.v},true);
  if(r.pair)return '<span class="pairIcon">'+emblem(rows.find(x=>x.id==='sky'))+emblem({v:'月白'})+'</span>';
  if(i<0)return '<span class="portrait unknown">初</span>';
  return '<span class="portrait '+(bowl?'bowl':'')+'" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%" aria-hidden="true"></span>';
}
function warning(){
  if(!loss())return '';
  return '<div class="warn">'+(planted?'山霞 × 月白 の作付機会を失いました。':'山霞 × 月白（第16週末まで）は、この作付で失効します。')+'</div>';
}
function action(){
  return btn(planted?'result':early()?'advance':'confirm',
    (planted?'作付の記録を見る':early()?'第9週まで進める':'作付を確認する')+icon('next'),'primary');
}
function links(){
  return btn('seed',icon('seed')+'種籾の記録')+btn('calendar',icon('time')+'作期と収穫')+(multi()?btn('compare',icon('book')+'二作を比較'):'');
}
function line(r,i){
  const selected=r===pick;
  return '<button class="option" data-pick="'+i+'" aria-pressed="'+selected+'">'+emblem(r)+'<span><b>'+r.name+'</b><small>'+kind(r)+'</small></span><span class="fig">'+units(r)+'<small>'+range(r)+'</small></span><i>'+(selected?'✓':'')+'</i></button>';
}
function list(){return '<div class="options">'+rows.map(line).join('')+'</div>'}
function summary(){
  return '<div class="stats"><span>'+(planted?'作付週':'作付期間')+'<b>'+(planted?'第'+week+'週':'第'+pick.open+'〜'+pick.end+'週')+'</b></span><span>'+(early()?'収穫予定（第9週作付）':'収穫予定')+'<b>'+range(pick)+'</b></span><span>'+(pick.pair?'種籾':planted?'種籾の残り':'種籾の使用前後')+'<b>'+units(pick)+'</b></span></div>';
}
function route(){
  const data=multi()?rows:[pick];
  return '<svg viewBox="0 0 120 400" preserveAspectRatio="none" class="route" aria-hidden="true">'+data.map((r,i)=>{
    const y=200+(i-(data.length-1)/2)*(data.length===2?200:80);
    return '<path d="M0 200 C60 200 60 '+y+' 120 '+y+'" class="'+(r===pick?'active':'')+'"/>';
  }).join('')+'</svg>';
}
function seedlings(map=false){
  if(!planted)return '';
  let blades='';
  for(let j=0;j<7;j++)for(let i=0;i<10;i++){
    const x=map?285+(i-j)*30:40+i*59+(i-5)*j*4;
    const y=map?26+(i+j)*12:20+j*26;
    blades+='<g transform="translate('+x+' '+y+') scale('+(map ? .86 : .48+j*.12)+')"><ellipse rx="12" ry="2" fill="#685c2d55"/><path d="M0 0Q-3-12 -12-15Q-4-14 0-6Q-3-18 3-24L2-7Q7-18 12-18Q6-12 2 0" fill="#356633" stroke="#a9c761" stroke-width="1"/></g>';
  }
  return '<svg viewBox="0 0 620 230" class="shoots" aria-hidden="true">'+blades+'</svg>';
}
const picture=()=>'<div class="water">'+seedlings()+'</div>';
function heading(){return '<div class="heading">'+icon('book')+' 農業手帳　<span>／　第一圃場</span><time>'+stamp()+'</time></div>'}
function message(){
  if(planted)return '今日から、ここで育つ。';
  if(early())return 'この一粒の春は、少し先。';
  return rows.length===1?'まだ、空だけが映っている。':'今年は、何を植えよう。';
}
function field(){
  return '<svg class="plot" viewBox="0 0 180 118" aria-hidden="true"><path d="M10 57L90 14L170 57L90 100ZM10 57V65L90 108L170 65V57M90 100V108M30 47L110 89M50 36L130 79M70 25L150 68M30 68L110 25M50 79L130 36M70 89L150 47"/></svg>';
}
function a(){
  return heading()+'<div class="left"><small>畑　／　年に一作</small><h2>第一圃場</h2><p>'+message()+'</p>'+picture()+'</div>'+
  '<div class="panel"><small>FIELD 01　 /　 '+(planted?'PLANTED':'PLANTING')+'</small><h2>'+(planted?'今年の一作':multi()?'作付候補':'はじめての作付')+'<em>'+state()+'</em></h2><div class="branch"><div class="origin">'+field()+'第一圃場</div>'+route()+
  (multi()?list():'<div class="one">'+emblem(pick)+'<h3>'+pick.name+'</h3>'+kind(pick)+'</div>')+'</div>'+summary()+warning()+'</div>'+
  '<aside><h3>畑の手帳</h3>'+links()+'</aside><div class="foot">'+icon('field')+' 第一圃場　／　'+state()+action()+'</div>';
}
function b(){
  return picture()+'<div class="slip">'+emblem(pick)+'<b>'+pick.name+'</b><span>'+kind(pick)+'</span><strong>'+(planted?'植':'選')+'</strong></div>'+
  '<div class="page"><i class="rings"></i><div class="bookDate">'+icon('book')+' 農業手帳　　'+stamp()+'</div><h2>第一圃場<em>'+state()+'</em></h2>'+
  (multi()?list():'<div class="verse"><h3>'+pick.name+'</h3><p>'+message()+'</p>'+emblem(pick,true)+'</div>')+summary()+warning()+'<div class="bottom">'+action()+'<div class="links">'+links()+'</div></div></div>';
}
function c(){
  return heading()+'<div class="atlas"><small>FIELD　01　／　一面の見取図</small><h2>第一圃場<em>年に一作</em></h2><div class="map">'+seedlings(true)+'<div class="pin">'+icon(planted?'rice':'field')+(planted?pick.name:state())+'</div></div><p>'+message()+'</p></div>'+
  '<div class="margin">'+route()+(multi()?list():'<div class="specimen">'+emblem(pick)+'<div><small>'+kind(pick)+'</small><h3>'+pick.name+'</h3></div></div>')+summary()+warning()+'</div>'+
  '<div class="foot">'+links()+action()+'</div>';
}
function boat(){
  return `<svg class="boat" viewBox="0 0 400 150" aria-hidden="true">
    <defs>
      <linearGradient id="sun"><stop stop-color="#608732"/><stop offset=".55" stop-color="#bbca51"/><stop offset="1" stop-color="#f9e885"/></linearGradient>
      <linearGradient id="leaf" x2=".12" y2="1"><stop stop-color="#91ab32"/><stop offset=".42" stop-color="#48742c"/><stop offset="1" stop-color="#124733"/></linearGradient>
    </defs>
    <g fill="none" stroke="#fffae3" transform="rotate(-4 200 92)">
      <ellipse cx="200" cy="91" rx="194" ry="43" stroke-opacity=".6" stroke-dasharray="164 9 120 4"/>
      <ellipse cx="200" cy="91" rx="147" ry="30" stroke-width="2" stroke-dasharray="80 12 154 4"/>
      <ellipse cx="200" cy="91" rx="138" ry="26" stroke-width=".8"/>
      <ellipse cx="200" cy="91" rx="97" ry="17" stroke-width="2"/>
    </g>
    <path fill="#25472d55" d="M106 89Q189 137 251 97L283 68Q193 99 106 89"/>
    <path fill="url(#sun)" d="M104 71Q191 41 288 48Q269 79 217 92L154 100Z"/>
    <path fill="#4f742c" d="M115 72L191 54L177 79L272 52L229 83Z"/>
    <path fill="url(#leaf)" d="M101 70Q182 93 292 45Q257 114 159 104Q126 95 101 70"/>
    <path fill="#215635" d="M178 79L235 90Q203 105 156 103Z"/>
    <g stroke="#e4da70" fill="none"><path d="M103 71Q190 91 291 46M159 103L178 79L233 90" stroke-width="2"/>
    <path d="M129 72L198 54M151 73L223 54M173 77L247 52M180 91Q243 87 280 58M176 95Q238 91 273 71" opacity=".7"/></g>
    <path fill="url(#sun)" d="M108 79L94 50L121 77L110 91L110 76ZM285 51L303 24L294 52L301 64L282 58Z"/>
    <path d="M106 68L117 84M110 68L120 80M284 48L291 58M281 51L288 62" stroke="#d1b050" stroke-width="3"/>
    <path stroke="#fff9db" d="M124 100h26m14 8h52m-89 5h39m68-14h23m-46 6h20" stroke-width="2"/>
  </svg>`;
}
function d(){
  const float=pick.id==='boat'?boat():'<div class="ripple">'+emblem(pick)+'</div>';
  return picture()+'<div class="place"><div>'+icon('field')+' 第一圃場　 <span>'+state()+'</span></div>'+stamp()+'</div><div class="skyLinks">'+links()+'</div>'+
    (planted?'':float)+(multi()?list():'<div class="poem">'+(!planted&&!early()&&pick.id==='boat'?'空を映す田に、笹舟ひとつ。':message())+'</div>')+
    '<div class="console"><div class="id">'+emblem(pick)+'<div><small>'+kind(pick)+'</small><h2>'+pick.name+'</h2></div></div>'+summary()+action()+warning()+'</div>';
}
function fit(){
  for(const el of document.querySelectorAll('.frame'))el.style.setProperty('--scale',el.clientWidth/1200);
}
function render(focus){
  const view=title();
  const mode=Object.hasOwn(names,view)?view:'grid';
  main.className=mode;
  main.innerHTML=(mode==='grid'?Object.keys(names):[mode]).map(k=>
    '<section id="view'+k+'"><a class="caption" href="#'+(mode==='grid'?k:'grid')+'"><b>'+k+'</b>'+names[k]+'<span>'+(mode==='grid'?'全景 ↗':'四案へ ↙')+'</span></a><div class="frame"><div class="screen '+k+(multi()?' multi':'')+(planted?' planted':'')+'">'+({A:a,B:b,C:c,D:d})[k]()+'</div></div></section>'
  ).join('');
  for(const el of document.querySelectorAll('nav a'))el.setAttribute('aria-current',el.hash==='#'+mode);
  for(const el of document.querySelectorAll('[data-start]'))el.setAttribute('aria-pressed',el.dataset.start===scene);
  fit();
  if(focus)document.querySelector(focus)?.focus({preventScroll:true});
  $('#status').textContent=stamp()+' '+state()+' '+pick.name+' '+units(pick);
}
function show(op,k){
  let label='',info='',accept='';
  confirmAction=null;
  const overview='<p>'+pick.name+'　／　'+kind(pick)+'</p>'+summary();
  if(op==='confirm'&&!early()&&!planted){
    label='第一圃場に、'+pick.name+'を植えますか。';
    info=overview+'<p>今年植えられるのは、この一作だけです。'+(pick.pair?'両親の種籾は使用済みです。':'自殖に種籾を1単位使います。')+'</p>'+warning();
    accept=pick.name+'を植える';
    confirmAction=()=>{
      if(planted)return;
      if(!pick.pair)pick.units--;
      planted=true;
    };
  }else if(op==='advance'&&early()){
    label='笹舟の作期まで、あと8週。';
    info='<p>1年目 3月 第1週（第9週）で止まります。<br>種籾は1単位のまま、まだ植えません。</p>';
    accept='第9週まで進める';
    confirmAction=()=>week=9;
  }else if(op==='compare'&&multi()){
    label='空色と、もう一作';
    const sky=rows.find(r=>r.id==='sky');
    info='<p>空色を左に残して、植えた後の残数と収穫週を比べます。</p><div class="tabs">'+rows.filter(r=>r!==sky).map(r=>'<button data-other="'+r.id+'">'+r.name+'</button>').join('')+'</div><div class="duo"></div>';
  }else if(op==='result'){
    label=pick.name+'を植えました。';
    info='<p>'+stamp()+'　第一圃場　／　経過 0 週</p>'+overview+warning();
  }else if(op==='calendar'){
    label='作期と収穫';
    info='<p>'+stamp()+'　／　'+state()+'</p>'+overview+'<p>第'+Math.max(week,pick.open)+'週に'+(planted?'植えました。':'植えた場合の予定です。')+'生育は'+pick.duration+'週の見込みです。</p>';
  }else{
    label='種籾の記録';
    info='<p>'+pick.name+'　／　'+kind(pick)+'</p><p>'+(pick.pair?'山霞を基幹親に、月白を提供親にした配合。両親の種籾は使用済みです。':(year===1?'1年目の第1週に迎えた笹舟。<br>「'+varieties52[1].intro+'」<br>':'')+'手元の種籾　'+pick.units+'単位')+'</p>';
  }
  $('#title').textContent=label;
  $('#details').innerHTML=info;
  $('#ok').hidden=!accept;
  $('#ok').textContent=accept;
  $('#back').textContent=accept?'もう一度考える':'戻る';
  dialog.dataset.view=k;
  dialog.showModal();
  if(op==='compare')compare(pick.id==='sky'?'pair':pick.id);
}
function compare(id){
  const duo=[rows.find(r=>r.id==='sky'),rows.find(r=>r.id===id)];
  for(const b of dialog.querySelectorAll('[data-other]'))b.setAttribute('aria-pressed',b.dataset.other===id);
  $('.duo').innerHTML=duo.map(r=>'<button data-choose="'+r.id+'">'+emblem(r)+'<b>'+r.name+'</b>'+units(r)+'<br>'+range(r)+'<small>'+(pick===r?'✓ 仮選択中':'この一作を選ぶ')+'</small></button>').join('');
}
function select(r,k){
  if(planted||!r)return;
  pick=r;render('#view'+k+' [data-pick="'+rows.indexOf(r)+'"]');
}
main.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const k=b.closest('section').id.slice(-1);
  if(b.dataset.op)show(b.dataset.op,k);
  else select(rows[b.dataset.pick],k);
};
dialog.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.other)return compare(b.dataset.other);
  dialog.close();
  const k=dialog.dataset.view;
  if(b.dataset.choose)select(rows.find(r=>r.id===b.dataset.choose),k);
  if(b.id==='ok'&&confirmAction){
    confirmAction();confirmAction=null;
    render('#view'+k+' [data-op="'+(planted?'result':'seed')+'"]');
  }
};
document.querySelectorAll('button[data-start]').forEach(el=>el.onclick=()=>start(el.dataset.start));
$('#reset').onclick=()=>start(scene);
window.addEventListener('resize',fit);
window.addEventListener('hashchange',()=>{dialog.close();render()});
const s=new URLSearchParams(location.search).get('start');
start(['welcome','one','two','five'].includes(s)?s:'one');
})();
