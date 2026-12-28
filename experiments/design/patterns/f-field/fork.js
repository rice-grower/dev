'use strict';
// 第一圃場の情報と四案比較で共通のC案。
function fieldFork(s,choice,until,solo){
    function option(id,label){
      const locked=id==='pair'&&!s.now;
      return `<button data-pick="${id}" aria-pressed="${id===choice}" aria-disabled="${locked}">
        <span class="mark">${locked?'−':id===choice?'✓':''}</span>${label}</button>`;
    }
    return `<div class="fork">
      <div class="origin">${icon('seed',24)}<b>今年の一作</b>第一圃場</div>
      <svg viewBox="0 0 564 80" aria-hidden="true">
        <path d="M282 0V36H136V80 M282 36H428V80" stroke="#888" fill="none" stroke-dasharray="4 4"/>
        <path d="M282 0V36H${s.pair?136:428}V80" stroke="white" stroke-width="2" fill="none"/>
        <circle cx="282" cy="36" r="4" fill="white"/></svg>
      <div class="twins">${['pair','solo'].map(id=>option(id,`<b>${id==='pair'?s.title:solo}</b><small>${id==='pair'?until+'　／　追加なし':'山霞　／　1 単位を使う'}</small>`)).join('')}</div>
      <div class="twins"><div>↓<b>${s.now?'作付待ちを終える':'今はまだ植えられない'}</b>${s.now?'この畑で育てる':'翌春の畑へ'}</div>
      <div>↓<b>${s.now?'配合の機会を失う':'配合を残せる'}</b>${s.now?'今年はもう植えられない':'翌年3月に植えられる'}</div></div></div>`;
  }
