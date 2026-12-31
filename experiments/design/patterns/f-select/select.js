'use strict';
(()=>{
  const $=q=>document.querySelector(q);
  const board=$('#board'),dialog=$('dialog');
  const seasons=typeof meal84==="undefined"?null:meal84;
  const covers=!!seasons||new URLSearchParams(location.search).has('covers');
  let sheet='cover';
  const names=covers?harvestCovers.titles:{A:'収穫履歴と数表',B:'年表と六つの輪郭',C:'一作ずつ重ねて読む',D:'甘みの内訳から選ぶ'};
  const keys=Object.keys(names);
  // クエリなしでは比較当時の四案を残す。初回の二つの位置は将来も固定する。
  const release=!covers&&new URLSearchParams(location.search).get('release');
  const formats=release==='first'?['C','D']:release==='all'?keys:null;
  const defaultView=covers?'D':formats?'C':'grid';
  const glyphs={
    C:'M2 6h5m4 0h11M2 12h12m4 0h4M2 18h8m4 0h8M7 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    D:'M3 5h7M6.5 1.5v7M14 5h7M3 13h7m4 0h7M3 18h5m6 0h7',
    A:'M3 4h18v16H3zM3 9h18M3 15h18M10 4v16M16 4v16',
    B:'M12 2l9 5v10l-9 5-9-5V7zM12 6l5 3 2 7-7 2-6-3 2-5z'
  };
  function picker(){
    if(!formats)return '';
    return '<div class="formats" role="group" aria-label="収穫物の比較形式">'+formats.map(k=>
      `<button data-format="${k}" aria-label="${names[k]}" title="${names[k]}" aria-pressed="${view===k}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>
      </button>`).join('')+'</div>';
  }
  document.body.classList.toggle('adopted',!!formats);
  if(!seasons)$(covers?'a[href="?covers"]':formats?`a[href="?release=${release}"]`:'a[href="index.html"]').setAttribute('aria-current','page');
  if(covers&&!seasons){
    $('.title span').textContent='稲星霜　 /　 MAC　38';
    $('h1').textContent='同じ膳に、ふたつの秋';
    $('#question').textContent='●が採取元。○の茶碗で比較相手を替えられます。右上のアイコンで朝・膳・試食帖・標本室へ。二作はそのまま。場面を替えると採取前に戻ります。';
  }
  if(formats){
    $('#comparison').remove();
    $('#question').textContent='計測面の右上で表示を切り替えます。●起点と○相手はそのまま。場面を替えると採取前に戻ります。';
  }
  let study,s,start,view,source;
  const button=(id,content,disabled=false)=>`<button data-do="${id}" ${disabled?'disabled':''}>${content}</button>`;
  const title=r=>r.year+'年目　'+r.name;
  const gen=r=>'第'+r.gen+'世代';
  const all=()=>study.rows.filter(r=>r!==s.origin);
  const selected=r=>r===s.other?'○ ':'';
  const candidate=(r,content)=>`<button data-year="${r.year}" aria-label="${title(r)}と比べる" aria-pressed="${r===s.other}">${content}</button>`;
  const read=(r,i)=>r?study.num(r.values[i]):'―';
  function changeStart(id){
    start=['pair','past','expired','last'].includes(id)?id:'pair';
    sheet='cover';study=selectionStudy(start);s=study.s;
  }
  function load(){
    const [v,id]=location.hash.slice(1).split('-');
    const views=formats||['grid','full',...keys];
    view=views.includes(v)?v:defaultView;
    dialog.close();changeStart(id);draw();
  }
  function head(){
    const ref=(r,role,mark)=>r?
      `<div><small>${mark} ${role}　／　${gen(r)}　収穫時</small><b>${title(r)}</b></div>`:
      '<div><small>○ 比較相手</small><b>選択なし</b></div>';
    return `<div class="instrument-name">HARVEST　 /　 食味　＋　選抜${covers?harvestCovers.tabs(sheet,view):picker()}</div>
      <div class="fixed29">${ref(s.origin,'起点','●')}${button('swap',icon('compare',18)+' 入れ替える',!s.other)}${ref(s.other,'相手','○')}</div>
      <div class="tools29">${button('search',icon('book',18)+' 比較相手を探す')}
        ${button('clear','比較をやめる',!s.other)}<small>${covers&&sheet==='cover'?'● 採取元　／　○ 比較相手':'差は ● − ○'}</small></div>`;
  }
  function table(compact=false){
    return `<div class="numbers29 ${compact?'compact':''}">
      <div><span>食味</span><span>● 起点</span><span>○ 相手</span><span>差</span></div>
      ${study.labels.map((label,i)=>`<div><span>${label}</span><b>${read(s.origin,i)}</b><span>${read(s.other,i)}</span><span>${study.diff(i)}</span></div>`).join('')}
    </div>`;
  }
  function ledger(){
    return `<div class="ledger29"><div class="history29"><small>相手を選ぶ　／　新しい順</small>
      ${all().map(r=>candidate(r,`<b>${selected(r)}${title(r)}</b><small>第${r.week}週　${study.status(r)}</small>`)).join('')}
      </div>${table()}</div>`;
  }
  function radar(){
    function point(i,r){
      const a=i*Math.PI/3;
      return [133+r*Math.sin(a),144-r*Math.cos(a)];
    }
    const pts=f=>study.labels.map((_,i)=>point(i,f(i)).join(',')).join(' ');
    const poly=(r,ref)=>r?`<polygon points="${pts(i=>r.values[i])}" stroke="white" stroke-width="2"
      fill="white" fill-opacity="${ref?0:.09}" stroke-dasharray="${ref?'5 4':'none'}"/>
      ${r.values.map((v,i)=>{
        const [x,y]=point(i,v);
        return `<circle cx="${x}" cy="${y}" r="${ref?6:3}" fill="${ref?'none':'white'}" stroke="white" stroke-width="1.5"/>`;
      }).join('')}`:'';
    return `<svg viewBox="0 0 266 284" aria-hidden="true"><g fill="none" stroke="#666">
      ${[25,50,75,100].map(n=>`<polygon points="${pts(()=>n)}"/>`).join('')}
      ${study.labels.map((_,i)=>`<path d="M133 144L${point(i,100).join(' ')}"/>`).join('')}</g>
      ${poly(s.origin,false)}${poly(s.other,true)}
      ${study.labels.map((label,i)=>{
        let [x,y]=point(i,123);
        if(i===5){label='ほぐれ';x=27}
        return `<text x="${x}" y="${y+4}" text-anchor="middle" font-size="13" fill="#eee">${label}</text>`;
      }).join('')}</svg>`;
  }
  function timeline(){
    return `<div class="timeline29">${study.rows.slice().reverse().map(r=>r===s.origin?
      `<div>● ${r.year}年目<b>${r.name}</b></div>`:candidate(r,`${selected(r)}${r.year}年目<b>${r.name}</b>`)).join('')}</div>
      <div class="radar29">${radar()}${table(true)}</div>`;
  }
  function turn(){
    const pos=all().indexOf(s.other);
    return `<div class="turn29">${button('older','← 古い一作',pos===all().length-1)}
      <div>${s.other?'○ '+title(s.other)+'　／　'+study.status(s.other):'比較相手を選ぶ'}</div>
      ${button('newer','新しい一作 →',pos<=0)}</div>
      <div class="dumb29"><div><span>食味</span><span>● 起点</span><small><span>0</span><span>50</span><span>100</span></small><span>○ 相手</span><span>差</span></div>
      ${study.labels.map((label,i)=>{
        const a=s.origin.values[i],b=s.other?.values[i];
        return `<div><span>${label}</span><b>${read(s.origin,i)}</b>
          <div class="axis29"><i style="left:${a}%"></i>${s.other?`<em style="left:${b}%"></em>`:''}</div>
          <span>${read(s.other,i)}</span><span>${study.diff(i)}</span></div>`;
      }).join('')}</div>`;
  }
  function shortcuts(){
    const favorite=study.find(8);
    return [['前回の収穫',study.rows[1]],['基幹親',study.find(s.origin.parent)],['過日の一膳',favorite]]
      .map(([title,r])=>r&&r!==s.origin?candidate(r,`<small>${title}</small><b>${selected(r)}${r.year}年目　${r.name}</b>`):
        `<span><small>${title}</small>${r?'起点と同じ':'見本に記録なし'}</span>`).join('');
  }
  function factor(r,mark){
    return `<div><small>${mark} ${r?title(r):'比較相手なし'}</small>
      <strong>${read(r,0)}</strong>
      <p>${r?r.factor:'比較相手を選んでください。'}</p></div>`;
  }
  function story(){
    return `<div class="quick29">${shortcuts()}</div>
      <div class="trait29"><b>甘み</b><span>公開因子　／　収穫時</span><strong>差　${study.diff(0)}</strong></div>
      <div class="story29">${factor(s.origin,'●')}${factor(s.other,'○')}</div>
      <div class="row more29"><span>香り　${study.diff(2)}　　 粘り　${study.diff(3)}</span>${button('six','食味六項目　↗')}</div>`;
  }
  function footer(){
    const r=s.origin,can=study.available(r);
    const flag=s.saved&&r.year===study.now?s.saved+'単位を採取済み':study.status(r);
    return `<div class="foot29"><div class="row"><b>● ${title(r)}</b><span>${flag}</span><small class="push">${study.why(r)}</small></div>
      <div class="row">${button('memo','甘みの内訳')}${can?button('pick',icon('seed')+' 採る単位数を選ぶ'):r.year!==study.now?button('backNow','今年を起点に戻す'):button('receipt','採取の記録を見る')}</div></div>`;
  }
  function picking(){
    const r=s.origin,n=s.quantity,rest=r.limit-n;
    return `<div class="pick29">
      <div class="instrument-name">SEED　 /　 採取確認</div>
      <div class="pickTitle"><small>● 採取元　／　${gen(r)}　収穫時</small><strong>${title(r)}</strong><b>仮選択</b></div>
      <div class="facts29"><div>収量<b>${r.yieldCount}</b></div><div>採取上限<b>${r.limit} 単位</b></div><div>採取・使用期限<b>${r.deadline}</b></div></div>
      <div class="amount29">${button('less','−',n===1)}<strong>${n}</strong> 単位 ${button('more','＋',n===r.limit)}${button('max','最大',n===r.limit)}</div>
      <div class="slots29">${Array.from({length:r.limit},(_,i)=>i<n?
        `<div>${icon('seed',28)}採る</div>`:'<div class="omit">―<br>見送る</div>').join('')}</div>
      <p>${rest?'残り'+rest+'単位は、後から採れません。':'すべて採ります。追加の採取はできません。'}<br>今回採る種籾は、すべて同じ因子を持ちます。</p>
      <div class="confirm29">${button('hold','もう少し考える<small>未採取で戻る</small>')}
        ${button('save',n+'単位を採取する<small>残り'+rest+'単位は見送り</small>')}
        <span>採取元<b>${r.name}・${gen(r)}</b></span></div>
    </div>`;
  }
  function panel(k){
    const draw={A:ledger,B:timeline,C:turn,D:story};
    if(s.quantity)return `<section class="select29">${picking()}</section>`;
    const face=covers&&sheet==='cover';
    const format=covers?(sheet==='taste'?'C':'D'):k;
    const body=face?harvestCovers.render(k,study,seasons?.illustration):'<div class="body29">'+draw[format]()+'</div>';
    return `<section class="select29">${head()}${body}${footer()}</section>`;
  }
  function book(k){
    const r=s.origin;
    const mark=s.quantity||study.status(r)==='採取済み';
    const side=(id,ic,label,note)=>button(id,icon(ic)+`<span>${label}<small>${note}</small></span>`,!!s.quantity);
    return `<article class="notebook"><div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 収穫履歴
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} ${study.now}年目　第${study.rows[0].week}週</div>
      <div class="motif"><div class="bookline"><div>${r.year}年目 第${r.week}週　／　${gen(r)}
        <strong>${r.name}</strong><p>${r.note}</p></div></div>
        <svg viewBox="0 0 464 668" class="plate" role="img" aria-label="${r.name}の稲穂の見本">
        <rect x="24" y="24" width="416" height="644" fill="url(#dots)"/>
        <path d="M24 30h16m-8 -8v16M424 30h16m-8 -8v16" stroke="#777"/>
        <text x="52" y="36" font-size="13" letter-spacing="2" fill="#626262" style="font-family:var(--mono)">FIG. ${String(r.year).padStart(2,'0')}　 /　 HARVEST</text>${earDrawing}</svg>
        <svg class="circle" viewBox="0 0 84 84" aria-hidden="true"><g transform="translate(42 42)">${seed(.23)}</g>
        ${mark?`<path d="M12 61C-15 16 56 -19 75 25C99 78 10 101 7 47Q6 36 11 29" fill="none" stroke="${s.quantity?'#999':'#222'}" stroke-width="2" ${s.quantity?'stroke-dasharray="176 120"':''}/>`:''}</svg>
      </div>
      ${panel(k)}
      <aside><h2>${icon('grain')} この一作</h2><p>${title(r)}</p>
        ${side('search','book','比較相手を探す','収穫履歴から')}
        ${side('six','compare','食味六項目','収穫時の実績')}
        ${side('memo','seed','甘みの内訳','公開因子を見る')}
        <div class="index-info">収量<b>${r.yieldCount}</b></div>
        <div class="index-info">種籾<b>${s.quantity?'仮選択':study.status(r)}</b></div>
      </aside>
      <div class="bottom">${button('receipt',icon('book')+' 採取の記録',!!s.quantity)}
        <span class="push">● ${title(r)}　／　${gen(r)}</span>
        <button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function fit(){
    const factor=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+factor+')';
    $('#viewport').style.width=board.offsetWidth*factor+'px';
    $('#viewport').style.height=board.offsetHeight*factor+'px';
  }
  function draw(focus){
    const many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?keys:[view]).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${names[k]}</strong>
        <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const [key,val] of Object.entries({view,start})){
      document.querySelectorAll('nav [data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===val));
    }
    history.replaceState(null,'','#'+view+'-'+start);
    seasons?.paint(board);
    fit();
    if(focus)$(`[data-case="${source}"] ${focus}`)?.focus({preventScroll:true});
    $('#live').textContent=s.quantity?'仮選択 '+s.quantity+'単位':'起点 '+title(s.origin)+' '+study.status(s.origin)+(s.other?'、比較相手 '+title(s.other):'');
  }
  function results(){
    const hits=study.matches();
    $('#count29').textContent='収穫履歴　'+hits.length+' 件';
    const index=s.sort==='new'||s.sort==='old'?2:Number(s.sort.split('-')[0]);
    $('#results29').innerHTML=hits.map(r=>candidate(r,`<span><b>${selected(r)}${title(r)}</b><small>第${r.week}週　／　${gen(r)}</small></span>
       <span>${study.labels[index]}　${read(r,index)}</span><span>${study.status(r)}</span><b>比べる →</b>`)).join('')||'<p>該当する収穫はありません。現在の比較はそのままです。</p>';
    $('#results29').scrollTop=s.scroll;
  }
  function show(id){
    const r=s.origin;
    const content=$('#detail29');
    if(id==='search'){
      $('#title29').textContent='比較相手を探す';
      content.innerHTML=`<p>● ${title(r)} と比べる　／　収穫時の記録</p>
        <div class="quick29">${shortcuts()}</div>
        <div class="filter29"><input type="search" id="query29" aria-label="収穫を検索" placeholder="品種・年・世代・採取状態">
          <select id="sort29" aria-label="並び順"><option value="new">収穫の新しい順</option><option value="old">収穫の古い順</option>
          ${study.labels.map((t,i)=>`<option value="${i}-desc">${t}の高い順</option><option value="${i}-asc">${t}の低い順</option>`).join('')}</select></div>
        <div id="count29"></div><div id="results29"></div>`;
      $('#query29').value=s.filter;$('#sort29').value=s.sort;
      $('#query29').oninput=e=>{s.filter=e.target.value;s.scroll=0;results()};
      $('#sort29').onchange=e=>{s.sort=e.target.value;s.scroll=0;results()};
      $('#results29').onscroll=e=>{s.scroll=e.target.scrollTop};
      dialog.showModal();results();$('#query29').focus();return;
    }
    const header='● '+title(r)+(s.other?'　／　○ '+title(s.other):'');
    const [label,body]={
      memo:['甘みの内訳',`<div class="story29">${factor(r,'●')}${factor(s.other,'○')}</div>
        <p>収穫時の公開因子です。種籾への継承は採取時に決まります。</p>`],
      six:['食味六項目',`<p>${header}　／　収穫時</p>${table()}`],
      receipt:['● '+title(r),`<p>${gen(r)}　／　収穫　第${r.week}週</p>
        <p>採取期限　${r.deadline}</p><p>${study.status(r)}　／　${study.why(r)}</p>
        ${r.year===study.now&&s.saved?`<p>${s.saved}単位を採取しました。見本の記録は場面を替えると消えます。</p>`:''}`]
    }[id];
    $('#title29').textContent=label;content.innerHTML=body;
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const d=b.dataset,a=d.do;
    const inside=dialog.contains(b);
    if(!inside)source=b.closest('[data-case]')?.dataset.case;
    if(b.id==='close'){dialog.close();return}
    if(d.cover){
      sheet='cover';
      source=view=d.cover;
      draw(`[data-cover="${view}"]`);return;
    }
    if(d.sheet){
      sheet=d.sheet;draw(`[data-sheet="${sheet}"]`);return;
    }
    if(d.format){
      view=d.format;
      source=view;
      draw(`[data-format="${view}"]`);
      return;
    }
    if(d.view){
      view=d.view;draw(source?'.caption':null);
      if(source)document.activeElement.scrollIntoView({block:'nearest'});
      return;
    }
    if(b.id==='reset'||d.start){
      if(!d.start)view=defaultView;
      changeStart(d.start);draw();return;
    }
    if(d.year){
      if(inside){s.scroll=$('#results29').scrollTop;dialog.close()}
      study.choose(Number(d.year));
      draw(inside?'[data-do="search"]':`[data-year="${d.year}"]`);return;
    }
    if(['memo','six','receipt','search'].includes(a)){
      b.focus({preventScroll:true});show(a);return;
    }
    let next=a;
    switch(a){
      case 'swap':study.swap();break;
      case 'clear':s.other=null;next='search';break;
      case 'older':
      case 'newer':{
        const others=all(),i=others.indexOf(s.other);
        const j=i<0?0:i+(a==='older'?1:-1);
        if(others[j])study.choose(others[j].year);
        if(j===0)next='older';
        if(j===others.length-1)next='newer';
        break;
      }
      case 'backNow':s.other=s.origin;s.origin=study.rows[0];next='search';break;
      case 'pick':if(!study.available(s.origin))return;s.quantity=1;next='hold';break;
      case 'hold':s.quantity=0;next='pick';break;
      case 'more':s.quantity=Math.min(s.quantity+1,s.origin.limit);if(s.quantity===s.origin.limit)next='less';break;
      case 'less':s.quantity=Math.max(1,s.quantity-1);if(s.quantity===1)next='more';break;
      case 'max':s.quantity=s.origin.limit;next='less';break;
      case 'save':if(!study.take())return;next='receipt';break;
      default:return;
    }
    draw(`[data-do="${next}"]`);
  });
  document.addEventListener('keydown',e=>{
    if(dialog.open)return;
    if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault();
    if(s.quantity&&e.key==='Escape'){
      e.preventDefault();s.quantity=0;
      source=document.activeElement.closest('[data-case]')?.dataset.case||source;
      draw('[data-do="pick"]');
    }
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  document.body.classList.toggle('export',new URLSearchParams(location.search).has('export'));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',load);
  seasons?.setup(()=>draw());
  load();
})();
