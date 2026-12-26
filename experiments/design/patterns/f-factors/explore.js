// 3つの視点のどこからでも同じ項目を選べる。選択肢は公開分のみ。
const traitNavigator = (() => {
  const items=factorExamples.choices;
  const categories=[...new Set(items.map(t=>t.category))];
  const arrow=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 2l6 6-6 6"/></svg>`;
  let index=0,refresh;
  const read=i=>factorExamples.read(i,document.querySelector('#test').checked,document.querySelector('#dense').checked);
  const current=()=>read(index);
  function heading(t){
    return `<div class="instrument mono">${icon('grain',16)} ${t.category}　/　${String(index+1).padStart(2,'0')} OF 12　/　${t.code} <i></i></div>`;
  }
  function selector(t){
    return `<div class="trait-select" role="group" aria-label="因子の切り替え">
      <button data-step="-1" aria-label="前の因子">${arrow}</button>
      <button data-menu aria-expanded="false" aria-label="${t.name}、因子を選ぶ">
        <strong class="${t.name.length>=5?'wide-name':''}">${t.name}</strong>${arrow}
      </button>
      <button data-step="1" aria-label="次の因子">${arrow}</button>
      ${choices()}
    </div>`;
  }
  function choices(){
    return `<div class="trait-list" role="group" aria-label="表示する因子" hidden>
        <div class="list-top">因子を選ぶ <span>全12種類</span></div>
        ${categories.map(category=>`<div class="trait-section">
          <b>${category}</b>
          <div>${items.map(({name,category:group},i)=>group!==category?'':`<button data-trait="${i}" aria-pressed="${index===i}">${index===i?icon('check',16):''}${name}</button>`).join('')}</div>
        </div>`).join('')}
      </div>`;
  }
  function footerSelector(withList=false){
    return `<div class="trait-footer push">
      <button class="primary" data-menu aria-expanded="false">
        因子を選ぶ
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 13l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      </button>
      ${withList?choices():''}
    </div>`;
  }
  function close(restore=false){
    const trigger=document.querySelector('[data-menu][aria-expanded=true]');
    if(!trigger) return;
    trigger.parentElement.querySelector('.trait-list').hidden=true;
    trigger.setAttribute('aria-expanded','false');
    if(restore) trigger.focus({preventScroll:true});
  }
  function handle(b,keyboard){
    const box=b.closest('.trait-select,.trait-footer');
    if(!box) return false;
    if(b.hasAttribute('data-menu')){
      const open=b.getAttribute('aria-expanded')==='true';
      close();
      if(!open){
        // 全景では上下の入口で一つのリストを共有し、開いた側へ移す。
        const list=(box.closest('.window')||box).querySelector('.trait-list');
        if(list.parentElement!==box) box.append(list);
        b.setAttribute('aria-expanded','true');
        list.hidden=false;
        if(keyboard) list.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      }
      return true;
    }
    const step=b.dataset.step;
    const containers='.trait-select,.trait-footer';
    const which=Array.from(document.querySelectorAll(containers)).indexOf(box);
    index=step?(index+Number(step)+items.length)%items.length:Number(b.dataset.trait);
    const fromList=!!document.querySelector('.catalog');
    refresh();
    if(fromList){
      document.querySelector('.trait-footer [data-menu]').focus({preventScroll:true});
      return true;
    }
    const focus=step?`[data-step="${step}"]`:'[data-menu]';
    document.querySelectorAll(containers)[which].querySelector(focus).focus({preventScroll:true});
    return true;
  }
  function init(render){
    refresh=render;
    const dismiss=e=>{
      const open=document.querySelector('[data-menu][aria-expanded=true]');
      if(open&&!open.parentElement.contains(e.target)) close();
    };
    document.addEventListener('pointerdown',dismiss);
    document.addEventListener('focusin',dismiss);
    document.addEventListener('keydown',e=>{
      if(document.querySelector('[data-panels][aria-expanded=true]')) return;
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return;
      const list=document.querySelector('.trait-list:not([hidden])');
      if(!list&&e.key==='ArrowUp'&&e.target.matches?.('.trait-footer [data-menu]')){
        e.preventDefault();
        handle(e.target,true);
        return;
      }
      if(list){
        if(e.key==='Escape'){e.preventDefault();close(true);return;}
        const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
        if(!dir) return;
        e.preventDefault();
        const pos=Number(e.target.dataset.trait??index);
        list.querySelector(`[data-trait="${(pos+dir+items.length)%items.length}"]`).focus();
      }else if(['ArrowLeft','ArrowRight'].includes(e.key)&&!e.target.closest('nav,input')&&!document.querySelector('.catalog')){
        e.preventDefault();
        const main=e.target.closest('main')||document.querySelector('main');
        main.querySelector(`[data-step="${e.key==='ArrowLeft'?-1:1}"]`).click();
      }
    });
  }
  return {read,current,heading,selector,footerSelector,handle,init,select:i=>{index=i;},reset:()=>{index=0;}};
})();
