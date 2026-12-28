'use strict';
// 第16回。山霞の既存の手帳に、指定した組み合わせだけを重ねる。
const collectStudy=(()=>{
  const params=new URLSearchParams(location.search);
  const key=params.get('collect');
  if(!['A','B','C','D'].includes(key)||(factorExamples.golden&&!harvestCover)) return;
  const track='BD'.includes(key), preview='CD'.includes(key);
  const limit=4;
  const phase=params.get('phase');
  let deferred=phase==='hold';
  function start(){
    // 比較用の場面送りも、手帳の選択・保留・確定と同じ処理を通す。
    if(['pick','saved','hold'].includes(phase)){
      const n=Number(params.get('units'));
      page=applyAction('quantity',state,page);
      if(Number.isInteger(n)&&n>=1&&n<=limit){
        for(let i=1;i<n;i++) page=applyAction('plus',state,page);
      }
      if(phase!=='pick') page=applyAction(deferred?'return':'take',state,page);
    }
    document.addEventListener('keydown',e=>{
      if(e.defaultPrevented||page!==2) return;
      if(e.key==='Escape'){
        e.preventDefault();
        select('footer [data-action=return]').click();
      }
      if(e.repeat&&['Enter',' '].includes(e.key)) e.preventDefault();
    });
  }
  function status(){
    const saved=state.saved, picking=page===2;
    const cell=select('.stat:nth-child(3)');
    cell.classList.add('take-state',saved?'done':picking?'draft':'ready');
    cell.querySelector('dt').innerHTML=icon(saved?'check':picking?'pencil':'seed',16)+
      (saved?'採取済み':picking?'仮選択':'未採取');
    const amount=saved?'<b>'+saved+'</b> 単位':picking?'<b>'+state.quantity+'</b> / '+limit+' 単位':'最大 <b>'+limit+'</b> 単位';
    cell.querySelector('dd').innerHTML=amount;
  }
  function allocation(){
    const q=state.quantity, rest=limit-q;
    const panel=select('.panel');
    panel.classList.add('allocation');
    const slots=select('.slots');
    slots.setAttribute('aria-label','採る '+q+' 単位、見送る '+rest+' 単位');
    for(const [i,slot] of [...slots.children].entries()){
      const take=i<q;
      slot.innerHTML=(take?icon('seed',20):'<span aria-hidden="true">―</span>')+(take?'採る':'見送る');
    }
    select('.warning strong').textContent=rest?
      '残り'+rest+'単位は、あとから採れません。':'4単位すべてを採ります。追加の採取はできません。';
  }
  function decorate(){
    if(page===1) return;
    const picking=page===2;
    // 採取中はこの一作だけを扱う。比較設定自体は変更しない。
    const memo=select('.memory');
    if(picking){
      memo.remove();
      select('.kernel').insertAdjacentHTML('beforeend',
        '<path d="M14 64C-12 20 54 -18 75 25Q94 69 34 76" stroke="#858585" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
      if(preview) allocation();
    }else{
      const name=memo.querySelector('strong').textContent;
      memo.remove();
      select('.instrument').insertAdjacentHTML('beforeend',
        '<span class="ref-anchor"><span>比較相手</span><b>○　'+name+'</b></span>');
    }
    if(track) status();
    if(parent!==window) parent.postMessage({study:'collect',units:state.quantity,
      phase:picking?'pick':state.saved?'saved':deferred?'hold':'start'},'*');
  }
  function after(action,before){
    if(action==='quantity') deferred=false;
    if(before===2&&action==='return') deferred=true;
  }
  function focus(action,before){
    if(action==='return'&&before!==2) return;
    const target={
      quantity:'[data-action=plus]',take:'footer [role=status]',
      return:'footer [data-action=quantity]',max:'[data-action=minus]',
      plus:state.quantity===limit?'[data-action=minus]':null,
      minus:state.quantity===1?'[data-action=plus]':null
    }[action];
    const element=target&&select(target);
    if(!element) return;
    if(action==='take') element.tabIndex=-1;
    element.focus({preventScroll:true});
  }
  return {start,decorate,after,focus};
})();
