'use strict';
(()=>{
  const $=s=>document.querySelector(s), board=$('#board'),dialog=$('dialog');
  const titles={A:'思案の記録',B:'一枚の栞',C:'途中下車',D:'朝の書きかけ'};
  const formats=Object.keys(titles),panelOrder=['D','A','B','C'];
  Object.assign(icons,{
    mark45:'M6 3H18V21L12 16L6 21Z',
    rail45:'M5 3H19V16H5ZM5 10H19M12 3V10M8 13H9M15 13H16M8 16L4 22M16 16L20 22M6 20H18',
    sun45:'M2 16H22M6 16a6 6 0 0 1 12 0M4 20H20M12 3V6M3 7L5 9M19 9L21 7'
  });
  const symbols={A:'fold',B:'mark45',C:'rail45',D:'sun45'};
  // 独立した見本。呼び名と在庫が重なっても導入順と参照先は変えない。
  const seeds={
    moon:{name:'月白',label:'手元 3単位',values:['72.0','63.0']},
    haze:{name:'初霞',label:'手元 2単位',values:['65.0','75.0']},
    hill:{name:'山霞',label:'手元 1単位',values:['62.0','79.5']},
    first:{name:'夕立',label:'笹舟・一度目',values:['60.0','55.0']},
    second:{name:'夕立',label:'笹舟・二度目',values:['60.0','55.0']}
  };
  const fields=['香り','甘み','なし'];
  const examples={
    spring:{base:'moon',donor:'haze',mark:0},
    twins:{base:'hill',donor:'second',mark:1},
    gone:{base:'hill',donor:'second',mark:1}
  };
  let view,scene,page,draft,saved,source,focus;
  const end='38年目　春　3月第1週',date='37年目　春　3月第2週';
  const button=(act,text,cls='')=>`<button data-act="${act}" class="${cls}">${text}</button>`;
  const select=(attr,text,on)=>`<button ${attr} aria-pressed="${on}">${text}</button>`;
  const choices=(compact=false)=>panelOrder.map(k=>select(`data-view="${k}" title="${titles[k]}" aria-label="${titles[k]}"`,compact?icon(symbols[k],18):titles[k],view===k)).join('');
  const empty=id=>(scene==='gone'&&id==='second')||(scene==='twins'&&id==='first');
  function facts(){
    const name=seeds[draft.donor].name;
    return [
      scene==='spring'?'月白と初霞を配合候補に選んでいた。':`山霞の相手は${name}（笹舟・今年二度目）。`,
      '香りと甘みを見比べていた。',
      draft.mark===2?'目標の印は付けていない。':`目標には、${fields[draft.mark]}の印が一つ残っている。`
    ];
  }
  function picture(k){
    const lines=facts(),text=lines.map(t=>'<p>'+t+'</p>').join('');
    if(k==='A')return `<section class="ledger45">
      <div class="row">比較の下書き<small class="push">記録　03 件</small></div>
      ${lines.map((t,i)=>`<div class="row">${icon(['branch','compare','pencil'][i],24)}<div><small>${['親の仮選択','比較した項目','目標の印'][i]}</small><p>${t}</p></div></div>`).join('')}</section>`;
    if(k==='B')return `<section class="silk45"><div class="strip45">
      <div class="woven45">${starArt.seal(true)}<b>思 案 の 栞</b></div>
      <div class="paper45"><strong>親選びの頁</strong>${text}</div></div></section>`;
    if(k==='C')return `<section class="rail45"><svg width="564" height="148" viewBox="0 0 564 148" aria-hidden="true">${timeCovers.railway()}</svg>
      <div class="ticket45"><div class="row"><strong>田 園 線　／　途 中 下 車</strong><span class="push">親選びの頁</span></div>
      ${lines.map(t=>'<p><i></i>'+t+'</p>').join('')}<b>思案<br>の栞</b></div></section>`;
    return `<section class="desk45">${scenery45.picture()}<div class="memo45"><strong>親選びの頁</strong>${text}</div></section>`;
  }
  function comparison(){
    const a=seeds[draft.base],b=seeds[draft.donor];
    return `<section class="compare45">
      <div class="compRow"><b>仮選択</b><span>基幹親<strong>${a.name}</strong>${a.label}</span><span>提供親<strong>${b.name}</strong>${b.label}</span></div>
      ${[0,1].map(i=>`<div class="compRow"><span>${fields[i]}</span><b>${a.values[i]}</b><b>${b.values[i]}</b></div>`).join('')}
      <div class="row">目標の印　${fields.map((t,i)=>select(`data-goal="${i}"`,(draft.mark===i?'✓ ':'')+t,draft.mark===i)).join('')}</div>
      <p>${scene==='spring'?'親は仮選択のまま。まだ配合は成立していません。':scene==='gone'?'二度目の夕立は残数0。提供親には使えません。':'一度目の夕立は残数0。二度目を仮選択しています。'}</p>
    </section>`;
  }
  function closed(){
    return `<div class="closed45"><div><small>第一圃場</small><h2>農業手帳</h2>${starArt.seal(true)}
      <p>${date}</p>${button('resume','つづきから '+icon('right'),'bright')}</div></div>`;
  }
  function panel(k){
    if(page==='closed')return '<div class="rest45">'+closed()+'</div>';
    const reading=page==='note';
    return `<div class="rest45">
      <div class="instrument-name">${reading&&k==='D'?scenery45.controls():reading?'NOTEBOOK　 /　 BOOKMARK':'NOTEBOOK　 /　 PARENTS'}${choices(true)}</div>
      <div class="row top45"><h2>${reading?'思案の栞':'親の比較'}</h2><span class="push">${date}</span></div>
      <div class="art45">${reading?picture(k):comparison()}</div>
      <div class="row when45"><div><small>巡りの契り　／　あと47週</small><strong>${end}まで</strong></div>
      ${button('plan',icon('calendar')+' 予定を見る','push')}</div>
      <div class="row foot45">${button('save',icon('pencil')+' 筆を擱く')}
        ${scene==='spring'?'':button('stock','夕立の残数')}
        ${reading?button('compare','親の比較を再開する '+icon('right'),'bright push'):button('note',icon('mark45')+' 思案の栞','bright push')}</div>
    </div>`;
  }
  function book(k){
    if(page==='closed')return panel(k);
    const left=seeds[draft.base].name,right=seeds[draft.donor].name;
    const entry=(act,sym,name,sub)=>button(act,icon(sym)+'<span>'+name+'<small>'+sub+'</small></span>');
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 配合　／　親選び<b class="push">第一圃場</b><em></em>${date}</div>
      <div class="motif"><div class="bookline">＋　FIG. 45　 /　 PARENTS
        <h2>${left} と ${right}</h2><p>基幹親と提供親　／　仮選択</p></div>
        <svg class="plate" viewBox="0 0 364 668" aria-hidden="true">
        <rect x="20" y="148" width="324" height="460" fill="url(#dots)"/>
        ${[left,right].map((t,i)=>`<g transform="translate(${i?221:128} ${i?466:264})">
        <circle r="97" stroke="#777" fill="#fff"/><circle r="105" stroke="#999" stroke-dasharray="1 6" stroke-width="4" fill="none"/>
        ${seed(.61)}<text x="${i?-172:132}" y="6" font-size="17">${t}</text></g>`).join('')}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 手帳の索引</h2><p>親選びの頁</p>
        ${entry(page==='note'?'compare':'note',page==='note'?'compare':'mark45',page==='note'?'親の比較':'思案の栞',page==='note'?'下書きに戻る':'前回の手掛かり')}
        ${entry('plan','calendar','巡りの契り','あと47週')}
        ${entry('save','pencil','筆を擱く','ここまでを保存')}
        <div class="index-info">${scene==='spring'?'提供親　初霞':'提供親　夕立（笹舟）<strong>今年二度目　残数 '+(empty('second')?0:1)+'</strong>'}</div>
      </aside>
      <div class="bottom">${button('save','筆を擱く')}<span class="push">保存の見本　／　この画面内のみ</span>
      ${page==='note'?button('compare','親の比較を再開する'):button('note','思案の栞')}${button('menu','パネルを選ぶ　⌃')}</div>
    </article>`;
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+z+')';
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const one=formats.includes(view);
    for(const b of document.querySelectorAll('nav [data-view]'))b.disabled=page==='closed';
    board.className=one?'one':view;
    board.innerHTML=(one?[view]:formats).map(k=>`<div data-format="${k}">
      <button class="caption" ${page==='closed'?'disabled':''} data-view="${one?'grid':k}"><b>${k}</b><strong>${titles[k]}</strong><span class="push">${page==='closed'?'':one?'四案へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.case===scene);
    $('#question').textContent=page==='closed'?'［つづきから］で直前の親の比較へ。再読み込みで見本を初期化します。':
      page==='note'&&view==='D'?'窓の風景は8秒ごとに替わります。矢印で好きな一枚に止められます。手帳の保存は画面内の見本です。':
      page==='note'?'四案とも同じ一枚。［親の比較を再開する］で印を変え、［筆を擱く］から再開を試せます。保存は画面内の見本です。':
      '目標の印を選べます。栞を読まなくても比較を続けられます。保存は画面内の見本です。';
    history.replaceState(null,'','#'+view+'-'+scene+(page==='compare'?'-compare':''));
    scenery45.refresh();
    window.desk93?.paint(board);
    fit();
    const area=board.querySelector(`[data-format="${source}"]`)||board;
    if(focus)area.querySelector(focus)?.focus({preventScroll:true});
    $('#notice').textContent=page==='closed'?'手帳を閉じました。':date+(page==='note'?'　思案の栞':'　親の比較　目標の印　'+fields[draft.mark]);
  }
  function show(title,html){
    $('#title').textContent=title;$('#message').innerHTML=html;
    if(!dialog.open)dialog.showModal();
    else dialog.querySelector('button').focus();
    scenery45.refresh();
  }
  function resetScene(key,mode){
    scene=key;page=mode;draft={...examples[key]};saved=null;focus=null;draw();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(!dialog.open){source=b.closest('[data-format]')?.dataset.format;focus=null}
    if(d.slide){scenery45.select(d.slide);return}
    if(d.view){
      if(b.closest('.instrument-name'))focus='.instrument-name [data-view='+d.view+']';
      view=d.view;page='note';dialog.close();draw();return;
    }
    if(d.case){resetScene(d.case,'note');return}
    if(d.goal!=null){draft.mark=+d.goal;focus='[data-goal="'+d.goal+'"]';draw();return}
    const back=button('back','戻る');
    switch(d.act){
      case 'note':case 'compare':
        if(source)view=source;
        page=d.act;focus='.foot45 .bright';draw();break;
      case 'plan':show('巡りの契り','<p>出発　37年目　春　3月第1週</p><p>現在　'+date+'</p><p>予定　'+end+'</p><p>1週経過　／　あと47週</p>'+back);break;
      case 'stock':show('今年迎えた二粒の夕立', ['first','second'].map(id=>'<p>'+seeds[id].label+'　残数 '+(empty(id)?0:1)+(draft.donor===id?'　提供親・仮選択':'')+'</p>').join('')+
        (empty('second')?'<p>二度目の夕立は手元にありません。一度目も同じ名前ですが、選び直すまでは替わりません。</p>':'')+back);break;
      case 'menu':focus='.bottom [data-act=menu]';show('パネルを選ぶ',choices()+back);break;
      case 'retry':case 'save':
        // 見本では一度だけ書き込みに失敗し、再試行で復旧する。
        if(d.act==='retry')$('#fail').checked=false;
        if($('#fail').checked){
          show('保存できませんでした','<p>親の仮選択と目標の印を、手帳に書き込めませんでした。下書きは開いたままです。</p>'+button('retry','もう一度試す')+back);
          return;
        }
        saved={...draft};
        show('今日の一筆を、書き留めました。','<p>'+date+'<br>親の比較　／　目標の印　'+fields[saved.mark]+'</p>'+button('back','続ける')+button('shut','手帳を閉じる'));break;

      case 'shut':dialog.close();view=source;page='closed';focus='[data-act=resume]';draw();break;
      case 'resume':draft={...saved};page='compare';focus='[data-goal="'+draft.mark+'"]';draw();break;
      case 'back':dialog.close();break;
    }
  });
  function open(){
    const [v,s,t]=location.hash.slice(1).split('-');
    view=[...formats,'grid','full'].includes(v)?v:panelOrder[0];
    resetScene(Object.hasOwn(examples,s)?s:'spring',t==='compare'&&formats.includes(view)?'compare':'note');
  }
  window.desk93?.setup(draw);
  addEventListener('resize',fit);addEventListener('hashchange',open);open();
})();
