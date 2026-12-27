// 第13回は第12回で選んだ D を共通の出発点にする。
(() => {
  const params = new URLSearchParams(location.search);
  const variant = window.cycleStudy ? 'D' : params.get('trip');
  if (!['A','B','C','D'].includes(variant)) return;

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'roundtrip-sample.css';
  document.head.append(style);
  document.body.classList.toggle('strong-focus', 'BD'.includes(variant));

  // 見出しだけを替える。保有数は＋と−の両方にかかる。
  if ('CD'.includes(variant)) {
    const sheet = document.querySelector('#sheet');
    function labelCounts() {
      for (const header of sheet.querySelectorAll('.harvest-head .crop-grid')) {
        header.children[1].before(Object.assign(document.createElement('span'), {
          className:'count-label', textContent:'保有数'
        }));
      }
    }
    labelCounts();
    new MutationObserver(labelCounts).observe(sheet, {childList:true});
  }

  // 四枚を並べるときは、実際の開閉処理を通し、入力先の枠だけを静止表示する。
  // 一案を開いたときはブラウザの :focus-visible に任せる。
  if (window.cycleStudy) return;
  const step = params.get('step');
  const start = document.querySelector('[data-entry="item-0"]');
  if (!start) return;
  if (step === 'live') {
    start.focus({preventScroll:true});
    return;
  }
  if (step !== 'start') start.click();
  if (step === 'back' || step === 'next') factorList.back();
  // 最後のフレームだけに残る実フォーカスと、比較用の印が二重になるのを防ぐ。
  document.activeElement.blur();
  const target = step === 'held' ? '[data-list]' : step === 'next' ? '[data-entry="item-1"]' : '[data-entry="item-0"]';
  document.querySelector(target).setAttribute('data-preview-focus','');
})();
