'use strict';
const variants={
  A:['現行','採取可能数　／　数量の目盛り'],
  B:['採取の状態を追う','状態と数量　／　数量の目盛り'],
  C:['見送る分を示す','採取可能数　／　採る・見送る'],
  D:['両方を適用','状態と数量　／　採る・見送る']
};
const scenes={start:'収穫結果',pick:'採取確認',saved:'採取済み',hold:'保留して戻る'};
const board=document.querySelector('#board'), viewport=document.querySelector('#viewport');
const exporting=new URLSearchParams(location.search).has('export');
let mode,step,units,chosen='D';
const live=()=>Object.hasOwn(variants,mode);
const valid=n=>Number.isInteger(n)&&n>=1&&n<=4;
function fit(){
  const w=board.offsetWidth,h=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=exporting?1:Math.min(1,space/w);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function mark(){
  const strip=mode==='strip';
  for(const [dim,value] of [['mode',mode],['step',step],['units',units]]){
    document.querySelectorAll('[data-'+dim+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[dim]===String(value)));
  }
  document.querySelector('[data-mode="strip"]').textContent=chosen+' の三場面';
  document.querySelector('#hint').textContent=live()?
    '手帳の中で操作できます。Esc で保留。上のボタンは見本の切り替え用です。採取は保存されません。':
    strip?'左から収穫、数量選択、選択後の一作。［保留して戻る］で採らなかった場合も比べられます。':
    '横に採取状態の表記、縦に数量の見せ方を比較。各案を押すと手帳を操作できます。';
}
function sample(key,phase){
  const strip=mode==='strip';
  const section=document.createElement('section');
  const [title,note]=variants[key];
  const src='sample.html?collect='+key+'&phase='+phase+'&units='+units;
  section.innerHTML='<h2><b>'+(strip?(phase==='pick'?'03':'01'):key)+'</b><strong>'+
    (strip?scenes[phase]:title)+'</strong><span>'+(strip?key+' 案':note)+'</span></h2>'+
    '<div class="clip"><iframe title="'+key+' 案　'+scenes[phase]+'" src="'+src+'" '+(live()?'':'inert tabindex="-1"')+'></iframe></div>'+
    (live()?'':'<a href="#'+key+'-'+phase+'-'+units+'" aria-label="'+key+' 案の'+scenes[phase]+'を操作"></a>');
  board.append(section);
}
function render(){
  const [layout,phase,n,key]=location.hash.slice(1).split('-');
  mode=Object.hasOwn(variants,layout)||['detail','panel','full','strip'].includes(layout)?layout:'detail';
  step=Object.hasOwn(scenes,phase)?phase:'pick';
  units=valid(Number(n))?Number(n):2;
  if(live()) chosen=mode;
  else if(Object.hasOwn(variants,key)) chosen=key;
  document.body.className=(live()?'live':mode)+(exporting?' export':'');
  board.replaceChildren();
  mark();
  if(mode==='strip') ['start','pick',step==='hold'?'hold':'saved'].forEach(s=>sample(chosen,s));
  else if(live()) sample(mode,step);
  else Object.keys(variants).forEach(key=>sample(key,step));
  fit();
}
function go(layout,phase,n){
  const hash='#'+layout+'-'+phase+'-'+n+(layout==='strip'?'-'+chosen:'');
  if(hash===location.hash) render();
  else location.hash=hash;
}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
  const phase=b.dataset.step;
  go(mode==='strip'&&['pick','start'].includes(phase)?'panel':mode,phase,units);
});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>go(b.dataset.mode,
  b.dataset.mode==='strip'&&step!=='hold'?'saved':step,units));
document.querySelectorAll('[data-units]').forEach(b=>b.onclick=()=>go(mode,mode==='strip'?step:'pick',b.dataset.units));
window.addEventListener('message',e=>{
  if(!live()||e.source!==board.querySelector('iframe')?.contentWindow||e.data?.study!=='collect') return;
  if(!Object.hasOwn(scenes,e.data.phase)||!valid(e.data.units)) return;
  step=e.data.phase;
  units=e.data.units;
  history.replaceState(null,'','#'+mode+'-'+step+'-'+units);
  mark();
});
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
render();
