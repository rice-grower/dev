'use strict';
(()=>{
  const $=s=>document.querySelector(s),board=$('#board'),modal=$('dialog');
  const seasonal=window.books91;
  const titles={A:'一作一行',B:'春の和綴じ',C:'望みと実り',D:'春を綴じる'};
  // 比較表はA〜D、手帳の切り替えは表紙から。
  const views=Object.keys(titles),formats=['D','A','B','C'];
  const symbols={D:'grain',A:'fold',B:'book',C:'compare'};
  const labels=taste.map(r=>r[0]),blank=()=>Array(6).fill(null);
  const goals=(values=[],source=null)=>({values:blank().map((_,i)=>values[i]??null),source});
  const past=[
    {year:20,week:13,name:'山霞〈自殖〉',parents:'自殖親　山霞',harvest:33,...goals([75,,65]),actual:[79.5,75,62,79.2,50,55]},
    {year:21,week:13,name:'山霞 × 風待',parents:'基幹親　山霞　／　提供親　風待',harvest:33,...goals(),actual:[74,73,88,68,55,60]},
    {year:22,week:9,name:'月白〈自殖〉',parents:'自殖親　月白',harvest:26,...goals([,,90]),actual:[86,75,90,88,38,42]}
  ];
  const stamps=['23年目　第9週','23年目　第13週','23年目　第13週','24年目　第9週','24年目　第9週','23年目　第13週'];
  const stages=['二親を検討中','片親待機中','成立・作付待ち','作付の機会','作付済み','未作付で終了'];
  const hint=['月白を基幹親にして待つ','月白は使用済み。山霞を迎えられます','作付期限　24年目 第12週末','作付期限　今季の第12週末','24年目の目標は作付の行から','親の使用履歴にだけ残ります'];
  const next=['月白を待機へ','配合の確認へ','翌春へ　→','作付の確認へ','親の使用履歴','親の使用履歴'];
  const title='月白 × 山霞';
  let view,phase,ordinary,waiting,fixed,selected,axis,scene,endedAt;
  const entries=()=>phase===4?[...past,fixed]:past;
  const printing=row=>row.values.flatMap((v,i)=>v==null?[]:[labels[i]+' '+v.toFixed(1)]);
  const goalText=row=>printing(row).length?'◆ '+printing(row).join('　'):'目標なし';
  const summary43=row=>printing(row).length>1?'◆ '+printing(row).length+'項目':goalText(row);
  const btn=(op,label,attr='')=>`<button data-do="${op}" ${attr}>${label}</button>`;
  const option=(attr,label,active)=>`<button ${attr} aria-pressed="${active}">${label}</button>`;
  function start(s){
    scene=s;phase=({start:0,drafts:1,fixed:2,planted:4})[s];
    ordinary=phase===0?goals([,,95]):goals([85]);
    waiting=phase===1?goals([,,95]):null;
    fixed=phase>=2?record(goals([,,95])):null;
    axis=2;selected=entries().at(-1);
    draw();
  }
  function record(row){
    return {year:24,week:9,name:title,parents:'基幹親　月白「忘れ香」／ 提供親　山霞「小雨」',...goals(row.values,row.source)};
  }
  function panel(k){
    const choice=formats.map(v=>option(`data-view="${v}" title="${titles[v]}" aria-label="${titles[v]}"`,icon(symbols[v],18),view===v)).join('');
    const line=printing(selected).length>2?summary43(selected):goalText(selected);
    const target=selected.values[axis],result=selected.actual?.[axis];
    const display=v=>v==null?'—':v.toFixed(1);
    const desc=k==='C'?`目標 ${display(target)}　／　実績 ${display(result)}`:line;
    const slot=(key,label,note,row)=>btn(key,`<small>${note}</small>${label}<span>${summary43(row)}</span>`);
    return `<section class="ledger">
      <div class="instrument-name">FIELD　 /　 CHRONICLE${choice}</div>
      <div class="heading43 row"><h2>我稲の軌跡</h2><span>配合台帳　／　${entries().length}作</span>
      ${k==='C'?btn('axis',labels[axis]+' ▾','class="push"'):'<span class="push">◆　目標を描いた一作</span>'}</div>
      <div class="records ${k}">${bookPages(k,entries(),selected,axis)}</div>
      <div class="entry43 row"><div><small>${selected.year}年目　第${selected.week}週に作付　／　${selected.actual?'収穫済み':'生育中'}</small>
        <b>${selected.name}</b><span>${desc}</span></div>${btn('detail','この一作を開く　→')}</div>
      <div class="work43 row">
        ${slot('ordinary',phase===0?'月白 × 山霞':'通常の検討','下書き',ordinary)}
        ${waiting?slot('waiting','忘れ香・待機中','下書き',waiting):fixed?slot('history',phase===4?'24年目の一作':stages[phase],'固定',fixed):btn('about','片親待機　／　空き<span>月白を待たせるときに移す</span>')}
      </div>
      <div class="next43 row"><small>${hint[phase]}</small>${[2,3].includes(phase)?btn('abandon','放棄') :''}${btn('next',next[phase],'class="primary43"')}</div>
    </section>`;
  }
  function book(k){
    const r=selected;
    const side=(a,i,l,t)=>btn(a,icon(i)+`<span>${l}<small>${t}</small></span>`);
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 配合台帳<b class="push">第一圃場</b><em></em>${icon('calendar',16)}${phase===5?endedAt:stamps[phase]}</div>
      <div class="motif"><div class="bookline">＋　FIG. 43　 /　 ${r.year}年目の一作
        <h2>${r.name}</h2><p>${r.actual?'第'+r.harvest+'週に収穫。':'この春、植えたばかりの一粒。'}</p></div>
        <svg class="plate" viewBox="0 0 464 668"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>
        ${r.actual?earDrawing:`<g transform="translate(232 296)"><circle r="166" stroke="#999" fill="white"/>
          <circle r="176" stroke="#777" fill="none" stroke-width="6" stroke-dasharray="1 6"/>
          ${seed(1)}${lineageLabel()}</g>`}</svg></div>
      ${panel(k)}<aside><h2>${icon('book')} 台帳の索引</h2><p>${stages[phase]}</p>
      ${side('choose','calendar','一作を選ぶ','作付した年から')}
      ${side('detail','fold','当時の記録','親・目標・収穫実績')}
      ${side('ordinary','pencil','目標を描く','通常の下書き')}
      <div class="detail43">今の配合　／　月白 × 山霞<br>基幹親　忘れ香<br>提供親　小雨</div></aside>
      <div class="bottom">${btn('about',icon('info')+' 台帳の読み方')}<span class="push">比較用の抜粋　／　保存なし</span>
      ${btn('choose','一作を選ぶ　⌃','class="seed-switch"')}${btn('views','パネルを選ぶ　⌃','data-menu')}</div>
    </article>`;
  }
  function lineageLabel(){
    return '<path d="M0 176v44" stroke="#888"/><text y="248" font-size="18" text-anchor="middle">忘れ香　×　小雨</text>';
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform=`scale(${z})`;
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  let source='A',restore;
  function draw(focus){
    board.className=view.length===1?'one':view;
    board.innerHTML=(view.length===1?[view]:views).map(k=>`<div data-case="${k}"><button class="caption" data-view="${view.length===1?'grid':k}"><b>${k}</b>
      <strong>${titles[k]}</strong><span class="push">${view.length===1?'四案へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.scene===scene);
    history.replaceState(null,'','#'+view+'-'+scene);
    seasonal?.paint(board);
    fit();
    const scope=board.querySelector(`[data-case="${source}"]`)||board;
    if(focus)(scope.querySelector(focus)||scope.querySelector('[data-do=detail]'))?.focus({preventScroll:true});
    $('#notice').textContent=`${stages[phase]}、台帳${entries().length}作。${selected.year}年目、${goalText(selected)}`;
  }
  function show(name,body,close='閉じる'){
    $('#title').textContent=name;
    $('#message').innerHTML=body;
    modal.querySelector('[data-do=close]').textContent=close;
    if(!modal.open)modal.showModal();
    else $('#message').querySelector('button,input')?.focus();
  }
  function finish(info){
    modal.close();draw(restore);if(info)$('#notice').textContent=info;
  }
  const rowFor=key=>key==='waiting'?waiting:ordinary;
  const slotName=key=>key==='waiting'?'忘れ香の待機欄':'通常の検討欄';
  function edit(key){
    const row=rowFor(key);
    show(slotName(key)+'　／　目標を描く',`<p>0.0〜100.0　必要な項目だけ。空欄のままでも進めます。</p>
      <form id="edit" data-key="${key}">${labels.map((name,i)=>`<label>${name}<input name="v" type="number" step="0.1" min="0" max="100" value="${row.values[i]??''}" placeholder="—"></label>`).join('')}
      <button>下書きに残す</button></form>`+btn('wipe','目標をすべて消す')+btn('pick','以前の目標を写す'),'変更せずに戻る');
  }
  modal.onsubmit=e=>{
    e.preventDefault();
    const row=rowFor(e.target.dataset.key);
    row.values=new FormData(e.target).getAll('v').map(v=>v===''?null:Number(v));
    if(!printing(row).length)row.source=null;
    finish();
  };
  function detail(){
    const r=selected;
    const copyTo=k=>btn('copy-'+k,slotName(k)+'に写す');
    show(`${r.year}年目　${r.name}`,`<p>第${r.week}週に作付　／　${r.actual?'第'+r.harvest+'週に収穫':'生育中'}</p>
      <p>${r.parents}</p><b>${goalText(r)}</b>${r.source?`<p>${r.source}年目の目標から複写</p>`:''}
      <table><thead><tr><th>食味</th><th>当時の目標</th><th>収穫実績</th><th>差</th></tr></thead>
      <tbody>${labels.map((l,i)=>{
        const a=r.actual?.[i],t=r.values[i];
        return `<tr><td>${l}</td><td>${t?.toFixed(1)??'—'}</td><td>${a?.toFixed(1)??'—'}</td><td>${t!=null&&a!=null?delta(a,t):'—'}</td></tr>`;
      }).join('')}</tbody></table>`+(printing(r).length?copyTo('ordinary')+(waiting?copyTo('waiting'):''):''));
  }
  let copying;
  function copyTo(key,r){
    copying={key,r};
    show(slotName(key)+'へ複写',`<p>${r.year}年目　${r.name}<br>${goalText(r)}</p><p>今の下書き　／　${goalText(rowFor(key))}</p>`+
      (printing(rowFor(key)).length?'今、描いている目標を差し替えますか？':'この下書きに写しますか？')+btn('replace','この目標を写す'),'見送る');
  }
  function history43(){
    show('親の使用履歴',`<p>${fixed.parents}</p>23年目 第9週　忘れ香を1単位使用<br>23年目 第13週　小雨を1単位使用<br>配合成立時に固定　／　${goalText(fixed)}
      <p>${phase===4?'24年目 第9週に作付。追加消費なし。':phase===5?'未作付のまま放棄。台帳への記載なし。':'作付待ち。まだ配合台帳には載りません。'}</p>`);
  }
  function advance(){
    if(phase===0)show('月白を待機させますか？',`基幹親　忘れ香　5 → 4単位<br>提供親　小雨　3単位のまま<p>${goalText(ordinary)}</p>下書きも待機欄に移します。待機を取り消しても使った一粒は戻りません。`+btn('wait','待機させ、第13週の見本へ'),'もう少し考える');
    if(phase===1)show('この二親で配合しますか？',`基幹親　忘れ香　4単位のまま（使用済み）<br>提供親　小雨　3 → 2単位<p>待機欄　／　${goalText(waiting)}</p>成立時にこの目標を固定。通常欄はそのままです。子は月白。作付は24年目 第9〜12週。`+btn('cross','配合を確定する'),'もう少し考える');
    if(phase===2){phase=3;draw('[data-do=next]')}
    else if(phase===3)show('第一圃場に植えますか？',`24年目 第9週　月白 × 山霞<p>${goalText(fixed)}</p>親の追加消費はありません。植えると配合台帳に一行残ります。`+btn('plant','作付を確定する'),'もう少し考える');
    else if(phase>=4)history43();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.form)return;
    const d=b.dataset;
    if(!modal.open){
      source=b.closest('[data-case]')?.dataset.case||view;
      restore=d.do?`[data-do="${d.do}"]`:null;
    }
    if(d.scene){start(d.scene);return}
    if(d.view){
      view=d.view;
      if(b.closest('.instrument-name'))restore=`.instrument-name [data-view="${view}"]`;
      finish();return;
    }
    if(d.entry){selected=entries().find(r=>r.year===+d.entry);restore=`[data-entry="${selected.year}"]`;finish();return}
    if(d.axis){axis=+d.axis;finish();return}
    if(d.from){copyTo(d.key,entries().find(r=>r.year===+d.from));return}
    switch(d.do){
      case 'close':modal.close();break;
      case 'views':show('パネルを選ぶ',formats.map(v=>option(`data-view="${v}"`,titles[v],v===view)).join(''));break;
      case 'choose':show('一作を選ぶ',entries().map(r=>option(`data-entry="${r.year}"`,r.year+'年目　'+r.name,r===selected)).join(''));break;
      case 'axis':show('食味を選ぶ',labels.map((l,i)=>option(`data-axis="${i}"`,l,i===axis)).join(''));break;
      case 'about':show('配合台帳','◆ は目標を描いた印。目標は配合成立時に固定し、実際に植えた年に一行を記します。片親待機の下書きと通常の下書きは別々です。');break;
      case 'ordinary':case 'waiting':edit(d.do);break;
      case 'wipe':for(const el of modal.querySelectorAll('input'))el.value='';break;
      case 'pick':show('以前の目標を写す',entries().filter(r=>printing(r).length).map(r=>`<button data-key="${$('#edit').dataset.key}" data-from="${r.year}">${r.year}年目　${summary43(r)}</button>`).join(''));break;
      case 'copy-ordinary':case 'copy-waiting':copyTo(d.do.slice(5),selected);break;
      case 'replace':Object.assign(rowFor(copying.key),goals(copying.r.values,copying.r.year));finish();break;
      case 'detail':detail();break;
      case 'history':history43();break;
      case 'next':advance();break;
      case 'wait':waiting=ordinary;ordinary=goals();phase=1;finish();break;
      case 'cross':fixed=record(waiting);waiting=null;phase=2;finish();break;
      case 'abandon':show('配合を放棄しますか？','月白 × 山霞。使用済みの計2単位は戻りません。成立時の目標は親の履歴に残り、台帳には載りません。'+btn('giveup','放棄を確定する'),'もう少し考える');break;
      case 'giveup':endedAt=stamps[phase];phase=5;finish();break;
      case 'plant':phase=4;selected=fixed;finish();break;
    }
  });
  function open(){
    const [v,s]=location.hash.slice(1).split('-');
    view=(seasonal?views:[...views,'grid','full']).includes(v)?v:formats[0];
    start(['start','drafts','fixed','planted'].includes(s)?s:'planted');
  }
  addEventListener('resize',fit);
  addEventListener('hashchange',open);
  seasonal?.setup(()=>draw());
  open();
})();
