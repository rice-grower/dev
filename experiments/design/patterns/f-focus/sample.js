// 第17回の見本だけで有効。比較画像は枠を静止表示し、一案では実際にフォーカスを動かす。
(()=>{
  const params=new URLSearchParams(location.search);
  const variant=params.get('focusStudy');
  if(!['A','B','C','D'].includes(variant)) return;
  const still=params.has('still');
  const first=params.get('scene');
  const source=params.get('input')==='mouse'?'mouse':'key';
  const q=s=>document.querySelector(s);
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href='../f-focus/sample.css';
  document.head.append(style);

  const inputOf=e=>e.detail===0?'key':'mouse';
  const notify=(scene,input)=>{
    if(!still&&parent!==window) parent.postMessage({study:'focus',scene,input},'*');
  };
  function mark(target){
    if(!target) return;
    target.setAttribute('data-landing','');
    if(!still){
      target.addEventListener('blur',()=>target.removeAttribute('data-landing'),{once:true});
      target.focus({preventScroll:true});
    }
  }
  function land(input,reading,action){
    const mode=variant==='D'?(input==='key'?'C':'B'):variant;
    if(mode==='B') mark(q(reading));
    if(mode==='C') mark(q(action));
    notify('open',input);
  }
  // 開いたキーを押したままでも、遷移先の決定や復帰は一度ずつ。
  document.addEventListener('keydown',e=>{
    if(e.repeat&&['Enter',' ','Escape'].includes(e.key)){
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },true);

  // 初霜の小窓。ブラウザ側へ Tab が抜ける前に端から反対の端へ移す。
  if(q('dialog')&&params.has('reference')){
    document.addEventListener('keydown',e=>{
      const modal=q('dialog[open]');
      if(!modal||e.key!=='Tab'||e.altKey||e.ctrlKey||e.metaKey) return;
      const controls=modal.querySelectorAll('button:enabled,a[href]');
      if(!controls.length) return;
      const start=controls[0],end=controls[controls.length-1];
      if(document.activeElement===(e.shiftKey?start:end)){
        e.preventDefault();
        (e.shiftKey?end:start).focus();
      }
    });
    return;
  }

  if(q('[data-collect]')){
    const entry='.rail [data-action=parent]';
    let input=source;
    function origin(scene){
      mark(q(entry));
      notify(scene,input);
    }
    function arrive(){
      q('.section h2').tabIndex=-1;
      land(input,'.section h2','footer [data-action=compare]');
    }
    // harvest.js が手帳を描き替えたあと、親の記録との往復だけを扱う。
    document.addEventListener('click',e=>{
      const button=e.target.closest('button[data-action]');
      if(!button) return;
      if(button.dataset.action==='parent'&&page===1){
        input=inputOf(e);
        arrive();
      }else if(['return','compare'].includes(button.dataset.action)&&
               button.closest('.window')?.dataset.page==='1'&&page===0){
        origin('back');
      }
    });
    document.addEventListener('keydown',e=>{
      if(page===1&&e.key==='Escape'&&!e.defaultPrevented){
        e.preventDefault();
        q('footer [data-action=return]').click();
      }
    });
    if(first==='open'){
      page=applyAction('parent',state,page);
      render();
      arrive();
    }else origin('start');
    return;
  }

  // 06 と 08 は別の HTML。既存リンクの copy と表示形式を保って入力方法だけ伝える。
  function carry(link,input){
    const url=new URL(link.href);
    url.searchParams.set('focusStudy',variant);
    url.searchParams.set('input',input);
    link.href=url;
  }
  if(q('.holdings')){
    document.addEventListener('click',e=>{
      const link=e.target.closest('.holdings a[href*="f-lineage"]');
      if(link) carry(link,inputOf(e));
    });
    const back=params.get('phase')==='back';
    mark(q(back?'.origin-row a':'.holdings a[href*="copy=2"]'));
    notify(back?'back':'start',source);
  }else if(q('.lineage-nav')){
    document.addEventListener('click',e=>{
      const link=e.target.closest('.to-holdings');
      if(link) carry(link,source);
    },true);
    land(source,'[data-row="0"]','[data-move="1"]');
  }
})();
