'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board'),dialog=$('dialog');
  const titles={A:'一年48週の帯で追う',B:'三つの節目を順に読む',C:'二年の暦を重ねる',D:'親の向きで並べて比べる'};
  const initialView='D';
  const query=new URLSearchParams(location.search);
  // 版を分ける前の四案比較とBへの直リンクも開けるようにする。
  const legacyView=location.hash.slice(1).split('-')[0];
  const all=query.get('release')==='all'||(!query.has('release')&&['grid','full','B'].includes(legacyView));
  const available=all?Object.keys(titles):['A','C','D'];
  const views=all?['grid','full',...available]:available;
  for(const link of document.querySelectorAll('.editions a')){
    if(link.search===(all?'?release=all':'?release=first'))link.setAttribute('aria-current','page');
  }
  if(!all){
    $('#controls nav[aria-label="表示"]').remove();
    $('#question').textContent='先に使うのは月白。基幹親を替えると、いつ植えられる？　手帳のアイコンは左から A 48週の帯、C 二年の暦、D 親の向きです。';
  }
  const phases={plan:'検討中',waiting:'配合待機中',match:'相手が揃う週',ready:'作付待ち',both:'二枠を使用中'};
  const stock=springStock(notebookSamples.rich);
  const [moon,hill,other]=['scent','rain','sky'].map(id=>stock.find(s=>s.id===id));
  const slotName=['基幹親','提供親'];
  const btn=(key,text,off=false)=>`<button data-do="${key}" ${off?'disabled':''}>${text}</button>`;
  const sequence=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  let view,phase,reversed,used,subject,focusCase;
  function start(){
    const [v,d,f,p]=location.hash.slice(1).split('-');
    view=views.includes(v)?v:initialView;
    phase=Object.hasOwn(phases,p)?p:'plan';
    reversed=d==='hill';used=f==='used';subject=0;
    draw();
  }
  // 月白を第9週に使い、山霞を第13週に使う固定例。1年は12か月、1か月は4週。
  function schedule(reverse){
    const parents=reverse?[hill,moon]:[moon,hill];
    const end=parents[0].end,first=end-3;
    const year=used||end<13?24:23;
    const delay=(year-23)*48+first-13;
    const month=end/4;
    return {parents,first,end,year,delay,month,when:(year===23?'今年':'翌年')+month+'月',
      weeks:`第${first}〜${end}週`,deadline:`${year}年目 ${month}月 第4週末`};
  }
  function state(){
    const planning=phase==='plan',paired=['ready','both'].includes(phase);
    const week=planning||phase==='waiting'?9:13;
    const s=schedule(reversed);
    const wait=phase==='both'?other:paired||planning?null:moon;
    // 手元の残りが失効しても、待機で使った月白は配合に残る。
    const qty=p=>week>p.end?0:p.units-Number((p===moon&&!planning)||(p===hill&&paired)||(p===other&&phase==='both'));
    return {...s,planning,paired,wait,week,qty,now:week===9?'3月 第1週':'4月 第1週',
      reason:s.month===3?'成立時には月白の作期が終わっています。':
        used?'今年の畑は使用済み。次の山霞の作期まで待ちます。':'成立した週から山霞を植えられます。'};
  }
  const monthName=i=>i===2?'3月':i===3?'4月':String(i+1);
  // A — 一年を同じ幅の48区画で描き、使用期間と作付可能期間を別の行に置く。
  function bands(s){
    const lane=(name,year,first,end,type)=>{
      const x=(first-1)*9;
      return `<div class="lane"><span>${name}</span><div class="track48">
        <i class="${type}" style="left:${x}px;width:${(end-first+1)*9}px"></i>
        ${year===23?`<u style="left:${(s.week-1)*9+4}px"></u>`:''}</div></div>`;
    };
    return `<div class="bands">
      <div class="chart-meta">23年目　／　今年<span class="push">┊ 今週　　◆ 成立　　▧ 作付</span></div>
      <div class="months">${sequence(12,i=>`<span>${monthName(i)}</span>`)}</div>
      ${lane('月白を使う',23,9,12,'use')}
      ${lane('山霞を使う',23,13,16,'use')}
      ${lane('配合成立',23,13,13,'diamond')}
      ${s.year===23?lane('子の作付',23,13,16,'sow'):''}
      <div class="chart-meta nextyear">24年目　／　翌年<span class="push">${s.year===23?'今年の作期が期限':'同じ月を縦に照合'}</span></div>
      ${s.year===24?lane('子の作付',24,s.first,s.end,'sow'):'<div class="no-sow">翌年に持ち越せません。</div>'}
    </div>`;
  }
  function milestones(s){
    const stage=(n,date,week,title,desc)=>`<div class="milestone">
      <span class="node">${n}</span><div><b>${date}</b><small>${week}</small></div>
      <div><strong>${title}</strong><small>${desc}</small></div></div>`;
    return `<div class="steps25">
      ${stage('01','今年3月','第9週','月白を先に使う','忘れ香を'+slotName[Number(reversed)]+'として待機')}
      ${stage('02','今年4月','第13週','山霞と配合成立','小雨を'+slotName[Number(!reversed)]+'に迎える')}
      ${stage('03',s.when,s.weeks,'子の作付　／　'+s.parents[0].v,s.delay?'成立から '+s.delay+' 週後に作期が始まる':'成立した週に植えられる')}
    </div>`;
  }
  // C — 1月を上端に置き、1周を48週とする。外側が今年、内側が翌年。
  function wheel(s){
    const xy=(week,r)=>[132+Math.sin(week*Math.PI/24)*r,124-Math.cos(week*Math.PI/24)*r];
    const arc=(week,r,n)=>`M${xy(week,r)} A${r} ${r} 0 0 1 ${xy(week+n,r)}`;
    const line=(w,a,b)=>`M${xy(w,a)} L${xy(w,b)}`;
    const [x,y]=xy(12.5,76);
    return `<div class="wheel"><svg viewBox="0 0 264 248" width="264" height="248" role="img" aria-label="外周は今年、内周は翌年。${s.when}に作付">
      <g fill="none" stroke="#505050">
        ${[56,88].map(r=>`<circle cx="132" cy="124" r="${r}" stroke-width="16"/>`).join('')}
        <path d="${arc(8,88,3.97)}" stroke="#bababa" stroke-width="16"/>
        <path d="${arc(12,88,4)}" stroke="#fff" stroke-width="16"/>
        <path d="${arc(s.first-1,s.year===23?88:56,4)}" stroke="white" stroke-width="24"/>
        <path d="${arc(s.first-1,s.year===23?88:56,4)}" stroke="#222" stroke-width="18"/>
        <path d="${arc(s.first-1,s.year===23?88:56,4)}" stroke="white" stroke-width="12" stroke-dasharray="2 3"/>
        ${sequence(48,i=>`<path d="${line(i,48,64)}${line(i,80,96)}" stroke="#202020" stroke-width="${i%4?1:3}"/>`)}
        <path d="${line(s.week-0.5,72,103)}" stroke="#fff" stroke-width="2"/>
      </g>
      <path d="M${x} ${y-6}l6 6 -6 6 -6 -6Z" fill="#fff" stroke="#202020"/>
      <g fill="#ddd" text-anchor="middle" font-size="13">
        ${sequence(12,i=>{const [a,b]=xy(i*4+2,111);return `<text x="${a}" y="${b+4}">${i+1}</text>`;})}
        <text x="132" y="116">作付</text><text x="132" y="140" font-size="18" font-weight="600">${s.when}</text>
      </g></svg>
      <div class="ring-text">
        <div>外周　今年　／　内周　翌年</div>
        <p><i class="m"></i>月白を使う<b>3月</b></p>
        <p><i></i>山霞を使う<b>4月</b></p>
        <p>◆　配合成立<b>第13週</b></p>
        <p><i class="sow"></i>子の作付<b>${s.weeks}</b></p>
      </div></div>`;
  }
  function parallel(s){
    function alternative(r){
      const a=schedule(r),chosen=r===reversed;
      return `<button class="route" data-do="${r?'hill':'moon'}" aria-pressed="${chosen}" ${!s.planning?'disabled':''}>
        <span><small>${chosen?s.planning?'● 検討中':'● 固定済み':'○ 比較用'}</small>
        <b>${a.parents.map(p=>p.v).join(' × ')}</b></span>
        <span class="travel"><small>${a.delay?a.delay+'週後':'成立週から'}</small><i class="${a.delay?'later':''}"></i></span>
        <span><strong>${a.when}</strong><small>${a.weeks}</small></span></button>`;
    }
    return `<div class="parallel"><div class="chart-meta">基幹親 × 提供親<span>成立から作付まで</span><span>子の作期</span></div>
      ${alternative(false)}${alternative(true)}</div>`;
  }
  const charts={A:bands,B:milestones,C:wheel,D:parallel};
  const symbols={
    A:'M2 3v14M5 5h7v2H5zM9 10h8v2H9zM5 15h6v2H5z',
    B:'M4 4v12M2 4h4M2 10h4M2 16h4M9 4h9M9 10h7M9 16h9',
    C:'M10 2a8 8 0 1 0 .01 0M10 6a4 4 0 1 0 .01 0M10 2v4M14 10h4',
    D:'M2 3h16v5H2zM2 12h16v5H2zM8 3v5M8 12v5'
  };
  function formats(k){
    if(view==='grid'||view==='full')return '';
    return `<div class="formats" role="group" aria-label="作期の表示形式">${available.map(id=>
      `<button data-view="${id}" aria-pressed="${k===id}" aria-label="${titles[id]}" title="${titles[id]}">
        <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
          <path d="${symbols[id]}"/></svg></button>`).join('')}</div>`;
  }
  function panel25(k,s){
    const box=(p,i)=>`<button class="parent25" data-do="parent${i}"><span>${slotName[i]}<small>${p.name}　／　第${p.g}世代</small></span>
      <span><b>${p.v}</b><small>${p.end/4}月　第${p.end-3}〜${p.end}週</small></span></button>`;
    const next={plan:['wait','月白の待機を確認'],waiting:['advance','第13週の見本へ'],match:['pair','配合の確認へ'],ready:['extra','別の一粒を待機'],both:['slots','二つの枠を見る']}[phase];
    const desc={plan:'第13週に成立したら',waiting:'月白は使用済み　／　待機期限なし',match:'今週成立したら',ready:'成立・作付待ち　／　作付期限を固定',both:'成立・作付待ち　／　別の待機と併存'}[phase];
    return `<section class="season">
      <div class="instrument-name">${icon('calendar',16)} SEASON　/　23・${String(s.week).padStart(2,'0')}<span>${phases[phase]}</span></div>
      <div class="head25"><h2>配合と作期</h2><small>第${s.week}週</small>${formats(k)}
        ${btn('field','第13週の畑　'+(used?'使用済み':'未使用')+(s.planning?'　⇄':''),!s.planning)}</div>
      <div class="slots25">${btn('slots','配合待機　'+(s.wait?s.wait.name:'空き')+'<small>'+(s.wait?'1':'0')+' / 1</small>')}
      ${btn('slots','作付待ち　'+(s.paired?s.parents[0].v:'空き')+'<small>'+(s.paired?'1':'0')+' / 1</small>')}</div>
      <div class="couple">${box(s.parents[0],0)}
        <button class="reverse" data-do="swap" aria-label="親の役割を入れ替える" title="${s.planning?'親を入れ替える':'待機後の役割は固定'}" ${s.planning?'':'disabled'}>${s.planning?icon('compare',24):'×'}</button>
        ${box(s.parents[1],1)}</div>
      <div class="graph">${charts[k](s)}</div>
      <div class="outcome"><div><small>${desc}</small><strong>${s.parents[0].v}　${s.when}に作付${s.paired?'可能':'予定'}</strong></div>
        <div><small>作付期限${s.paired?'':'の見込み'}</small><b>${s.deadline}</b></div></div>
      <div class="reason">${s.reason}</div>
      <div class="actions25">${btn('weeks',icon('calendar',16)+'週の内訳')}${btn(next[0],next[1]+icon('right',16))}</div>
    </section>`;
  }
  function book(k,s){
    const p=s.parents[subject];
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 次の配合
      <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　${s.now}　第${s.week}週</div>
      <div class="motif">
        <div class="bookline"><div>${p.v}　／　第${p.g}世代<strong>${p.name}</strong>
          <p>${slotName[subject]}　・　手元 ${s.qty(p)} 単位<br>種籾の使用期限　23年目 ${p.end/4}月 第4週末</p></div></div>
        <svg viewBox="0 0 464 668" class="plate" aria-label="${p.name}の稲穂の見本" role="img">
        <rect x="24" y="24" width="416" height="644" fill="url(#dots)"/>
        <path d="M24 30h16m-8 -8v16M424 30h16m-8 -8v16" stroke="#777"/>
        <text x="52" y="36" font-size="13" letter-spacing="2" fill="#626262" style="font-family:var(--mono)">FIG. ${p===moon?'04　/　TSUKISHIRO':'01　/　YAMAGASUMI'}</text>
        ${earDrawing}</svg>
      </div>
      ${panel25(k,s)}
      <aside><h2>${icon('branch')} 次の一作</h2><p>第一圃場　／　年に一作</p>
       ${s.parents.map((r,i)=>`<button data-do="subject${i}" aria-pressed="${subject===i}">${icon(i?'seed':'grain')}<span>${slotName[i]}<small>${r.name}　／　${r.v}</small></span></button>`).join('')}
       <div class="index-info">子の品種<b>${s.parents[0].v}</b></div>
       <div class="index-info">成立${s.paired?'':'予定'}<b>第13週</b></div>
       <div class="index-info">作付${s.paired?'可能':'予定'}<b>${s.when}</b></div>
       <div class="index-info">今年の畑<b>${used?'使用済み':'未使用'}</b></div>
      </aside>
      <div class="bottom">${btn('slots',icon('book')+' 手帳の二枠')}
      ${btn('weeks',icon('calendar')+' 週の内訳')}
      <span class="push">${s.planning?'検討中　／　消費なし':s.paired?'作付時の追加消費なし':'待機中　／　役割は固定'}</span>
      <button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(target){
    const many=view.length>1,s=state();
    board.className=many?view:'one';
    board.innerHTML=(many?available:[view]).map(k=>`<div data-case="${k}">
      ${all?`<button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong><span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>`:''}
      ${view==='grid'?panel25(k,s):book(k,s)}</div>`).join('');
    for(const b of document.querySelectorAll('#controls [data-view]'))b.setAttribute('aria-pressed',view===b.dataset.view);
    for(const b of document.querySelectorAll('#controls [data-phase]'))b.setAttribute('aria-pressed',phase===b.dataset.phase);
    history.replaceState(null,'','#'+[view,reversed?'hill':'moon',used?'used':'free',phase].join('-'));
    fit();
    if(target){
      const area=board.querySelector('[data-case="'+focusCase+'"]')||board.firstElementChild;
      area.querySelector('[data-do="'+target+'"]:enabled')?.focus({preventScroll:true});
    }
  }
  function show(title,body){
    $('#detail').textContent=title;$('#content').innerHTML=body;dialog.showModal();
  }
  function weeks(s){
    const lane=(label,year,first,last)=>`<div><b>${label}</b>${year}年目　${Math.ceil(first/4)}月<span>第${first}${last===first?'':'〜'+last}週</span></div>`;
    show('週の内訳',`<p>今週　23年目　${s.now}（第${s.week}週）</p>
      <div class="weeklist">${lane('月白の使用',23,9,12)}${lane('山霞の使用',23,13,16)}
      ${lane('配合成立',23,13,13)}${lane('子の作付',s.year,s.first,s.end)}</div>
      <p>${s.paired?'成立時に作付期限を固定。':'第13週に成立した場合の予定です。'}${s.reason}</p>
      <p>月白は第9週に1単位、山霞は第13週に1単位を使用。<br>成立から最初の作付まで　<b>${s.delay?s.delay+'週':'同じ週'}</b><br>作付期限${s.paired?'':'の見込み'}　${s.deadline}</p>`);
  }
  function slots(s){
    show('手帳の二枠',`<h3>配合待機　${s.wait?'1 / 1':'0 / 1'}</h3>
      <p>${s.wait?`${s.wait.name}（${s.wait.v}）　${s.wait===other?'基幹親':slotName[Number(reversed)]}<br>23年目 第${s.wait===other?13:9}週から　／　期限なし<br>1単位使用済み。待機を取り消しても、使った種籾は戻りません。由来は未抽選です。`:'空き。相手を待つ片親を一件だけ置けます。'}</p>
      <h3>成立済み・作付待ち　${s.paired?'1 / 1':'0 / 1'}</h3>
      <p>${s.paired?`${s.parents.map(p=>p.name).join(' × ')}　／　子の品種　${s.parents[0].v}<br>作付期限　${s.deadline}<br>両親から各1単位使用済み。植えるときの追加消費はありません。`:'空き。成立した二親と作付期限を一件だけ置けます。'}</p>
      ${s.paired?'<p class="notice">作付待ちが埋まっています。次の配合はまだ成立できません。</p>':''}`);
  }
  function review(key,s){
    const [p,role,title,notice,commit]={
      wait:[moon,slotName[Number(reversed)],'月白を先に使いますか？','役割は待機開始時に固定します。待機期限はありません。取り消しても使った1単位は戻りません。山霞はまだ使いません。','待機を始める'],
      pair:[hill,slotName[Number(!reversed)],'配合を成立させますか？','月白は第9週に1単位使用済みです。今回は山霞だけを使います。成立時に作付期限が固定されます。','配合を確定する'],
      extra:[other,'基幹親','別の一粒を待機させますか？','空色を新たに待機させる例です。最後の1単位を使います。取り消しても戻りません。成立済みの配合と作付期限はそのままです。','空色で待機する']
    }[key];
    show(title,`<p>${role}　${p.name}（${p.v}）　<b>${p.units} → ${p.units-1} 単位</b></p>
      <p>${notice}</p><div class="notice">${key==='extra'?'現在の作付待ち':'第13週に成立した場合'}　／　${s.parents.map(r=>r.name).join(' × ')}<br>
      子の品種　${s.parents[0].v}　／　作付期限　${s.deadline}<br>育種目標　指定なし</div>
      <div class="decide">${btn('ok-'+key,commit)}${btn('cancel','もう少し考える')}</div>`);
    $('[data-do="cancel"]').focus();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||e.detail>1)return;
    const {view:v,phase:p,do:key}=b.dataset;
    if(b.id==='reset'){history.replaceState(null,'','#'+initialView+'-moon-free-plan');start();return;}
    if(v){
      const inPanel=b.closest('.formats');
      view=v;draw();
      if(inPanel)board.querySelector('.formats [aria-pressed=true]').focus({preventScroll:true});
      return;
    }
    if(p){phase=p;subject=0;draw();return;}
    if(!key)return;
    focusCase=b.closest('[data-case]')?.dataset.case||focusCase;
    const s=state();
    if(key==='weeks')return weeks(s);
    if(key==='slots')return slots(s);
    if(key.startsWith('parent')){
      const i=Number(key.at(-1)),r=s.parents[i];
      return show(slotName[i]+'　／　'+r.name,`<p>${r.v}　第${r.g}世代　／　手元 ${s.qty(r)} 単位</p>
        <p>種籾の使用期限　23年目 ${r.end/4}月 第4週末</p>
        <p>${s.week>r.end?'第9週に1単位使用済み。手元に残った4単位は第12週末で失効しました。使った一粒は配合に残ります。':s.qty(r)<r.units?'今回の配合に1単位使用済み。残りの種籾の期限は、使用済みの一粒には影響しません。':'使用する予定は第'+(r.end-3)+'週です。'}</p>`);
    }
    if(key.startsWith('subject')){subject=Number(key.at(-1));return draw(key);}
    if(dialog.open){
      dialog.close();
      if(key==='cancel')return;
      phase={'ok-wait':'waiting','ok-pair':'ready','ok-extra':'both'}[key];
      return draw('weeks');
    }
    if(s.planning&&key==='field')used=!used;
    if(s.planning&&['swap','hill','moon'].includes(key))reversed=key==='swap'?!reversed:key==='hill';
    if(key==='advance'&&phase==='waiting'){phase='match';return draw('weeks');}
    if(['wait','pair','extra'].includes(key))return review(key,s);
    draw(key);
  });
  document.addEventListener('keydown',e=>{
    if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
  });
  $('#blind').onchange=()=>document.body.classList.toggle('blind',$('#blind').checked);
  if(query.has('export'))document.body.classList.add('export');
  window.addEventListener('hashchange',start);
  window.addEventListener('resize',fit);
  start();
})();
