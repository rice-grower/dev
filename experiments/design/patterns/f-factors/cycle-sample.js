// 第13回の四案。指定時だけ既存の操作見本に差分を重ねる。
window.cycleStudy = (() => {
  const params = new URLSearchParams(location.search);
  const variant = params.get('cycle');
  if (!['A','B','C','D'].includes(variant)) return;
  const pair = params.get('pair');
  // 去年を山霞の未発現の一個に替える。発現度と伝達率は従来の固定例を使う。
  document.querySelector('#test').checked = pair === 'latent' || pair === 'zero';

  // 全景でのタブや右下メニューの操作を、比較用のナビにも反映する。
  if (window.parent !== window) {
    const sheet = document.querySelector('#sheet');
    const scenes = ['result','held','effect'];
    window.addEventListener('message',event=>{
      if(event.source!==window.parent || event.data?.study!=='show-cycle') return;
      const i=scenes.indexOf(event.data.view);
      if(i<0) return;
      // 同じ手帳のタブを押す。画面の作り直しで因子やグラフの選択を失わない。
      if(sheet.querySelector('.catalog')) factorList.inspect(0,'item-0');
      sheet.querySelector('[data-view="'+i+'"]')?.click();
      document.activeElement.blur();
    });
    new MutationObserver(() => {
      const tab = sheet.querySelector('[data-view][aria-pressed="true"]');
      const view = tab ? scenes[tab.dataset.view] : 'list';
      window.parent.postMessage({study:'cycle',view}, '*');
    }).observe(sheet,{childList:true});
  }
  return {emptyCurrent:pair === 'zero', counts:'BD'.includes(variant), split:'CD'.includes(variant)};
})();
