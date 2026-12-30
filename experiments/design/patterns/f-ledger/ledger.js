'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const board = $('#board');
  const crop = notebookSamples.rich;
  const comparison=document.body.hasAttribute('data-compare');
  const sky=new URLSearchParams(location.search).has('sky');
  let showRice=sky;
  if(!comparison){
    for(const [key,color] of Object.entries(colors66.B)){
      if(typeof color==='string'&&color.startsWith('#'))document.body.style.setProperty('--b-'+key,color);
    }
  }
  const covers=new URLSearchParams(location.search).has('covers');
  // 第35回の採用版。ハッシュ付きの比較見本は従来の四案と単案を残す。
  const adopted=covers&&!location.hash;
  let cover='D';
  const titles = covers?seedCovers.titles:{A:'品種の束をほどく', B:'一粒ずつ、台帳で照らす', C:'使える最後の週から辿る', D:'御贔屓を手前に置く'};
  const release=new URLSearchParams(location.search).get('release');
  const summary={A:'品種別',B:'種籾別',C:'期限別',D:'御贔屓とその他'};
  const glyphs={
    cover:'M3 4h18v16H3zM3 16l6-7 5 6 3-3 4 4M15 8h1',
    A:'M3 6h7l2 2h9v12H3zM6 3h7l2 2h4',
    B:'M3 4h18v16H3zM3 9h18M3 15h18M10 4v16',
    C:'M3 5h18v16H3zM3 10h18M7 3v4M17 3v4M7 15h4M14 15h3',
    D:'M6 3h12v18l-6-4-6 4z'
  };
  // 以前の #grid・#full・単案へのリンクでは、採用前の比較も再現できる。
  function availableFormats(){
    if(adopted) return ['A','C'];
    if(covers) return ['cover','A','C'];
    if(release==='all') return Object.keys(summary);
    if(release==='first' || !location.hash) return ['A','C'];
    return null;
  }
  function picker(k){
    const art=adopted?seedCovers.picker(k==='cover'?cover:null):'';
    return art+'<div class="formats" role="group" aria-label="種籾帳の表示形式">'+formats.map(key=>
      `<button data-format="${key}" aria-label="${summary[key]}" title="${summary[key]}" aria-pressed="${key===k}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${glyphs[key]}"/></svg>
      </button>`).join('')+'</div>';
  }
  const varieties = ['月白','初恋','山霞','玉響'];
  const week = 12;
  const season = {12:'早生',16:'中生',20:'晩生'};
  const stock = springStock(crop);
  const quantity = list => list.reduce((n,s)=>n+s.units,0);
  const total = list => `<span class="total"><b>${list.length}</b> 件　<b>${quantity(list)}</b> 単位</span>`;
  const origin = s => s.batch?'導入':'育種';
  const stars = s => '★'.repeat(s.stars)+'☆'.repeat(5-s.stars);
  const deadline = s => s.end===week?'今週末':`${s.end/4}月 第4週`;
  const stamp = on => `<svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path d="M3 2H15V18L9 14L3 18Z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.6"/></svg>`;
  const name = s => s.v+'　'+s.name;
  const filters = {
    'すべて':()=>true,'御贔屓':s=>favorites.has(s.id),'今作期':s=>s.end-3<=week && week<=s.end,
    '期限が近い':s=>s.end===week,'導入':s=>s.batch,'育種':s=>!s.batch
  };
  const sorts = {
    '新しく手に入れた順':(a,b)=>b.order-a.order,
    '期限の早い順':(a,b)=>a.end-b.end || b.order-a.order,
    '星の多い順':(a,b)=>b.stars-a.stars || b.order-a.order
  };
  let mode, formats, selected, favorites, filter, variety, sort, opened, singles, face;
  if(covers){
    document.body.classList.add('study35');
    summary.cover='表紙';
    document.title='稲星霜 ｜ 種籾帳の表紙';
    $('.title span').textContent='稲星霜　 /　 MAC　35';
    $('.title h1').textContent='春を待つ種籾帳';
    $('#question').textContent='御贔屓の忘れ香は何単位？　今週末までに使える月白は？　右上のアイコンで表紙・品種別・期限別を往復できます。';
    if(adopted) $('#question').textContent='窓辺で選んだ一粒を、右上のアイコンで桐箱・標本帖・花暦へ。隣の二つで品種別・期限別の帳面も開けます。';
  }
  function reset(){
    cover='D';
    face='cover';
    selected=stock[0];
    showRice=sky;
    favorites=new Set(['scent','mist']);
    filter='すべて';
    variety='全品種';
    sort=Object.keys(sorts)[0];
    opened=new Set(['初恋','月白']);
    singles=new Set();
  }
  const results = () => stock.filter(s=>(variety==='全品種'||s.v===variety) && filters[filter](s)).sort(sorts[sort]);
  const options = (items,val)=>items.map(k=>`<option ${k===val?'selected':''}>${k}</option>`).join('');
  const fav = s => `<button class="fav" data-fav="${s.id}" aria-pressed="${favorites.has(s.id)}" title="${name(s)}の御贔屓" aria-label="${name(s)}の御贔屓">${stamp(favorites.has(s.id))}</button>`;
  const choice = s => `data-pick="${s.id}" aria-pressed="${s===selected}"`;
  function row(s,k){
    return `<div class="entry ${s===selected?'chosen':''}">${fav(s)}
      <button ${choice(s)}><strong>${s.name}</strong><span>${k==='A'?origin(s):s.v}</span><span>第${s.g}世代</span>
        <i aria-label="星${s.stars}">${stars(s)}</i><b>${s.units} <small>単位</small></b>
        <span class="${s.end===week?'urgent':''}">${deadline(s)}</span></button></div>`;
  }
  function lines(list,k){
    const bundle=list.filter(s=>s.batch && !favorites.has(s.id));
    const loose=singles.has(k);
    const sorted = k==='B'?list:list.slice().sort((a,b)=>Number(favorites.has(b.id))-Number(favorites.has(a.id)));
    return sorted.map(s=>{
      if(bundle.length<2 || !bundle.includes(s) || k==='B') return row(s,k);
      if(s!==bundle[0]) return '';
      return `<button class="batch" data-split="${k}" aria-expanded="${loose}">
        ${icon('seed',16)} ${k==='A'?'':'月白　'}導入種籾　${total(bundle)} <span class="urgent">${deadline(s)}</span>
        <u>${loose?'束に戻す':'導入の束を開く'}</u></button>`+(loose?bundle.map(s=>row(s,k)).join(''):'');
    }).join('');
  }
  function byVariety(list){
    return varieties.map(v=>{
      const items=list.filter(s=>s.v===v);
      if(!items.length) return '';
      const open=opened.has(v);
      const end=Math.min(...items.map(s=>s.end));
      return `<button class="bundle" data-open="${v}" aria-expanded="${open}">
        <span>${open?'−':'＋'}</span><strong>${v}</strong><small>${season[end]}</small>
        ${total(items)}<small class="push">最短　${deadline({end})}</small></button>`+(open?lines(items,'A'):'');
    }).join('');
  }
  function byTime(list){
    return [12,16,20].map(end=>{
      const group=list.filter(s=>s.end===end);
      if(!group.length) return '';
      return `<div class="time"><div class="when"><strong>${deadline({end})}</strong>
        <small>第${end}週まで</small></div><div class="period">
        <div class="span"><span style="width:${100*(1+end-week)/9}%"></span></div>
        <div class="row"><b>${end===week?'今週が最後':'今週を含め '+(1+end-week)+' 週'}</b><span class="push">${total(group)}</span></div>
        </div></div>${lines(group,'C')}`;
    }).join('');
  }
  function pinned(list){
    const first=list.filter(s=>favorites.has(s.id));
    const rest=list.filter(s=>!favorites.has(s.id));
    return `<div class="band">${stamp(true)} 御贔屓 <span class="push">${total(first)}</span></div>
      <div class="pins">${first.map(s=>`<div class="pin ${s===selected?'chosen':''}">${fav(s)}
        <button ${choice(s)}><span><b>${s.name}</b>　${s.v}</span><span>${deadline(s)}まで</span>
        <strong>${s.units} <small>単位</small></strong></button></div>`).join('')||'<small>しおりを押すと、ここに一粒を残せます。</small>'}</div>
      <div class="band">${icon('seed',18)} ほかの種籾 <span class="push">${total(rest)}</span></div>${lines(rest,'D')}`;
  }
  function plantLink(s){
    return '../f-plant/index.html?release='+(release==='all'?'all':'first')+'#C-stock-'+s.id;
  }
  function panel(view,list){
    const k=covers?face:view;
    const body = {
      cover:()=>seedCovers.body(view,{list,selected,favorites,choice,quantity,stamp,week,deadline,varieties}),
      A:byVariety,
      B:l=>'<div class="cols"><span>名前</span><span>品種</span><span>世代</span><span>星</span><span>残り</span><span>期限</span></div>'+lines(l,'B'),
      C:byTime,D:pinned
    };
    const head = k==='cover'?'<span>しおりは御贔屓　／　導入の束は押して開く</span>':
      k==='A'?'<button data-fold="all">すべて開く</button><button data-fold="none">すべて畳む</button>':
      k==='B'?'<span>導入種籾も一件ずつ表示　<small class="range"></small></span>':
      k==='C'?'<span>今週から使える最後の週まで</span>':'<span>しおりで出し入れ</span>';
    const label=adopted&&k==='cover'?seedCovers.labels[view]:summary[k];
    return `<section class="ledger${k==='cover'?' spring-book':''}" aria-label="${adopted&&k!=='cover'?label:covers?titles[view]:titles[k]}">
      <div class="instrument-name">${icon('seed',16)} SEED　/　STOCK　/　23・12</div>
      <div class="ledgerTitle"><h2>種籾帳</h2><span>${label}</span><div class="push">全在庫　${total(stock)}</div>${formats?picker(k):''}</div>
      <div class="pickers">
        <select data-variety aria-label="品種">${options(['全品種',...varieties],variety)}</select>
        <select data-filter aria-label="絞り込み">${options(Object.keys(filters),filter)}</select>
        <select data-sort aria-label="区分内の並び順">${options(Object.keys(sorts),sort)}</select>
        <button data-clear>解除</button>
      </div>
      <div class="guide">${head}<div class="push">該当　${total(list)}</div></div>
      <div class="entries" tabindex="0" aria-label="該当する種籾">${list.length?body[k](list):'<p>該当する種籾はありません。<button data-clear>絞り込みを解除</button></p>'}</div>
      <div class="reading">${icon('book',18)}<strong>${name(selected)}</strong> ${selected.units} 単位
        <small>${list.includes(selected)?'':'絞り込み外'}</small>
        ${covers?`<a class="push to-field" href="${plantLink(selected)}">${selected.end===week?'作付候補へ':'作期を確認'} ↗</a>`:''}
        <button class="${covers?'':'push'}" data-detail>詳細を見る ${icon('right',16)}</button></div>
    </section>`;
  }
  const art = document.createElement('template');
  art.innerHTML = rankStudy.specimen(3).art;
  const plate = art.content.querySelector('.plate').outerHTML;
  const seals = specialCrests.markup(crop.special.length).replaceAll('<button ', '<span ').replaceAll('</button>', '</span>').replaceAll('aria-pressed="false"', '');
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
  const plates=Object.fromEntries(Object.keys(titles).map(k=>[k,illustration(k)]));
  function specimen(s){
    return `<div class="motif"><div class="bookline">${icon('seed')}<div>${s.v}　／　第${s.g}世代
      <strong>${s.name}</strong><p>${origin(s)}種籾　${season[s.end]}</p></div></div>
      <div class="study">＋ FIG. 03　/　SEED
      <svg viewBox="-180 -180 360 360"><circle r="148" stroke="#bbb" fill="white" stroke-dasharray="3 5"/>
        <path d="M-165 0H165M0 -165V165" stroke="#ccc"/>${seed(1.05)}</svg>
      <b>種籾の秘めたる力　${stars(s)}</b></div></div>`;
  }
  function leftPage(k,s){
    const rich=s.id==='mist';
    if(comparison)return rich?plates[k]:specimen(s);
    const toggle=rich?`<button class="swap70" data-grain-mode="${showRice?'seeds':'rice'}">${showRice?'種籾を見る':'稲を見る'}　↗</button>`:'';
    if(rich&&showRice)return `<div class="rice70">${plates[k]}${toggle}</div>`;
    return seedPage70.page({title:s.name,caption:s.v+'　／　第'+s.g+'世代',
      note:origin(s)+'種籾　'+season[s.end],rank:rich?crop.rank:s.rank,stars:s.stars,extra:toggle});
  }
  function book(k,list){
    const s=selected;
    return `<article class="notebook ripe">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 種籾帳
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　3月 第4週　第12週</div>
      ${leftPage(k,s)}${panel(k,list)}
      <aside><h2>${icon('book')} 品種索引</h2><p>全在庫　／　4品種</p>
        ${varieties.map(v=>`<button data-index="${v}" aria-pressed="${variety===v}">${icon('grain',18)}
          <span>${v}<small>${total(stock.filter(item=>item.v===v))}</small></span>
          <span class="push">${icon('right',16)}</span></button>`).join('')}
        <div class="index-info">御贔屓<b>${total(stock.filter(i=>favorites.has(i.id)))}</b></div>
        <div class="index-info">今週末まで<b>${total(stock.filter(i=>i.end===week))}</b></div>
      </aside>
      <div class="bottom">
        <button data-mark aria-pressed="${favorites.has(s.id)}">${stamp(favorites.has(s.id))}${favorites.has(s.id)?'御贔屓を外す':'御贔屓にする'}</button>
        <span>1件の残りすべてに適用</span>
        <span class="due">${s.name}　／　23年目 ${s.end/4}月 第4週の終了まで</span>
        <button class="seed-switch" data-bottom>種籾の詳細 ${icon('right',16)}</button>
        ${formats?'<button data-menu disabled>パネルを選ぶ　⌃</button>':`<button data-menu aria-expanded="false">パネルを選ぶ　⌃</button>
        <div class="popup" hidden>${Object.entries(titles).map(([key,title])=>
          `<button data-mode="${key}" aria-pressed="${key===k}">${key}　${title}</button>`).join('')}</div>`}
      </div></article>`;
  }
  const scroll = new Map();
  let pinScroll=0;
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(resetScroll=false,followSelection=false){
    const old=document.activeElement;
    const key=old.closest('[data-case]')?.dataset.case;
    const attr=old.getAttributeNames().find(n=>n.startsWith('data-'));
    board.querySelectorAll('[data-case]').forEach(c=>scroll.set(c.dataset.case,c.querySelector('.entries').scrollTop));
    pinScroll=board.querySelector('.pins')?.scrollLeft??pinScroll;
    if(resetScroll){scroll.clear();pinScroll=0;}
    formats=availableFormats();
    mode=adopted?cover:location.hash.slice(1) || (covers?'grid':history.state?.ledgerFormat || 'A');
    if(formats&&!covers) mode=formats.includes(mode)?mode:'A';
    else if(![...Object.keys(titles),'full'].includes(mode)) mode='grid';
    const standalone=adopted||!!formats&&!covers;
    document.body.classList.toggle('release',standalone);
    $('#edition').textContent=adopted?'表紙四形式　／　品種別・期限別':formats?.length===2?'初回版　／　品種別・期限別':'将来版　／　全四形式';
    const many=mode.length>1;
    board.className=(many?mode:'one')+($('#mono').checked?' mono-view':'');
    document.querySelectorAll('#controls [data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    const list=results();
    // 一粒ずつの台帳で選んだ導入種籾も、切り替え先の束の中に隠さない。
    const current=covers?face:mode;
    if(followSelection && list.includes(selected)){
      if(current==='A') opened.add(selected.v);
      if(selected.batch && !favorites.has(selected.id)) singles.add(current);
    }
    board.innerHTML=(many?Object.keys(titles):[mode]).map(k=>`<div data-case="${k}">
      ${standalone?'':`<button class="caption" data-mode="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong><span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>`}
      ${mode==='grid'?panel(k,list):book(k,list)}</div>`).join('');
    fit();
    board.querySelectorAll('[data-case]').forEach(c=>{
      const area=c.querySelector('.entries');
      const k=covers?face:c.dataset.case;
      area.scrollTop=scroll.get(c.dataset.case)||0;
      if(k==='B' && list.length){
        const h=area.querySelector('.entry').offsetHeight;
        const visible=(area.clientHeight-area.querySelector('.cols').offsetHeight)/h;
        // 最初に開いたときは選んだ一粒を見える位置に置く。戻ったときは直前の位置を保つ。
        if(!scroll.has(k)) area.scrollTop=Math.max(0,list.indexOf(selected)-3)*h;
        const showRange=()=>{
          const first=Math.floor(area.scrollTop/h)+1;
          const last=Math.min(list.length,Math.ceil(area.scrollTop/h+visible));
          c.querySelector('.range').textContent=first+'–'+last+' / '+list.length+' 件';
        };
        showRange();
        area.addEventListener('scroll',showRange);
      }
    });
    const pins=board.querySelector('.pins');
    if(pins) pins.scrollLeft=pinScroll;
    if(key){
      const c=board.querySelector('[data-case="'+key+'"]')||board.firstElementChild;
      const target=attr && attr!=='data-mode' && c.querySelector('['+attr+'="'+old.getAttribute(attr)+'"]');
      const next=target||c.querySelector('[data-pick="'+selected.id+'"]')||c.querySelector('[data-filter]');
      next.focus({preventScroll:true});
      const visible=followSelection?c.querySelector('[data-pick="'+selected.id+'"]')||next:next;
      if(visible.closest('.pin')){
        const card=visible.closest('.pin').getBoundingClientRect(), strip=pins.getBoundingClientRect();
        pins.scrollLeft+=(Math.min(0,card.left-strip.left)+Math.max(0,card.right-strip.right))*pins.offsetWidth/strip.width;
      }
      const area=visible.closest('.entries');
      if(area){
        const rect=visible.getBoundingClientRect(), box=area.getBoundingClientRect();
        const dy=Math.min(0,rect.top-box.top-(area.querySelector('.cols')?.getBoundingClientRect().height||0))+Math.max(0,rect.bottom-box.bottom);
        area.scrollTop+=dy*area.offsetHeight/box.height;
      }
    }
  }
  const dialog=$('dialog');
  function detail(){
    const s=selected;
    $('#detailTitle').textContent=name(s)+'　／　残り '+s.units+' 単位';
    $('#planting').href=plantLink(s);
    $('#planting').textContent=s.end===week?'今週の作付候補を見る →':s.name+' の作期を確認する →';
    dialog.classList.toggle('wide',s.id==='mist');
    $('#detailBody').innerHTML=s.id==='mist'?
      `<iframe title="初霜の詳細と継承結果" src="../f-seed/index.html?release=${release==='all'?'all':'first'}&amp;export"></iframe>`:
      `<hr><p>${origin(s)}種籾　／　${season[s.end]}　第${s.g}世代</p>
        <p>種籾の秘めたる力　${stars(s)}</p><p>使用期限　23年目 ${s.end/4}月 第4週の終了まで</p>
        <p>${favorites.has(s.id)?'御贔屓　全'+s.units+'単位':'御贔屓なし'}</p>`;
    dialog.showModal();
  }
  dialog.addEventListener('close',()=>$('#detailBody').replaceChildren());
  function closeMenu(restore=false){
    const menu=board.querySelector('.popup:not([hidden])');
    if(!menu) return;
    menu.hidden=true;
    menu.previousElementSibling.setAttribute('aria-expanded','false');
    if(restore) menu.previousElementSibling.focus();
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') closeMenu(true);
    const menu=e.target.closest('.popup');
    if(!menu || !['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    const buttons=[...menu.children];
    buttons[(buttons.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus();
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(!btn?.hasAttribute('data-menu')) closeMenu();
    if(!btn) return;
    const d=btn.dataset;
    if(d.grainMode){
      showRice=d.grainMode==='rice';
      const key=btn.closest('[data-case]').dataset.case;
      draw();
      board.querySelector('[data-case="'+key+'"] [data-grain-mode]')?.focus({preventScroll:true});
      return;
    }
    if(covers&&'unwrap' in d){
      face='A';
      opened.add('月白');
      singles.add('A');
      btn.focus({preventScroll:true});
      const key=btn.closest('[data-case]').dataset.case;
      draw(true);
      board.querySelector('[data-case="'+key+'"] [data-split]')?.focus();
      return;
    }
    if(adopted&&d.cover){
      if(face==='cover'&&cover===d.cover) return;
      btn.focus({preventScroll:true});
      cover=d.cover;
      face='cover';
      draw(true,true);
      return;
    }
    if(d.format){
      if(d.format===(covers?face:mode)) return;
      btn.focus({preventScroll:true});
      if(covers){face=d.format;draw(true,true);return;}
      setFormat(d.format);
      draw(false,true);
      return;
    }
    if(d.mode){
      if(btn.closest('.popup')) btn.closest('.popup').previousElementSibling.focus();
      location.hash=d.mode; return;
    }
    if(btn.id==='reset'){reset();if(formats&&!covers) setFormat('A');draw(true);return;}
    if('menu' in d){
      const menu=btn.nextElementSibling;
      if(!menu.hidden){closeMenu(true);return;}
      closeMenu();
      menu.hidden=false;
      btn.setAttribute('aria-expanded','true');
      menu.querySelector('[aria-pressed=true]').focus();
      return;
    }
    if('detail' in d || 'bottom' in d){detail();return;}
    if('clear' in d){filter='すべて';variety='全品種';}
    else if(d.index){variety=variety===d.index?'全品種':d.index; filter='すべて';opened.add(d.index);}
    else if(d.pick) selected=stock.find(s=>s.id===d.pick);
    else if(d.fav || 'mark' in d){
      const id=d.fav||selected.id;
      if(favorites.has(id)){
        favorites.delete(id);
        if(stock.find(s=>s.id===id).batch) singles=new Set(['A','C','D']);
      } else favorites.add(id);
    }
    else if(d.fold) opened=new Set(d.fold==='all'?varieties:[]);
    else if(d.open) opened.has(d.open)?opened.delete(d.open):opened.add(d.open);
    else if(d.split) singles.has(d.split)?singles.delete(d.split):singles.add(d.split);
    else return;
    draw('clear' in d || !!d.index);
  });
  function setFormat(key){
    if(release) history.replaceState(null,'','#'+key);
    else history.replaceState({ledgerFormat:key},'');
  }
  board.addEventListener('change',e=>{
    const {dataset:d,value}=e.target;
    if('filter' in d) filter=value;
    if('variety' in d){variety=value;opened.add(value);}
    if('sort' in d) sort=value;
    draw(true);
  });
  $('#mono').onchange=()=>board.classList.toggle('mono-view',$('#mono').checked);
  $('#blind').onchange=()=>document.body.classList.toggle('blind',$('#blind').checked);
  if(new URLSearchParams(location.search).has('export'))document.body.classList.add('export');
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',()=>draw(false,covers));
  reset();
  draw();
})();
