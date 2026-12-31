'use strict';
(()=>{
  const $=q=>document.querySelector(q);
  const board=$('#board'),dialog=$('dialog');
  const titles={A:'種籾に名札を付ける',B:'名のない年月を辿る',C:'二つの道で同じ一粒に会う',D:'あの秋の頁に書き込む'};
  const keys=Object.keys(titles);
  const scenes=['late','fresh','rename','intro','raw'];
  const records=new Map();
  let r,scene,view,source;
  const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const act=(key,label)=>`<button data-do="${key}">${label}</button>`;
  const tag=()=>r.named()?'改名する':'名前を付ける';
  const display=()=>r.edit.open?r.edit.draft.trim()||'未記入':r.current();
  const preview='<strong class="preview" dir="auto"></strong>';
  const date=h=>h.year+'年目　第'+h.week+'週';
  const where=()=>r.v+'　／　第'+r.g+'世代';
  const id=()=>`<span class="serial">No. ${r.id}</span>`;
  function label(){
    return `<div class="slip31">
      <div>${namingArt.specimen(.87)}<small>${where()}</small></div>
      <div><small>種籾名　／　${r.edit.open?'下書き':'現在'}</small>${preview}
      <span>${r.year}年目 ${r.origin}　　${id()}</span></div>
    </div>`;
  }
  function years(){
    const last=r.history.at(-1);
    const base=r.edit.open?last:r.history.at(-2)||last;
    const span=r.now-base.year;
    const n=Math.max(span,1);
    const marks=Array.from({length:n+1},(_,i)=>{
      const x=16+496*i/n;
      return `M${x} 24v-${i%5?8:16}`;
    }).join('');
    return `<div class="years31"><div class="duration">${span?`<b>${span}</b> 年${r.named()?'の隔たり':'、名前のないまま'}`:base.week===r.today?'同じ週の手帳':'この年の手帳'}</div>
      <svg viewBox="0 0 528 48" aria-hidden="true">
       <path d="M16 32H512${marks}" stroke="#aaa" fill="none"/>
       <circle cx="16" cy="32" r="6" fill="#222" stroke="white" stroke-width="2"/>
       <circle cx="512" cy="32" r="6" fill="white"/></svg>
      <div class="row"><div><small>${base.year}年目　${base===r.history[0]?r.origin:base.action}</small>
       <strong class="trim">${text(base.name)}</strong></div>
      <div><small>${r.now}年目　${r.edit.open?'下書き':'現在'}</small>${preview}</div></div></div>`;
  }
  function roads(){
    const routes=r.lineage?['基幹親から','提供親から']:['種籾の詳細','種籾の履歴'];
    return `<div class="roads31"><div class="arch31">${icon(r.lineage?'branch':'book',18)}${r.lineage?'今年の一作から遡る':'同じ記録を開く'}</div>
      <svg viewBox="0 0 564 264" aria-hidden="true" fill="none">
        <path d="M282 40C282 70 100 38 100 92V130C100 192 282 116 282 184" stroke="white" stroke-width="2"/>
        <path d="M282 40C282 70 464 38 464 92V130C464 192 282 116 282 184" stroke="#ccc" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="282" cy="40" r="4" fill="white"/><circle cx="282" cy="178" r="4" fill="white"/>
        <path d="M273 133l18 -20M273 145l18 -20" stroke="#888"/></svg>
      <div class="row">${routes.map((x,i)=>act(i?'right':'left',x+'　↗')).join('')}</div>
      <div class="join31">${preview}<small>${where()}　　${id()}</small></div></div>`;
  }
  function page(){
    return `<div class="page31">${window.inscription87?.landscape()??namingArt.autumn()}<div class="vertical31">${preview}</div>
       <small>${r.year}年目　${r.intro?'迎えた日':'収穫の秋'}</small></div>`;
  }
  function entry(k){
    return `<div class="entry31">
      <label for="name-${k}">${icon('pencil',18)}${r.named()?'新しい名前':'この一粒の名前'}<small class="push">下書き</small></label>
      <input type="text" id="name-${k}" value="${text(r.edit.draft)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="名前を入力" aria-describedby="hint-${k}">
      <small class="hint31" id="hint-${k}"></small>
      <div class="actions31">${act('cancel',r.named()?'今の名を残す':'今は付けない')}${act('save',icon('pencil',18)+(r.named()?'この名前に改める':'この名前を付ける'))}</div>
    </div>`;
  }
  function saved(first){
    const note=r.history.find(h=>h.late);
    return `<div class="saved31">
      ${note?`<div class="post31 ${first?'ink31':''}"><p>${r.year}年目、${r.origin}。<br>${note.year}年目、命名。</p>
        <span>後世の一筆</span></div>`:`<div class="post31"><p>${r.named()?date(r.history.at(-1))+'　'+r.history.at(-1).action:'名前は、いつでも付けられます。'}</p></div>`}
      <div class="actions31">${act('history','名前の履歴')}${act('edit',icon('pencil',18)+tag())}</div>
    </div>`;
  }
  function panel(k,first){
    if(r.raw)return `<section class="name31"><div class="instrument-name">HARVEST　 /　 87 · 33</div>
      <div class="raw31">${icon('grain',48)}<strong>山霞　／　収穫物</strong><p>まだ種籾を採っていません。</p>
      <a href="../f-harvest/index.html">収穫と採取の見本を開く　↗</a></div></section>`;
    return `<section class="name31"><div class="instrument-name">SEED　 /　 ${r.edit.open?'NAMING':'RECORD'}　＋　${r.id}</div>
      <div class="top31 row"><strong>${where()}</strong><small>在庫 ${r.units} 単位</small><span class="push">${r.now}年目　第${r.today}週</span></div>
      <div class="now31 row"><span>${r.named()?'現在の名':'自動表示名'}</span><b class="trim" title="${text(r.current())}">${text(r.current())}</b>
      ${act('history','名前の履歴　↗')}</div>
      <div class="scene31">${({A:label,B:years,C:roads,D:page})[k]()}</div>
      ${r.edit.open?entry(k):saved(first)}</section>`;
  }
  function book(k,body){
    if(r.raw)return body;
    return `<article class="notebook"><div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 種籾の詳細
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} ${r.now}年目　第${r.today}週</div>
      <div class="motif"><div class="sheet31"><small>${r.year}年目 ${r.origin}　／　第${r.g}世代</small>
      <strong class="trim">${text(r.current())}</strong><span>${r.v}　　${id()}</span>
      <div>＋　FIG. 03　 /　 SEED</div>${namingArt.specimen(1)}
      <p>種籾の秘めたる力　　★★☆☆☆</p></div></div>
      ${body}
      <aside><h2>${icon('book')} この一粒</h2><p>${r.year}年目　${r.origin}</p>
        ${act('detail',icon('seed')+'<span>種籾の詳細<small>現在の記録</small></span>')}
        ${act('history',icon('fold')+'<span>名前の履歴<small>同じ週の変更順</small></span>')}
        ${act('past',icon('compare')+'<span>手帳と照合<small>当時の呼び名</small></span>')}
        <div class="index-info">手元の在庫<b>${r.units} 単位</b></div>
        <div class="index-info">名前<b>${r.named()?'命名済み':'未命名'}</b></div>
      </aside>
      <div class="bottom">${r.lineage?act('left',icon('branch')+' 基幹親から')+act('right',icon('branch')+' 提供親から'):act('detail',icon('book')+' 種籾の詳細')}
      <span class="push">${r.edit.open?'下書き　／　未確定':'種籾の記録'}</span><button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function update(){
    const name=display(),value=r.edit.draft.trim(),n=Array.from(name).length;
    board.querySelectorAll('.preview').forEach(el=>{
      const blank=window.inscription87&&!r.named()&&!value;
      el.textContent=blank?'':name;el.title=blank?'':name;
      el.dataset.length=n>10?'long':n>5?'medium':n>3?'short':'brief';
    });
    board.querySelectorAll('input').forEach(x=>{if(x!==document.activeElement)x.value=r.edit.draft});
    const twin=r.sameName;
    const hint=!value?'空欄のまま戻ると、呼び名は変わりません。':
      value===r.current()?'現在と同じ呼び名です。':
      value===twin.name?`同名あり　／　${twin.v}・${twin.year}年産。別の一粒に同じ名を使えます。`:
      r.named()?'以前の名前と変更した週は、履歴に残ります。':
      r.units?'手元の全'+r.units+'単位に、同じ名前が付きます。':'在庫がなくても、この一粒に名前を付けられます。';
    board.querySelectorAll('.hint31').forEach(el=>el.textContent=hint);
    board.querySelectorAll('[data-do=save]').forEach(el=>el.disabled=!r.valid());
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(focus,first=false){
    const many=view.length>1&&!r.raw;
    board.className=many?view:'one';
    board.innerHTML=(many?keys:[view.length===1?view:'A']).map(k=>{
      const body=panel(k,first);
      const title=k==='C'&&!r.lineage?'二つの頁を結ぶ':k==='B'&&r.named()?'呼び名の年月を辿る':titles[k];
      return `<div data-case="${k}">${r.raw?'':`<button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${title}</strong>
      <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>`}${view==='grid'?body:book(k,body)}</div>`;
    }).join('');
    for(const [key,val] of Object.entries({view,scene})){
      document.querySelectorAll('nav [data-'+key+']').forEach(b=>{
        b.setAttribute('aria-pressed',b.dataset[key]===val);
        if(key==='view')b.disabled=!!r.raw;
      });
    }
    if(!r.raw)update();
    window.inscription87?.paint(board,r);
    history.replaceState(null,'','#'+view+'-'+scene);
    fit();
    const el=focus&&$(`[data-case="${source}"] ${focus}`);
    if(el){el.focus({preventScroll:true});if(el.select)el.select();el.scrollIntoView({block:'nearest'})}
  }
  function show(key){
    const title={left:r.lineage?'基幹親から遡る':'種籾の詳細',right:r.lineage?'提供親から遡る':'種籾の履歴',
      detail:'種籾の詳細',history:'名前の履歴',past:'当時の呼び名と今の名前'};
    $('#detail').textContent=title[key];
    const detail=`<h3>${text(r.current())}</h3><p>${where()}　／　${r.year}年目 ${r.origin}　／　${id()}</p>`;
    const past=`<p>当時の手帳　／　${r.year}年目　第${r.week}週</p><h3>${r.auto}</h3><hr><p>現在の呼び名</p>${detail}`;
    const history=`<div class="list31">${r.history.map(h=>`<p>${date(h)}　／　${h.order}筆目　${h.action}<b>${text(h.name)}</b></p>`).join('')}</div>`;
    const route=`<p>今年の一作　→　${key==='left'?'基幹親':'提供親'}の系譜　→　${r.year}年目</p>`;
    const twin=r.sameName;
    const other=r.current()===twin.name?`<hr><p>同じ名の別の一粒</p><h3>${twin.name}</h3><p>${twin.v}　／　第${twin.g}世代　／　${twin.year}年目 収穫　／　No. ${twin.id}</p>`:'';
    const path=key==='left'||key==='right';
    $('#content').innerHTML=(key==='past'?past:(path&&r.lineage?route:'')+detail+
      (key==='history'||(key==='right'&&!r.lineage)?history:'<p>手元の在庫　'+r.units+' 単位</p>'))+other+
      (r.edit.open?'<small>下書きはまだ反映されていません。</small>':'')+
      `<div class="row">${key==='past'?act('history','名前の履歴'):act('past','当時の手帳と照合')}${!r.edit.open?act('edit',tag()):''}</div>`;
    if(!dialog.open)dialog.showModal();
    dialog.querySelector('button').focus();
  }
  function choose(id,reset=false){
    scene=scenes.includes(id)?id:'late';
    if(reset||!records.has(scene)){
      const record=namingRecord(scene);
      if(window.inscription87)record.edit.draft='';
      records.set(scene,record);
    }
    r=records.get(scene);draw();
  }
  function load(){
    const [v,id]=location.hash.slice(1).split('-');
    if(window.inscription87){view='D';dialog.close();choose('late');return}
    view=['grid','full',...keys].includes(v)?v:'D';
    dialog.close();choose(id);
  }
  board.addEventListener('input',e=>{
    if(e.target.matches('input')){r.edit.draft=e.target.value;update()}
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const d=b.dataset;
    if(d.scene){choose(d.scene);return}
    if(b.id==='reset'){choose(scene,true);return}
    source=b.closest('[data-case]')?.dataset.case||source;
    if(d.view){view=d.view;draw(b.closest('#board')?'.caption':null);return}
    if(!d.do)return;
    if(d.do==='edit'){
      if(e.detail>1)return;
      dialog.close();r.begin();draw('input');return;
    }
    if(d.do==='cancel'){r.cancel();draw('[data-do=edit]');return}
    if(d.do==='save'){
      if(!r.save())return;
      draw('[data-do=edit]',r.history.at(-1).late);
      $('#notice').textContent=r.current()+' と記しました。';
      return;
    }
    b.focus({preventScroll:true});show(d.do);
  });
  board.addEventListener('keydown',e=>{
    if(e.isComposing||e.keyCode===229)return;
    if(e.key==='Escape'&&r.edit.open){
      e.preventDefault();source=e.target.closest('[data-case]').dataset.case;
      r.cancel();draw('[data-do=edit]');
    }
    if(e.repeat&&(e.key==='Enter'||(e.key===' '&&e.target.matches('button'))))e.preventDefault();
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  document.body.classList.toggle('export',new URLSearchParams(location.search).has('export'));
  window.addEventListener('resize',fit);window.addEventListener('hashchange',load);
  window.inscription87?.setup(()=>draw());
  load();
})();
