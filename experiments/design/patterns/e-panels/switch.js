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
let expanded = location.hash==='#all';
let choices = [...defaults];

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
  const scale=exporting ? 1 : Math.min(1,(innerWidth-24)/1200,Math.max(.68,room/800));
  stage.style.width=1200*scale+'px';
  stage.style.height=800*scale+'px';
  sheet.style.transform='scale('+scale+')';
}

function render(){
  sheet.innerHTML=variantScreen('E',page,state,switchablePlot);
  const hasObservation = page===0 && state.tab<2;
  notePosition.disabled = !hasObservation;
  if (hasObservation && notePosition.value==='rice') {
    const note=sheet.querySelector('.panel-note');
    note.className='crop-note';
    note.textContent=note.textContent.replace('、','、\n');
    sheet.querySelector('.bookmark strong').after(note);
    sheet.querySelector('.window').classList.add('note-by-rice');
  }
  document.querySelectorAll('[data-set]').forEach(b=>{
    b.setAttribute('aria-pressed',String((b.dataset.set==='all')===expanded));
  });
  help.textContent=page!==0 || state.tab>1 ?
    '収穫結果の「食味」「米粒」でグラフを切り替えられます。' :
    '図の上のボタンで表示を切り替えます。食味と米粒で、それぞれ最後に選んだ形式を覚えます。';
  layout();
}

document.addEventListener('click',event=>{
  const b=event.target.closest('[data-chart],[data-action],[data-set],#reset');
  if (!b || b.disabled) return;
  const {chart,action,set}=b.dataset;
  if (set) {
    expanded=set==='all';
    history.replaceState(null,'',expanded?'#all':'#first');
  } else if (chart) {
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
    (sheet.querySelector(selector) || sheet.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  }
});
pickerStyle.addEventListener('change',render);
notePosition.addEventListener('change',render);
window.addEventListener('hashchange',()=>{expanded=location.hash==='#all';render()});
window.addEventListener('resize',layout);
render();
