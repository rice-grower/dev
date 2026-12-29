'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const board = $('#board'), panel = $('dialog');
  const names = {A:'見開きの春', B:'一面の見取図', C:'春の丸窓', D:'水鏡の朝', E:'畦の見開き'};
  const keys = Object.keys(names);
  const groups = {grid: ['A','B','C','D'], DE: ['D','E']};
  const morning = new URLSearchParams(location.search).get('morning');
  $('#shelf').href = '../f-title/index.html?book=3#' + (/^[A-H]$/.test(morning) ? morning : 'F');
  const icon = {
    name:'M4 17 17 4l3 3L7 20l-4 1zM15 6l3 3M4 17l3 3',
    clock:'M12 3a9 9 0 1 0 .01 0M12 7v6l4 2',
    settings:'M2 7h5m4 0h11M2 17h11m4 0h5M7 4v6M17 14v6',
    rice:'M3 21Q7 8 21 4M7 14Q2 13 3 8Q8 10 7 14ZM11 9Q7 6 10 2Q14 5 11 9ZM15 7Q15 2 21 2Q21 6 15 7ZM13 10Q19 9 20 13Q14 15 13 10ZM8 16Q13 14 16 19Q10 21 8 16Z',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
    arrow:'M3 12h18m-7-7 7 7-7 7'
  };
  const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon[k]}"/></svg>`;
  const extras = {
    A:'<div class="binding"></div><div class="pencil"></div><div class="folio">―　1　―</div>',
    B:'<div class="north">N<i></i></div><div class="measure"></div><div class="tag">01</div>',
    C:'<div class="gold"></div><div class="seal">春</div>',
    D:'<div class="bookmark"></div>',
    E:'<div class="binding"></div><div class="photo"><img src="art/spring.png" alt=""></div><div class="pencil"></div>'
  };
  let farm = history.state?.farm || '', elapsed = history.state?.elapsed || 0;
  const stock = history.state?.stock || [];
  let action, pick=-1, tab=0, lastView='E', offset=0, focusAfter;
  const route=()=>location.hash.slice(1);
  const sixView=()=>{
    const view=route().slice(4);
    return route().startsWith('six-') && (Object.hasOwn(six52.trials,view) || Object.hasOwn(six52.names,view) || Object.hasOwn(six52.groups,view)) ? view : '';
  };
  const label=n=>{const [y,s,m,w]=calendar(n);return y+'年目 '+m+'月 第'+w+'週'};
  function move(hash,focus) {
    focusAfter=focus;
    location.hash=hash;
  }
  function repaint(focus) {
    const view=sixView();
    board.className=six52.groups[view]?'grid':'';
    if(pick>=six52.count(view)) pick=-1;
    if(!six52.trials[view]) offset=0;
    if(pick>=0) offset=Math.max(pick-six52.capacity+1,Math.min(offset,pick));
    board.innerHTML=six52.render(view,pick,tab,stock);
    fit();
    six52.bindRail(board,offset,n=>offset=n);
    if(focus) board.querySelector(focus)?.focus({preventScroll:true});
  }
  function back(k) {
    if(pick<0) return move('E','.seed');
    const old=pick;
    pick=-1;
    repaint('.layout'+k+' [data-i="'+old+'"]');
  }
  function turn(step,k) {
    const total=six52.count(sixView());
    pick=(pick+step+total)%total;
    repaint('.layout'+k+' [data-step="'+step+'"]');
  }
  function calendar(n) {
    const month = Math.floor(n%48/4);
    return [Math.floor(n/48)+1, '春夏秋冬'[Math.floor(month/3)], month+1, n%4+1];
  }
  function update() {
    const [year, season, month, week] = calendar(elapsed);
    if ($('.seal')) $('.seal').textContent = season;
    for (const el of board.querySelectorAll('.name span')) el.textContent=farm || '農場名をつける';
    for (const el of board.querySelectorAll('.date'))
      el.innerHTML = `<b>${season}</b><span>${year}年目</span><span>${month}月</span><span>第${week}週</span>`;
    history.replaceState({farm,elapsed,stock},'');
    if(stock.length){
      for(const el of board.querySelectorAll('dl div:first-child dd')) el.textContent=stock.length+'単位';
      const first=stock[0], recent=stock[stock.length-1];
      const mark=$('.E .firstMark');
      if(mark) mark.textContent=label(first.at)+'　'+varieties52[first.i].name;
      const seed=$('.E .seed');
      if(seed) {
        seed.dataset.action='plan';
        seed.innerHTML=svg('rice')+varieties52[recent.i].name+'の作付へ'+svg('arrow');
      }
    }
  }
  function sheet(k, grid) {
    const pair = k==='E' || k==='D';
    return `<article>
      <a class="caption" href="#${grid?k:pair?'DE':'grid'}"><b>${k}</b>${names[k]}<span>${grid?'一案で開く　↗':pair?'DとEを比較　↖':'四案に戻る　↖'}</span></a>
      <div class="frame"><section class="page ${k}" aria-label="${names[k]}">
        <div class="paper"></div>
        <div class="view"><img alt="苗のない田んぼに一羽の白い鷺" src="art/${k==='B'?'map':'spring'}.png"></div>
        <div aria-hidden="true">${extras[k]}</div>
        <div class="sheetTitle">${svg('book')}農業手帳 <small>三冊目</small></div>
        <button class="name" data-action="name" title="農場名は後からでも変更できます"><span></span>${svg('name')}</button>
        <div class="date"></div>
        <p>さて、<wbr>どんな米をつくろうか。</p>
        ${k==='E'&&stock.length?'<div class="firstMark" title="嚆矢の一粒"></div>':''}
        <div class="field">第一圃場 <strong>未作付</strong></div>
        <dl><div><dt>保有種籾</dt><dd>なし</dd></div><div><dt>収穫履歴</dt><dd>なし</dd></div></dl>
        <button class="seed" data-action="seed">${svg('rice')}種籾を迎える${svg('arrow')}</button>
        <div class="links"><button data-action="time">${svg('clock')}時を進める</button><a href="../f-settings/index.html">${svg('settings')}環境設定</a></div>
      </section></div>
    </article>`;
  }
  function fit() {
    board.style.setProperty('--zoom',$('.frame').clientWidth / 1200);
  }
  function draw() {
    if (panel.open) panel.close('cancel');
    const hash=route(), view=sixView();
    $('nav').hidden=!!view;
    $('#sixNav').hidden=!view;
    $('.edition small').textContent='稲星霜　 /　 MAC　'+(view?'52':'51');
    $('h1').textContent=view?'はじまりの品種':'まだ、何も書いていない。';
    document.title='稲星霜 ｜ '+$('h1').textContent;
    if(view){
      if(!six52.groups[view]){
        if(view!==lastView) offset=0;
        lastView=view;
      }
      repaint();
      for(const a of document.querySelectorAll('#sixNav a')) a.setAttribute('aria-current',String(a.hash===location.hash));
      history.replaceState({farm,elapsed,stock},'');
      window.scrollTo(0,0);
      if(focusAfter==='[data-i]') focusAfter=`[data-i="${offset}"]`;
      if(focusAfter) board.querySelector(focusAfter)?.focus({preventScroll:true});
      focusAfter=null;
      return;
    }
    pick=-1;
    const k = keys.includes(hash) || Object.hasOwn(groups,hash) ? hash : 'E';
    const grid = Boolean(groups[k]);
    board.className = grid?'grid':'';
    board.innerHTML = (groups[k] || [k]).map(key=>sheet(key,grid)).join('');
    for (const a of document.querySelectorAll('nav a')) a.setAttribute('aria-current',String(a.hash==='#'+k));
    fit(); update(); window.scrollTo(0,0);
    if(focusAfter) board.querySelector(focusAfter)?.focus({preventScroll:true});
    focusAfter=null;
  }
  function open(mode) {
    action = mode;
    const ok = $('[value=apply]');
    ok.hidden=false;
    if (mode==='plan'){
      const i=stock[stock.length-1].i, wait=six52.untilPlant(i,elapsed);
      $('#heading').textContent=varieties52[i].name+'　1単位';
      $('#detail').innerHTML='<p>'+label(elapsed)+'　／　第一圃場</p>'+
        (wait?'<p>作付は'+label(elapsed+wait)+'から。あと'+wait+'週です。</p>':'<p>今週、作付できます。作付の確定はこの見本の範囲外です。</p>')+
        '<button type="button" id="more">ほかの品種も見てみる　→</button>';
      $('#more').onclick=()=>{panel.close();move('six-'+lastView,'[data-i]')};
      ok.hidden=!wait;
      ok.textContent='作付できる時期まで進む';
    } else if (mode==='name') {
      $('#heading').textContent = '農場の名前';
      $('#detail').innerHTML = '<label>空欄でも始められます。後から何度でも書き直せます。<input autocomplete="off" aria-label="農場名" autofocus></label>';
      $('input').value = farm;
      ok.textContent = '手帳に記す';
    } else {
      const [y,s,m,w]=calendar(elapsed+1);
      $('#heading').textContent = '時を進める';
      $('#detail').innerHTML = `ひと週進めます。<h3>${y}年目　${s}　${m}月　第${w}週</h3>`;
      ok.textContent = '翌週へ';
    }
    panel.returnValue = 'cancel';
    panel.showModal();
    if (mode==='name') $('input').select();
  }
  $('form').onsubmit=e=>{
    if (e.submitter?.value!=='apply') return;
    if (action==='name') farm=$('input').value.trim();
    if (action==='time') elapsed++;
    if (action==='plan') elapsed+=six52.untilPlant(stock[stock.length-1].i,elapsed);
    update();
  };
  panel.addEventListener('keydown',e=>{
    if (action==='name' && e.key==='Enter' && e.target.matches('input') && !e.isComposing) {
      e.preventDefault(); $('[value=apply]').click();
    }
  });
  board.onclick=e=>{
    const button=e.target.closest('button');
    if(!button) return;
    const d=button.dataset;
    if(d.action==='seed') return move('six-'+lastView,'[data-i]');
    if(d.action) return open(d.action);
    const k=button.closest('article').dataset.key;
    if('back' in d) return back(k);
    if('step' in d) return turn(+d.step,k);
    if('i' in d){
      pick=+d.i;
      tab=0;
      return repaint('.layout'+k+' [data-tab="0"]');
    }
    if('tab' in d){
      tab=+d.tab;
      return repaint('.layout'+k+' [data-tab="'+tab+'"]');
    }
    if('take' in d && pick<varieties52.length && !stock.some(s=>s.i===pick)){
      stock.push({i:pick,at:elapsed});
      lastView=six52.groups[sixView()]?k:sixView();
      move('E','.seed');
    }
  };
  window.addEventListener('keydown',e=>{
    if(!sixView() || panel.open || e.altKey || e.metaKey || e.ctrlKey) return;
    const k=e.target.closest('article')?.dataset.key || (six52.groups[sixView()]?.[0] || sixView());
    const layout=six52.trials[k]?'E':k;
    if(e.key==='Escape') back(layout);
    else if(pick>=0 && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      turn(e.key==='ArrowLeft'?-1:1,layout);
    }
  });
  $('#reset').onclick=()=>{
    farm=''; elapsed=0; stock.length=0; pick=-1; offset=0; lastView='E'; tab=0;
    draw();
  };
  $('#sixNav').insertAdjacentHTML('beforeend',Object.keys(six52.names).map(k=>`<a href="#six-${k}">${k}</a>`).join(''));
  $('#sixNav').insertAdjacentHTML('beforeend',Object.entries(six52.trials).map(([k,n])=>`<a href="#six-${k}">E・${n}品種</a>`).join(''));
  $('nav').insertAdjacentHTML('beforeend',keys.map(k=>`<a href="#${k}">${k}</a>`).join(''));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',draw);
  draw();
})();
