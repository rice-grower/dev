'use strict';
const defaults = [3,1]; // 食味・米粒
const charts = {
  3: ['レーダー', 'M10 1 18 5.5V14.5L10 19 2 14.5V5.5Z M10 4 16 7 14 13 10 16 4 13 6 8Z'],
  1: ['横軸', 'M2 2V18 M5 4H17 M5 10H12 M5 16H15 M17 3V5 M12 9V11 M15 15V17'],
  2: ['差分', 'M10 1V19 M10 5H18V7H10 M10 10H3V12H10 M10 15H15V17H10'],
  4: ['個別', 'M2 7V3H7 M13 3H18V7 M18 13V17H13 M7 17H2V13 M7 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0']
};
function chartWithPicker(s, choices, expanded=false, style="icons"){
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
      ${style==='icons' ? '' : label}
    </button>`;
  }).join('');
  plot.querySelector('.legend').insertAdjacentHTML('beforeend',
    `<div class="chart-picker ${style}" role="group" aria-label="グラフの表示形式">${buttons}</div>`);
  plot.querySelectorAll('.inspect').forEach(el=>{
    el.innerHTML='<span aria-hidden="true">＋</span>';
    const row=el.parentElement;
    row.setAttribute('aria-label',row.firstElementChild.textContent+'の値を見る');
  });
  return plot.outerHTML;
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
