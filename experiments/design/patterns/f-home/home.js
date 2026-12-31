'use strict';
(()=>{
  const $=q=>document.querySelector(q),board=$('#board'),dialog=$('dialog');
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+scenery46.glow+'</defs></svg>');
  // 第55回は同じ手帳の移動・復帰を使い、中央の地図だけを差し替える。
  const study=window.homeStudy;
  const variants=study?.variants ?? {A:'寄り道の索引',B:'山霞の折り本',C:'田んぼの見取図',D:'一軒の灯り'};
  const keys=Object.keys(variants),modes=['home','parent','resume','taken'];
  const places=['初収穫','系譜','親の記録'],details=['第2世代','山霞の自殖','初代・導入時'];
  const button=(a,label,cls='')=>`<button data-act="${a}" class="${cls}">${label}</button>`;
  // この見本の出発地点は初収穫の一件。道順は通常の閲覧中だけ覚える。
  let view,start,pos,history46,ref,trait,taken,restored,closed,source,focus;
  const timeURL='../f-time/index.html?covers#C-resume';
  function reset(key){
    start=key;pos=key==='parent'||key==='resume'?2:0;
    history46=key==='parent'?[0,1]:[];
    ref='品種標準';trait=2;taken=key==='taken';restored=key==='resume';closed=false;
    source=focus=null;dialog.close();draw();
  }
  function art(k){
    const buttons=places.map((t,i)=>{
      const here=pos===i;
      const tag=here?'現在地':i===0?'折り目':details[i];
      const mark=study?study.marker(k,i):k==='B'?scenery46.plates[i]:k==='A'?icon(['grain','branch','seed'][i],24):'';
      return `<button data-page="${i}" class="stop46" aria-current="${here?'page':'false'}">
        ${mark}<strong>${t}</strong><span>${here?'● ':''}${tag}</span></button>`;
    }).join('');
    if(study)return study.map(k,pos,buttons);
    return `<div class="art46 ${k}">${k==='C'?scenery46.map:k==='D'?scenery46.sunset:''}${buttons}</div>`;
  }
  const metrics=()=>[2,0].map(i=>`<button data-trait="${i}" aria-pressed="${trait===i}">${taste[i][0]}</button>`).join('');
  function panel(k){
    if(closed)return `<div class="return46 closed46"><small>第一圃場　／　1年目　秋　9月第1週</small>
      <h2>農業手帳</h2>${scenery46.plates[pos]}<p>書き留めた頁　／　${places[pos]}</p>${button('resume','つづきから '+icon('right'),'bright')}</div>`;
    const [name,value,standard]=taste[trait];
    const status=taken?'採取済み　1単位':'未採取';
    const reading=pos===2?'導入時　'+name+'　'+standard.toFixed(1):pos===1?'初代の自殖　／　第2世代へ':
      name+'　'+value.toFixed(1)+(ref?'　／　'+ref+'　'+standard.toFixed(1):'　／　比較なし');
    const action=pos?button('back',icon('left',16)+' 戻る')+
      (pos===2?button('compare','この米と比べる'):button('parent','親の記録へ'))+button('home','山霞の収穫へ戻る '+icon('right',16),'bright push'):
      button('ref',ref?'比較をやめる':'品種標準と比較')+button('visit','系譜を辿る')+
      (taken?'<a href="'+timeURL+'" class="bright push">時を進める　→</a>':button('collect','種籾を採る '+icon('right',16),'bright push'));
    return `<section class="return46">
      <div class="instrument-name">NOTEBOOK　 /　 RETURN</div>
      <div class="row title46"><h2>望郷の頁</h2><b>山霞</b><span>1年目　秋　9月第1週</span>
        ${pos?button('home','初収穫へ','corner46 push'):'<small class="push">第33週</small>'}</div>
      ${art(k)}
      <div class="row read46"><div><small>${pos?places[pos]+'　／　'+details[pos]:'山霞　第2世代　／　'+status}</small><strong>${reading}</strong></div>
        <div class="row push">${pos?button('note',icon('book',16)+' 思案の栞'):metrics()}</div></div>
      <div class="row plan46">${button('save',icon('pencil',16)+' 筆を擱く')}
        ${button('plan',icon('calendar',16)+' 巡りの契り　あと28週','push')}</div>
      <div class="row actions46">${action}</div>
    </section>`;
  }
  function book(k){
    if(closed)return panel(k);
    const entry=(a,key,l,sub)=>button(a,icon(key)+'<span>'+l+'<small>'+sub+'</small></span>');
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em>望郷の頁　／　${places[pos]}<b class="push">第一圃場</b><em></em>1年目　第33週</div>
      <div class="motif"><div class="bookline">＋　FIG. 46　 /　 HARVEST<h2>山霞</h2><p>初収穫　／　第2世代<br>${summary.replace('、','、<br>')}</p></div>
        <svg class="plate" viewBox="0 0 464 668" aria-hidden="true"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>${earDrawing}${taken?mark(true):''}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 手帳の索引</h2><p>初収穫　／　${taken?'採取済み':'未採取'}</p>
        ${pos?entry('home','fold','山霞の収穫へ戻る','山霞の初収穫'):entry('visit','branch','系譜を辿る','初代からの自殖')}
        ${entry('note','book','思案の栞','手を止めたところ')}
        ${entry('plan','calendar','巡りの契り','2年目　第13週まで')}
        <div class="index-info">採取期限　2年目 第16週末<strong>${taken?'1単位を採取済み':'収量 35　／　最大4単位'}</strong></div>
      </aside>
      <div class="bottom">${button('save','筆を擱く')}<span class="push">操作の見本　／　画面内のみ</span>
      ${pos?button('home','山霞の収穫へ戻る','seed-switch'):button('visit','系譜を辿る','seed-switch')}<button data-menu disabled>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+z+')';
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const one=keys.includes(view);
    board.className=one?'one':view;
    board.innerHTML=(one?[view]:keys).map(k=>`<div data-format="${k}">
      <button class="caption" data-view="${one?'grid':k}"><b>${k}</b><strong>${variants[k]}</strong><span class="push">${one?'四案へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.start===start);
    $('#question').textContent=closed?'［つづきから］で最後の頁を開きます。途中の道順は残りません。':
      pos?(restored?'親を辿る途中で再開。折り目と最後の頁が残り、途中の道順は復元しません。':'［戻る］は一つ前へ。右上の折り目は初収穫へ。［この米と比べる］を選んだときだけ相手が替わります。'):
      taken?'採取済みです。［時を進める］で第40回の山霞駅へ。到着予定は翌年の第13週です。':'比較する項目を選び、［系譜を辿る］から初代の親へ。途中で手帳を閉じても元の項目に戻れます。';
    const area=board.querySelector('[data-format="'+source+'"]')||board;
    window.path94?.paint(board);
    fit();if(focus)area.querySelector(focus)?.focus({preventScroll:true});
    $('#notice').textContent=closed?'手帳を閉じました':places[pos]+'　'+(pos?'折り目は山霞の初収穫':(ref||'比較なし')+(taken?'　採取済み':'　未採取'));
  }
  function show(title,body,actions=button('close','閉じる')){
    $('#title').textContent=title;$('#message').innerHTML=body+actions;
    dialog.showModal();
  }
  function move(to){
    if(to===pos)return;
    if(to===0){history46=[];restored=false}
    else history46.push(pos);
    pos=to;focus=pos?'[data-page="'+pos+'"]':'[data-trait="'+trait+'"]';draw();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(!dialog.open){source=b.closest('[data-format]')?.dataset.format;focus=null}
    if(d.view){
      view=d.view;dialog.close();draw();return;
    }
    if(d.start){reset(d.start);return}
    if(d.page!=null){move(+d.page);return}
    if(d.trait!=null){trait=+d.trait;focus='[data-trait="'+trait+'"]';draw();return}
    switch(d.act){
      case 'visit':move(1);break;
      case 'parent':move(2);break;
      case 'home':move(0);break;
      case 'compare':ref='親の導入時';move(0);break;
      case 'ref':ref=ref?'':'品種標準';focus='[data-act=ref]';draw();break;
      case 'back':
        pos=history46.pop()??0;
        if(!pos)restored=false;
        focus=pos?'[data-page="'+pos+'"]':'[data-trait="'+trait+'"]';draw();break;
      case 'note':show('思案の栞','<p>山霞の初収穫で、'+taste[trait][0]+(ref?'を'+ref+'と見比べていた。':'を見ていた。')+'</p><p>'+['初収穫の頁を開いていた。','自殖の系譜を辿っていた。','導入時の親まで遡っていた。'][pos]+'</p><p>'+(taken?'種籾を1単位採った。':'この米からは、まだ種籾を採っていない。')+'</p>');break;
      case 'save':show('今日の一筆を、書き留めました。','<p>1年目　第33週　／　'+places[pos]+'</p><p>この見本の中で再開できます。</p>',button('close','続ける')+button('shut','手帳を閉じる'));break;
      case 'shut':dialog.close();closed=true;history46=[];view=source;focus='[data-act=resume]';draw();break;
      case 'resume':closed=false;restored=pos!==0;focus='[data-page="'+pos+'"]';draw();break;
      case 'collect':if(!taken&&!pos)show('山霞から種籾を採る','<p>収量 35　／　採取上限 4単位</p><p>今回は1単位を採る見本です。残り3単位は後から採れません。</p><p>使用期限　2年目　第16週末</p>',button('close','保留する')+button('take','1単位を採取する'));break;
      case 'take':dialog.close();taken=true;focus='.actions46 a';draw();break;
      case 'plan':show('巡りの契り','<p>出発　1年目　夏　4月第1週</p><p>現在　1年目　秋　9月第1週</p><p>到着　2年目　夏　4月第1週</p><p>48週のうち20週が経過。あと28週です。</p><p>'+(taken?'初収穫の［時を進める］から田園線へ。':'この見本では初収穫に戻り、1単位を採ってから田園線へ進めます。')+'</p>');break;
      case 'close':dialog.close();break;
    }
  });
  function open(){
    const [k,s]=location.hash.slice(1).split('-');
    view=[...keys,'grid','full'].includes(k)?k:(study?.initial ?? 'C');
    reset(modes.includes(s)?s:'parent');
  }
  window.path94?.setup(draw);
  addEventListener('resize',fit);addEventListener('hashchange',open);open();
})();
