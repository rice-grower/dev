'use strict';
(() => {
  const $=s=>document.querySelector(s);
  const board=$('#board'), dialog=$('dialog');
  const titles={A:'対象ごとに理由を添える', B:'在庫の変化を先に読む', C:'一単位ずつ、行き先を追う', D:'手放す米と残る米を分ける'};
  const keys=Object.keys(titles);
  const records=springStock(notebookSamples.rich);
  const stamp=`<svg width="16" height="18" viewBox="0 0 16 18" aria-label="御贔屓"><path d="M2 1H14V17L8 13L2 17Z" fill="currentColor"/></svg>`;
  const total=rows=>rows.reduce((n,s)=>n+s.units,0);
  const count=rows=>`<span class="count"><b>${rows.length}</b> 件　<b>${total(rows)}</b> 単位</span>`;
  const units=n=>`<span class="units"><b>${n}</b> 単位</span>`;
  const title=s=>s.batch?'月白　'+s.name:s.name;
  const fresh=()=>new Set(records.filter(s=>s.batch).map(s=>s.id));
  let view,scene,stage,used,discarded,checked;
  function start(){
    const [v,m]=location.hash.slice(1).split('-');
    view=[...keys,'full'].includes(v)?v:'grid';
    scene=m==='batch'?'batch':'week';
    stage='review';
    used=false;
    checked=fresh();
    discarded=new Set();
    render();
  }
  // 週末は全在庫を照合。一括廃棄だけは、種籾帳で選んだ月白に範囲を限定する。
  function snapshot(){
    const week=scene==='week';
    const stock=records.filter(s=>!discarded.has(s.id)).map(s=>
      s.id==='scent' && used?{...s,units:s.units-1}:s);
    const scope=stock.filter(s=>week?s.end===12:s.v==='月白');
    const picks=scope.filter(s=>week || (s.batch && checked.has(s.id)));
    const rest=stock.filter(s=>!picks.includes(s));
    const named=scope.filter(s=>!s.batch);
    const bundle=scope.filter(s=>s.batch && (week||checked.has(s.id)));
    const skipped=scope.filter(s=>s.batch && !week && !checked.has(s.id));
    const groups=named.map(s=>({label:s.name,meta:'第'+s.g+'世代',items:[s],id:s.id,fav:s.id==='scent',loss:week,
      reason:week?'今週末まで':s.id==='scent'?'御贔屓・命名済み':'命名済み'}));
    if(bundle.length) groups.push({label:'導入種籾',meta:bundle.length+'件',items:bundle,id:'bundle',loss:true,reason:week?'今週末まで':'全数を廃棄'});
    if(skipped.length) groups.push({label:'導入種籾',meta:skipped.length+'件',items:skipped,id:'skipped',loss:false,reason:'選択から除外'});
    return {stock,scope,picks,rest,named,groups,week,bundle,skipped};
  }
  function label(g){
    return `<strong>${g.fav?stamp:icon(g.id==='bundle'||g.id==='skipped'?'fold':'seed',16)}${g.label}</strong>`;
  }
  const state=(s,g)=>g.loss?(s.week?'期限切れ':'全数廃棄'):'手元に残る';
  function item(g,inner){
    return `<button class="entry" data-do="${g.id}">${inner}${icon('right',16)}</button>`;
  }
  function elsewhere(s){
    const rest=s.stock.filter(r=>!s.scope.includes(r));
    return `<button data-do="others" class="other">${icon('book',16)} 初恋・山霞・玉響　<span>そのまま残る</span><span class="push">${count(rest)}</span>${icon('right',16)}</button>`;
  }
  function heading(s){
    return `<div class="group-title"><strong>月白</strong>　${s.week?'使用期限　今週末':'選んだ範囲'}<span class="push">${count(s.scope)}</span></div>`;
  }
  function reasons(s){
    return `${heading(s)}<div class="reasons">${s.groups.map(g=>item(g,`
      <div>${label(g)}<small>${g.fav&&s.week?'御贔屓　':''}${g.meta}</small></div>
      <div>${s.week?'第12週末まで':g.loss?'選択中':g.reason}<small>${s.week?'来週は使えません':state(s,g)}</small></div>${units(total(g.items))}`)).join('')}</div>
      ${elsewhere(s)}`;
  }
  function balance(s){
    const change=s.week?'期限切れ':'廃棄';
    return `<div class="math"><div>今の在庫（単位）<b>${total(s.stock)}</b></div><span>−</span>
      <div>${change}<b>${total(s.picks)}</b></div><span>＝</span>
      <div>${s.week?'来週の在庫':'廃棄後の在庫'}<b>${total(s.rest)}</b></div></div>
      <div class="rule"><span>月白　／　単位</span><span>現在</span><span>${change}</span><span>残り</span></div>
      <div class="amounts">${s.groups.map(g=>item(g,`<div>${label(g)}<small>${g.meta}${g.id==="skipped"?"　選択外":""}</small></div><b>${total(g.items)}</b>
        <b>${g.loss?'−'+total(g.items):'―'}</b><b>${g.loss?0:total(g.items)}</b>`)).join('')}</div>${elsewhere(s)}`;
  }
  function marks(s){
    return `<div class="key"><b>月白</b>　印ひとつ＝１単位 <span class="push"></span><i class="solid"></i> 残る <i></i> ${s.week?'期限切れ':'廃棄'}</div>
      <div class="marks">${s.groups.map(g=>item(g,`<div>${label(g)}<small>${g.meta}</small></div>
        <div class="seeds ${g.loss?'gone':''}">${g.items.flatMap(t=>Array.from({length:t.units},()=>'<i></i>')).join('')}</div>
        <div>${units(total(g.items))}<small>${state(s,g)}</small></div>`)).join('')}</div>${elsewhere(s)}`;
  }
  function split(s){
    const line=g=>item(g,`${label(g)}<span>${g.meta}</span><small>${g.reason}</small>${units(total(g.items))}`);
    return `<div class="tray"><div class="group-title">${icon(s.week?'calendar':'minus',18)}<strong>${s.week?'今週で使用期限を迎える':'一括で手放す'}</strong>
        <span class="push">${count(s.picks)}</span></div>
      ${s.groups.filter(g=>g.loss).map(line).join('')||'<p>廃棄する種籾はありません</p>'}</div>
      <div class="tray"><div class="group-title">${icon('seed',18)}<strong>${s.week?'来週も手元に残る':'廃棄しても手元に残る'}</strong>
        <span class="push">${count(s.rest)}</span></div>
      ${s.groups.filter(g=>!g.loss).map(line).join('')}${elsewhere(s)}</div>`;
  }
  const layouts={A:reasons,B:balance,C:marks,D:split};
  const control=(action,caption,sub='',disabled=false)=>`<button data-do="${action}" ${disabled?'disabled':''}><span>${caption}</span>${sub?'<small>'+sub+'</small>':''}</button>`;
  const head=(s,name,sub)=>`<div class="instrument-name">${icon('calendar',16)} WEEK　/　${s.week?'END':'STOCK'}　/　${stage==='done'&&s.week?'23・13':'23・12'}</div>
    <h2>${name}</h2><div class="desc">${sub}</div>`;
  function review(k,s){
    const w=s.week;
    const note=w?'御贔屓も期限は同じです。系譜は残ります。':'週も期限も変わりません。系譜は残ります。';
    return `${head(s,w?'今週を終える前に':'月白の一括廃棄',w?'月白の種籾を使えるのは今週末まで。第13週に持ち越せません。':`月白のうち、命名済み・御贔屓の${s.named.length}件（${total(s.named)}単位）を除きます。`)}
      <div class="details">${layouts[k](s)}</div>
      <div class="hint">${icon('info',16)}${note}<button class="push" data-do="${w?'lineage':'choose'}">${w?'系譜を確かめる':'対象を選び直す'}</button></div>
      <div class="actions review-actions">${control('work',w?'今週の作業に戻る':'種籾帳に戻る','変更せずに戻る')}
      ${control('confirm',w?'このまま時を進める':'選んだ種籾を廃棄する',s.picks.length+'件・'+total(s.picks)+'単位'+(w?'が期限切れ':'を全数廃棄'),!s.picks.length)}</div>`;
  }
  function work(s){
    const entry=(key,label,records)=>`<button class="other" data-do="${key}">${label}<span class="push">${count(records)}</span>${icon('right',16)}</button>`;
    return `${head(s,'今週の作業','23年目　第12週　／　月白の種籾を使えるのは今週末までです。')}
      <div class="details">${heading(s)}
        ${entry('scent',stamp+' 忘れ香　／　御贔屓',s.named.slice(0,1))}
        ${entry('dusk','夕凪　／　命名済み',s.named.slice(1))}
        ${s.scope.some(t=>t.batch)?entry('choose','導入種籾　／　廃棄する一粒を選ぶ',s.scope.filter(r=>r.batch)):''}
        ${elsewhere(s)}
        <div class="tasks"><button class="trial" data-do="use" ${used?'disabled':''}>${used?'忘れ香を1単位使用済み':'見本で忘れ香を1単位使う'}　${used?'残り4単位':'5 → 4単位'}</button>${control('batch','月白の一括廃棄を確認','選択した導入種籾のみ',!s.scope.some(t=>t.batch))}</div>
      </div><div class="hint">${icon('info',16)}現在庫　${count(s.stock)}　／　確認を開くだけでは減りません。</div>
      <div class="actions work-actions">${control('week','今週を終える','使用期限を確認')}</div>`;
  }
  function receipt(s){
    return `${head(s,s.week?'第13週になりました':'月白の種籾を廃棄しました',s.week?'23年目　4月 第1週　／　月白の使用期限を過ぎました。':'第12週のままです。残した月白も今週末に使用期限を迎えます。')}
      <div class="details">
      <div class="group-title">${s.week?'期限切れ':'廃棄済み'}<span class="push">${count(s.picks)}</span></div>
      <div class="group-title">手元の在庫<span class="push">${count(s.rest)}</span></div>
      <div class="receipt">${stamp} 忘れ香　<span class="push">${units(s.week?0:total(s.named.slice(0,1)))}</span></div>
      <div class="receipt">夕凪　<span class="push">${units(s.week?0:10)}</span></div>
      <div class="receipt">月白　導入種籾<span class="push">${units(s.week?0:s.skipped.length)}</span></div>
      ${elsewhere(s)}</div>
      <div class="hint">${icon('book',16)}手元の種籾がなくなっても、系譜と収穫の記録は残ります。</div>
      <div class="actions">${control('restart','見本を最初から') }${s.week?control('lineage','系譜を確かめる'):control('continue','残りの使用期限を確認')}</div>`;
  }
  function panel(k,s){
    return `<section class="audit" aria-label="${titles[k]}">${stage==='review'?review(k,s):stage==='work'?work(s):receipt(s)}</section>`;
  }
  function book(k,s){
    const done=stage==='done', after=done && s.week;
    const current=done?s.rest:s.stock;
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 今週の作業
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　${after?'4月 第1週　第13週':'3月 第4週　第12週'}</div>
      ${stage==='work'?seedPage70.page({title:'忘れ香',caption:'月白　／　第37世代',note:'御贔屓　・　種籾 '+(used?4:5)+' 単位',
        foot:'使用期限　23年目 3月 第4週末'}):`<div class="motif">
        <div class="bookline">${stamp}<div>月白　／　第37世代<strong>忘れ香</strong>
          <p>御贔屓　・　種籾 ${after?0:used?4:5} 単位<br>使用期限　23年目 3月 第4週末</p></div></div>
        <svg viewBox="0 0 464 668" class="plate" aria-label="忘れ香の稲穂の見本" role="img">
          <rect x="24" y="24" width="416" height="644" fill="url(#dots)"/>
          <path d="M24 30h16m-8 -8v16M424 30h16m-8 -8v16" stroke="#777"/>
          <text x="52" y="36" font-size="13" letter-spacing="2" fill="#626262" style="font-family:var(--mono)">FIG. 04　/　TSUKISHIRO</text>
          ${earDrawing}
        </svg>
      </div>`}
      ${panel(k,s)}
      <aside><h2>${icon('book')} 今週の手帳</h2><p>23年目　／　第${after?13:12}週</p>
        <button data-do="work" aria-pressed="${stage==='work'}" ${done?'disabled':''}>${icon('seed')}<span>種籾帳<small>手元　${current.length} 件</small></span></button>
        <button data-do="week" aria-pressed="${stage!=='work' && s.week}" ${done?'disabled':''}>${icon('calendar')}<span>週末の期限<small>${after?'確認済み':'第12週　／　使用'}</small></span></button>
        <button data-do="batch" aria-pressed="${stage!=='work' && !s.week}" ${done||!s.scope.some(t=>t.batch)?'disabled':''}>${icon('fold')}<span>一括廃棄<small>選択範囲　月白</small></span></button>
        <div class="index-info">全在庫<b>${current.length} 件　${total(current)} 単位</b></div>
        <div class="index-info">月白<b>${total(current.filter(t=>t.v==='月白'))} 単位</b></div>
        <div class="index-info">ほかの3品種<b>9 単位</b></div>
      </aside>
      <div class="bottom"><button data-do="lineage">${icon('branch')} 忘れ香の系譜</button>
      <button data-do="others">${icon('book')} ほかの品種</button><span class="due">月白　／　${after?'使用期限を過ぎました':'今週末まで'}</span>
      <button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function render(focusKey){
    const s=snapshot(),many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?keys:[view]).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong><span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${view==='grid'?panel(k,s):book(k,s)}</div>`).join('');
    document.querySelectorAll('#controls [data-view]').forEach(b=>b.setAttribute('aria-pressed',view===b.dataset.view));
    document.querySelectorAll('#controls [data-scene]').forEach(b=>b.setAttribute('aria-pressed',stage!=='work'&&scene===b.dataset.scene));
    fit();
    if(focusKey){
      const group=board.querySelector('[data-case="'+focusKey+'"]')||board.firstElementChild;
      const safe=stage==='work'?group.querySelector('.trial:not(:disabled), .other'):group.querySelector('.actions button:not(:disabled)');
      safe?.focus({preventScroll:true});
    }
  }
  function address(){
    history.replaceState(null,'','#'+view+'-'+scene);
  }
  function inspect(action,key){
    const s=snapshot(),edit=action==='choose';
    const list=action==='others'?s.stock.filter(t=>t.v!=='月白'):edit?s.scope.filter(t=>t.batch):
      s.groups.find(g=>g.id===action)?.items;
    if(action==='lineage'){
      const after=stage==='done'&&s.week;
      $('#detail').textContent='忘れ香の系譜';
      $('#content').innerHTML=`<p>月白　／　第37世代　／　御贔屓</p>
        <p>手元の種籾　${after?0:used?4:5} 単位<br>使用期限　23年目 第12週末</p>
        <p>系譜の記録は残ります。</p><small>この見本は本人の一行のみ。親や子孫を辿る操作は別の試作です。</small>`;
    }else{
      $('#detail').textContent=edit?'廃棄する導入種籾を選ぶ':action==='others'?'ほかの3品種':'月白の種籾';
      $('#content').innerHTML=`<p>${edit?'チェックした一粒だけを確認画面に戻します。':'使用期限は23年目の各週末です。'}</p>
        ${list.map(t=>`<label class="detailRow">${edit?'<input type="checkbox" value="'+t.id+'" '+(checked.has(t.id)?'checked':'')+'>':''}
          <b>${title(t)}</b><span>第${t.g}世代</span><span>${t.end}週末</span>${units(t.units)}
          <small>${t.v!=='月白'?t.v:edit?'全数':stage==='work'?'今週末まで':s.picks.includes(t)?s.week?'期限切れ':'全数廃棄':'残る'}</small></label>`).join('')}
        ${edit?'<button id="apply">選択を確認する　→</button>':''}`;
      if(edit) $('#apply').onclick=()=>{
        checked=new Set([...dialog.querySelectorAll('input:checked')].map(t=>t.value));
        scene='batch';stage='review';address();dialog.close();render(key);
      };
    }
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||dialog.open||!b.isConnected||e.detail>1)return;
    const d=b.dataset, k=b.closest('[data-case]')?.dataset.case;
    if(d.view){view=d.view;address();render(k);return;}
    if(d.scene){scene=d.scene;address();start();return;}
    if(b.id==='reset'||d.do==='restart'){start();return;}
    const action=d.do;
    if(!action)return;
    if(action==='work'){stage='work';checked=fresh();}
    else if(action==='use' && stage==='work'){used=true;}
    else if(action==='week'||action==='batch'){
      if(scene!==action)checked=fresh();
      stage='review';scene=action;address();
    }else if(action==='confirm' && stage==='review'){
      if(!snapshot().picks.length)return;
      stage='done';
    }else if(action==='continue' && stage==='done' && scene==='batch'){
      snapshot().picks.forEach(s=>discarded.add(s.id));
      scene='week';stage='review';address();
    }else{inspect(action,k);return;}
    render(k);
  });
  document.addEventListener('keydown',e=>{
    if(e.repeat && (e.key==='Enter'||e.key===' ')){e.preventDefault();return;}
    if(e.key==='Escape'&&!dialog.open&&stage==='review'){
      stage='work';checked=fresh();render(document.activeElement.closest('[data-case]')?.dataset.case||'A');
    }
  });
  $('#blind').onchange=()=>document.body.classList.toggle('blind',$('#blind').checked);
  if(new URLSearchParams(location.search).has('export'))document.body.classList.add('export');
  window.addEventListener('hashchange',start);
  window.addEventListener('resize',fit);
  start();
})();
