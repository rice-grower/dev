'use strict';
// 第10回の状態と入力を共有する。版の違いは図形・配色のみ。
(() => {
  const skin = () => ['v1','v2'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'mix';
  const marks = ['axis','delta','radar','detail'];
  function dress(){
    const edition = skin();
    document.body.dataset.edition = edition;
    const brand = select('.brand');
    if (brand) brand.textContent = '稲光こまち';
    stage.querySelectorAll('[data-chart]').forEach(button => {
      const mark = marks[Number(button.dataset.chart)-1];
      const v = edition === 'mix' ? (mark === 'axis' ? 'v1' : 'v2') : edition;
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#'+v+'-'+mark+'"/></svg>';
    });
  }
  // 四つの図記号の比較用。詳細を開いた香りから始める。
  const picker = chartWithPicker;
  chartWithPicker = (s, choices) => picker(s, choices, true);
  const harvest = render;
  render = () => { harvest(); dress(); };
  const describeRecord = describe;
  describe = (title, html) => {
    describeRecord(title, html.replaceAll('稲光こまちの初恋','稲光こまち'));
    const lead = detail.querySelector('#detail:has(.mon-list) > p:first-child');
    if (lead) {
      lead.className = 'emblems';
      lead.replaceChildren(...Array.from(stage.querySelectorAll('.records [data-tone]'), node => node.cloneNode(true)));
    }
  };
  state.item = 2;
  state.advanced = true;
  render();
  window.addEventListener('hashchange', dress);
})();
