'use strict';
// 第14回。第10回の稲華にだけ、比較相手の固定表示と差の注記を重ねる。
const referenceStudy=(()=>{
  const params=new URLSearchParams(location.search);
  const variant=params.get('reference');
  if(!factorExamples.golden || params.has('study') || !['A','B','C','D'].includes(variant)) return;
  const phase=params.get('phase');
  const fixed='BD'.includes(variant), caption='CD'.includes(variant);
  let previous=phase==='last';
  function start(){
    state.item=2; // 「偏愛の一項」で香りを開いた状態
    state.compareParent=phase==='back';
    const notify=()=>{
      if(parent===window) return;
      const step=detail.open && detail.querySelector('[data-action=compare]')?'parent':
        state.compareParent?'back':previous?'last':'start';
      parent.postMessage({study:'reference',step},'*');
    };
    const observer=new MutationObserver(notify);
    observer.observe(stage,{childList:true});
    observer.observe(detail,{attributes:true,attributeFilter:['open']});
  }
  function decorate(){
    if(state.compareParent) previous=false;
    const label=state.compareParent?'秋の雫　収穫時':previous?'去年の収穫':'品種標準';
    const relative=state.compareParent?'秋の雫比':previous?'前年比':'標準比';
    const memo=select('.memory');
    if(previous){
      memo.querySelector('strong').textContent=label;
      const legend=select('[data-only=base]');
      if(legend) legend.innerHTML='<span>○</span>'+label;
      const heading=select('.entry.heading span:nth-child(3), .bench-head span:nth-last-child(2)');
      if(heading) heading.textContent='去年';
      select('.radar svg')?.setAttribute('aria-label','初霜と去年の収穫の比較');
    }
    if(fixed){
      // 表示を一か所だけ移す。小窓で親を読んでいる間も、確定前の比較先を示す。
      memo.remove();
      select('.instrument').insertAdjacentHTML('beforeend',
        '<span class="ref-anchor"><span>比較相手</span><b>○　'+label+'</b></span>');
    }
    if(caption){
      for(const cell of stage.querySelectorAll('.entry[data-action] > span:last-child:not(.inspect),.strips .bench-row > span:last-child:not(.inspect)')){
        cell.classList.add('ref-delta');
        cell.insertAdjacentHTML('afterbegin','<small>'+relative+'</small>');
      }
    }
  }
  return {start,decorate,phase,lastYear:()=>previous};
})();
