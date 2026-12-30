'use strict';
// 第47回の比較と仕上げ台帳はそのまま。通常の設定見本だけを第67回にする。
if (!new URLSearchParams(location.search).has('classic')) window.appearance67 = (() => {
  const dialog = document.querySelector('#appearance');
  const find = selector => dialog.querySelector(selector);
  const keys = Object.keys(colors66);
  const storageKey = 'rice-grower.wire67.appearance';
  const defaults = 'BB'; // 挿絵、操作系の順
  let saved = defaults, draft, scene = 'first', book;
  try {
    const value = localStorage.getItem(storageKey);
    if (value?.length === 2 && [...value].every(k => keys.includes(k))) saved = value;
  } catch { /* 保存を許可しない環境でも試せる */ }

  const photo = (key, page = scene) => '../f-colors/images/' + page + '-' + key + '.jpg';
  const label = key => key + '　' + colors66[key].title;
  const pairLabel = ([art, ui]) => '挿絵 ' + label(art) + '　／　操作系 ' + label(ui);
  function apply() {
    const [art, ui] = saved;
    book.dataset.art = art;
    book.dataset.ui = ui;
    for (const [role, color] of Object.entries(colors66[ui])) {
      if (typeof color === 'string' && color.startsWith('#')) book.style.setProperty('--ui-' + role, color);
    }
    book.querySelector('.motif img').src = photo(art, 'first');
    const button = book.querySelector('#openAppearance');
    button.title = pairLabel(saved);
    button.querySelector('small').textContent = '挿絵 ' + art + '　／　操作系 ' + ui;
  }
  function mount(target) {
    book = target;
    book.querySelector('.motif').innerHTML = '<img alt="山霞の初収穫、第2世代。甘みと粘りが増し、香りは少し控えめです。">';
    book.querySelector('.bottom .push').textContent = '外観のみブラウザに保存';
    apply();
  }
  function save(pair) {
    saved = pair;
    apply();
    const status = book.querySelector('.bottom .push');
    try {
      localStorage.setItem(storageKey, pair);
      status.textContent = '手帳の外観をブラウザに保存しました';
    } catch {
      status.textContent = '保存できないため、この画面にのみ反映';
    }
    document.querySelector('#notice').textContent = pairLabel(pair) + '。' + status.textContent;
  }

  find('#scenes').innerHTML = Object.entries(scenes66).map(([id, [name]]) =>
    `<button data-scene="${id}">${name}</button>`).join('');
  function choice(k, side) {
    const c = colors66[k];
    const colors = side ? [c.paper, c.face, c.fresh, c.cta] : [c.sky[0], c.sky[2], c.hill[2], c.field[1]];
    const chips = colors.map(color => `<i style="background:${color}"></i>`).join('');
    return `<button data-side="${side}" data-key="${k}"><b>${k}</b>${c.title}<span>${chips}</span></button>`;
  }
  find('#palette').innerHTML = ['挿絵','操作系'].map((title, i) => `
    <section role="group" aria-label="${title}">
      <h3>${title}<small>${i ? '計器・索引・上下の帯' : '稲・名前・田園風景'}</small></h3>
      ${keys.map(k => choice(k, i)).join('')}
    </section>`).join('');

  function matrix() {
    const headers = keys.map(k => `<b>操作系　${label(k)}</b>`).join('');
    find('#matrix').innerHTML = '<b>挿絵 ↓</b>' + headers + keys.map(art =>
      `<b>${label(art)}</b>` + keys.map(ui => `
        <button class="spread" data-pair="${art+ui}" aria-pressed="${draft === art+ui}" aria-label="${pairLabel(art+ui)}">
          <img src="${photo(ui)}" alt=""><img src="${photo(art)}" alt="">
        </button>`).join('')).join('');
  }
  function preview(all = false) {
    find('#matrix').hidden = !all;
    find('#single').hidden = all;
    find('#overview').setAttribute('aria-pressed', all);
    find('#overview').textContent = all ? '一組ずつ見る' : '16通りを並べる';
    dialog.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', b.dataset.scene === scene));
    if (all) return matrix();
    dialog.querySelectorAll('[data-side]').forEach(b =>
      b.setAttribute('aria-pressed', draft[b.dataset.side] === b.dataset.key));
    const [ui, art] = dialog.querySelectorAll('figure img');
    ui.src = photo(draft[1]);
    art.src = photo(draft[0]);
    find('figcaption').textContent = pairLabel(draft);
  }
  dialog.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {scene: page, side, key, pair} = button.dataset;
    if (page) {
      scene = page;
      preview(!find('#matrix').hidden);
    } else if (key) {
      draft = side === '0' ? key + draft[1] : draft[0] + key;
      preview();
    } else if (pair) {
      draft = pair;
      preview();
      find('#overview').focus();
    } else if (button.id === 'overview') {
      preview(find('#matrix').hidden);
    } else if (button.id === 'defaults') {
      draft = defaults;
      preview();
    } else {
      if (button.id === 'usePair') save(draft);
      dialog.close();
    }
  });
  return {
    mount,
    open() {
      draft = saved;
      preview();
      dialog.showModal();
      find('[data-side="0"][aria-pressed="true"]').focus({preventScroll:true});
    },
    reset: () => save(defaults)
  };
})();
