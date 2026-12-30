'use strict';
// 第70回。第35回の在庫と選択に追従し、山霞「小雨」の標本だけを差し替える。
(()=>{
  const $=s=>document.querySelector(s);
  document.title='稲星霜 ｜ 種籾帳の小雨';
  const board=$('#board');
  const {grades}=handful;
  const buttons=[...document.querySelectorAll('[data-level]')];
  const initial=Number(new URLSearchParams(location.search).get('grade'));
  let level=buttons.some(b=>+b.dataset.level===initial)?initial:0;
  for(const [k,v] of Object.entries(colors66.B)){
    if(typeof v==='string'&&v.startsWith('#'))document.body.style.setProperty('--b-'+k,v);
  }
  function apply(){
    const side=$('.motif');
    const active=side.querySelector('.bookline strong').textContent==='小雨';
    for(const b of buttons){
      b.disabled=!active;
      b.setAttribute('aria-pressed',active&&Number(b.dataset.level)===level);
    }
    $('.hint70').textContent=active?
      '山霞「小雨」の作画比較です。格を替えても、種籾の残量・期限・星は変わりません。'+(level>=0?' 挿絵を押すと拡大します。':''):
      'ほかの袋は従来の挿絵です。［小雨に戻る］で山霞のひと握りを開きます。';
    if(!active)return;
    side.querySelector('.mount70')?.remove();
    side.classList.toggle('sample70',level>=0);
    if(level<0)return;
    side.insertAdjacentHTML('beforeend',seedPage70.mount('小雨',level));
  }
  function restore(){
    $('[data-cover=D]').click();
    $('[data-clear]').click();
    $('[data-pick="rain"]').click();
  }
  buttons.forEach(b=>b.onclick=()=>{level=+b.dataset.level;apply()});
  $('#restore').onclick=restore;
  new MutationObserver(apply).observe(board,{childList:true});
  restore();
  apply();
})();
