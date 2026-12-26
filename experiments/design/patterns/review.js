'use strict';
const stage = document.querySelector('#stage');
const sheet = document.querySelector('#sheet');
const menu = document.querySelector('nav');
const notes = document.querySelector('#notes');
const key = document.querySelector('#key');
const groups = {all:['0','A','B','C'], DE:['D','E'], EF:['E','F']};
const ids = [...new Set(Object.values(groups).flat())];
const titles = ['第1稿','A　標本の一頁','B　計測卓','C　一作を辿る','D　左の索引','E　右の索引','F　左に稲'];
const recipes = [
  '基準　／　Mac 白黒ワイヤーフレーム　01',
  '視覚的階層・世界内の表現　×　書体の役割分担・空間配置　／　米の名と姿から読む',
  'ゲシュタルト原則・明暗の対比　×　面の分離・表組み数字・余白配分　／　横一列で差を読む',
  '認知負荷と再認・シグニファイア　×　画面遷移の連続性・状態遷移　／　索引に現在地と比較項目を残す',
  'B の計測卓 × C の一作の索引　／　索引 → 計測面 → 図版',
  'D の索引を右端へ移動　／　計測面 → 図版 → 索引',
  'E の計測面と図版を入れ替え　／　図版 → 計測面 → 索引'
];
const query = new URLSearchParams(location.search);
const exporting = query.has('export');
const printing = query.has('print');
let page = Number(query.get('export')) || 0;
const choices = ['all',...groups.all,'DE','EF',...ids.slice(groups.all.length),'E3'];
const labels = {all:'四案一覧',DE:'D・E 比較',EF:'E・F 比較',0:'第1稿',E3:'E 三画面'};
const startView = () => choices.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'all';
let id = startView();
let lastPair = id==='EF'||id==='F' ? 'EF' : 'DE';
let fromTrio = id==='E3';
if (exporting) {
  document.body.classList.add('export');
  state.advanced = !query.has('simple');
}
function sample(k,p) {
  const title = k==='0'?'第1稿':k;
  return `<div class="sample" role="button" tabindex="0" data-case="${k}" aria-label="${title}の${names[p]}を開く">
    <div class="caption"><b>${title}</b><small>${names[p]}</small></div>
    <div inert>${variantScreen(k,p,{...initial(),advanced:true})}</div>
  </div>`;
}
// Match the original Mac 01 board at 1:1, including its caption positions.
function eBoard() {
  return `<div class="board">
    <div class="board-head"><h2>山霞の初収穫</h2><span>農業手帳　／　1年目の秋</span><p class="push">MAC　/　1200 × 800　/　E</p></div>
    <div class="trio">${names.map((name,i)=>`
      <div class="sample" role="button" tabindex="0" data-action="page${i}" aria-label="E 案の${name}を開く">
        <div inert>${variantScreen('E',i,{...initial(),advanced:true})}</div>
        <div class="caption"><span class="mono">0${i+1}</span><b>${name}</b><span>${note[i]}</span></div>
      </div>`).join('')}
    </div>
  </div>`;
}
function layout(){
  if (printing || exporting) return;
  const width = id==='E3' ? 3840 : groups[id] ? 2440 : 1200;
  const height = id==='E3' ? 1200 : id==='all' ? 1800 : groups[id] ? 880 : 800;
  const free = innerHeight - menu.offsetHeight - notes.offsetHeight - 80;
  const scale = Math.min(1, (innerWidth-32)/width, Math.max(groups[id] ? .32 : .52,free/height));
  stage.style.width = width*scale+'px';
  stage.style.height = height*scale+'px';
  sheet.style.transform = 'scale('+scale+')';
}
function render(){
  if (printing) {
    if (query.get('print')==='E3') {
      document.body.classList.add('board-export');
      sheet.innerHTML = eBoard();
      return;
    }
    document.body.classList.add('print');
    const columns = groups[query.get('print')] || groups.all;
    document.body.classList.toggle('pair',columns.length===2);
    sheet.innerHTML = '<div class="compare">'+names.map((_,p)=>columns.map(k=>sample(k,p)).join('')).join('')+'</div>';
    return;
  }
  const group = groups[id];
  const trio = id==='E3';
  document.querySelector('#pages').innerHTML = names.map((n,i)=>
    `<button data-action="page${i}" aria-pressed="${!trio&&i===page}" ${i===2&&state.saved?'disabled':''}>${i+1}　${n}</button>`).join('');
  document.querySelector('#cases').innerHTML = choices.map(k=>
    `<button data-case="${k}" aria-pressed="${id===k}">${labels[k]||k}</button>`).join('');
  sheet.innerHTML = trio ? eBoard() : group ? '<div class="compare">'+group.map(k=>sample(k,page)).join('')+'</div>' : variantScreen(id,page,state);
  notes.innerHTML = ids.map((k,i)=>group?.includes(k)||k===(trio?'E':id)?`<p><b>${titles[i]}</b>${recipes[i]}</p>`:'').join('');
  document.querySelector('#help').textContent = group || trio ?
    '一覧は数値付きの固定見本です。画面を選ぶと操作できます。　1–3　場面を切替' :
    '0 / A–F　案を切替　　1–3　場面を切替　　Esc　リセットして一覧へ　　実際の保存は行いません';
  layout();
}
function choose(k){
  if (k==='E3') page=0;
  if (k!=='E') fromTrio=k==='E3';
  if (groups[id] || groups[k] || k==='E3') state=initial();
  if (k==='DE'||k==='D'||k==='all') lastPair='DE';
  if (k==='EF'||k==='F') lastPair='EF';
  id=k;
  render();
}
function act(action){
  if (action.startsWith('page')){
    if (id==='E3') id='E';
    const target=Number(action.slice(4));
    if (state.saved && target===2) return;
    if (target===2 && page!==2) state.quantity=1;
    page=target;
  } else if (action==='return') page=0;
  else if (action==='parent') page=1;
  else if (action==='compare'){
    state.compareParent=page===1||!state.compareParent;
    if (state.tab>1) {state.tab=0;state.item=0}
    page=0;
  } else if (action==='quantity' && !state.saved) {state.quantity=1;page=2}
  else if (action==='take' && page===2 && !state.saved) {state.saved=state.quantity;page=0}
  else if (action==='minus') state.quantity=Math.max(1,state.quantity-1);
  else if (action==='plus') state.quantity=Math.min(4,state.quantity+1);
  else if (action==='max') state.quantity=4;
  else if (action.startsWith('tab')) {state.tab=Number(action.slice(3));state.item=0}
  else if (action.startsWith('item')) state.item=Number(action.slice(4));
  else if (action==='advanced'||action==='simple') state.advanced=action==='advanced';
  render();
}
key.onclick=()=>{
  notes.hidden=!notes.hidden;
  key.setAttribute('aria-expanded',String(!notes.hidden));
  key.textContent=notes.hidden?'組み合わせを見る':'組み合わせを伏せる';
  layout();
};
document.querySelector('#reset').onclick=()=>{state=initial();page=0;render()};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-case],[data-action]');
  if (!b || b.disabled) return;
  const {case:k,action}=b.dataset;
  if (k) choose(k); else act(action);
  if (!e.detail) {
    const scope=b.closest('nav')?menu:sheet;
    const selector=k?'[data-case="'+k+'"]':'[data-action="'+action+'"]:not(:disabled)';
    (scope.querySelector(selector)||scope.querySelector('button:not(:disabled),.sample'))?.focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if (e.metaKey||e.ctrlKey||e.altKey||e.repeat) return;
  const k=e.key.toUpperCase();
  if (ids.includes(k)) choose(k);
  else if (['1','2','3'].includes(k)) act('page'+(Number(k)-1));
  else if (k==='ESCAPE') choose(fromTrio && id==='E' ? 'E3' : groups[lastPair].includes(id)?lastPair:'all');
  else if ((k==='ENTER'||k===' ') && e.target.classList.contains('sample')) {
    e.preventDefault(); e.target.click();
  }
});
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-only]');
  if (b) b.closest('.plot').dataset.only=b.dataset.only;
});
function release(){document.querySelectorAll('.plot[data-only]').forEach(el=>delete el.dataset.only)}
for (const event of ['blur','pointerup','pointercancel']) window.addEventListener(event,release);
window.addEventListener('resize',layout);
window.addEventListener('hashchange',()=>choose(startView()));
render();
