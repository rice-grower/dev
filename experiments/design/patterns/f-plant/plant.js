'use strict';
(()=>{
  const $=q=>document.querySelector(q);
  const board=$('#board'),dialog=$('dialog');
  const names={A:'種籾帳で残数を読む',B:'収穫の週を並べる',C:'畑から五つの道を辿る',D:'最初の一粒と見比べる'};
  const keys=Object.keys(names);
  // 従来のハッシュ付き比較リンクは残し、通常の入口は初回版にする。
  const params=new URLSearchParams(location.search);
  const release=params.get('release')||(location.hash?'compare':'first');
  if(!params.has('release')&&release==='first')params.set('release',release);
  const formats=release==='all'?keys:release==='compare'?null:['C','D'];
  const defaultView=formats?'C':'grid';
  const glyphs={
    A:'M3 4h18v16H3zM3 9h18M3 15h18M10 4v16M16 4v16',
    B:'M3 3v18M7 6h9M11 12h10M6 18h12',
    C:'M2 12h19M6 12c6 0 4-8 10-8h5M6 12c6 0 4 8 10 8h5',
    D:'M2 4h8v16H2zM14 4h8v16h-8zM5 9h2M5 13h2M17 9h2M17 13h2'
  };
  const labels={...names,C:'畑から分かれる道'};
  function picker(){
    return '<div class="formats" role="group" aria-label="作付候補の表示形式">'+formats.map(k=>
      `<button data-format="${k}" aria-pressed="${view===k}" aria-label="${labels[k]}" title="${labels[k]}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='B'?3:1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>
      </button>`).join('')+'</div>';
  }
  document.body.classList.toggle('adopted',!!formats);
  if(formats){
    $('#comparison').remove();
    $('#question').textContent='計測面の右上で形式を切り替えます。種籾帳の一粒と、今選んでいる一作はそのままです。開始場面を替えると見本をリセットします。';
  }
  for(const link of document.querySelectorAll('.toolbar a')){
    if(link.search==='?release='+release)link.setAttribute('aria-current','page');
  }
  let study,s,view,start,source,target,mode,seedId;
  const act=(id,label)=>`<button data-do="${id}">${label}</button>`;
  const seedLabel=r=>r.pair?'成立済み':r.v+'　／　第'+r.g+'世代';
  const count=r=>r.pair?'追加なし':r.units+' → '+(r.units-1);
  const chosen=r=>`<span class="mark">${r===s.pick?'✓':''}</span>`;
  const option=(r,body,cls='')=>`<button class="${cls}" data-pick="${r.id}" aria-pressed="${r===s.pick}">${body}</button>`;
  const rowName=r=>`<b>${r.name}</b><small>${seedLabel(r)}</small>`;
  const weeks=(w,m)=>Array.from({length:10},(_,i)=>m(w+i)).join('');
  function ledger(list){
    return `<div class="cols30"><span>今週の候補</span><span>区分</span><span>手元 → 作付後</span></div>
    <div class="roll30">${list.map(r=>option(r,`${chosen(r)}<span>${rowName(r)}</span>
      <span>${r.pair?'作付待ち':r.units===1?'最後の一粒':'種籾'}</span>
      <strong>${count(r)}${r.pair?'':' 単位'}</strong>`,'entry30')).join('')}</div>`;
  }
  function calendar(list){
    const first=Math.min(...list.map(r=>s.week+r.duration));
    const base=Math.min(first,Math.max(...list.map(r=>r.final))-9);
    return `<div class="axis30"><small>収穫できる週</small>${weeks(base,w=>`<span>${w}</span>`)}</div>
      <div class="roll30">${list.map(r=>option(r,`<span>${chosen(r)}<b>${r.name}</b></span>
        <span class="track30">${weeks(base,w=>`<i class="${w>=s.week+r.duration&&w<=r.final?'on':''}"></i>`)}</span>
        <small>${seedLabel(r)}</small><small>成長 ${r.duration}週　／　収穫 ${study.range(r)}</small>`,'band30')).join('')}</div>`;
  }
  function fork(list){
    const y=i=>32+i*68;
    const bend=i=>`M0 168 C42 168 38 ${y(i)} 92 ${y(i)}`;
    const h=Math.max(336,list.length*68-4);
    return `<div class="split30"><div class="root30"><small>第一圃場</small>
       <svg viewBox="0 0 120 80" aria-hidden="true"><path d="M23 13H97L116 65H4Z M15 35H105M60 13V65M39 13L26 65M81 13L94 65" fill="none" stroke="#aaa"/>
       <path d="M27 17H35L30 31H22ZM43 17H56V31H39ZM64 17H77L81 31H64ZM85 17H93L98 31H90Z" fill="#ddd"/></svg>
       <b>今年の一作</b><small>候補 ${list.length} 件</small></div>
       <div class="roll30"><div class="paths30"><svg width="92" height="${h}" aria-hidden="true">
       ${list.map((r,i)=>`<path d="${bend(i)}" fill="none" stroke="#999" stroke-dasharray="3 5"/>`).join('')}
       <path d="${bend(list.indexOf(s.pick))}" fill="none" stroke="white" stroke-width="2.5"/>
       <circle cx="4" cy="168" r="4" fill="white"/></svg>
       ${list.map(r=>option(r,`${chosen(r)}<span>${rowName(r)}</span><span>${r.pair?'配合を育てる':'残り '+(r.units-1)+' 単位'}<small>${study.range(r)}に収穫</small></span>`,'road30')).join('')}</div></div></div>`;
  }
  function compare(list){
    const other=list.filter(r=>r!==s.origin);
    const card=(r,left)=>option(r,`<span class="row">${chosen(r)}${left?'種籾帳の一粒':'比べる一作'}</span>
      <strong>${r.name}</strong><small>${seedLabel(r)}</small>
      <span class="row minor30">甘み<b class="push">${r.sweet.toFixed(1)}</b></span>
      <span class="row">香り<b class="push">${r.aroma.toFixed(1)}</b></span>
      <span class="row minor30">収穫<b class="push">${study.range(r)}</b></span>
      <span class="row">${r.pair?'種籾':'作付後'}<b class="push">${r.pair?'追加なし':r.units-1+' 単位'}</b></span>`,'card30');
    return `<div class="peers30">${other.map(r=>`<button data-other="${r.id}" aria-pressed="${r===s.other}">${r.name}</button>`).join('')}</div>
      <div class="duo30">${card(s.origin,true)}${card(s.other,false)}</div>
      <small class="hint30">甘み・香りは種籾の参考値。配合は成立時の参考値。</small>`;
  }
  function panel(k){
    const list=study.current(),r=s.pick,done=s.planted;
    const piece=done?result():list.length===1?single():({A:ledger,B:calendar,C:fork,D:compare})[k](list);
    return `<section class="field plant30"><div class="instrument-name">FIELD　01　 /　 PLANTING　＋　${String(list.length).padStart(2,'0')}${formats&&!done&&list.length>1?picker():''}</div>
      <div class="row head"><strong>${done?'作付の記録':'作付候補'}</strong><span>第一圃場　／　年に一作</span><b class="push">23年目　${done?'◆ ':''}第${s.week}週</b></div>
      <div class="row pending">${icon(done?'grain':'seed',18)}${done?'栽培中　'+r.name:'種籾帳から　'+s.origin.name+'　／　今週 '+list.length+' 件'}
        <span class="push">${done?'経過 0 週':s.week===r.end?'作付は今週まで':'第'+r.end+'週末まで'}</span></div>
      <div class="surface30">${piece}</div>
      <div class="decision ${!done&&study.loss()?'risk':''}">
      <div class="row"><b>${done?'収穫の予定':r.name}</b><span class="push">${done?'':r.pair?'追加消費なし　／　':'1単位を使う　／　'}収穫 ${study.range(r)}</span></div>
      <small>${done?'第一圃場は今年の作付を終えました。':study.loss()?'！ 今ここで植えると、山霞 × 月白 を植える最後の機会を失います。':r.pair?'両親は使用済みです。種籾を追加で使わず、作付待ちの枠が空きます。':r.units===1?'最後の1単位です。作付後、手元にこの種籾は残りません。':'作付直後の残りは '+(r.units-1)+' 単位。使用期限は第'+r.end+'週末です。'}</small>
      <div class="row actions30">${done?act('reset','見本をやり直す'):act('book',icon('book',18)+' 種籾帳')+act('plan','作付を確認する '+icon('right',18))}</div></div></section>`;
  }
  function single(){
    const r=s.pick;
    return `<div class="single30">${icon('seed',52)}<strong>${r.name}</strong>${seedLabel(r)}
      <p>今週植えられるのは、この一作です。</p>
      <b>在庫　${count(r)} 単位</b><small>成長 ${r.duration}週　／　収穫 ${study.range(r)}</small></div>`;
  }
  function result(){
    const r=s.pick;
    return `<div class="single30">${icon('grain',52)}<strong>${r.name}</strong>${seedLabel(r)}
      <p>${r.pair?'作付待ちの配合を植えました。':r.v+' の種籾を1単位使いました。'}</p>
      <b>${r.pair?'種籾の追加消費なし':'手元の残り　'+r.units+' 単位'}</b>
      <small>${study.loss()?'山霞 × 月白 は作付の機会を失いました。':'成長に必要な期間　'+r.duration+'週'}</small></div>`;
  }
  function notebook(k,body){
    const r=s.pick,done=s.planted;
    const side=(id,ic,label,hint)=>`<button data-do="${id}" ${done&&id==='book'?'disabled':''}>${icon(ic)}<span>${label}<small>${hint}</small></span></button>`;
    const season=s.week<=12?'春':'夏';
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 畑
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　第${s.week}週</div>
      <div class="motif"><div class="land"><small>${season}　／　23年目</small>
      <strong>${done?r.name:'第一圃場'}</strong><p>${done?'植えたばかりの苗が、水面に並ぶ。':'まだ、空だけが映っている。'}</p>
      <div>＋　FIG. 01　 /　 PADDY FIELD</div></div>${paddy(done,{season})}</div>
      ${body}
      <aside><h2>${icon('grain')} 畑の手帳</h2><p>第一圃場　／　一面</p>
        ${side('book','book','種籾帳','一粒の作期を調べる')}
        ${side('timing','calendar','作期と収穫','今週の予定を読む')}
        ${side('history','branch','作付待ち','配合の記録を確認')}
        <div class="index-info">今年の畑<b>${done?'栽培中':'未使用'}</b></div>
        <div class="index-info">作付待ち<b>${waiting()?1:0} / 1</b></div>
      </aside>
      <div class="bottom">${act('stock',icon('seed')+' 手元の残数')}${act('timing',icon('calendar')+' 収穫の予定')}
      <span class="push">${done?'作付直後　／　経過 0 週':mode==='ready'?'仮選択　／　'+r.name:'作期を確認中'}</span>
      <button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  const waiting=()=>!s.planted&&study.rows.some(r=>r.pair&&r.end>=s.week);
  function arrival(){
    const stop=mode==='due';
    return `<section class="field plant30"><div class="instrument-name">FIELD　01　 /　 SCHEDULE</div>
      <div class="row head"><strong>${stop?'今週を終える前に':'種籾の作期'}</strong><b class="push">23年目　第${s.week}週</b></div>
      <div class="row pending">${icon('calendar')} 第一圃場　／　年に一作</div>
      <div class="single30">${icon('seed',52)}<strong>${target.name}</strong>${seedLabel(target)}
      <p>作付できる週　　第${target.open}〜${target.end}週</p>
      <b>${stop?'今週末に期限を迎える米があります':'手元に '+target.units+' 単位'}</b></div>
      <div class="decision"><b>${stop?'期限を確認してから進みます':'作期まで進んで、ほかの候補も見比べます'}</b><small>まだ作付は行いません。</small>
      ${act(stop?'due':'book',stop?'今週の期限を確認する':'種籾帳を開く')}</div></section>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(focus){
    const many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?keys:[view]).map(k=>{
      const body=mode==='ready'?panel(k):arrival();
      const label=k==='C'&&study.current().length!==5?'畑から分かれる道':names[k];
      return `<div data-case="${k}"><button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${label}</strong>
        <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>${view==='grid'?body:notebook(k,body)}</div>`;
    }).join('');
    for(const [key,val] of Object.entries({view,start})){
      document.querySelectorAll('nav [data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===val));
    }
    const query=params.toString()?'?'+params:'';
    history.replaceState(null,'',query+'#'+[view,start,seedId].filter(Boolean).join('-'));
    fit();
    for(const el of board.querySelectorAll('.roll30,.peers30')){
      const active=el.querySelector('[aria-pressed=true]');
      if(active){
        const a=active.getBoundingClientRect(),b=el.getBoundingClientRect(),ratio=el.offsetWidth/b.width;
        if(a.bottom>b.bottom)el.scrollTop+=(a.bottom-b.bottom)*ratio+4;
        if(a.right>b.right)el.scrollLeft+=(a.right-b.right)*ratio+4;
      }
    }
    for(const svg of board.querySelectorAll('.paths30 svg')){
      const area=svg.closest('.roll30');
      if(area.scrollHeight<=area.clientHeight)continue;
      // 候補が五件を超えたときも、道の起点は左の畑から離さない。
      const sync=()=>{
        const y=168+area.scrollTop;
        svg.querySelector('circle').setAttribute('cy',y);
        for(const line of svg.querySelectorAll('path')){
          line.setAttribute('d',line.getAttribute('d').replace(/^M0 [^ ]+ C42 [^ ]+/, 'M0 '+y+' C42 '+y));
        }
      };
      area.addEventListener('scroll',sync);sync();
    }
    if(focus)$(`[data-case="${source}"] ${focus}`)?.focus({preventScroll:true});
    $('#live').textContent='第'+s.week+'週　'+(s.planted?'作付済み':mode==='ready'?'仮選択':'作期を確認')+'　'+(mode==='ready'?s.pick:target).name;
  }
  function openSheet(title,body,cancel='閉じる',go=''){
    $('#detail').textContent=title;
    $('#content').innerHTML=body;
    $('[data-do=cancel]').textContent=cancel;
    const ok=$('[data-plant]');
    dialog.dataset.sheet=sheet;
    ok.hidden=!go;
    ok.textContent=go;
    if(!dialog.open)dialog.showModal();
    $('[data-do=cancel]').focus();
  }
  const item=(label,value)=>`<p class="detail-line">${label}<b>${value}</b></p>`;
  function stockList(items){
    return items.map(r=>item(r.name,r.pair?'作付待ち':r.units+' 単位')).join('');
  }
  let sheet;
  function show(action){
    sheet=action;
    const r=s.pick;
    if(action==='book'){
      const live=study.seeds.filter(x=>x.end>=s.week&&x.units>0);
      if(mode==='ready'||!live.includes(target))target=live.includes(s.origin)?s.origin:live[0];
      openSheet('種籾帳　／　第'+s.week+'週',`<p>作期を見たい一粒を選びます。作付は到着後に。</p>
        <div class="seedlist30">${live.map(x=>`<button data-seed="${x.id}"><span>${rowName(x)}</span><b>${x.units} 単位</b>第${x.open}〜${x.end}週</button>`).join('')}</div>
        <p id="route30"></p>`,'戻る','候補を見る');
      markSeed();
    }else if(action==='due'){
      const ending=study.due();
      openSheet('第'+s.week+'週末の期限',`<p>${target.name} の作期まで、あと ${target.open-s.week} 週。</p>
        <div class="warning">今週を終えると使えなくなります。<div class="expires30">${stockList(ending)}</div></div>
        <p>${ending.some(x=>x.pair)?'山霞 × 月白 を植える最後の機会も失います。':''}今週なら、まだ作付できます。</p>`,
        '今週の候補を見る','期限を越えて進む');
    }else if(action==='plan'){
      const lost=study.loss();
      openSheet('この米を作付しますか？',`<p>第一圃場　／　23年目 第${s.week}週</p>
        ${item(r.name,seedLabel(r))}${item('手元の種籾',r.pair?'追加消費なし':count(r)+' 単位')}
        ${item('収穫の予定',study.range(r))}
        <p>今年、この畑で栽培できるのは一作だけです。</p>
        ${!r.pair&&r.units===1?'<p>この一粒を使うと、手元の残りはゼロです。</p>':''}
        ${lost?'<div class="warning">次の配合を作付する機会が失われます。<p><b>山霞 × 月白</b>　作付期限　第16週末</p></div>':''}`,
        'もう一度考える','この米を作付する');
    }else if(action==='stock'){
      openSheet('今週の在庫',stockList(study.seeds.filter(x=>x.end>=s.week)));
    }else if(action==='history'){
      openSheet('作付待ち',!study.rows.some(x=>x.pair)?'今、作付を待つ配合はありません。':
        '<p>山霞 × 月白　／　成立時に両親を使用済み</p><p>作付期間　23年目 第13〜16週</p>'+
        (waiting()?'作付時の追加消費はありません。':r.pair?'第一圃場で栽培中です。':'作付の機会を失いました。'));
    }else{
      const x=mode==='ready'?r:target;
      openSheet(x.name+'　／　作期と収穫',item('作付できる週','第'+x.open+'〜'+x.end+'週')+item('成長に必要な期間',x.duration+'週')+
        (mode==='ready'?item('収穫の予定',study.range(x)):'<p>作付する週によって、収穫できる期間が変わります。</p>'));
    }
  }
  function markSeed(){
    for(const b of dialog.querySelectorAll('[data-seed]')){
      b.setAttribute('aria-pressed',b.dataset.seed===target.id);
      if(b.dataset.seed===target.id)b.scrollIntoView({block:'nearest'});
    }
    const now=s.week>=target.open;
    $('#route30').textContent=target.name+'　／　'+(now?'今週植えられます':'第'+target.open+'週まで あと '+(target.open-s.week)+' 週');
    $('[data-plant]').textContent=now?'今週の候補を見る':'作期まで進む';
  }
  function arrive(allow){
    mode=study.advance(target,allow);
    dialog.close();draw(study.current().length===1?'[data-do=plan]':'[data-pick][aria-pressed=true]');
    if(mode==='due')show('due');
  }
  function cancel(){
    dialog.close();
    if(sheet==='book'&&mode==='book')draw('[data-do=book]');
    if(sheet==='due'){
      const first=study.current().find(x=>!x.pair);
      if(first){target=first;arrive(false)}
    }
  }
  function reset(id,seed){
    dialog.close();
    start=id;seedId=seed;
    study=plantingStudy(start,seedId);s=study.state;
    target=study.initial;source=view.length===1?view:'A';
    mode=study.fromBook?'book':'ready';
    draw();
    if(study.fromBook)show('book');
  }
  function load(){
    const [v,id,seed]=location.hash.slice(1).split('-');
    view=(formats||['grid','full',...keys]).includes(v)?v:defaultView;
    reset(['spring','book','stock','last','solo','late'].includes(id)?id:'spring',id==='stock'?seed:null);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const d=b.dataset;
    if(dialog.contains(b)){
      if(e.detail>1&&'plant' in d)return;
      if(d.seed){
        target=study.seeds.find(x=>x.id===d.seed);markSeed();return;
      }
      if(d.do==='cancel'){cancel();return}
      if('plant' in d){
        if(sheet==='book'||sheet==='due'){arrive(sheet==='due');return}
        if(sheet==='plan'){study.plant();dialog.close();draw('[data-do=reset]')}
      }
      return;
    }
    source=b.closest('[data-case]')?.dataset.case||source;
    if(d.format){
      source=view=d.format;
      draw(`[data-format="${view}"]`);
      return;
    }
    if(d.view){view=d.view;draw('.caption');return}
    if(d.start){reset(d.start);return}
    if(b.id==='reset'){view=defaultView;reset('spring');return}
    if(d.do==='reset'){reset(start,seedId);return}
    if(d.pick||d.other){
      const r=study.current().find(x=>x.id===(d.pick||d.other));
      if(d.other&&s.pick===s.origin)s.other=r;
      else study.choose(r);
      draw(d.pick?`[data-pick="${r.id}"]`:`[data-other="${r.id}"]`);
      return;
    }
    if(d.do){b.focus({preventScroll:true});show(d.do)}
  });
  dialog.oncancel=e=>{e.preventDefault();cancel()};
  document.addEventListener('keydown',e=>{
    if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  document.body.classList.toggle('export',params.has('export'));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',load);
  load();
})();
