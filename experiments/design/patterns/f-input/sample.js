'use strict';
// 第19回。手帳の選択と再描画は従来の処理に任せ、開いたメニューの中だけを比較する。
(()=>{
  const params=new URLSearchParams(location.search);
  const variant=params.get('inputStudy');
  if(!['A','B','C','D'].includes(variant)) return;

  const spatial='CD'.includes(variant);
  const sheet=document.querySelector('#sheet');
  const lists='.trait-list, #panel-options, #copies';
  const triggers='[data-menu],[data-panels],[data-factors]';
  const openList=()=>sheet.querySelector(':is('+lists+'):not([hidden])');
  const opener=list=>list.parentElement.querySelector(triggers);
  const css=document.createElement('link');
  css.rel='stylesheet';
  css.href='../f-input/sample.css';
  document.head.append(css);
  if('BD'.includes(variant)) sheet.classList.add('separate');

  // 同じ行で左右に動き、上下では隣の行の近い列へ。短い行の空欄には入らない。
  let column;
  function neighbor(items,from,key){
    const rect=b=>b.getBoundingClientRect();
    const here=rect(from);
    const horizontal=['ArrowLeft','ArrowRight'].includes(key);
    if(horizontal||column===undefined) column=here.x;
    const sign=['ArrowDown','ArrowRight'].includes(key)?1:-1;
    const candidates=items.map(button=>{
      const r=rect(button);
      const dx=r.x-here.x,dy=r.y-here.y;
      return {button,forward:sign*(horizontal?dx:dy),across:Math.abs(horizontal?dy:r.x-column)};
    }).filter(p=>p.forward>1&&(!horizontal||p.across<1));
    candidates.sort((a,b)=>a.forward-b.forward||a.across-b.across);
    const next=candidates[0]?.button||from;
    if(horizontal) column=rect(next).x;
    return next;
  }

  function dismiss(list,restore){
    column=undefined;
    const button=opener(list);
    list.hidden=true;
    button.setAttribute('aria-expanded','false');
    if(restore) button.focus({preventScroll:true});
  }

  sheet.addEventListener('click',()=>{column=undefined;},true);
  // 右下の分割ボタンで、同じ箱の隣の操作へ移った場合も閉じる。
  for(const type of ['pointerdown','focusin']){
    document.addEventListener(type,e=>{
      const list=openList();
      if(!list||list.contains(e.target)||opener(list).contains(e.target)) return;
      dismiss(list,false);
    },true);
  }
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey) return;
    const list=openList();
    if(!list) return;
    const items=Array.from(list.querySelectorAll('button:enabled'));
    if(e.key==='Tab'){
      // 起点を開いたボタンに戻し、移動先はブラウザの正順・逆順に任せる。
      dismiss(list,true);
      return;
    }
    if(e.key==='Escape'){
      e.preventDefault();
      e.stopImmediatePropagation();
      dismiss(list,true);
      return;
    }
    if(!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const from=items.includes(e.target)?e.target:list.querySelector('[aria-pressed=true]');
    const grid=list.matches('.trait-list');
    if(!grid&&['ArrowLeft','ArrowRight'].includes(e.key)) return;
    const step=['ArrowDown','ArrowRight'].includes(e.key)?1:-1;
    const next=grid&&spatial?neighbor(items,from,e.key):
      items[(items.indexOf(from)+step+items.length)%items.length];
    next.focus({preventScroll:true});
    next.scrollIntoView({block:'nearest',inline:'nearest'});
  },true);

  // 比較図は実際のメニューを開いて同じキー操作を再生。四枚で同時に指せないため
  // ポインタの位置と枠を固定する。単独操作では実際のフォーカスとマウスを使う。
  const scene=params.get('scene');
  if(!scene) return;
  const trigger=sheet.querySelector(scene==='grain'?'[data-factors]':
    scene==='panel'?'[data-panels]':'footer [data-menu]');
  if(!trigger) return;
  trigger.click();
  const list=openList();
  for(const key of scene==='edge'?['ArrowUp']:scene==='panel'?['ArrowDown','ArrowDown']:['ArrowDown']){
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
  }
  if(!params.has('preview')) return;
  const target=document.activeElement;
  target.classList.add('key-sample');
  const pointer=list.querySelector(scene==='grain'?'[data-copy="0"]':
    scene==='panel'?'[data-panel="2"]':'[data-trait="2"]');
  pointer.classList.add('pointer-sample');
  pointer.insertAdjacentHTML('beforeend','<svg class="cursor" aria-hidden="true" width="24" height="28" viewBox="0 0 24 28"><path d="M3 2v21l6-6 5 10 4-2-5-10h9Z" fill="#161b1b" stroke="white" stroke-width="1.6" stroke-linejoin="round"/></svg>');
  const name=scene==='grain'?'山霞'+'①②'[target.dataset.copy]:target.textContent.trim();
  parent.postMessage({study:'input',variant,name},'*');
})();
