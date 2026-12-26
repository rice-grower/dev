'use strict';
const sheet = document.querySelector('#sheet');
const stage = document.querySelector('#stage');
const help = document.querySelector('#help');
const pickerStyle = document.querySelector('#picker-style');
const notePosition = document.querySelector('#note-position');
const exporting = new URLSearchParams(location.search).has('export');
if (exporting) document.body.classList.add('export');

const charts = {
  3: ['レーダー', 'M10 1 18 5.5V14.5L10 19 2 14.5V5.5Z M10 4 16 7 14 13 10 16 4 13 6 8Z'],
  1: ['横軸', 'M2 2V18 M5 4H17 M5 10H12 M5 16H15 M17 3V5 M12 9V11 M15 15V17'],
  2: ['差分', 'M10 1V19 M10 5H18V7H10 M10 10H3V12H10 M10 15H15V17H10'],
  4: ['個別', 'M2 7V3H7 M13 3H18V7 M18 13V17H13 M7 17H2V13 M7 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0']
};
const defaults = [3,1]; // 食味・米粒
const storageKey = 'rice-grower.wireframe.e.charts';
let page = 0;
let view, expanded;
let fromTrio = false;
let choices = [...defaults];

function readView(){
  const parts=location.hash.slice(1).split('-');
  view=['E','F','EF','F3'].includes(parts[0]) ? parts[0] : 'F';
  fromTrio=view==='F3';
  if (fromTrio) choices=[...defaults];
  expanded=parts.includes('all');
  render();
}
function selectView(next,all){
  if (next!=='F') fromTrio=next==='F3';
  view=next;
  expanded=all;
  const hash=view+(all?'-all':'');
  history.replaceState(null,'','#'+hash);
  render();
}

if (!exporting) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    choices = defaults.map((fallback,i)=>[1,2,3,4].includes(saved?.[i]) ? saved[i] : fallback);
  } catch { /* This local preview also works without browser storage. */ }
}
function remember(){
  if (exporting) return;
  try { localStorage.setItem(storageKey, JSON.stringify(choices)) } catch { /* Session only. */ }
}

function switchablePlot(s){
  const options = expanded ? [3,1,2,4] : [3,1];
  const id = options.includes(choices[s.tab]) ? choices[s.tab] : defaults[s.tab];
  const template = document.createElement('template');
  template.innerHTML = measures[id-1](s);
  const plot = template.content.firstElementChild;
  if (id!==2) plot.querySelector('.legend .mono').textContent='0–100';
  const buttons = options.map(n=>{
    const [label,path]=charts[n];
    return `<button data-chart="${n}" aria-label="${label}" aria-pressed="${n===id}">
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><path d="${path}"/></svg>
      ${pickerStyle.value==='icons' ? '' : label}
    </button>`;
  }).join('');
  plot.querySelector('.legend').insertAdjacentHTML('beforeend',
    `<div class="chart-picker ${pickerStyle.value}" role="group" aria-label="グラフの表示形式">${buttons}</div>`);
  plot.querySelectorAll('.inspect').forEach(el=>{
    el.innerHTML='<span aria-hidden="true">＋</span>';
    const row=el.parentElement;
    row.setAttribute('aria-label',row.firstElementChild.textContent+'の値を見る');
  });
  return plot.outerHTML;
}

function layout(){
  const room=innerHeight-document.querySelector('nav').offsetHeight-64;
  const w=sheet.offsetWidth, h=sheet.offsetHeight;
  const scale=exporting ? 1 : Math.min(1,(innerWidth-24)/w,Math.max(.68,room/h));
  stage.style.width=w*scale+'px';
  stage.style.height=h*scale+'px';
  sheet.style.transform='scale('+scale+')';
}

function placeObservation(win){
  const plot=win.querySelector('.bench');
  if (plot && notePosition.value==='panel') return;
  if (plot) win.querySelector('.panel-note').remove();
  const note=document.createElement('p');
  note.className='crop-note';
  note.textContent=summary.replace('、','、\n');
  win.querySelector('.bookmark strong').after(note);
  win.classList.add('note-by-rice');
}

function placePanelPicker(win){
  const tabs=Array.from(win.querySelectorAll('.tabs [data-action^="tab"]'));
  const labels=tabs.length ? tabs.map(button=>button.textContent) :
    [win.querySelector('.panel h2').textContent];
  const symbols=[
    'M12 2 21 7V17L12 22 3 17V7Z M12 6 18 9 16 15 12 18 6 15 7 10Z',
    icons.seed,icons.grain,icons.branch
  ];
  win.querySelector('footer').insertAdjacentHTML('beforeend',
    panelPicker.markup(labels,tabs.findIndex(button=>button.classList.contains('selected')),symbols));
}

function render(){
  const pair=view==='EF';
  const trio=view==='F3';
  sheet.className=trio?'overview':pair?'pair':'single';
  sheet.innerHTML=trio ? threeScreens('F',i=>variantScreen('F',i,initial(),switchablePlot)) :
    Array.from(view,id=>{
    const html=variantScreen(id,page,state,switchablePlot);
    if (!pair) return html;
    const title=id==='E'?'E 案　計測面 → 稲 → 右ナビ':'F 案　稲 → 計測面 → 右ナビ';
    return `<section aria-label="${id} 案"><button class="case-title" data-view="${id}">${title}<span>↗</span></button>${html}</section>`;
  }).join('');
  notePosition.disabled = !sheet.querySelector('.bench');
  sheet.querySelectorAll('.window').forEach(placeObservation);
  // 比較用の E・F 並列版には当時のフッターを残す。
  if(view==='F'||trio) sheet.querySelectorAll('.vF').forEach(placePanelPicker);
  document.querySelectorAll('nav [data-view]').forEach(b=>{
    b.setAttribute('aria-pressed',String(b.dataset.view===view));
  });
  document.querySelectorAll('[data-set]').forEach(b=>{
    b.setAttribute('aria-pressed',String((b.dataset.set==='all')===expanded));
  });
  help.textContent=trio ? '画面を選ぶか、1〜3 キーで場面を開きます。各場面は初期状態から始まります。' :
    fromTrio ? 'Esc で F 案の三画面に戻ります。' :
    pair ? '左右の操作は連動します。案名または E / F キーで拡大、Esc で比較に戻ります。' :
    page!==0 || state.tab>1 ?
    '収穫結果の「食味」「米粒」でグラフを切り替えられます。' :
    '図の上のボタンで表示を切り替えます。　E / F　配置を切り替え　　Esc　左右に並べる';
  layout();
}

panelPicker.init(index=>{
  if(state.tab!==index) page=applyAction('tab'+index,state,page);
  render();
});

document.addEventListener('click',event=>{
  const b=event.target.closest('[data-chart],[data-action],[data-set],[data-view],#reset');
  if (!b || b.disabled) return;
  const {chart,action,set,view:next}=b.dataset;
  if (view==='F3' && action?.startsWith('page')) {
    openScene(Number(action.slice(4)));
    return;
  }
  if (next || set) {
    selectView(next || view,set ? set==='all' : expanded);
    if (!event.detail && next) document.querySelector('nav [data-view="'+next+'"]').focus();
    return;
  }
  const side=b.closest('.vF') ? '.vF' : '.vE';
  if (chart) {
    choices[state.tab]=Number(chart);
    remember();
  } else if (action) {
    page=applyAction(action,state,page);
  } else {
    choices=[...defaults];
    remember();
    page=0;
    state=initial();
  }
  render();
  if (!event.detail && (chart || action)) {
    const selector=chart ? `[data-chart="${chart}"]` : `[data-action="${action}"]:not(:disabled)`;
    const win=sheet.querySelector(side);
    (win.querySelector(selector) || win.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  }
});
function openScene(i){
  state=initial();
  page=i;
  selectView('F',expanded);
}
document.addEventListener('keydown',event=>{
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.repeat || event.target instanceof HTMLSelectElement) return;
  const key=event.key.toUpperCase();
  if (view==='F3' && ['1','2','3'].includes(key)) openScene(Number(key)-1);
  if (view==='F3' && (key==='ENTER'||key===' ') && event.target.matches?.('.sample')) {
    event.preventDefault();
    event.target.click();
  }
  if (key==='ESCAPE') selectView(fromTrio?'F3':'EF',expanded);
  if (key==='E'||key==='F') selectView(key,expanded);
});
pickerStyle.addEventListener('change',render);
notePosition.addEventListener('change',render);
window.addEventListener('hashchange',readView);
window.addEventListener('resize',layout);
readView();
