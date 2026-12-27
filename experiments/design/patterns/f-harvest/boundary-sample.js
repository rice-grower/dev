'use strict';
// 第20回。第16回 D の確認画面を使い、保存結果だけをページ内で模擬する。
const boundaryStudy=(()=>{
  const params=new URLSearchParams(location.search);
  const variant=params.get('boundary');
  if(!collectStudy||params.get('collect')!=='D'||!['A','B','C','D'].includes(variant)) return;
  const split='CD'.includes(variant), explicit='BD'.includes(variant);
  const scene=params.get('scene');
  let saving=false, failed=false, attempts=0;
  let failOnce=params.has('fail')||scene==='failed';
  const css=document.createElement('link');
  css.rel='stylesheet';
  css.href='boundary-sample.css';
  document.head.append(css);

  function announce(){
    const phase=state.saved?'saved':saving?'saving':failed?'failed':page===2?'pick':page===1?'parent':'start';
    parent.postMessage({study:'boundary',phase,attempts,units:state.quantity,saved:state.saved||0},'*');
  }
  function remainder(q){
    return '<small>'+(q<4?'残り'+(4-q)+'単位は見送り':'全量を採取・見送りなし')+'</small>';
  }
  function after(action){
    if(!['advanced','simple'].includes(action)) failed=false;
  }
  function decorate(){
    announce();
    if(page!==2) return;
    const take=select('footer [data-action=take]');
    const hold=select('footer [data-action=return]');
    const q=state.quantity;
    if(split){
      const source=select('footer .status');
      source.classList.add('source-at-entry');
      take.after(source);
    }
    if(explicit){
      hold.innerHTML='<b>もう少し考える</b><small>未採取で戻る</small>';
      take.innerHTML='<b>'+q+'単位を採取する</b>'+remainder(q);
      for(const b of [take,hold]) b.classList.add('with-outcome');
    }
    if(saving||failed){
      const status=select('.take-state');
      status.classList.add(saving?'writing':'unsaved');
      status.querySelector('dt').innerHTML=icon(saving?'pencil':'info',16)+(saving?'保存中':'未採取');
      if(failed) status.querySelector('dd').innerHTML='選択 <b>'+q+'</b> 単位';
      const title=select('.allocation .section h2');
      title.setAttribute('role',saving?'status':'alert');
      title.classList.add('save-message');
      title.textContent=saving?'種籾 '+q+'単位を記録しています':'保存できませんでした。まだ採取できます。';
      if(saving){
        stage.querySelectorAll('button').forEach(b=>b.disabled=true);
        take.textContent='保存中…';
        title.tabIndex=-1;
        title.focus({preventScroll:true});
      }else{
        take.innerHTML='<b>'+q+'単位を再試行</b>'+(explicit?remainder(q):'');
      }
    }
  }
  function finish(fail){
    if(!saving) return;
    saving=false;
    failed=fail;
    if(!fail) page=applyAction('take',state,page);
    render();
    // 失敗時は数量を保ち、押し続けたキーから再試行を起こさない。
    if(fail) select('footer [data-action=return]').focus({preventScroll:true});
    else collectStudy.focus('take',2);
  }
  function save(){
    if(saving||page!==2||state.saved||!Number.isInteger(state.quantity)||state.quantity<1||state.quantity>4) return;
    saving=true;
    failed=false;
    attempts++;
    render();
    const fail=failOnce;
    failOnce=false;
    // 視認用の仮の応答時間。実際の保存や抽選は行わない。
    setTimeout(()=>finish(fail),850);
  }
  function start(){
    // 場面指定の「保存中」は並べて観察するための静止見本。
    if(scene==='saving'||scene==='failed'){
      attempts=1;
      saving=scene==='saving';
      failed=!saving;
      failOnce=false;
      if(saving&&!params.has('still')) setTimeout(()=>finish(false),850);
    }else if(state.saved) attempts=1;
    // 上限で無効になった［最大］や［＋］を連打しても、［−］からフォーカスを奪わない。
    stage.addEventListener('pointerdown',e=>{
      if(e.target.closest('.stepper button:disabled')) e.preventDefault();
    },true);
    document.addEventListener('keydown',e=>{
      if(saving||(e.repeat&&['Enter',' '].includes(e.key))){
        if(e.key!=='Tab') e.preventDefault();
        e.stopImmediatePropagation();
      }
    },true);
    document.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b) return;
      if(saving||b.dataset.action==='take'){
        e.stopImmediatePropagation();
        e.preventDefault();
        if(!saving&&!b.disabled&&e.detail<=1) save();
        return;
      }
    },true);
  }
  function focus(action){
    if(page!==2||!['max','plus','minus'].includes(action)) return;
    const next=state.quantity===4?'minus':state.quantity===1?'plus':action;
    select('.stepper [data-action="'+next+'"]')?.focus({preventScroll:true});
  }
  return {start,decorate,after,focus};
})();
