'use strict';
const variants = {
  A:['現行','現行の枠　／　符号のみ'],
  B:['共通の工夫','枠を強調　／　符号のみ'],
  C:['一覧の工夫','現行の枠　／　保有数を明記'],
  D:['両方を適用','枠を強調　／　保有数を明記']
};
const board = document.querySelector('#board');
const viewport = document.querySelector('#viewport');
const restart = document.querySelector('#restart');
const exporting = new URLSearchParams(location.search).has('export');
let mode, step, lastGrid = 'detail';
function fit(){
  const w=board.offsetWidth, h=board.offsetHeight;
  const scale=exporting ? 1 : Math.min(1,(document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft))/w);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function render(){
  const [layout,scene]=location.hash.slice(1).split('-');
  const live=Object.hasOwn(variants,layout);
  mode=live||['panel','detail','full'].includes(layout)?layout:'detail';
  if(!live) lastGrid=mode;
  step=['start','held','back','next'].includes(scene)?scene:'back';
  document.body.className=[live?'live':mode,live?'':step,exporting?'export':''].join(' ');
  document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',!live&&b.dataset.step===step));
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  restart.hidden=!live;
  document.querySelector('#hint').textContent=live?
    '↑ ↓ で行を選択　 Enter で内訳へ　 Esc で一覧へ　｜　上の場面を押すと四案に戻ります':
    '各案を押すと、甘みの行から一案ずつ操作できます。';
  board.replaceChildren();
  for(const key of live?[mode]:Object.keys(variants)){
    const [name,note]=variants[key];
    const section=document.createElement('section');
    const src='switch.html?export&trip='+key+'&step='+(live?'live':step)+'#list';
    section.innerHTML='<h2><b>'+key+'</b>'+name+'<span>'+note+'</span></h2>'+
      '<div class="clip"><iframe title="'+key+'　'+name+'" src="'+src+'" '+(live?'':'inert tabindex="-1"')+'></iframe></div>'+
      (live?'':'<a aria-label="'+key+'案を操作" href="#'+key+'-'+step+'"></a>');
    board.append(section);
  }
  fit();
}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>location.hash=lastGrid+'-'+b.dataset.step);
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>location.hash=b.dataset.mode+'-'+step);
restart.onclick=render;
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
render();
