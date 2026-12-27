'use strict';
// 第18回の操作見本だけに追加。上部の既存操作に委ねて、表示中の二作と図を保つ。
(()=>{
  const params=new URLSearchParams(location.search);
  const key=params.get('reach');
  if(!['A','B','C','D'].includes(key)) return;
  const sheet=document.querySelector('#sheet');
  const q=s=>sheet.querySelector(s);
  if(!q('.trait-select')) return;
  const direct='BD'.includes(key), recall='CD'.includes(key);
  let current=traitNavigator.current().index, previous=null;
  const css=document.createElement('link');
  css.rel='stylesheet';
  css.href='../f-reach/sample.css';
  document.head.append(css);
  function decorate(){
    if(!q('.trait-select')||!q('.view-switch')) return;
    const next=traitNavigator.current().index;
    if(next!==current){previous=current;current=next;}
    if(direct){
      const box=q('.panel-picker'),menu=q('[data-panels]');
      box.classList.add('reach-views');
      menu.firstChild.textContent='';
      menu.setAttribute('aria-label','パネルを選ぶ');
      menu.title='パネルを選ぶ';
      ['結果','保有','効果'].forEach((label,i)=>{
        const tab=q('[data-view="'+i+'"]');
        const button=document.createElement('button');
        button.dataset.direct=i;
        button.textContent=label;
        button.title=tab.textContent;
        button.setAttribute('aria-label',tab.textContent);
        button.setAttribute('aria-pressed',tab.getAttribute('aria-pressed'));
        menu.before(button);
      });
    }
    if(recall){
      const menu=q('.trait-footer [data-menu]');
      menu.parentElement.classList.add('reach-traits');
      menu.firstChild.textContent='因子';
      menu.setAttribute('aria-label','因子を選ぶ');
      const button=document.createElement('button');
      const name=previous===null?'前の因子':factorExamples.choices[previous].name;
      button.dataset.recall='';
      button.disabled=previous===null;
      button.title=button.disabled?'直前の因子はありません':'直前の因子「'+name+'」へ';
      button.setAttribute('aria-label',button.title);
      button.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 2 2 6l4 4M2 6h8a4 4 0 0 1 0 8H7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'+name;
      menu.before(button);
    }
  }
  // 既存の手帳は操作のたびに #sheet の直下を描き替える。
  const observer=new MutationObserver(decorate);
  observer.observe(sheet,{childList:true});
  decorate();
  sheet.addEventListener('click',e=>{
    const b=e.target.closest('[data-direct],[data-recall]');
    if(!b||b.disabled) return;
    e.stopPropagation();
    const index=b.dataset.direct;
    const target=index===undefined?'[data-trait="'+previous+'"]':'[data-view="'+index+'"]';
    q(target).click();
    if(e.detail===0) queueMicrotask(()=>q(index===undefined?'[data-recall]':'[data-direct="'+index+'"]')?.focus({preventScroll:true}));
  });
  const send=data=>parent.postMessage({study:'reach',key,...data},'*');
  // 四案を並べるときだけ同じ手順を再生し、実際のボタン中心を手帳内の座標で記録する。
  const center=element=>{
    const r=element.getBoundingClientRect();
    return [r.x+r.width/2,r.y+r.height/2];
  };
  async function measure(){
    const points=[];
    async function press(selector){
      const b=q(selector);
      if(!b||b.disabled||!b.getClientRects().length) throw Error(selector);
      points.push(center(b));
      b.click();
      await Promise.resolve();
    }
    const upper=params.has('upper');
    const menu=upper?'.trait-select [data-menu]':'.trait-footer [data-menu]';
    await press(menu);
    await press('[data-trait="5"]');
    for(const i of [1,2,0]){
      if(upper) await press('[data-view="'+i+'"]');
      else if(direct) await press('[data-direct="'+i+'"]');
      else{
        await press('[data-panels]');
        await press('[data-panel="'+i+'"]');
      }
    }
    if(!upper&&recall) await press('[data-recall]');
    else{
      await press(menu);
      await press('[data-trait="0"]');
    }
    if(traitNavigator.current().index!==0||q('[data-view="0"]').ariaPressed!=='true') throw Error('甘みの発現結果に戻れません');
    send({points});
  }
  if(params.has('measure')){
    window.addEventListener('load',async()=>{
      await document.fonts.ready;
      await measure();
    });
  }else{
    if(params.has('long')||params.has('back')) q('[data-trait="5"]').click();
    if(params.has('back')) queueMicrotask(()=>q('[data-trait="0"]').click());
    sheet.addEventListener('click',e=>{
      if(e.isTrusted&&e.detail>0&&e.target.closest('button')) send({hit:[e.clientX,e.clientY]});
    },true);
  }
})();
