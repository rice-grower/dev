'use strict';
(() => {
  const $=s=>document.querySelector(s);
  const board=$('#board'),dialog=$('dialog');
  const seasons=typeof pair83==='undefined'?null:pair83;
  const covers=!!seasons||new URLSearchParams(location.search).has('covers');
  let onCover=covers;
  if(covers&&!seasons){
    document.body.classList.add('trial37');
    document.title='稲星霜 ｜ 二穂の親選び';
    $('.title span').textContent='稲星霜　 /　 MAC　37';
    $('.title h1').textContent='次の一作へ、二穂を選ぶ';
    $('[data-view=D]').textContent='D';
    $('#question').textContent='左右の絵や札で変更する親を選び、中央の矢印で入れ替えます。右上で月夜・名札・標本帖・升を切り替え、［選び方］で一粒ずつとおまかせを比較できます。';
  }
  const titles=covers?parentCovers.titles:{A:'種籾帳から選ぶ',B:'おまかせの理由を辿る',C:'使った後の残りを比べる',D:'二通りの選び方を並べる'};
  const role=['基幹親','提供親'];
  const pickName=['自分で選択','おまかせ'];
  const scopes=['月白すべて','導入のみ','命名済み','御贔屓','全品種'];
  const crops=springStock(notebookSamples.rich).map(s=>({...s,
    fav:['scent','mist'].includes(s.id),named:!s.batch,
    // 作期・期限はこの春の見本に限り、同じ週で終わる。
    factors:s.id!=='sky',until:s.end
  }));
  const moon=crops.filter(s=>s.v==='月白');
  const count=list=>list.reduce((n,s)=>n+s.units,0);
  const get=id=>crops.find(s=>s.id===id);
  const stamp='<svg width="14" height="18" viewBox="0 0 16 20" aria-label="御贔屓"><path fill="currentColor" d="M2 2h12v16l-6-4-6 4z"/></svg>';
  const stars=s=>'★'.repeat(s.stars)+'☆'.repeat(5-s.stars);
  const options=(labels,value)=>labels.map(l=>`<option ${l===value?'selected':''}>${l}</option>`).join('');
  const cost=s=>`<b>${s.units}</b> → <b>${s.units-1}</b> 単位`;
  const choose=(id,by=0)=>({id,by});
  let view,scene,phase,slots,side,scope,plan,order,manual,focusKey;
  let highlight,preview,scale,mode;
  function start(){
    const [v,m,screen,axis]=location.hash.slice(1).split('-');
    onCover=covers;
    view=[...Object.keys(titles),'grid','full'].includes(v)?v:'D';
    scene=['manual','blank'].includes(m)?m:covers&&m!=='auto'?'manual':'auto';
    phase='pick';scope=scopes[0];side=1;manual=['scent','dusk'];order='新しく手に入れた順';
    slots=[choose('scent'),null];
    if(scene==='blank'){slots[0]=null;side=0;}
    else slots[1]=scene==='auto'?choose(candidates().auto.id,1):choose('dusk');
    preview=screen==='forecast'?'factors':'ranges';
    // 初期表示は基幹親中心のレーダー。比較用リンクでは形式と尺度を個別に指定できる。
    mode=screen==='ranges'?'bars':'radar';
    scale=['absolute','relative','parent'].includes(axis)?axis:'parent';
    if(['forecast','ranges','radar'].includes(screen)&&slots.every(Boolean)){
      focusKey=titles[view]?view:'D';
      phase='forecast';highlight=-1;
    }
    draw();
  }
  const parent=i=>get(slots[i]?.id);
  function blocked(s,i){
    if(!s.units)return '使用済み';
    if(s.end-3>12)return '作期外・'+s.end/4+'月から';
    if(i===1&&!s.factors)return '提供できる公開因子なし';
    return '';
  }
  function candidates(){
    const list=scope==='全品種'?crops:moon.filter(s=>scope==='導入のみ'?s.batch:scope==='命名済み'?s.named:scope==='御贔屓'?s.fav:true);
    const eligible=list.filter(s=>!blocked(s,side));
    // この見本は全件同年。同週の取得順まで反映した order は一覧の並びと独立。
    const pool=eligible.filter(s=>!s.named&&!s.fav && s!==parent(1-side))
      .sort((a,b)=>a.until-b.until||a.order-b.order);
    const auto=pool[0];
    const held=eligible.filter(s=>s.fav||s.named);
    const selected=parent(side);
    const last=eligible.find(s=>s.id===manual[side]);
    const alternate=(last!==parent(1-side)&&last) || eligible.find(s=>s!==parent(1-side)) || eligible[0];
    return {list,eligible,pool,held,auto,selected,alternate};
  }
  function why(c){
    if(!c.auto)return '候補なし。範囲を広げず、一粒ずつ選べます。';
    if(c.pool.length===1)return '条件に合う種籾は、この1件です。';
    return c.pool[1].until===c.auto.until?'期限が同じ候補の中で、最初に迎えた一粒です。':'使える最後の週が最も早い一粒です。';
  }
  const cmd=(key,body,disabled=false)=>`<button data-do="${key}" ${disabled?'disabled':''}>${body}</button>`;
  function identity(s){
    return s?`${s.fav?stamp:''}<b>${s.name}</b><small>${s.v} ・ 第${s.g}世代</small>`:'<b>選んでください</b>';
  }
  function swapButton(){
    return `<button class="swap" data-do="swap" title="親を入れ替える" aria-label="親を入れ替える" ${!slots.every(Boolean)?'disabled':''}>${icon('compare')}</button>`;
  }
  function pair(){
    const box=i=>{
      const s=parent(i);
      return `<button data-do="side${i}" class="slot" aria-pressed="${i===side}">
        <span>${role[i]}<small>${s?pickName[slots[i].by]:'未選択'}</small></span>
        <span>${identity(s)}</span></button>`;
    };
    return `<div class="pair">${box(0)}${swapButton()}${box(1)}</div>`;
  }
  function row(s,n){
    const here=s===parent(side);
    return `<button data-do="id-${s.id}" class="grain" aria-pressed="${here}">
      ${here?icon('check',16):s.fav?stamp:icon('seed',16)}<b>${s.name}</b>
      <small>第${s.g}世代</small><i>${stars(s)}</i><small>${n}</small><span>${s.units} 単位</span></button>`;
  }
  function table(c){
    const named=c.list.filter(s=>s.named&&s.v==='月白');
    const chosen=c.selected?.batch?c.selected:c.auto;
    const intro=c.list.filter(s=>s.batch && s!==chosen);
    const visible=chosen&&c.list.includes(chosen)?[...named,chosen]:named;
    return `<div class="table"><div class="table-head">月白　／　早生　　3月 第1〜4週 <span class="push">使用期限　今週末</span></div>
      ${visible.map(s=>row(s,s===parent(1-side)?role[1-side]:s.fav?'御贔屓':s.named?'命名済み':'導入')).join('')}
      ${intro.length?cmd('list',icon('fold',16)+'残りの導入種籾　'+intro.length+' 件<span class="push">一粒ずつ見る　→</span>'):''}
      ${scope==='全品種'?cmd('list','作期外の4件を見る　→'):''}</div>`;
  }
  function logic(c){
    const opposite=c.eligible.includes(parent(1-side))&&parent(1-side).batch;
    const steps=[['今週使える',c.eligible.length],['自動選択の対象',c.pool.length],['仮候補',c.auto?1:0]];
    return `<div class="logic"><div class="steps">${steps.map(([label,n])=>`<div>${label}<strong>${n}<small> 件</small></strong></div>`).join(icon('right',20))}</div>
      <div class="explain"><div>${icon('fold',16)}命名済み・御贔屓${opposite?'・選択済みの相手':''}を除く<span class="push">${c.held.length+Number(!!opposite)} 件</span></div>
      <div>${icon('calendar',16)}期限の早い順、同じなら取得の古い順</div>
      <div>${icon('seed',16)}おまかせで選ぶ一粒<strong class="push">${c.auto?.name||'候補なし'}</strong></div></div></div>`;
  }
  function balance(c){
    const s=c.selected;
    if(!s)return '<p class="empty">一粒を選ぶと、使用前後の数量がここに並びます。</p>';
    const required=slots.filter(Boolean).length;
    return `<div class="balance">
      <div class="numbers"><span>選択中の種籾　／　${s.name}</span><b>${s.units}</b> − 1 ＝ <b>${s.units-1}</b><small>単位</small></div>
      <div class="stepdown"><div>月白の在庫　／　仮選択した親を使う場合</div>
      <div class="ticks">${Array.from({length:count(moon)},(_,i)=>`<i class="${i<count(moon)-required?'':'spent'}"></i>`).join('')}</div>
      <div>現在　${count(moon)} 単位<span class="push">使用後　<b>${count(moon)-required}</b> 単位</span></div>
      <small>今回の使用　${slots.map((v,i)=>v?role[i]+' 1単位':'').filter(Boolean).join('　＋　')}</small></div></div>`;
  }
  function routes(c){
    const path=(s,i)=>`<button class="path" data-do="${i?'auto':'preferred'}" aria-pressed="${slots[side]?.by===i&&c.selected===s}" ${!s?'disabled':''}>
      <span>${icon(i?'compare':'seed',18)}${i?'おまかせ':'一粒ずつ'}<small class="push">${slots[side]?.by===i&&c.selected===s?'✓ 仮選択':''}</small></span>
      ${s?`<strong>${s.name}</strong><span>第${s.g}世代<span class="push">${stars(s)}</span></span>
        <span class="delta">${cost(s)}</span><small>${i?'期限と取得順で選ぶ':s===parent(1-side)?'同じ種籾・自殖を確認':s.named?'命名済みも選べます':'手元の一粒を指定'}</small>`:'<strong>候補なし</strong><small>一粒ずつ選んでください</small>'}
    </button>`;
    return `<div class="routes">${path(c.alternate,0)}${path(c.auto,1)}</div>`;
  }
  const layouts={A:table,B:logic,C:balance,D:routes};
  function head(label){
    if(covers&&phase==='pick')return `<div class="instrument-name">${icon('branch',16)} BREEDING　/　23・12</div>
      <div class="heading"><h2>${label}</h2><small>月白・今週末まで</small>
        <div class="push sheet37">${view.length===1?parentCovers.picker(onCover?view:null):`<button data-do="jacket" aria-pressed="${onCover}">表紙</button>`}<button data-do="routes" aria-pressed="${!onCover}">選び方</button></div>
        ${cmd('forecast',icon('branch',16)+' 子の予想',!slots.every(Boolean))}</div>`;
    return `<div class="instrument-name">${icon('branch',16)} BREEDING　/　23・12</div>
      <div class="heading"><h2>${label}</h2><small>月白　／　3月 第4週</small><span class="push">配合待機　${phase==='done'&&plan==='wait'?'1件':'―'}　　作付待ち　${phase==='done'&&plan==='cross'?'1件':'―'}</span>
      ${phase==='pick'?cmd('forecast',icon('branch',16)+' 子の予想',!slots.every(Boolean)):''}</div>`;
  }
  function pick(k){
    const c=candidates(),s=c.selected;
    const assist=slots[side]?.by===1;
    const parents=onCover?parentCovers.render(k,[parent(0),parent(1)],side,role,slots.map(t=>t&&pickName[t.by]),stamp,swapButton(),cost,seasons?.moon):pair();
    const joint=onCover&&slots.every(Boolean);
    const use=joint?`<div><b>交配後の月白</b>　<b>${count(moon)}</b> → <b>${count(moon)-2}</b> 単位<span class="push">二親から各1単位</span></div>`:
      s?`<div><b>${role[side]}　${s.name}</b>　${cost(s)}<span class="push">${s.units===1?'この種籾の最後の1単位':'使用予定　1単位'}</span></div>`:'<div>まだ種籾を選んでいません。</div>';
    return `${head('親を選ぶ')}${parents}
      <div class="controls"><select aria-label="選択範囲">${options(scopes,scope)}</select>
        ${cmd('list',icon('book',16)+role[side]+'を一粒ずつ') }
        ${cmd('auto',icon('compare',16)+'おまかせで選ぶ',!c.auto)}</div>
      ${onCover?'':`<div class="study">${layouts[covers?'D':k](c)}</div>`}
      <div class="status">${use}
      <small>${assist&&c.auto!==s?'相手が変わりました。おまかせを押すと、今の条件で選び直します。':assist||!c.auto?why(c):'命名済み・御贔屓も、本人が一粒ずつ選べます。'}</small></div>
      <div class="actions">${cmd('self','自殖する',!s)}${cmd('wait','配合を待つ',!s)}
      ${cmd('cross','交配を確認する '+icon('right',18),!slots.every(Boolean))}</div>`;
  }
  const using=()=>plan==='cross'?[0,1]:[side];
  const action={cross:'交配',self:'自殖',wait:'配合待機'};
  function review(){
    const done=phase==='done',wait=plan==='wait',cross=plan==='cross';
    const label=done?({cross:'成立済み・作付待ち',self:'自殖で作付済み',wait:'配合待機中'})[plan]:action[plan]+'の確認';
    const rows=using().map(i=>{
      const s=parent(i);
      return `<div class="use-row"><span>${plan==='self'?'自殖':role[i]}<small>${pickName[slots[i].by]}</small></span>
        <div>${identity(s)}</div><div>${cost(s)}<small>${s.units===1?'最後の1単位':'使用　1単位'}</small></div></div>`;
    }).join('');
    const info=wait?['待機期限　なし',role[side]+'を固定し、'+role[1-side]+'を待ちます。','取り消しても、この1単位は戻りません。']:
      cross?['子の品種　月白　／　早生','作付期限　23年目 3月 第4週末まで','基幹親の作期は今週まで。植えるときに種籾は使いません。']:
      ['品種　月白　／　早生','作付　23年目 3月 第4週','この一粒だけを使い、今週、第一圃場に植えます。'];
    return `${head(label)}
      <div class="summary"><div>${done?'使用済み':'今回使う種籾'}<span class="push">合計　${using().length} 単位</span></div>
      ${rows}${!cross?'<p>もう片方の欄からは使いません。</p>':''}</div>
      <div class="calendar">${icon('calendar',24)}<div><b>${info[0]}</b><strong>${info[1]}</strong>${info[2]}</div></div>
      <div class="status"><div>第一圃場　／　${done&&plan==='self'?'作付済み':'未作付'}<span class="push">育種目標　指定なし</span></div>
      <small>${done?'確認用の見本です。実際の保存・抽選は行いません。':'ここで戻っても、週と手元の数量は変わりません。'}</small></div>
      <div class="actions review ${plan}">${done?cmd('again','見本の最初に戻る'):cmd('back','選び直す')+cmd('confirm',plan==='self'?'自殖して植える':action[plan]+'を確定する')}</div>`;
  }
  const estimates=()=>tasteRanges.calculate(parentForecast.factors(parent(0)),parentForecast.factors(parent(1)));
  function prediction(){
    return preview==='ranges'?tasteRanges.render(parent(0),parent(1),estimates(),scale,mode)
      :parentForecast.render(parent(0),parent(1),highlight);
  }
  const panel=k=>`<section class="parents">${phase==='forecast'?prediction():phase==='pick'?pick(k):review()}</section>`;
  function book(k){
    const done=phase==='done',s=parent(side),used=done?using().length:0;
    const off=phase!=='pick';
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 配合
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　3月 第4週　第12週</div>
      <div class="motif">
        <div class="bookline">${s?.fav?stamp:''}<div>${s?'月白　／　第'+s.g+'世代':role[side]}<strong>${s?.name||'まだ選んでいません'}</strong>
        <p>${s?stars(s)+'　・　種籾 '+(s.units-Number(done))+' 単位<br>使用期限　23年目 3月 第4週末':'月白の作期は今週まで。'}</p></div></div>
        <svg viewBox="0 0 464 668" class="plate" aria-label="月白の標本" role="img">
          <rect x="24" y="24" width="416" height="644" fill="url(#dots)"/>
          <path d="M24 30h16m-8 -8v16M424 30h16m-8 -8v16" stroke="#777"/>
          <text x="52" y="36" font-size="13" letter-spacing="2" fill="#626262" style="font-family:var(--mono)">FIG. 04　/　TSUKISHIRO</text>
          ${s&&!s.batch?earDrawing:'<g transform="translate(232 336)">'+seed(1.24)+'</g>'}
        </svg>
      </div>
      ${panel(k)}
      <aside><h2>${icon('branch')} 次の一作</h2><p>第一圃場　／　第12週</p>
        ${role.map((r,i)=>`<button data-do="side${i}" aria-pressed="${i===side&&(!off||phase==='forecast')}" ${off&&phase!=='forecast'?'disabled':''}>${icon(i?'seed':'grain')}<span>${r}<small>${phase==='forecast'?parent(i).name:i?'公開因子を渡す':'品種と作期を決める'}</small></span></button>`).join('')}
        <div class="index-info">手元の種籾<b>${count(crops)-used} 単位</b></div>
        <div class="index-info">月白<b>${count(moon)-used} 単位</b></div>
        <div class="index-info">ほかの3品種<b>9 単位</b></div>
      </aside>
      <div class="bottom">${cmd('list',icon('book')+' '+role[side]+'を一粒ずつ',off)}${cmd('auto',icon('compare')+' おまかせで選ぶ',off||!candidates().auto)}
      <span class="push">月白　／　今週まで</span><button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(target){
    const many=view.length>1;
    if(phase==='forecast'){
      board.className='one';
      board.innerHTML=`<div data-case="${focusKey}"><button class="caption" data-do="return"><b>${focusKey}</b><strong>親を選ぶ　／　${parent(0).name} × ${parent(1).name}</strong><span class="push">親選びへ　↖</span></button>${book(focusKey)}</div>`;
    }else{
      board.className=many?view:'one';
      board.innerHTML=(many?Object.keys(titles):[view]).map(k=>`<div data-case="${k}">
        <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong><span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
        ${view==='grid'?panel(k):book(k)}</div>`).join('');
    }
    for(const b of document.querySelectorAll('#controls [data-view]'))b.setAttribute('aria-pressed',view===b.dataset.view);
    for(const b of document.querySelectorAll('#controls [data-scene]'))b.setAttribute('aria-pressed',scene===b.dataset.scene);
    seasons?.paint(board);
    fit();
    const area=board.querySelector('[data-case="'+focusKey+'"]')||board.firstElementChild;
    if(target)area.querySelector(target)?.focus({preventScroll:true});
    if(target==='[data-do="forecast"]'||target==='[data-do="how"]')area.scrollIntoView({block:'nearest'});
  }
  function show(title,body){
    $('#detail').textContent=title;$('#content').innerHTML=body;
    if(!dialog.open)dialog.showModal();
  }
  function list(){
    const items=candidates().list.sort((a,b)=>(order==='星の多い順'?b.stars-a.stars:0)||b.order-a.order);
    show(role[side]+'を一粒ずつ選ぶ',`<p>${scope}　／　${items.length} 件<select aria-label="表示順">${options(['新しく手に入れた順','星の多い順'],order)}</select></p>
      <div class="options">${items.map(s=>cmd('id-'+s.id,`<span>${s.fav?'◆ ':''}${s.name}<small>${s.v}　／　第${s.g}世代</small></span>
        <span>${stars(s)}<small>${s.units} 単位</small></span>
        <span>${blocked(s,side)||(s===parent(1-side)?'同じ種籾・自殖を確認':s.named?'命名済み':'導入種籾')}<small>使用期限　第${s.end}週末</small></span>`,!!blocked(s,side))).join('')}</div>`);
  }
  const focusSide=()=>'[data-do="side'+side+'"]';
  let previous;
  function select(s,by){
    if(!s||blocked(s,side))return;
    if(s===parent(1-side)){
      show('同じ種籾です',`<p>${s.name}を両側には置けません。自殖なら、この一粒から1単位だけ使います。</p>
        <div class="duplicate">${cmd('cancel','選び直す')}${cmd('duplicate','自殖を選ぶ')}</div>`);
      return;
    }
    if(!by)manual[side]=s.id;
    slots[side]=choose(s.id,by);
    if(!slots[1-side]){side=1-side;scope=scopes[0];}
    draw(focusSide());
  }
  function back(){
    if(phase==='forecast'){
      phase='pick';
      if(!covers||location.hash.split('-').length>2)history.replaceState(null,'','#'+view+'-'+scene);
      return draw('[data-do="forecast"]');
    }
    phase='pick';side=previous;
    draw(slots[side]?'[data-do="'+plan+'"]':focusSide());
  }
  document.addEventListener('change',e=>{
    if(e.target.matches('.controls select')){
      scope=e.target.value;slots[side]=null;draw('.controls select');
    }else if(e.target.matches('dialog select')){
      order=e.target.value;list();$('dialog select').focus();
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||e.detail>1)return;
    const {view:v,scene:m,do:key,cover}=b.dataset;
    if(cover){
      // 表紙をめくっても二親、変更する側、選択範囲を初期化しない。
      view=focusKey=cover;
      onCover=true;
      return draw('[data-cover="'+cover+'"]');
    }
    if(v||m){
      history.replaceState(null,'','#'+(v||view)+'-'+(m||scene));
      if(m)start();else{view=v;if(phase==='forecast')phase='pick';if(covers&&v.length===1)onCover=true;draw();}
      return;
    }
    if(key==='again'||b.id==='reset')return start();
    if(!key)return;
    focusKey=b.closest('[data-case]')?.dataset.case||focusKey;
    if(key==='list')return list();
    if(dialog.open)dialog.close();
    if(key==='cancel')return;
    if(phase==='forecast'){
      if(key==='return')return back();
      if(key==='how')return preview==='ranges'?show('試算の条件',tasteRanges.help):show('継承予想の読み方',parentForecast.help);
      if(key==='ranges'||key==='factors'){
        preview=key;return draw('[data-do="how"]');
      }
      if(key.startsWith('trait-')){
        const stat=estimates()[Number(key.slice(-1))];
        return show(stat.label+'の予想',tasteRanges.detail(stat));
      }
      if(key==='bars'||key==='radar'){
        mode=key;return draw('[data-do="'+key+'"]');
      }
      if(['parent','relative','absolute'].includes(key)){
        scale=key;return draw('[data-do="'+key+'"]');
      }
      if(key==='swap'){
        slots.reverse();manual.reverse();scope=scopes[0];highlight=-1;
      }else if(key.startsWith('origin-')){
        const col=Number(key.slice(-1));
        highlight=highlight===col?-1:col;
      }else if(key==='side0'||key==='side1'){
        const next=Number(key.slice(-1));
        if(side!==next){side=next;scope=scopes[0];}
      }
      return draw('[data-do="'+key+'"]');
    }
    if(phase==='review'){
      if(key==='back')return back();
      if(key==='confirm'){phase='done';draw('[data-do="again"]');}
      return;
    }
    if(phase!=='pick')return;
    if(covers&&(key==='jacket'||key==='routes')){
      onCover=key==='jacket';
      return draw('[data-do="'+key+'"]');
    }
    if(key==='forecast'&&slots.every(Boolean)){
      preview='ranges';
      phase='forecast';highlight=-1;
      return draw('[data-do="how"]');
    }
    if(key.startsWith('id-'))return select(get(key.slice(3)),0);
    if(key==='auto')return select(candidates().auto,1);
    if(key==='preferred')return select(candidates().alternate,0);
    if(key==='side0'||key==='side1'){
      const next=Number(key.slice(-1));
      if(side!==next){side=next;scope=scopes[0];}
    }else if(key==='swap'){
      slots.reverse();manual.reverse();scope=scopes[0];
    }else{
      previous=side;
      if(key==='duplicate')side=1-side;
      plan=key==='duplicate'?'self':key;
      phase='review';return draw('[data-do="back"]');
    }
    draw(focusSide());
  });
  document.addEventListener('keydown',e=>{
    if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault();
    if(e.key==='Escape'&&!dialog.open&&['review','forecast'].includes(phase))back();
  });
  $('#blind').onchange=()=>document.body.classList.toggle('blind',$('#blind').checked);
  if(new URLSearchParams(location.search).has('export'))document.body.classList.add('export');
  window.addEventListener('hashchange',start);
  window.addEventListener('resize',fit);
  seasons?.setup(()=>draw());
  start();
})();
