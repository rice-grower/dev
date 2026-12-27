'use strict';
// 比較中は全案が同じ場面。一案を開くと F 案のタブと右下の操作を使える。
const variants = {
  A:['現行','従来の表示　／　重ねる'],
  B:['保有数を固定','三画面共通　／　重ねる'],
  C:['同じ値の印を分ける','発現結果のみ　／　上下に分ける'],
  D:['保有数と印の分離','三画面共通　／　上下に分ける']
};
const scenes = {result:'発現結果',held:'保有因子',effect:'発現効果'};
const order = Object.keys(scenes);
const board = document.querySelector('#board');
const viewport = document.querySelector('#viewport');
const exporting = new URLSearchParams(location.search).has('export');
let mode, view, pair, key='B';
function fit(){
  const w=board.offsetWidth, h=board.offsetHeight;
  const available=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const space=innerHeight-viewport.offsetTop-16;
  const scale=exporting?1:Math.min(1,available/w,mode==='zoom'?Math.max(.65,space/h):1);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function mark(){
  for(const [field,value] of Object.entries({mode,view,pair})){
    document.querySelectorAll('[data-'+field+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[field]===value));
  }
  document.querySelector('#hint').textContent=Object.hasOwn(variants,mode)?
    'タブや右下のメニューでも切り替えられます。':
    mode==='strip'?'各画面を押して操作できます。':
    view==='result'?'横に保有数の差、縦に印の差。押すと一案を操作できます。':
    '印の分離は05だけ。ここでは A と C、B と D が同じ表示です。';
  document.querySelector('#strip').setAttribute('aria-pressed',mode==='strip');
  document.querySelector('#strip').textContent=key+' の三画面';
  const next=order[(order.indexOf(view)+1)%3];
  document.querySelector('#next').textContent=(next==='result'?'↩ ':'→ ')+scenes[next];
}
function sample(id,scene,live){
  const strip=mode==='strip';
  const section=document.createElement('section');
  const step='0'+(order.indexOf(scene)+5);
  const [title,note]=variants[id];
  const src='switch.html?export&cycle='+id+'&pair='+pair+'#'+scene;
  section.innerHTML='<h2><b>'+(strip?step:id)+'</b><strong class="title">'+(strip?scenes[scene]:title)+'</strong><span>'+
    (strip?id+' 案':note)+'</span></h2>'+
    '<div class="clip"><iframe title="'+id+' 案　'+scenes[scene]+'" src="'+src+'" '+(live?'':'inert tabindex="-1"')+'></iframe></div>'+
    (live?'':'<a aria-label="'+id+' 案の'+scenes[scene]+'を操作" href="#'+[id,scene,pair].join('-')+'"></a>');
  board.append(section);
}
function render(){
  const [layout,scene,example,choice]=location.hash.slice(1).split('-');
  const live=Object.hasOwn(variants,layout);
  mode=live||['zoom','panel','full','strip'].includes(layout)?layout:'zoom';
  view=order.includes(scene)?scene:'result';
  pair=['basic','latent','zero'].includes(example)?example:'basic';
  if(live) key=mode;
  else if(Object.hasOwn(variants,choice)) key=choice;
  const strip=mode==='strip';
  document.body.className=(live?'live':mode)+(exporting?' export':'');
  mark();
  board.replaceChildren();
  if(strip) order.forEach(s=>sample(key,s,false));
  else if(live) sample(key,view,true);
  else Object.keys(variants).forEach(k=>sample(k,view,false));
  fit();
}
function change(layout,scene,example){
  const target='#'+[layout,scene,example,layout==='strip'?key:''].filter(Boolean).join('-');
  if(location.hash===target) render();
  else location.hash=target;
}
function go(scene){
  if(mode==='strip') return change('zoom',scene,pair);
  view=scene;
  history.replaceState(null,'','#'+[mode,view,pair].join('-'));
  board.querySelectorAll('iframe').forEach(frame=>{
    frame.contentWindow.postMessage({study:'show-cycle',view},'*');
  });
  board.querySelectorAll('a').forEach((a,i)=>{
    const id=Object.keys(variants)[i];
    a.href='#'+[id,view,pair].join('-');
    a.setAttribute('aria-label',id+' 案の'+scenes[view]+'を操作');
  });
  mark();
  fit();
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
document.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>change(mode,view,b.dataset.pair));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>change(b.dataset.mode,view,pair));
document.querySelector('#next').onclick=()=>go(order[(order.indexOf(view)+1)%3]);
document.querySelector('#strip').onclick=()=>change('strip',view,pair);
window.addEventListener('message',e=>{
  if(!Object.hasOwn(variants,mode)||e.source!==board.querySelector('iframe')?.contentWindow||e.data?.study!=='cycle') return;
  if(e.data.view==='list'){
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed','false'));
    return;
  }
  if(!order.includes(e.data.view)) return;
  view=e.data.view;
  history.replaceState(null,'','#'+[mode,view,pair].join('-'));
  mark();
});
window.addEventListener('hashchange',render);
document.querySelector('#blind').onchange=fit;
window.addEventListener('resize',fit);
render();
