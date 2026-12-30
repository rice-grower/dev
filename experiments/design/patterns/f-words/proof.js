'use strict';
const $=s=>document.querySelector(s);
const scope=$('#scope'), entry=$('#entry'), spot=$('#spot');
const season=$('#season'), frame=$('iframe');
new ResizeObserver(([e])=>{frame.style.transform='scale('+e.contentRect.width/1200+')'}).observe(season);
const groups=[
  ['すべて',()=>true],['ルカ案を採用',r=>decisions[r.id]?.kind==='採用'],
  ['こまちが調整',r=>decisions[r.id]?.kind==='調整'],
  ['原文を維持',r=>!decisions[r.id]||decisions[r.id].kind==='維持'],
  ['推敲を見送り',r=>decisions[r.id]?.kind==='維持'],
  ['仕上げ帖',r=>r.id.match(/^\d/)],['山霞の一年',r=>r.id.startsWith('year')],['季節の短文',r=>r.id.startsWith('day')]
];
const list=i=>lines.filter(groups[i][1]);
groups.forEach(([name],i)=>{
  const n=list(i).length;
  if(n)scope.add(new Option(name+'　'+n,i));
});
function fill(){
  entry.replaceChildren();
  for(const r of list(scope.value)){
    entry.add(new Option(r.no+'　'+r.title+'　／　'+r.from.replaceAll('\n',''),r.id));
  }
}
let after=true;
$('#before').onclick=()=>{after=false;show()};
$('#after').onclick=()=>{after=true;show()};
function show(){
  const r=lines.find(row=>row.id===location.hash.slice(1))||lines[0];
  if(!list(scope.value).includes(r)){scope.value='0';fill()}
  entry.value=r.id;
  $('#count').textContent=(entry.selectedIndex+1)+' / '+entry.length;
  $('#no').textContent=r.no;
  $('h2').textContent=r.title;
  $('#old').textContent=r.from;
  const decision=decisions[r.id], changed=!!decision?.img;
  const adjusted=decision?.kind==='調整';
  $('#versions').hidden=!changed;
  $('#before').setAttribute('aria-pressed',String(!after));
  $('#after').setAttribute('aria-pressed',String(after));
  $('#decision').textContent=changed?(adjusted?'こまちが調整':'ルカ案を採用'):'原文を維持';
  $('#decision').classList.toggle('change',changed);
  $('#adjust').hidden=$('#wording').hidden=!adjusted;
  $('#wording').textContent=adjusted?decision.final:'';
  $('#label').textContent=r.to?'ルカの案':'ルカの読み';
  $('#proposal').hidden=!r.to;
  $('#proposal').textContent=r.to;
  $('#why').previousElementSibling.hidden=!r.to;
  $('#why').textContent=r.why;
  const note=decision?.reason||r.note;
  $('aside').hidden=!note;
  $('#note').textContent=note||'';
  $('#play').href='../'+r.url;
  const source=after&&changed?decision:r;
  const img=source.img||(r.id==='day29'?'f-words/images/original29.jpg':null);
  $('#desc').textContent=r.caption||(source.box?'囲みは文言の位置　／　画像で原寸へ':'仕上げ帖　／　画像で原寸へ');
  $('#paper').hidden=!img;
  season.hidden=!!img;
  if(img)$('#paper').href=$('#shot').src='../'+img;
  else if(frame.getAttribute('src')!=='../'+r.url)frame.src='../'+r.url;
  $('#shot').alt=r.title+(changed?(after?' 採用版':' 監修前'):'の参考画面');
  spot.hidden=!source.box;
  if(source.box){
    const [x,y,w,h]=source.box;
    Object.assign(spot.style,{left:x/12+'%',top:y/8+'%',width:w/12+'%',height:h/8+'%'});
  }
}
function pick(){location.hash=entry.value;show()}
function step(d){entry.selectedIndex=(entry.selectedIndex+d+entry.length)%entry.length;pick()}
scope.onchange=()=>{fill();pick()};
entry.onchange=pick;
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
addEventListener('keydown',e=>{
  if(e.target.matches('select')||e.altKey||e.metaKey||e.ctrlKey)return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
addEventListener('hashchange',show);
fill();
show();
