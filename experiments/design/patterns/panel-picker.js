// 右下の共通メニュー。単独のパネルでは同じ場所に非活性のボタンだけを残す。
const panelPicker = (() => {
  function markup(views,view,symbols){
    const single=views.length===1;
    return `<div class="panel-picker">
      <button class="primary" data-panels ${single?'disabled title="この画面のパネルは一つです"':'aria-expanded="false" aria-controls="panel-options"'}>
        パネルを選ぶ
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 13l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>
      </button>
      ${single?'':`<div id="panel-options" role="group" aria-label="表示するパネル" hidden>
        ${views.map((name,i)=>`<button data-panel="${i}" aria-pressed="${view===i}">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[i]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          ${name}${view===i?icon('check',20):''}
        </button>`).join('')}
      </div>`}
    </div>`;
  }

  function togglePanels(open,focus=false){
    const trigger=document.querySelector('[data-panels]');
    if(!trigger||trigger.disabled) return;
    const list=document.querySelector('#panel-options');
    list.hidden=!open;
    trigger.setAttribute('aria-expanded',String(open));
    if(focus) (open?list.querySelector('[aria-pressed=true]'):trigger).focus({preventScroll:true});
  }

  function init(onSelect){
    document.addEventListener('click',e=>{
      const button=e.target.closest('.panel-picker button');
      if(!button||button.disabled) return;
      if(button.hasAttribute('data-panels')){
        togglePanels(button.getAttribute('aria-expanded')!=='true',!e.detail);
        return;
      }
      onSelect(Number(button.dataset.panel));
      document.querySelector('[data-panels]')?.focus({preventScroll:true});
    });
    const dismiss=e=>{
      if(!e.target.closest('.panel-picker')) togglePanels(false);
    };
    document.addEventListener('pointerdown',dismiss);
    document.addEventListener('focusin',dismiss);
    document.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey) return;
      if(e.target.matches?.('[data-panels]:enabled')&&e.key==='ArrowUp'){
        e.preventDefault();
        togglePanels(true,true);
        return;
      }
      const list=document.querySelector('#panel-options:not([hidden])');
      if(!list) return;
      if(e.key==='Escape'){
        e.preventDefault();
        togglePanels(false,true);
        return;
      }
      const step={ArrowUp:-1,ArrowDown:1}[e.key];
      if(!step) return;
      e.preventDefault();
      const options=Array.from(list.querySelectorAll('button'));
      const start=options.indexOf(e.target);
      options[(start+step+options.length)%options.length].focus({preventScroll:true});
    });
  }

  return {markup,init};
})();
