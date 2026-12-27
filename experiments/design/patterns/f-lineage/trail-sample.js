// 第15回専用。二粒の識別には既存の継承記録の copy を使う。
window.trailStudy=(()=>{
  const params=new URLSearchParams(location.search);
  const key=params.get('trail');
  if(!['A','B','C','D'].includes(key)||!params.has('gold')) return;
  const held=!!document.querySelector('#dense');
  if((!held&&!params.has('badges'))||params.has('ranks')) return;
  const pin='BD'.includes(key), route='CD'.includes(key);
  const sheet=document.querySelector('#sheet');
  const css=document.createElement('link');
  css.rel='stylesheet';
  css.href=(held?'../f-lineage/':'')+'trail-sample.css';
  document.head.append(css);
  const notify=(phase,copy)=>parent.postMessage({study:'trail',phase,copy},'*');
  function bookmark(copy){
    const bar=sheet.querySelector('main .instrument');
    if(!bar||!pin) return;
    bar.insertAdjacentHTML('beforeend','<span class="grain-pin">山霞'+(copy==='1'?'①':'②')+'　甘み＋</span>');
  }
  if(held){
    const back=params.get('phase')==='back';
    const copy=params.get('copy')==='2'?'2':'1';
    let restoreFocus=back;
    function linkGrains(){
      for(const link of sheet.querySelectorAll('.holdings a[href*="f-lineage"]')){
        const url=new URL(link.href);
        url.searchParams.set('trail',key);
        url.searchParams.set('export','');
        url.searchParams.set('phase','line');
        link.href=url;
        if(back&&pin&&url.searchParams.get('copy')===copy){
          link.closest('.factor-line').classList.add('origin-row');
          bookmark(copy);
          if(restoreFocus) link.focus({preventScroll:true});
          restoreFocus=false;
        }
      }
    }
    linkGrains();
    new MutationObserver(linkGrains).observe(sheet,{childList:true});
    notify(back?'back':'start',copy);
    return;
  }
  let initial=true;
  let badgeObserver;
  function decorate(copyIndex,rows,step,chart){
    const copy=String(copyIndex+1);
    const back=sheet.querySelector('.to-holdings');
    back.href='../f-factors/switch.html?export&gold&cycle=B&trail='+key+'&phase=back&copy='+copy+'#held';
    sheet.querySelector('footer [data-open]').remove();
    if(pin){
      const bar=sheet.querySelector('main .instrument');
      bar.innerHTML=icon('branch',16)+' 継承元　/　'+chart+' <i></i>'+bar.querySelector('.lineage-switches').outerHTML;
      sheet.querySelector('.lineage-title strong').remove();
      sheet.querySelector('.lineage-title span:last-child').remove();
      sheet.querySelector('.lineage-title span').classList.add('push');
      bookmark(copy);
    }
    if(route&&chart==='D'){
      const plot=sheet.querySelector('.badge-plot');
      plot.classList.add('transfer');
      const trace=plot.querySelector('.trace');
      // 上が子、下が親。矢印は記録上の継承線にだけ載せる。
      rows.slice(1).forEach((row,i)=>{
        const y=142+92*i;
        trace.insertAdjacentHTML('beforeend','<path class="flow" d="M32 '+(y+5)+'l8 -10 8 10" />');
        if(row[2]===0){
          trace.querySelector('[data-node="'+(i+1)+'"]').insertAdjacentHTML('beforeend',
            '<text class="silent" x="168" y="'+(y+64)+'">未発現</text>');
        }
      });
      if(step){
        const detail=sheet.querySelector('.lineage-detail');
        const info=detail.querySelector('.push');
        const [,,expression]=rows[step];
        detail.replaceChildren();
        const caption=document.createElement('strong');
        caption.textContent=rows[step][1]+' → '+rows[step-1][1];
        detail.append(caption,expression===0?'未発現のまま伝達':'この一粒を伝達',info);
      }
    }
    if(initial&&params.get('phase')==='clue') sheet.querySelector('[data-badge="pride"]').click();
    initial=false;
    function report(){
      const active=sheet.querySelector('[data-badge="pride"][aria-pressed=true]');
      notify(active?'clue':'line',copy);
    }
    report();
    const badge=sheet.querySelector('[data-badge="pride"]');
    badgeObserver?.disconnect();
    badgeObserver=new MutationObserver(report);
    badgeObserver.observe(badge,{attributes:true,attributeFilter:['aria-pressed']});
  }
  return {decorate,initialStep:params.get('phase')==='clue'?2:0};
})();
