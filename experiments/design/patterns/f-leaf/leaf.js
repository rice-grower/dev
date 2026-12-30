'use strict';
const $=s=>document.querySelector(s);
const names={A:'原案',B:'葉を起こす',C:'幅を広げる',D:'起こして幅広に',E:'中間の葉幅（採用）'};
const factors={A:'元の角度・幅',B:'姿勢だけ',C:'幅だけ',D:'姿勢と幅',E:'BとDの中間'};
const grades=['通常','白銀','白輝','稲華'];
const grains=['84粒','101粒　黄金66粒','105粒　黄金89粒','109粒　黄金93粒'];
const keys=['A','B','C','D'];
const shapes=Object.keys(names);
const widths=['B','E','D'];
const modes=[...document.querySelectorAll('nav button')];
let mode='normal', shape='A', row=0, order=keys.slice(), reveal=false, current=0;
const dialog=$('dialog');
function mix(){
  reveal=false;
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
}
function card(grade,k,i){
  const masked=mode==='blind'&&!reveal;
  let title=names[k], badge=k, note=factors[k];
  if(mode==='width'){
    title={B:'元の幅',E:'中間幅・採用',D:'幅広'}[k];
    note={B:'基準',E:'中央で＋28％',D:'中央で＋56％'}[k];
  }
  if(mode==='grades'){
    title=grades[grade];
    badge=String(grade+1);
    note=grains[grade];
  }
  if(mode==='all'){
    title=grades[grade]+'　'+names[k];
    note=grains[grade].split('　')[0];
  }
  if(masked){title='山霞';badge=String(i+1);note='84粒'}
  const label=masked?'山霞　'+badge:grades[grade]+'　'+k+'　'+names[k];
  const src='images/'+grade+'-'+k+'.jpg';
  const full=grade===0&&!masked?'images/book-'+k+'.jpg':src;
  return `<button class="card" data-full="${full}" data-title="${label}" aria-label="${label}を開く">
    <span class="caption"><b>${badge}</b><strong>${title}</strong><small>${note}</small></span>
    <img src="${src}" width="364" alt=""></button>`;
}
function show(){
  const blind=mode==='blind', byGrade=mode==='grades', all=mode==='all';
  document.body.classList.toggle('blind',blind);
  document.body.classList.toggle('widths',mode==='width');
  for(const b of modes)b.setAttribute('aria-pressed',b.dataset.mode===mode);
  $('#topic').textContent=blind?'白黒　／　山霞の四株':byGrade?'葉の案 '+shape+'　／　'+names[shape]:all?'山霞　／　四案と四つの格':'山霞　／　'+grades[row]+'　'+grains[row];
  $('#legend').textContent=blind?'穂の重みと、葉の張り。どこに感じる？':byGrade?'黄金色の籾　白銀 約65％　 白輝 約85％　 稲華 約85％ ＋ 長短二枚の緑':all?'横に葉の四案　／　縦に通常・白銀・白輝・稲華':'右上の長い葉を一枚だけ変更　／　穂・稈・背景は共通';
  if(mode==='width')$('#legend').textContent='葉の立ち方と長さは共通　／　中ほどの幅だけを比較';
  $('#hint').textContent=blind?'色と案名を伏せて比較。':'通常は山霞の収穫結果、三つの格は同じ構図で試した演出見本。';
  if(!document.body.classList.contains('print'))$('#hint').textContent+='　一枚を押して拡大。← → で切り替え。';
  $('#options').innerHTML=blind?`<button data-toggle="mask">${reveal?'案名を隠す':'案名を見る'}</button><button data-toggle="mix">並べ替える</button>`:
    all?'':(byGrade?shapes:grades).map((v,i)=>`<button data-choice="${i}" aria-pressed="${byGrade?v===shape:i===row}">${v}</button>`).join('');
  const strip=items=>'<div class="sheet">'+items.join('')+'</div>';
  $('#board').innerHTML=byGrade?strip(grades.map((_,i)=>card(i,shape,i))):
    (all?[0,1,2,3]:[blind?0:row]).map(g=>strip((blind?order:mode==='width'?widths:keys).map((k,i)=>card(g,k,i)))).join('');
}
function openCard(i){
  const cards=[...document.querySelectorAll('.card')];
  current=(i+cards.length)%cards.length;
  const item=cards[current].dataset;
  $('#label').textContent=item.title;
  $('#large').src=item.full;
  $('#large').alt=item.title;
  if(!dialog.open)dialog.showModal();
}
function route(){
  const [view,key]=(location.hash.slice(1)||'grades-E').split('-');
  mode=modes.some(b=>b.dataset.mode===view)?view:'normal';
  if(mode==='normal'||mode==='width')row=['0','1','2','3'].includes(key)?Number(key):0;
  if(mode==='grades')shape=shapes.includes(key)?key:'E';
  if(mode==='blind')mix();
  if(dialog.open)dialog.close();
  show();
}
function go(key){
  history.pushState(null,'','#'+key);
  route();
}
for(const b of modes)b.onclick=()=>go(b.dataset.mode);
$('#options').onclick=e=>{
  const {choice,toggle}=e.target.dataset;
  if(choice!==undefined){
    go(mode+'-'+(mode==='grades'?shapes[choice]:choice));
    $('#options [data-choice="'+choice+'"]').focus({preventScroll:true});
  }else if(toggle){
    if(toggle==='mix')mix();else reveal=!reveal;
    show();
    $('#options [data-toggle="'+toggle+'"]').focus({preventScroll:true});
  }
};
$('#board').onclick=e=>{
  const card=e.target.closest('.card');
  if(card)openCard([...document.querySelectorAll('.card')].indexOf(card));
};
$('#close').onclick=()=>dialog.close();
$('#back').onclick=()=>openCard(current-1);
$('#next').onclick=()=>openCard(current+1);
dialog.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    openCard(current+(e.key==='ArrowRight'?1:-1));
  }
};
window.addEventListener('hashchange',route);
route();
