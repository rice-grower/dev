'use strict';
// Each treatment shares the Mac 01 state, artwork, input names and operations.
function variantScreen(id, p, s, measure = comparisonRows) {
  if (id === '0') return screen(p,s);
  const parent = p === 1;
  const rightIndex = id === 'E' || id === 'F';
  const hybrid = id === 'D' || rightIndex;
  const metered = id === 'B' || hybrid;
  const indexed = id === 'C' || hybrid;
  const original = document.createElement('template');
  original.innerHTML = screen(p,s);
  const win = original.content.firstElementChild;
  win.classList.add('v'+id);
  win.dataset.page = p;
  const el = selector => win.querySelector(selector);
  const put = (selector, html) => el(selector).insertAdjacentHTML('beforeend',html);
  el('.frame').remove();
  if (id === 'A') {
    if (parent) el('.identity .sub').remove();
    const observation = parent ? '初めに迎えた一粒。' :
      p === 2 ? '来年に残す一粒を選ぶ。' :
      s.tab < 2 ? el('.panel-note').innerText : '第一圃場で収穫した稲穂。';
    if (!p && s.tab < 2) el('.panel-note').remove();
    el('.identity').insertAdjacentHTML('afterend',`<p class="observation">${observation}</p>`);
    put('.motif',`<div class="vertical">一年目<span></span>${parent?'春':'秋'}　 第${parent?'一':'二'}世代</div>`);
  }
  if (metered) {
    win.classList.add('metered');
    const stamp = parent ? '01　/　SEED' : p === 2 ? '02　/　SELECT' : '02　/　CROP';
    el('.identity').insertAdjacentHTML('beforebegin',`<div class="instrument mono">${icon('grain',16)} YAMAGASUMI　 /　 ${stamp}<i></i></div>`);
    if (!p && s.tab < 2) el('.chart-area').outerHTML = measure(s);
    if (p===2) {
      const held = el('.line');
      el('.stepper').insertAdjacentHTML('beforeend',`<div class="balance">${held.innerHTML}</div>`);
      held.remove();
      el('.amount').insertAdjacentHTML('afterbegin','<small>今回採る分</small>');
    }
  }
  if (indexed) {
    win.classList.add('indexed');
    // Match the tab sequence to the column order, including the fold.
    if (id === 'F') el('main').before(el('.motif'));
    if (rightIndex) el('footer').insertAdjacentHTML('beforebegin',indexRail(p,s));
    else el('main').insertAdjacentHTML('beforebegin',indexRail(p,s));
    if (!p) el('.identity .outline').remove();
    if (!metered && !p && s.tab<2) {
      const rows = s.tab === 0 ? taste : grain;
      const readout = el('.chart-area > :last-child');
      if (s.advanced) readout.outerHTML = compactRows(rows,s);
    }
    if (parent) el('.fold').innerHTML = icon('left')+'収穫結果へ';
    put('.motif',`<div class="bookmark">${icon(parent?'seed':'grain',24)}<div>${parent?'親の記録':p===2?'採取元':s.saved?'採取済み':'今回の収穫'}<strong>山霞　／　第${parent?1:2}世代</strong></div></div>`);
  }
  return win.outerHTML;
}

function comparisonRows(s) {
  const rows = s.tab === 0 ? taste : grain;
  return `<div class="plot bench ${s.advanced?'full':'single'}">
    <div class="row legend">
      <button data-only="crop"><span>●</span>今回の収穫</button>
      <button data-only="base"><span>○</span>${reference(s)}</button>
      <span class="push mono">0 — 100</span>
    </div>
    <div class="bench-row bench-head"><span>項目</span><div class="scale mono">${[0,25,50,75,100].map(i=>`<span>${i}</span>`).join('')}</div>
    <span>収穫</span><span>${s.compareParent?'親の標準':'標準'}</span><span>差</span></div>
    <div class="strips">${rows.map(([name,x,y],i)=>`
      <button class="bench-row ${s.item===i?'chosen':''}" aria-pressed="${s.item===i}" data-action="item${i}">
        <span>${name}</span>
        <span class="band" aria-hidden="true">
          <i class="crop fill" style="width:${x}%"></i>
          <i class="base ring" style="left:${y}%"></i>
          <i class="crop point" style="left:${x}%"></i>
        </span>
        ${s.advanced || s.item===i ? `<b>${x.toFixed(1)}</b><span>${y.toFixed(1)}</span><span>${delta(x,y)}</span>` : '<span class="inspect">値を見る　＋</span>'}
      </button>`).join('')}</div>
  </div>`;
}

function indexRail(p,s) {
  const item = s.tab<2 ? (s.tab===0?taste:grain)[s.item][0] : ['生産・生育','因子'][s.tab-2];
  // The index follows lineage order. Page numbers follow the review order.
  const current = [1,0,2][p];
  const entries = [
    ['親の記録','第1世代　導入時','parent','seed'],
    ['収穫結果','第2世代　'+item,'return','grain'],
    ['採取確認',s.saved ? s.saved+'単位を採取済み' : p===2 ? s.quantity+'単位を選択中' : '未採取','quantity',s.saved?'check':'fold']
  ];
  return `<aside class="rail">
    <h2>${icon('book')}この一作</h2>
    <div class="row field">第一圃場　／　自殖</div>
    <div class="rail-links">
    ${entries.map(([label,info,key,symbol],i)=>`
      <button class="waypoint" ${i===current?'aria-current="page" disabled':(i===2&&s.saved)?'disabled':'data-action="'+key+'"'} >
        ${icon(symbol,20)}<span>${label}<small>${info}</small></span>${i!==current && !(i===2&&s.saved)?icon('right',16):''}
      </button>`).join('')}
    </div>
    <div class="memory">${icon('compare')}<p>比較相手<strong>${reference(s)}</strong></p></div>
    <div class="memory">${icon('calendar')}<p>${s.saved?'種籾の使用期限':'採取期限'}<strong>2年目 4月 第4週末</strong></p></div>
  </aside>`;
}
function compactRows(rows,s) {
  return `<div class="compact">
    <div class="mini"><span>項目</span><span>収穫</span><span>${s.compareParent?'親':'標準'}</span><span>差</span></div>
    ${rows.map(([k,x,y],i)=>`<button class="mini ${s.item===i?'chosen':''}" data-action="item${i}">
    <span>${k}</span><b>${x.toFixed(1)}</b><span>${y.toFixed(1)}</span><span>${delta(x,y)}</span></button>`).join('')}
  </div>`;
}

// Shared mock interactions. The caller owns the active page and the crop state.
function applyAction(action, state, page){
  if (action.startsWith('page')){
    const target=Number(action.slice(4));
    if (state.saved && target===2) return page;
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
  return page;
}

// Match the original Mac 01 board at 1:1, including its caption positions.
function threeScreens(id,draw) {
  return `<div class="board">
    <div class="board-head"><h2>山霞の初収穫</h2><span>農業手帳　／　1年目の秋</span><p class="push">MAC　/　1200 × 800　/　${id}</p></div>
    <div class="trio">${names.map((name,i)=>`
      <div class="sample" role="button" tabindex="0" data-action="page${i}" aria-label="${id} 案の${name}を開く">
        <div inert>${draw(i)}</div>
        <div class="caption"><span class="mono">0${i+1}</span><b>${name}</b><span>${note[i]}</span></div>
      </div>`).join('')}
    </div>
  </div>`;
}
