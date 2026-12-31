'use strict';
(()=>{
  const $=q=>document.querySelector(q);
  const board=$('#board'),dialog=$('dialog'),late=namingRecord('late');
  const titles={A:'一枚の系譜図',B:'年をめくる台帳',C:'二親を重ねて',D:'月の出る里'};
  const formats=['D','A','B','C'];
  Object.assign(icons,{
    archiveD:'M17 3a3 3 0 1 0 .01 0M2 19l7-11 5 7 3-4 5 8ZM2 22h20',
    archiveA:'M9 2h6v5H9zM12 7v5M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z',
    archiveB:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18',
    archiveC:'M5 3a3 3 0 1 0 .01 0M19 3a3 3 0 1 0 .01 0M12 15a3 3 0 1 0 .01 0M5 9l5 7M19 9l-5 7'
  });
  function switcher(){
    if(view.length!==1)return '';
    return `<div class="formats" role="group" aria-label="系譜の見方">${formats.map(k=>
      `<button data-view="${k}" title="${titles[k]}" aria-label="${titles[k]}" aria-pressed="${view===k}">${icon('archive'+k)}</button>`
    ).join('')}</div>`;
  }
  const scopes=['全記録','基幹親から','提供親から','両親に共通'];
  // 12年目は第31回の命名直前。両端を結ぶ途中の記録は試作専用の抜粋。
  // from は紙面で直前に載る記録。87年目の二親以外は直接の親とは限らない。
  const records=[
    {year:3,v:'笹舟',id:'0003-01',intro:true,g:1,units:0,from:[]},
    {...late,stars:2,from:[]},
    {year:36,v:'月白',id:'0036-21',name:'初香',g:21,units:0,from:[12]},
    {year:51,v:'月白',id:'0051-32',name:'小夜',g:32,units:0,from:[12]},
    {year:64,v:'山霞',id:'0064-09',name:'初香',g:9,units:0,from:[3]},
    {year:85,v:'月白',id:'0085-55',name:'夕凪',g:55,units:0,from:[51]},
    {year:86,v:'山霞',id:'0086-56',name:'朝霧',g:56,units:1,from:[64,36]},
    {year:87,v:'山霞',id:'0087-57',g:57,raw:true,from:[86,85]}
  ];
  // 年はこの抜粋でのみ一意。選択と経路の照合には管理番号を使う。
  const byYear=y=>records.find(r=>r.year===y);
  const edges=records.flatMap(r=>r.from.map(y=>[y,r.year]));
  function ancestors(r,ids=new Set()){
    if(!ids.has(r.id)){
      ids.add(r.id);
      r.from.forEach(y=>ancestors(byYear(y),ids));
    }
    return ids;
  }
  const [main,other]=byYear(87).from.map(y=>ancestors(byYear(y)));
  for(const r of records){
    r.short=r.name||r.v;
    r.title=r.name||r.v+'・第'+r.year+(r.intro?'年導入':'年産');
    r.kind=r.intro?'導入種籾':r.raw?'収穫物':'種籾';
    r.scope=[true,main.has(r.id),other.has(r.id),main.has(r.id)&&other.has(r.id)];
    r.branch=r.scope[3]?'両方':r.scope[1]?'基幹親':r.scope[2]?'提供親':'今年';
  }
  const empty=()=>({q:'',variety:'',condition:'',year:'',scope:0});
  let view,scene,filter,chosen,found,source,back=[];
  function search(f){
    const q=f.q.trim().normalize('NFKC');
    return records.filter(r=>r.scope[f.scope]&&(!f.year||r.year===Number(f.year))&&
      (!f.variety||r.v===f.variety)&&[r.title,r.id,r.v].some(t=>t.includes(q))&&
      (!f.condition||({zero:r.units===0,unnamed:!r.raw&&!r.name,raw:r.raw,stock:r.units>0})[f.condition]));
  }
  function select(r){
    if(r!==chosen){back.push({chosen,filter});chosen=r}
  }
  function reset(s){
    scene=['start','late','twins'].includes(s)?s:'late';
    filter=empty();
    if(scene==='twins')filter.q='初香';
    found=search(filter);chosen=byYear({late:12,start:87,twins:36}[scene]);back=[];
    draw();
  }
  function apply(f){
    filter=f;found=search(f);
    if(found.length&&!found.includes(chosen))chosen=found[0];
    back=[];
  }
  const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const stock=r=>r.raw?'未採取':'在庫 '+r.units+' 単位';
  const origin=r=>r.year+'年目'+(r.week?' 第'+r.week+'週':'')+(r.intro?' 導入':' 収穫');
  const details=r=>r.kind+'　／　'+r.v+'　第'+r.g+'世代　／　'+stock(r);
  function item(r,pos,html){
    const available=found.includes(r);
    return `<button data-id="${r.id}" style="${pos}" aria-label="${r.title}　${origin(r)}　${r.v}" title="${r.title}　${origin(r)}　${r.v}　${r.id}"
      aria-pressed="${available&&chosen===r}" ${available?'':'disabled'}>${html}</button>`;
  }
  const btn=(key,t,on='')=>`<button data-act="${key}" ${on}>${t}</button>`;
  function panel(k){
    const active=(a,b)=>found.length&&(ancestors(chosen).has(byYear(b).id)||ancestors(byYear(a)).has(chosen.id));
    const many=found.length>1;
    const crumb=[filter.q,filter.variety,filter.year&&filter.year+'年目',
      {zero:'在庫なし',unnamed:'未命名',raw:'未採取',stock:'在庫あり'}[filter.condition]].filter(Boolean).join('・');
    return `<section class="archive">
      <div class="instrument-name">LINEAGE　 /　 87 YEARS${switcher()}</div>
      <div class="head row"><h2>系譜を辿る</h2><span>87年目　秋</span>
        ${btn('search',icon('search41',17)+'<span>'+esc(crumb||'過去の一作を探す')+'</span>　'+found.length+'件')}</div>
      <div class="paths">${scopes.map((name,i)=>`<button data-scope="${i}" aria-pressed="${filter.scope===i}">${name}</button>`).join('')}</div>
      <div class="scene ${k}">${archiveViews[k]({records,edges,item,active,chosen})}</div>
      ${found.length?`<div class="result row"><div><small>${origin(chosen)}　 /　 No. ${chosen.id}</small>
        <h3>${chosen.title}${chosen.id===late.id?'<em>75年前　／　未命名</em>':''}</h3><span>${details(chosen)}</span></div>
        <div class="stepper row">${btn('prev',icon('left'),'aria-label="前の一作" '+(many?'':'disabled'))}
        <span>${found.indexOf(chosen)+1} / ${found.length}</span>${btn('next',icon('right'),'aria-label="次の一作" '+(many?'':'disabled'))}</div></div>
        <div class="actions row">${btn('back',icon('left',16)+'戻る',back.length?'':'disabled')}
        ${btn('clear','条件を消す',filter.scope||crumb?'':'disabled')}
        ${btn('detail','この一作を開く'+icon('right'))}</div>`:
        `<div class="none41"><b>この条件に合う記録はありません</b>${btn('clear','条件をすべて消す')}</div>`}
      </section>`;
  }
  function book(k){
    const r=chosen;
    const link=(key,ic,txt,sub)=>btn(key,icon(ic)+'<span>'+txt+'<small>'+sub+'</small></span>');
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 系譜
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 87年目　第33週</div>
      <div class="motif">${found.length?`<div class="sample"><small>${origin(r)}　／　第${r.g}世代</small>
      <strong>${r.title}</strong><span>${r.v}　　No. ${r.id}</span>
      <div>＋　FIG. 03　 /　 ${r.raw?'HARVEST':'SEED'}</div>${namingArt.specimen(1)}
      <p>${r.stars?'種籾の秘めたる力　　★★☆☆☆':r.kind+'　／　'+stock(r)}</p></div>`:'<div class="empty-sample">選択中の一作はありません</div>'}</div>
      ${panel(k)}
      <aside><h2>${icon('book')} 系譜の索引</h2><p>今年の山霞から遡る</p>
        ${link('search','search41','一作を探す','名前・年・品種・在庫')}
        ${link('main','branch','基幹親から','朝霧　／　山霞')}
        ${link('other','branch','提供親から','夕凪　／　月白')}
        <div class="index-info">抜粋した記録<b>8 件</b></div>
        <div class="index-info">該当する記録<b>${found.length} 件</b></div>
      </aside>
      <div class="bottom">${btn('today',icon('calendar')+' 今年の一作へ')}<span class="push">途中の代を省略した見本</span>
        <button data-act="search" class="seed-switch">一粒を選ぶ　⌃</button><button data-act="views" data-menu>パネルを選ぶ　⌃</button></div>
      </article>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(focus){
    board.className=view.length===1?'one':view;
    board.innerHTML=(view.length===1?[view]:Object.keys(titles)).map(k=>
      `<div data-case="${k}"><button class="caption" data-view="${view.length===1?'grid':k}"><b>${k}</b>
       <strong>${titles[k]}</strong><span class="push">${view.length===1?'四案へ　↖':'全景で開く　↗'}</span></button>
       ${view==='grid'?panel(k):book(k)}</div>`).join('');
    document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.scene===scene));
    history.replaceState(null,'','#'+view+'-'+scene);
    window.villageSeason?.paint(board);
    fit();
    if(focus){
      const section=$('[data-case="'+source+'"]')||board;
      const target=section.querySelector(focus+':not(:disabled)')||section.querySelector('[data-act=search]');
      target.focus({preventScroll:true});
    }
    $('#notice').textContent=found.length+'件　'+(found.length?chosen.title+' '+chosen.id:'');
  }
  icons.search41='M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L22 22';
  function show(title,content){
    $('#title').textContent=title;
    $('#content').innerHTML=content;
    if(!dialog.open)dialog.showModal();
  }
  function lookup(){
    const options=(v,items)=>Object.entries(items).map(([id,t])=>`<option value="${id}" ${id===String(v)?'selected':''}>${t}</option>`).join('');
    show('過去の一作を探す',`<form id="lookup">
      <label>名前・品種・管理番号<input name="q" value="${esc(filter.q)}" placeholder="例　初香、月白、0012" maxlength="32"></label>
      <div class="fields">
      <label>収穫年・導入年<input name="year" type="number" min="1" max="87" value="${filter.year}" placeholder="1 〜 87"></label>
      <label>所属品種<select name="variety">${options(filter.variety,{'':'すべて',月白:'月白',笹舟:'笹舟',山霞:'山霞'})}</select></label>
      <label>手掛かり<select name="condition">${options(filter.condition,{'':'指定なし',zero:'在庫なし',stock:'在庫あり',unnamed:'未命名の種籾',raw:'未採取の収穫物'})}</select></label>
      <label>今年の二親<select name="scope">${options(filter.scope,scopes)}</select></label></div>
      <div class="matches" aria-live="polite"></div>
      <div class="row">${btn('clearForm','条件を消す','type="button"')}<button class="primary">この条件で見る</button></div>
      </form>`);
    const form=$('#lookup');
    const fields=()=>({...Object.fromEntries(new FormData(form)),scope:Number(form.elements.scope.value)});
    const preview=()=>{
      const hits=search(fields());
      const submit=form.querySelector('button.primary');
      submit.disabled=!hits.length;
      submit.textContent=hits.length?'該当する'+hits.length+'件を見る':'該当なし';
      $('.matches').innerHTML=`<small>${hits.length} 件　／　年の古い順</small>`+hits.map(r=>
        `<button type="button" data-hit="${r.id}"><b>${r.title}</b><span>${r.v}　${r.year}年　${r.id}</span></button>`).join('');
    };
    form.oninput=preview;
    form.querySelector('[data-act=clearForm]').onclick=()=>{
      for(const el of form.querySelectorAll('input,select'))el.value=el.name==='scope'?'0':'';
      preview();form.elements.q.focus();
    };
    function finish(id){
      if(!form.reportValidity()||form.querySelector('button.primary').disabled)return;
      apply(fields());
      if(id)chosen=found.find(r=>r.id===id);
      dialog.close();draw('[data-act=search]');
    }
    form.onsubmit=e=>{e.preventDefault();finish()};
    form.onclick=e=>{const b=e.target.closest('[data-hit]');if(b)finish(b.dataset.hit)};
    preview();form.elements.q.focus();form.elements.q.select();
  }
  function detail(){
    const r=chosen;
    const relations=edges.filter(e=>e.includes(r.year)).map(([a,b])=>{
      const t=byYear(r.year===a?b:a);
      return `<button data-jump="${t.id}">${t.year<r.year?'← 祖先':'子孫 →'}　${t.title}　${t.v}　${t.year}年</button>`;
    }).join('');
    show('当時の手帳',`<p>${origin(r)}　／　No. ${r.id}</p><h3>${r.title}</h3>
      <p>${details(r)}</p>${r.stars?'<p>種籾の秘めたる力　★★☆☆☆　／　未命名</p>':''}
      <hr><b>今年の山霞から　／　${r.branch}</b><p>前後の記録を抜粋。移動すると全記録に戻ります。［戻る］で元の条件を復元できます。</p>
      <div class="links">${relations}</div>
      ${r.id===late.id?'<a class="primary" target="_blank" rel="noopener" href="'+(window.villageSeason?.namingURL||'../f-naming/index.html#D-late')+'">この一粒に名前を付ける　↗</a>':''}`);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||!b.isConnected)return;
    const d=b.dataset,a=d.act;
    if(b.hasAttribute('data-close')){dialog.close();return}
    if(dialog.open&&!d.jump&&!d.view)return;
    if(dialog.open)dialog.close();
    source=b.closest('[data-case]')?.dataset.case||source;
    if(d.view){
      view=d.view;source=view.length===1?view:source;
      if(b.closest('.formats')){
        draw(`.formats [data-view="${view}"]`);return;
      }
      draw(b.closest('nav')?null:'.caption');
      if(!b.closest('nav'))document.activeElement.scrollIntoView({block:'nearest'});
      return;
    }
    if(d.scene||b.id==='reset'){reset(d.scene||scene);return}
    if(d.id)select(found.find(r=>r.id===d.id));
    else if(d.jump||a==='today'){
      back.push({chosen,filter});filter=empty();found=search(filter);
      chosen=d.jump?records.find(r=>r.id===d.jump):byYear(87);
    }else if(d.scope!==undefined||a==='main'||a==='other')apply({...filter,scope:Number(d.scope??(a==='main'?1:2))});
    else if(a==='clear')apply(empty());
    else if(a==='prev'||a==='next')select(found[(found.indexOf(chosen)+(a==='prev'?-1:1)+found.length)%found.length]);
    else if(a==='back'){
      ({chosen,filter}=back.pop());found=search(filter);
    }
    else if(a==='search')return lookup();
    else if(a==='detail')return detail();
    else if(a==='views')return show('パネルを選ぶ',`<div class="links">${formats.map(k=>`<button data-view="${k}">${k}　${titles[k]}${view===k?'　✓':''}</button>`).join('')}</div>`);
    else return;
    draw(d.id?'[data-id="'+d.id+'"]':d.scope!==undefined?'[data-scope="'+d.scope+'"]':'[data-act="'+(a||'detail')+'"]');
  });
  function load(){
    const [v,s]=location.hash.slice(1).split('-');
    view=['grid','full',...formats].includes(v)?v:'D';reset(s);
  }
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  if(new URLSearchParams(location.search).has('export'))document.body.classList.add('export');
  window.villageSeason?.setup(()=>draw());
  window.addEventListener('hashchange',load);window.addEventListener('resize',fit);load();
})();
