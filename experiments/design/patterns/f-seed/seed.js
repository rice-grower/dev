'use strict';
(() => {
  const {rich:crop, traits, trails} = notebookSamples;
  // 保存済みの公開記録を一組だけ置く。抽選や未来の能力計算は行わない。
  const sample = {
    quantity:2, stars:3,
    kept:['sweet-y1','sweet-k','sweet-d','sweet-t','umami-s','aroma-k',
      'sticky-y','sticky-s','size-a','shape-t','strength-d','yield-d']
  };
  const rows = traits.flatMap(t => crop.readings[t.id].factors.map(f => {
    const copy = f.id === 'sweet-y1' ? '①' : f.id === 'sweet-y2' ? '②' : '';
    return {...f, label:t.name, mark:f.sign === 1 ? '＋' : '−',
      source:f.origin + copy, kept:sample.kept.includes(f.id)};
  }));
  const title = {A:'残った組と、残らなかった組', B:'採取前後の照合表', C:'一粒ずつ辿る継承線', D:'正負の内訳'};
  const cases = Object.keys(title);
  // 以前の四案比較（クエリなし）はそのまま残す。採用版は同じ手帳の計測面だけを替える。
  const release = new URLSearchParams(location.search).get('release');
  const formats = release === 'first' ? ['C','B'] : release === 'all' ? ['C','B','A','D'] : null;
  const glyphs = {
    C:'M2 4h4c5 0 7 5 12 5h3M2 12h4c5 0 7 6 12 6h3M2 20h5M18 6l3 3-3 3M18 15l3 3-3 3',
    B:'M3 4h18v16H3zM3 9h18M3 15h18M10 4v16M16 4v16',
    A:'M3 4h7v16H3zM14 4h7v16h-7zM5 8h3M16 8h3M5 12h3M16 12h3',
    D:'M3 6h6M6 3v6M3 17h6M13 6h8M13 17h8M13 10h5M13 21h4'
  };
  let selectedId;
  function picker(key) {
    return '<div class="formats" role="group" aria-label="継承結果の表示形式">'+formats.map(k =>
      `<button data-format="${k}" aria-pressed="${k===key}" aria-label="${title[k]}" title="${title[k]}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>
      </button>`).join('')+'</div>';
  }
  const $ = s => document.querySelector(s);
  const board = $('#board');
  const root = $('#viewport');
  const dialog = $('dialog');
  let trait = 'sweet', filter = 'all', mode, page;
  if (formats) {
    document.body.classList.add('adopted');
    $('.toolbar nav').innerHTML = '<a href="?release=first">初回版</a><a href="?release=all">将来版</a><a href="index.html#grid-compare">四案比較</a>';
    $('.toolbar a[href="?release='+release+'"]').setAttribute('aria-current','page');
  }
  const art = document.createElement('template');
  art.innerHTML = rankStudy.specimen(3).art;
  const plate = art.content.querySelector('.plate').outerHTML;
  const seals = specialCrests.markup(crop.special.length).replaceAll('<button ', '<span ').replaceAll('</button>', '</span>').replaceAll('aria-pressed="false"', '');
  const available = () => rows.filter(f => f.trait === trait);
  const active = () => available().filter(f => filter === 'all' || f.kept === (filter === 'kept'));
  const grade = f => f.grade ? '<small class="grade">'+f.grade+'</small>' : '';
  const signed = f => '<b class="sign">'+f.mark+'</b>';
  const pick = (f, content, cls='') => `<button class="pick ${cls} ${f.kept?'yes':'no'}" data-id="${f.id}"
    aria-label="${f.label}${f.mark} ${f.source} ${f.grade||'通常'} ${f.kept?'残った':'残らなかった'}">${content}</button>`;
  const missing = '<div class="none">該当する公開因子はありません</div>';

  function outcomes(items) {
    return '<div class="pairs">'+[true,false].map(kept => {
      const list = items.filter(f => f.kept === kept);
      const hidden = filter !== 'all' && (filter === 'kept') !== kept;
      return `<section class="group ${kept?'solid':'dashes'}">
        <h3>${kept?'●　残った':'―　残らなかった'}<strong>${available().filter(f => f.kept === kept).length}<small> 個</small></strong></h3>
        <div>${hidden ? '<div class="none">絞り込み中</div>' : list.map(f => pick(f,signed(f)+'<b>'+f.source+'</b>'+grade(f)+icon('right',14))).join('')||missing}</div>
      </section>`;
    }).join('')+'</div>';
  }
  function matrix(items) {
    return `<div class="matrix"><div class="columns"><span>方向 ・ 由来</span><span>発現度</span><span>伝達率</span>
      <span>収穫時</span><span>採取後</span></div>
      ${items.map(f => pick(f,`<span>${signed(f)}${f.source}${grade(f)}</span><span>${f.expression}%</span><span>${f.transmission}%</span>
        <span>●</span><strong>${f.kept?'●':'―'}</strong>`,'columns')).join('')}</div>`;
  }
  function flow(items) {
    const kept = items.filter(f => f.kept);
    const leftY = i => 20 + i*32;
    const rightY = i => (items.length-kept.length)*16 + leftY(i);
    const lines = items.map((f,i) => {
      const y = leftY(i), z = rightY(kept.indexOf(f));
      return f.kept ?
        `<g data-line="${f.id}"><path d="M160 ${y} C252 ${y} 280 ${z} 372 ${z}"/><circle cx="160" cy="${y}" r="3"/><path d="M364 ${z-5}l8 5 -8 5"/></g>` :
        `<g class="stop"><path stroke-dasharray="3 5" d="M160 ${y}h76"/><path d="M236 ${y-5}v10"/></g>`;
    }).join('');
    return `<div class="flow"><div class="ends"><b>収穫時</b><b>採取後</b></div>
      <div class="paths"><svg width="532" height="264" aria-hidden="true">${lines}</svg>
      ${items.map((f,i) => `<div style="top:${leftY(i)-16}px">${pick(f,signed(f)+f.source+grade(f))}</div>`).join('')}
      ${kept.map((f,i) => `<div class="end" style="top:${rightY(i)-16}px">${pick(f,signed(f)+f.source+grade(f))}</div>`).join('')}
      ${kept.length?'':'<span class="no-line">継承なし</span>'}</div></div>`;
  }
  function directions(items) {
    return '<div class="directions">'+[1,-1].map(sign => {
      const group = available().filter(f => f.sign === sign);
      const list = items.filter(f => f.sign === sign);
      const kept = group.filter(f => f.kept);
      const label = traits.find(t => t.id === trait).name;
      return `<section><h3><span>${label} <b>${sign===1?'＋':'−'}</b></span>
        <span>収穫時 <strong>${group.length}</strong> ${icon('right',18)} 採取後 <strong>${kept.length}</strong></span></h3>
        <div class="tokens">${list.map(f => pick(f,`<i>${icon('seed',23)}</i><b>${f.source}</b><small>${f.kept?'● 残った':'― なし'}</small>`)).join('')||missing}</div></section>`;
    }).join('')+'</div>';
  }
  function compare(key) {
    const items = active(), list = available(), kept = list.filter(f => f.kept).length;
    const options = traits.map(t => `<option value="${t.id}" ${t.id===trait?'selected':''}>${t.name}</option>`).join('');
    const filters = [['all','すべて'],['kept','残った因子'],['lost','残らなかった因子']];
    return `<div class="comparison">
      <div class="headline"><select aria-label="比較する項目">${options}</select>
        <span>収穫時 <b>${list.length}</b> 個</span>${icon('right',16)}<span>採取後 <b>${kept}</b> 個</span>
        ${formats ? picker(key) : '<small class="push">● 保有　― 継承なし</small>'}</div>
      <div class="filters">${filters.map(([id,label])=>`<button data-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}</div>
      <div class="seed-plot">${items.length ? ({A:outcomes,B:matrix,C:flow,D:directions})[key](items) :
        list.length ? missing : '<div class="none">収穫時にこの項目の公開因子はありません</div>'}</div>
    </div>`;
  }
  function detail() {
    const kept = rows.filter(f => f.kept);
    return `<div class="detail"><div class="headline">継承した公開因子 <b>${kept.length}</b> 個 <small class="push">${sample.quantity}単位とも同じ因子構成</small></div>
      <div class="seed-table"><div class="columns"><span>公開因子</span><span>由来</span><span>区分</span><span>発現度</span><span>伝達率</span></div>
      <div class="scroll">${kept.map(f => pick(f,`<span>${f.label} ${f.mark}</span><span>${f.origin}</span><span>${f.grade||'通常'}</span>
        <span>${f.expression}%</span><span>${f.transmission}%</span>`,'columns')).join('')}</div></div></div>`;
  }
function illustration(key) {
    // 四枚を並べてもSVGの塗りとクリップが別の株を指さないようにする。
    const panel = document.createElement('template');
    panel.innerHTML = plate + seals;
    let content = panel.innerHTML;
    panel.content.querySelectorAll('[id]').forEach(node => {
      const id = node.id;
      content = content.replaceAll('id="'+id+'"','id="'+key+'-'+id+'"').replaceAll('url(#'+id+')','url(#'+key+'-'+id+')');
    });
    return `<div class="motif"><div class="bookline">${icon('grain')}<div>${crop.variety}　／　第${crop.generation}世代
      <strong>${crop.name}</strong><p>${crop.note.replace('。','。<br>')}</p></div></div>
      ${content}<div class="brand">${crop.brand}</div>
      <svg class="circle" viewBox="0 0 84 84" aria-label="採取済み"><g transform="translate(42 42)">${seed(.23)}</g>
      <path d="M12 61C-15 16 56 -19 75 25C99 78 10 101 7 47Q6 36 11 29" stroke="#b23a2a" stroke-width="3" stroke-linecap="round" fill="none"/></svg></div>`;
  }
  const stars = n => '★'.repeat(n)+'☆'.repeat(5-n);
  function book(key, small) {
    const comparing = page === 'compare';
    const count = $('#empty').checked ? 0 : sample.quantity;
    const toggle = `<button class="seed-switch" data-page="${comparing?'seed':'compare'}">${icon(comparing?'left':'compare',16)}${comparing?'種籾の詳細':'収穫時と比べる'}</button>`;
    const panel = `<section class="instrument"><div class="seed-meter">
      <div class="cap"><b>${icon(comparing?'compare':'seed',18)}${comparing?'収穫時と比べる':'種籾の詳細'}</b>
      ${comparing?`<span>収穫物 <i>${stars(crop.stars)}</i>　種籾 <i>${stars(sample.stars)}</i></span>`:'<span>採取時の記録</span>'}</div>
      ${comparing ? compare(key) : detail()}</div>
      <div class="meterfoot">${small?toggle:icon('info',16)}<small>${formats && comparing?'● 保有　― 継承なし　／　因子を選んで詳細を確認':small?'初霜　／　第12世代　　現在庫 '+count+' 単位':'因子を選ぶと、由来と発現度・伝達率を確認できます。'}</small></div></section>`;
    if (small) return panel;
    return `<article class="notebook ripe"><div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 種籾の記録
      <span class="push">${crop.field}</span><em></em>${icon('calendar',16)} 採取　${crop.year}年目　9月 第1週　 第${crop.timing.harvest}週</div>
      ${illustration(key)}
      <div class="middle"><div class="instrument-name">${icon('grain',16)} HATSUKOI　/　12　/　SEED</div>
        <div class="idline"><strong>${crop.name}</strong>${crop.variety}　／　第${crop.generation}世代 <span>種籾</span><b class="push">✿　${crop.rank}</b></div>
        <div class="seed-stats"><div>採取数<b>${sample.quantity} 単位</b></div><div>現在庫<b>${count} 単位</b></div>
          <div>種籾の秘めたる力<b>${stars(sample.stars)}</b></div><div>使用期限<b>${crop.collection.deadline.year}年目 4月 第4週の終了まで</b></div></div>
        ${panel}</div>
      <aside><h2>${icon('book')} この一作</h2><p>第一圃場　／　交配</p>
        <a href="../f-harvest/index.html#rich">${icon('grain')}<span>収穫の見本<small>初霜　甘み 50</small></span>${icon('right',16)}</a>
        <button data-page="seed" aria-pressed="${!comparing}">${icon('seed')}<span>種籾の詳細<small>採取済み　2 単位</small></span></button>
        <button data-page="compare" aria-pressed="${comparing}">${icon('compare')}<span>継承結果<small>収穫時と比べる</small></span></button>
        <div class="index-info">採取元の公開因子<b>${rows.length} 個</b></div>
        <div class="index-info">継承した公開因子<b>${sample.kept.length} 個</b></div>
        <div class="index-info">基幹親 × 提供親<strong>${crop.primary.name} × ${crop.donor.name}</strong></div>
      </aside>
      <div class="bottom"><button disabled>${icon('branch')}系譜</button><button disabled>${icon('pencil')}名前を付ける</button>
        <button disabled>${icon('light')}余白の叡智</button>${formats ? '<span class="push">採取済み　2 単位</span>' : '<button class="push" data-mode="grid">四案に戻る</button>'}
        ${toggle}<button data-menu aria-expanded="false">パネルを選ぶ　⌃</button>
        <div class="popup" hidden><button data-page="seed">種籾の詳細</button><button data-page="compare">継承結果</button></div>
      </div></article>`;
  }
  function fit() {
    const scale = Math.min(1, Math.max(0.25,(innerWidth-24)/board.offsetWidth));
    board.style.transform = 'scale('+scale+')';
    root.style.width = board.offsetWidth*scale+'px';
    root.style.height = board.offsetHeight*scale+'px';
  }
  function paint() {
    const many = !cases.includes(mode), grid = mode === 'grid';
    const seedPage = page === 'seed';
    const before = document.activeElement;
    const focus = before.closest('[data-case]')?.dataset.case;
    const selector = before.tagName==='SELECT'?'select':before.hasAttribute('data-filter')?
      '[data-filter="'+before.dataset.filter+'"]':before.hasAttribute('data-menu')||before.closest('.popup')?'[data-menu]':
      before.matches('.seed-switch')?'.seed-switch':before.closest('aside')?'aside [aria-pressed=true]':null;
    $('#question').textContent = seedPage ? '初霜　／　採取した2単位には、どんな因子が残った？' : trait !== 'sweet' ?
      '初霜　／　' + traits.find(t => t.id === trait).name + 'に関わる因子は、どれが残った？' :
      '初霜　／　収穫時の甘みは50。山霞由来の甘み＋は、どちらが種籾に残った？';
    document.querySelectorAll('#controls [data-mode], #controls [data-page]').forEach(b =>
      b.setAttribute('aria-pressed',b.dataset.mode===mode || b.dataset.page===page));
    board.className = many ? mode : 'one';
    board.classList.toggle('mono-view',$('#mono').checked);
    board.innerHTML = (many ? cases : [mode]).map(key =>
      `<div data-case="${key}"><button class="caption" data-mode="${many?key:'grid'}"><b>${key}</b>
      <strong>${seedPage?'種籾の詳細　／　共通':title[key]}</strong><span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${book(key,grid)}</div>`).join('');
    if (formats && selectedId) markFactor();
    fit();
    if (focus && !selector) board.querySelector('.caption')?.focus({preventScroll:true});
    if (focus && selector) board.querySelector('[data-case="'+focus+'"] '+selector)?.focus({preventScroll:true});
  }
  function navigate() {
    const [m,p] = location.hash.slice(1).split('-');
    if (formats) {
      mode = formats.includes(m) ? m : 'C';
      page = p === 'compare' ? 'compare' : 'seed';
    } else {
      mode = [...cases,'full'].includes(m) ? m : 'grid';
      page = p === 'seed' ? 'seed' : 'compare';
    }
    paint();
  }
  function markFactor() {
    board.querySelectorAll('.pick').forEach(el => el.classList.toggle('marked',el.dataset.id === selectedId));
  }
  function openFactor(id) {
    if (formats) {
      selectedId = id;
      markFactor();
    }
    const f = rows.find(row => row.id === id);
    const path = trails.rich[id];
    $('#description').innerHTML = `<h2 id="detail">${f.label}${f.mark}　${f.source}</h2>
      <p>${f.kept?'種籾に残った':'収穫時に保有・種籾には残らなかった'}</p>
      <p>${f.kind}品種因子　${f.grade?'認定元　'+f.grade:''}</p>
      <p>発現度　${f.expression}％　　伝達率　${f.transmission}％</p>
      <hr><b>収穫までの継承元</b>
      <p>${path ? path.map(x=>x.record.name).reverse().join(' → ') : 'この見本には継承経路の記録がありません。'}</p>`;
    dialog.showModal();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    const popup = e.target.closest('.bottom')?.querySelector('.popup');
    if (b?.hasAttribute('data-menu')) {
      popup.hidden = !popup.hidden;
      b.setAttribute('aria-expanded',!popup.hidden);
      if (!popup.hidden) popup.querySelector('[data-page="'+page+'"]').focus();
      return;
    }
    closeMenu(false);
    if (!b) return;
    if (b.dataset.format) {
      mode = b.dataset.format;
      history.replaceState(null,'','#'+mode+'-compare');
      $('.comparison').outerHTML = compare(mode);
      board.firstElementChild.dataset.case = mode;
      markFactor();
      board.querySelector('[data-format="'+mode+'"]').focus({preventScroll:true});
      return;
    }
    if (b.dataset.id) {
      b.focus({preventScroll:true});
      openFactor(b.dataset.id);
    }
    if (b.dataset.filter) {filter=b.dataset.filter;paint();}
    if (b.dataset.mode || b.dataset.page) {
      const hash = '#'+(b.dataset.mode||mode)+'-'+(b.dataset.page||page);
      if (hash!==location.hash) location.hash=hash;
    }
  });
  function closeMenu(restore) {
    for (const p of document.querySelectorAll('.popup:not([hidden])')) {
      p.hidden=true;
      const b=p.previousElementSibling;
      b.setAttribute('aria-expanded','false');
      if(restore) b.focus();
    }
  }
  document.addEventListener('keydown',e=>{
    if(dialog.open) return;
    if(e.key==='Escape') closeMenu(true);
    if(e.target.closest('.popup') && ['ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();
      e.target.closest('.popup').querySelector('button:not(:focus)').focus();
    }
  });
  function highlight(e) {
    const path = e.target.closest('.paths');
    if(!path) return;
    const id = e.target.closest('.pick')?.dataset.id;
    path.querySelectorAll('[data-line],[data-id]').forEach(el => {
      el.classList.toggle('hot', !!id && (el.dataset.line || el.dataset.id) === id);
    });
  }
  for(const event of ['pointerover','focusin']) board.addEventListener(event,highlight);
  for(const event of ['pointerout','focusout']) board.addEventListener(event, e => {
    e.target.closest('.paths')?.querySelectorAll('.hot').forEach(el => el.classList.remove('hot'));
  });
  board.onchange = e => {if(e.target.matches('select')) {trait=e.target.value;filter='all';paint();}};
  $('#empty').onchange = paint;
  $('#mono').onchange = () => board.classList.toggle('mono-view',$('#mono').checked);
  $('#blind').onchange = () => document.body.classList.toggle('blind',$('#blind').checked);
  if(new URLSearchParams(location.search).has('export')) document.body.classList.add('export');
  addEventListener('hashchange',navigate);
  addEventListener('resize',fit);
  navigate();
})();
