'use strict';
const sheet = document.querySelector('#sheet');
const stage = document.querySelector('#stage');
const recipes = document.querySelector('#recipes');
const reveal = document.querySelector('#reveal');
const help = document.querySelector('#help');
const query = new URLSearchParams(location.search);
const exporting = query.has('export');
const formats = ['panels','windows','1','2','3','4'];
const start = () => ({...initial(), advanced:true, item:2});
const getView = () => formats.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'panels';
let view = getView(), page = 0;
state = start();
if (exporting) document.body.classList.add('export');
function specimen(i) {
  const html = variantScreen('E',page,state,measures[i]);
  if (view!=='panels') return html;
  // Use the actual E window fragment to preserve identical panel geometry.
  const t = document.createElement('template');
  t.innerHTML = html;
  return `<div class="metered indexed cutout"><main>${t.content.querySelector('.panel').outerHTML}</main></div>`;
}

function layout(){
  const w=sheet.offsetWidth, h=sheet.offsetHeight;
  const room = innerHeight - document.querySelector('nav').offsetHeight - recipes.offsetHeight - 76;
  const minScale = view==='windows' ? .36 : .68;
  const scale=exporting ? 1 : Math.min(1,(innerWidth-24)/w,Math.max(minScale,room/h));
  stage.style.width=w*scale+'px';
  stage.style.height=h*scale+'px';
  sheet.style.transform='scale('+scale+')';
}

function render(){
  const grid=view==='windows'||view==='panels';
  sheet.className=grid?view:'single';
  sheet.innerHTML=measures.map((_,i)=>{
    if (!grid && +view!==i+1) return '';
    const label=`<button class="case-title" data-view="${i+1}" aria-label="E-${i+1} の画面を開く">E-${i+1}<span>↗</span></button>`;
    return `<div class="specimen" data-number="${i+1}">${grid?label:''}${specimen(i)}</div>`;
  }).join('');
  document.querySelectorAll('#views button').forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.view===view));
  });
  document.querySelector('#reference').textContent=state.compareParent && page!==1 ? '品種標準へ' : '親と比べる';
  help.textContent = (page!==0 || state.tab>1) ? 'この画面は全案共通です。収穫結果の「食味」「米粒」で比較できます。' :
    '選んだ項目と表示モードは四案で連動します。　1–4　各案を開く　／　Esc　パネル比較へ';
  layout();
}
function choose(next){
  view=next;
  if (view==='panels') page=0;
  render();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-view],[data-action]');
  if (!b || b.disabled) return;
  const number=b.closest('.specimen')?.dataset.number;
  const {view:next,action}=b.dataset;
  if (next) choose(next);
  else {
    page=applyAction(action,state,page);
    render();
  }
  if (e.detail===0) {
    const scope=number?sheet.querySelector(`[data-number="${number}"]`):document.querySelector('nav');
    const selector=next?`[data-view="${next}"]`:`[data-action="${action}"]:not(:disabled)`;
    (scope?.querySelector(selector)||scope?.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat) return;
  if(['1','2','3','4'].includes(e.key)) choose(e.key);
  if(e.key==='Escape') choose('panels');
});
reveal.onclick=()=>{
  recipes.hidden=!recipes.hidden;
  reveal.setAttribute('aria-expanded',String(!recipes.hidden));
  reveal.textContent=recipes.hidden?'理論と手法を見る':'理論と手法を伏せる';
  layout();
};
document.querySelector('#reset').onclick=()=>{state=start();page=0;render()};
window.addEventListener('resize',layout);
window.addEventListener('hashchange',()=>choose(getView()));
render();
