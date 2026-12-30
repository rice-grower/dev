'use strict';
// 第47回の比較と仕上げ台帳には設定を適用しない。
if (!new URLSearchParams(location.search).has('classic')) window.appearance67 = (() => {
  const dialog = document.querySelector('#appearance');
  const find = selector => dialog.querySelector(selector);
  const keys = Object.keys(colors66);
  const storageKey = 'rice-grower.wire77.appearance';
  const defaults = {way:'season',pair:'BB'}; // 固定色は挿絵、操作系の順
  const valid = pair => typeof pair === 'string' && pair.length === 2 && [...pair].every(k => keys.includes(k));
  let saved = defaults, draft, way, scene = 'first', book;
  try {
    const value = JSON.parse(localStorage.getItem(storageKey));
    if (valid(value?.pair) && ['manual','season'].includes(value.way)) saved = value;
    else {
      const old = localStorage.getItem('rice-grower.wire67.appearance');
      if (valid(old) && old !== defaults.pair) saved = {way:'manual',pair:old};
    }
  } catch { /* 保存を許可しない環境でも試せる */ }

  const photo = (key, page = scene) => '../f-colors/images/' + page + '-' + key + '.jpg';
  const label = key => key + '　' + colors66[key].title;
  const pairLabel = ([art, ui]) => '挿絵 ' + label(art) + '　／　操作系 ' + label(ui);
  // この設定画面を開いたのは山霞の初収穫。試し読みの週と分けておく。
  const currentWeek = 33;
  const today = passage74(currentWeek);
  const {mix,pad} = day74;
  const {tone} = today;
  const seasonalInk = {
    paper:tone.paper,card:mix(tone.paper,'#fff4db',.48),text:tone.text,sub:tone.sub,
    edge:mix(tone.paper,tone.text,.36),nav:tone.text,navInk:tone.paper,
    cta:colors66.A.nav,ctaInk:colors66.A.navInk,
    face:tone.face,body:tone.body,high:mix(tone.face,'#30142f',.20),
    grid:mix(tone.face,tone.reading,.46),ink:tone.reading,muted:tone.unit,
    fresh:tone.measure,metal:tone.measure
  };
  function apply() {
    const seasonal = saved.way === 'season';
    const [art,ui] = saved.pair;
    book.dataset.art = seasonal ? today.key : art;
    book.dataset.ui = seasonal ? today.key : ui;
    book.dataset.appearance = saved.way;
    for (const [role, color] of Object.entries(seasonal ? seasonalInk : colors66[ui])) {
      if (typeof color === 'string' && color.startsWith('#')) book.style.setProperty('--ui-' + role, color);
    }
    const cover = book.querySelector('.motif');
    if (seasonal) {
      cover.innerHTML = '<div class="forecast"><small>第一圃場　／　初収穫</small><h2>山霞　<span>第2世代</span></h2><p>' +
        summary.replace('、','、<br>') + '</p></div><canvas width="1200" height="720" role="img"></canvas><div class="ear"></div>';
      landscape74.mount(cover,'cover77')(today);
    } else {
      cover.innerHTML = '<img alt="山霞の初収穫、第2世代。甘みと粘りが増し、香りは少し控えめです。">';
      cover.querySelector('img').src = photo(art,'first');
    }
    const button = book.querySelector('#openAppearance');
    button.title = seasonal ? '季節にまかせる' : pairLabel(saved.pair);
    button.querySelector('small').textContent = seasonal ? button.title : '挿絵 ' + art + '　／　操作系 ' + ui;
  }
  function mount(target) {
    book = target;
    book.querySelector('.bottom .push').textContent = '外観のみブラウザに保存';
    apply();
  }
  function save(value) {
    saved = value;
    apply();
    const status = book.querySelector('.bottom .push');
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
      status.textContent = '手帳の外観をブラウザに保存しました';
    } catch {
      status.textContent = '保存できないため、この画面にのみ反映';
    }
    document.querySelector('#notice').textContent = book.querySelector('#openAppearance').title + '。' + status.textContent;
  }

  const slider = find('#spectrum input');
  const page = find('#almanac');
  let drawSeason;
  function prepare() {
    drawSeason = landscape74.mount(page,'page77');
    const stops = [[1,'春の朝'],[19,'夏の昼'],[33,'実りの秋'],[45,'星霜の夜']];
    for (const [w,title] of stops) {
      const f = passage74(w);
      const b = document.createElement('button');
      b.dataset.week = w;
      b.innerHTML = '<canvas width="240" height="144" aria-hidden="true"></canvas><span>' +
        title + '<small>第' + pad(w) + '週　' + f.time + '</small></span>';
      valley74(b.querySelector('canvas'),f);
      find('#moments').append(b);
    }
    for (let w=1; w<=48; w++) {
      const f = passage74(w);
      const strip = document.createElement('i');
      strip.style.background = 'linear-gradient('+[f.top,f.sky,f.haze].join(',')+')';
      slider.before(strip);
    }
  }
  function showWeek(w) {
    if (!drawSeason) prepare();
    const f = passage74(w);
    drawSeason(f);
    const caption = find('#almanac figcaption');
    caption.style.background = f.tone.paper;
    caption.style.color = f.tone.text;
    caption.querySelector('span').textContent = landscape74.verse(w);
    caption.querySelector('time').textContent = f.time;
    slider.value = w;
    slider.setAttribute('aria-valuetext','第'+w+'週、'+f.season+'、'+f.time);
    find('output').textContent = '第'+pad(w)+'週 ／ 48';
    dialog.querySelectorAll('[data-week]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.week === w));
  }
  slider.oninput = () => showWeek(+slider.value);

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
    const seasonal = way === 'season';
    dialog.querySelectorAll('[data-way]').forEach(b => b.setAttribute('aria-pressed', b.dataset.way === way));
    find('#seasonal').hidden = !seasonal;
    find('#manualTools').hidden = seasonal;
    find('#previewHint').hidden = !seasonal;
    find('#usePair').textContent = seasonal ? '季節にまかせる' : 'この組み合わせを使う';
    find('#matrix').hidden = seasonal || !all;
    find('#single').hidden = seasonal || all;
    if (seasonal) return showWeek(+slider.value);
    find('#overview').setAttribute('aria-pressed', all);
    find('#overview').textContent = all ? '一組ずつ見る' : '16通りを並べる';
    dialog.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', b.dataset.scene === scene));
    if (all) return matrix();
    dialog.querySelectorAll('[data-side]').forEach(b =>
      b.setAttribute('aria-pressed', draft[b.dataset.side] === b.dataset.key));
    const [ui, art] = dialog.querySelectorAll('#single img');
    ui.src = photo(draft[1]);
    art.src = photo(draft[0]);
    find('#single figcaption').textContent = pairLabel(draft);
  }
  dialog.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {scene: page, side, key, pair} = button.dataset;
    if (button.dataset.way) {
      way = button.dataset.way;
      preview();
    } else if (button.dataset.week) {
      showWeek(+button.dataset.week);
    } else if (button.dataset.step) {
      showWeek(1 + (+slider.value - 1 + +button.dataset.step + 48) % 48);
    } else if (page) {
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
      way = defaults.way;
      draft = defaults.pair;
      slider.value = currentWeek;
      preview();
    } else {
      if (button.id === 'usePair') save({way,pair:draft});
      dialog.close();
    }
  });
  return {
    mount,
    open() {
      way = saved.way;
      draft = saved.pair;
      slider.value = currentWeek;
      preview();
      book.querySelector('#openAppearance').focus({preventScroll:true});
      dialog.showModal();
      dialog.scrollTop = 0;
      find('[data-way][aria-pressed="true"]').focus({preventScroll:true});
    },
    reset: () => save(defaults)
  };
})();
