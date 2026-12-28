'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board'),dialog=$('dialog');
  const titles={A:'種籾帳から選ぶ',B:'植えられる週を読む',C:'一面の畑から分かれる道',D:'植えた後を並べて比べる'};
  const stock=springStock(notebookSamples.rich);
  const [rain,moon,sky]=['rain','scent','sky'].map(id=>stock.find(r=>r.id===id));
  const views=['grid','full',...Object.keys(titles)];
  let view,base,week,choice,planted;
  function read(){
    const [v,b,w,c]=location.hash.slice(1).split('-');
    view=views.includes(v)?v:'C';
    base=b==='moon'?'moon':'hill';
    week=w==='16'?16:13;
    choice=c==='solo'||base==='moon'?'solo':'pair';
    planted=false;
  }
  function situation(){
    const now=base==='hill',pair=choice==='pair';
    const [a,b]=now?[rain,moon]:[moon,rain];
    const title=a.v+' × '+b.v;
    return {now,pair,title,parents:a.name+' × '+b.name,
      date:'4月 第'+(week-12)+'週',end:now?'23年目 4月第4週末':'24年目 3月第4週末',
      cost:pair?'追加消費なし':sky.name+'　'+sky.units+' → 0 単位',
      name:pair?title:sky.name+'（'+sky.v+'）',
      loss:!pair&&now,first:week+20,
      interval:'第'+(week+20)+'〜38週',
    };
  }
  function pick(id,s,content){
    const active=id===choice,locked=id==='pair'&&!s.now;
    return `<button data-pick="${id}" aria-pressed="${active}" aria-disabled="${locked}">
      <span class="mark">${locked?'−':active?'✓':''}</span>${content}</button>`;
  }
  const types=['pair','solo'];
  const name=(id,s)=>id==='pair'?s.title:sky.name;
  const when=s=>s.now?week===16?'今週まで':'第16週末まで':'翌年 3月';
  function ledger(s){
    return `<div class="ledger"><div class="columns"><span>作付候補</span><span>作期</span><span>今回の消費</span></div>
      ${types.map(id=>pick(id,s,`<span><b>${name(id,s)}</b><small>${id==='pair'?'成立済み　／　作付待ち':sky.v+'　／　第'+sky.g+'世代'}</small></span>
        <span>${id==='pair'?when(s):'第16週末まで'}</span><b>${id==='pair'?'なし':'1 単位'}</b>`)).join('')}
      <div class="minor">作付後に手元に残る種籾</div>
      <div class="counts">${[rain,moon,sky].map(seed=>`<div>${seed.name}
        <b>${seed===rain?rain.units-1:seed===sky&&s.pair?sky.units:0} <small>単位</small></b></div>`).join('')}</div>
      <small>両親は各1単位を使用済み。忘れ香の残りは第12週末に失効。</small></div>`;
  }
  function calendar(s){
    const cells=Array.from({length:8},(_,i)=>i<4?13+i:5+i);
    return `<div class="calendar">
      <div class="months"><span>作付できる週</span><b>今年　4月</b><b>翌年　3月</b></div>
      <div class="weeks"><small>▼ 今週</small>${cells.map(w=>`<span class="${week===w?'today':''}">${week===w?'▼ ':''}${w}</span>`).join('')}</div>
      ${types.map(id=>pick(id,s,`<span><b>${name(id,s)}</b><small>${id==='pair'?when(s):'山霞　／　1 単位'}</small></span>
        ${cells.map(w=>`<i class="${(id==='pair'&&!s.now?w<13:w>=week)?'open':w>=13&&w<week?'past':''}"></i>`).join('')}`)).join('')}
      <div class="minor">今週植えた山霞を収穫できる週</div>
      <div class="range">${Array.from({length:6},(_,i)=>`<span class="${i+33>=s.first?'open':''}">${i+33}</span>`).join('')}</div></div>`;
  }
  function fork(s){
    return fieldFork(s,choice,when(s),sky.name);
  }
  function plot(){
    const rows=Array.from({length:3},(_,r)=>Array.from({length:5},(_,i)=>{
      const x=118+(i-2)*(25+r*10),y=12+14*r;
      return `<path transform="translate(${x} ${y}) scale(${.52+r*.23})" d="M0 0Q-2-12 -9-13Q-3-12 0-6L2-18L1-5Q4-12 10-10Q4-9 0 0Z"/>`;
    }).join('')).join('');
    return `<svg viewBox="0 0 236 56" aria-hidden="true"><path d="M48 9H188L234 50H2Z" fill="none" stroke="currentColor"/>
      <path d="M40 17H196M24 31H212M10 44H226" stroke="currentColor" opacity=".4"/>
      <g fill="currentColor">${rows}</g></svg>`;
  }
  function compare(s){
    return `<div class="twins compare">${types.map(id=>{
      const pair=id==='pair';
      return pick(id,s,`<small>${pair?'成立済みの配合':'手元の種籾　／　自殖'}</small>
        <b>${name(id,s)}</b><span>${pair?s.parents:sky.v+'　／　第'+sky.g+'世代'}</span>
        ${pair&&!s.now?'<span class="later">翌年 3月まで作期外</span>':plot()}
        <span class="detail-line">${pair?'消費':'残数'}<b>${pair?'追加なし':'1 → 0 単位'}</b></span>
        <span class="detail-line">作期<b>${pair?when(s):week===16?'今週まで':'第16週末まで'}</b></span>
        <span class="effect">${pair?s.now?'この配合を育てる':'今は植えられない':s.now?'配合の機会を失う':'配合は翌春へ'}</span>`);
    }).join('')}</div>`;
  }
  const fieldState=s=>s.pair?'作付済み':s.loss?'機会喪失':'翌春まで維持';
  function growing(s){
    return `<div class="growing"><div>第一圃場　／　栽培中</div><b>${s.name}</b>
      ${plot()}
      <p>作付日<b>23年目　${s.date}　◆ 第${week}週</b></p>
      <p>経過<b>0 週　／　20 週</b></p>
      <p>収穫できる期間<b>${s.interval}</b></p>
      <p>作付待ち　${s.title}<b>${fieldState(s)}</b></p>
      <p>空色の残り<b>${s.pair?1:0} 単位</b></p></div>
      <div class="decision"><b>次の作業　／　第${s.first}週から収穫できます</b>
      <small>作付直後の見本です。週は進めていません。</small>
      <button data-do="back">作付前の見本に戻す</button></div>`;
  }
  function panel(k,s){
    return `<section class="field">
      <div class="instrument-name">FIELD　01　 /　 23 · ${week}</div>
      <div class="row head"><strong>第一圃場</strong><span>年に一作</span>
       <b class="push">${planted?'◆ ':''}23年目　${s.date}　／　第${week}週</b></div>
      <div class="row pending">${icon('branch',16)} ${planted?'成立した配合':'作付待ち'}　${s.title}
       <span class="push">${planted?fieldState(s):s.now&&week===16?'作付できるのは今週まで':'期限　'+s.end}</span></div>
      ${planted?growing(s):`${({A:ledger,B:calendar,C:fork,D:compare})[k](s)}
      <div class="decision ${s.loss?'risk':''}">
        <div class="row"><b>${s.name}</b><span class="push">${s.cost}　／　収穫 ${s.interval}</span></div>
        <small>${s.loss?'！ 今年の畑を使い、'+s.title+' を植える最後の機会を失います。':s.pair?'この畑で配合を育てます。作付待ちの枠が空きます。':s.title+' は翌年3月に作付できます。'}</small>
        <button data-do="plan">${s.pair?'配合':sky.name}の作付を確認する ${icon('right')}</button>
      </div>`}</section>`;
  }
  function notebook(k,s){
    const action=(doKey,ic,text,info)=>`<button data-do="${doKey}">${icon(ic)}<span>${text}<small>${info}</small></span></button>`;
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 畑
        <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　${s.date}　第${week}週</div>
      <div class="motif">
        <div class="land"><small>夏　／　23年目</small><strong>${planted?s.name:'第一圃場'}</strong>
          <p>${planted?'植えたばかりの苗が、水面に並ぶ。':'まだ、空だけが映っている。'}</p>
          <div>＋　FIG. 01　 /　 PADDY FIELD</div></div>${paddy(planted)}
      </div>
      ${panel(k,s)}
      <aside><h2>${icon('grain')} 畑の手帳</h2><p>第一圃場　／　一面</p>
        ${action('pair','branch','配合する',!planted||!s.now?'作付待ちが満枠':'今年の相手を確認')}
        ${action('wait','calendar','配合を待つ','片親の枠は空き')}
        ${action('seeds','seed','種籾を見る','空色と両親の残数')}
        <div class="index-info">今年の畑<b>${planted?'栽培中':'未使用'}</b></div>
        <div class="index-info">作付待ち<b>${planted&&s.now?0:1} / 1</b></div>
      </aside>
      <div class="bottom"><button data-do="history">${icon('book')} 配合の記録</button>
      <button data-do="date">${icon('calendar')} 収穫の予定</button>
      <span class="push">${planted?'作付直後　／　経過 0 週':'候補を比較中　／　消費なし'}</span>
      <button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(target){
    const s=situation(),many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?Object.keys(titles):[view]).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong>
      <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${view==='grid'?panel(k,s):notebook(k,s)}</div>`).join('');
    for(const [key,value] of Object.entries({view,base,week})){
      document.querySelectorAll('#controls [data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(value)));
    }
    history.replaceState(null,'','#'+[view,base,week,choice].join('-'));
    fit();
    if(target)$(target)?.focus({preventScroll:true});
  }
  let pending;
  function show(key,k){
    const s=situation(),plan=key==='plan';
    const messages={
      plan:['この米を作付しますか？',`<p>第一圃場　／　23年目　${s.date}</p>
        <p><strong>${s.name}</strong>　${s.cost}</p><p>収穫予定　${s.interval}</p>
        ${s.loss?`<div class="warning">今年、この畑で栽培できるのは一作だけです。次の配合を作付する機会が失われます。<p><b>${s.title}　／　${s.parents}</b><br>作付期限　${s.end}</p>使用済みの親は戻りません。</div>`:
        `<p>${s.pair?'両親は各1単位を使用済みです。もう一度引くことはありません。':'作付待ちの '+s.title+' は翌年3月に植えられます。'}</p>`}`],
      locked:['この配合は翌春から',`<p>基幹親は月白。作付は24年目の3月第1〜4週です。今年は山霞を植えても配合が残ります。</p>`],
      pair:['配合する',planted&&s.now?'今年の親選びは別の見本で扱います。':'成立した配合が作付待ちです。枠が空くまで次の配合は成立できません。'],
      wait:['配合を待つ','片親を待機させる枠は空いています。この作付見本では新たな待機は行いません。'],
      seeds:['種籾を見る',`<p>空色　／　山霞　残り ${planted&&!s.pair?0:1} 単位</p><p>小雨　／　山霞　残り 2 単位</p><p>忘れ香　／　月白　残り 0 単位</p>今回は作付待ちと空色の二候補を比較します。`],
      history:[s.title,`<p>${s.parents}　／　基幹親 × 提供親</p><p>第9週　忘れ香を1単位使用<br>第13週　小雨を1単位使用し成立</p><p>作付期限　${s.end}</p>${planted?'第'+week+'週　'+(s.loss?'別の作付で最後の機会を喪失':fieldState(s)):'作付待ち'}`],
      date:['山霞の収穫予定',`<p>生育速度の補正なしで20週間。第${week}週に植えると、育ち切るのは第${s.first}週です。</p>穫れるのは${s.interval}。最終週は変わりません。`]
    };
    const [title,body]=messages[key];
    $('#detail').textContent=title;
    $('#content').innerHTML=body;
    $('[data-plant]').hidden=!plan;
    $('[data-close]').textContent=plan?'もう一度考える':'閉じる';
    pending=plan?{k,base,week,choice}:null;
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset,k=b.closest('[data-case]')?.dataset.case;
    if(dialog.open){
      if(b.hasAttribute('data-close'))dialog.close();
      if(b.hasAttribute('data-plant')&&pending){
        const p=pending;
        dialog.close();
        pending=null;
        if(planted||p.base!==base||p.week!==week||p.choice!==choice||base==='moon'&&choice==='pair')return;
        planted=true;
        draw(`[data-case="${p.k}"] [data-do="back"]`);
      }
      return;
    }
    if(d.view){
      view=d.view;
      draw(k?`[data-case="${k}"] .caption`:null);
      if(k)document.activeElement.scrollIntoView({block:"nearest"});
    }else if(d.base||d.week){
      base=d.base||base;
      week=Number(d.week||week);
      if(base==='moon')choice='solo';
      planted=false;
      draw();
    }else if(d.pick){
      if(b.getAttribute('aria-disabled')==='true'){b.focus();return show('locked',k)}
      choice=d.pick;
      draw(`[data-case="${k}"] [data-pick="${choice}"]`);
    }else if(d.do==='back'){
      planted=false;
      draw(`[data-case="${k}"] [data-do="plan"]`);
    }else if(d.do){b.focus();show(d.do,k)}
    else if(b.id==='reset'){
      history.replaceState(null,'',location.pathname+location.search);
      $('#blind').checked=false;
      document.body.classList.remove('blind');
      read();draw();
    }
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  document.body.classList.toggle('export',new URLSearchParams(location.search).has('export'));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',()=>{dialog.close();read();draw()});
  read();draw();
})();
