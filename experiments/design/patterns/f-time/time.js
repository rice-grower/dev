'use strict';
(()=>{
  const $=q=>document.querySelector(q);
  const board=$('#board'),dialog=$('dialog');
  const station=typeof station82==='undefined'?null:station82;
  const covers=!!station||new URLSearchParams(location.search).has('covers');
  let onCover=covers;
  if(covers&&!station){
    $('.title span').textContent='稲星霜　 /　 MAC　40';
    $('h1').textContent='時を進める　／　次の一年へ';
    $('#question').textContent='山霞を植えて1年後へ。最初に止まる週と到着する週は？　右上のアイコンで表紙を切り替え、［進行予定］で詳しく読めます。';
  }
  const titles=covers?timeCovers.titles:{A:'行き先と日付を一覧で読む',B:'二年の暦に重ねる',C:'進める長さで選ぶ',D:'途中の作業と到着を分ける'};
  const samples=station?Object.keys(station.starts):['plant','due','resume','arrived'];
  const keys=Object.keys(titles);
  const initialView=covers?'C':'D';
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  // 第13週に植えた初作。年をまたいでも、到着予定は通算週のまま保持する。
  const year=w=>Math.ceil(w/48);
  const week=w=>(w-1)%48+1;
  const season=w=>'春夏秋冬'[Math.floor((week(w)-1)/12)];
  const month=w=>Math.ceil(week(w)/4)+'月第'+((w-1)%4+1)+'週';
  const date=w=>year(w)+'年目　'+month(w);
  const short=w=>year(w)+'年目 第'+week(w)+'週';
  const stamp=w=>season(w)+'　'+month(w);
  const act=(id,label)=>`<button data-do="${id}">${label}</button>`;
  let view,start,s,source,timer;
  function reset(id){
    stop();
    onCover=covers;
    start=samples.includes(id)?id:samples[0];
    const resumed=start==='resume',arrived=start==='arrived';
    s={now:resumed?33:arrived?61:13,plan:resumed?{from:13,to:61}:null,
      harvest:resumed||arrived?33:0,units:resumed||arrived?1:0,old:start==='due'?2:0,
      held:false,wait:'',pick:resumed?'resume':arrived?'sow':'year',instant:false,busy:false};
    if(station)Object.assign(s,station.starts[start]);
  }
  function load(){
    const [v,id]=location.hash.slice(1).split('-');
    view=['grid','full',...keys].includes(v)?v:initialView;
    dialog.close();reset(id);draw();
  }
  function options(){
    const rows=['1週間後','1か月後','1季節後','1年後'].map((label,i)=>({
      id:['week','month','season','year'][i],label,to:s.now+[1,4,12,48][i]
    }));
    rows.push({id:'reap',label:'収穫できる時期まで',to:s.harvest?null:Math.max(s.now,33),
      reason:'栽培中の稲がありません',now:'今週収穫できます'});
    rows.push({id:'sow',label:'次の作付機会まで',to:s.units?Math.max(s.now,61):null,
      reason:s.old?'今年の畑は使用済み':s.harvest&&s.now<=64?'山霞はまだ未採取です':'植えられる種籾がありません',now:'今週作付できます'});
    return rows;
  }
  function selection(){
    if(s.pick==='resume'&&s.plan)return {id:'resume',label:'予定を再開する',to:s.plan.to};
    return options().find(o=>o.id===s.pick);
  }
  function due(w){
    if(w===16&&s.old)return '小雨の使用期限';
    if(w===64&&s.harvest)return s.units?'山霞の使用期限':'山霞の採取期限';
    return '';
  }
  // 到着週の作業はまだ行える。途中の確認は、その週を終える直前。
  function firstStop(to){
    for(let w=s.now;w<=to;w++){
      if(w===33&&w>s.now&&!s.harvest)return {at:w,label:'収穫するか決める'};
      if(w<to&&due(w))return {at:w,label:due(w)};
      if(w===38&&w<to&&!s.harvest)return {at:w,label:'週末に自動収穫'};
    }
    return null;
  }
  function choice(o,body){
    return `<button data-pick="${o.id}" aria-pressed="${s.pick===o.id}" aria-disabled="${!o.to}">
      <span class="mark">${!o.to?'−':s.pick===o.id?'✓':''}</span>${body}</button>`;
  }
  const distance=o=>!o.to?'—':o.to===s.now?'今週':'+'+(o.to-s.now)+'週';
  const arrival=o=>!o.to?o.reason:o.to===s.now?o.now:date(o.to);
  function list(rows){
    return `<div class="list28">
      <div class="legend28"><span>行き先</span><span>到着予定</span><span>年内の週</span><span>経過</span></div>
      ${rows.map(o=>choice(o,`<b>${o.label}</b><span class="${!o.to?'why':''}">${arrival(o)}</span>
      <span>${o.to?'第'+week(o.to)+'週':''}</span><strong>${distance(o)}</strong>`)).join('')}</div>`;
  }
  function bands(o){
    const stop=firstStop(o.to);
    const route=(y)=>`<div class="track"><span>${y}年目</span>
      ${repeat(48,i=>{
        const w=(y-1)*48+i+1;
        const state=w===s.now?'today':w===o.to?'target':w===stop?.at?'halt':w>s.now&&w<o.to?'between':'';
        return `<i class="${state}">${w===s.now?'▼':w===o.to?'◆':w===stop?.at?'○':''}</i>`;
      })}</div>`;
    return `<div class="bands28">
      <div class="ticks"><span>月</span>${repeat(12,i=>`<span>${i+1}</span>`)}</div>
      ${route(year(s.now))}${route(year(s.now)+1)}
      <div class="row guide">▼ 今週　○ 作業　◆ 到着<span class="push">${stop?stop.label+'　／　'+short(stop.at):'途中の作業なし'}</span></div>
    </div>`;
  }
  function taskRows(rows){
    return `<div class="taskrows">${rows.map(o=>choice(o,`<b>${o.label}</b><span class="push">${arrival(o)}</span><strong>${distance(o)}</strong>`)).join('')}</div>`;
  }
  function dial(n){
    const ticks=repeat(48,i=>`<path transform="rotate(${i*7.5} 42 42)" d="M42 3v${i%4?3:6}" stroke="currentColor" opacity=".55"/>`);
    return `<svg viewBox="0 0 84 84" aria-hidden="true">${ticks}
      <g fill="none" stroke="currentColor" stroke-width="4">
      <circle cx="42" cy="42" r="29" opacity=".15"/>
      <circle cx="42" cy="42" r="29" pathLength="48" stroke-dasharray="${n} 48" transform="rotate(-90 42 42)"/></g>
      <text x="42" y="47" text-anchor="middle" font-family="monospace" font-size="16" fill="currentColor">+${n}</text></svg>`;
  }
  function durations(rows,round){
    return `<div class="durations ${round?'dials':''}">${rows.slice(0,4).map(o=>choice(o,`<b>${o.label}</b>
       ${round?dial(o.to-s.now):`<strong>${distance(o)}</strong>`}<span>${short(o.to)}</span>`)).join('')}</div>`;
  }
  function calendar(rows,o){
    return bands(o)+durations(rows,false)+taskRows(rows.slice(4));
  }
  function clocks(rows){
    return `<div class="sub28">暦で選ぶ<span>一周 48週</span></div>${durations(rows,true)}
      <div class="sub28">作業で選ぶ<span>今週なら、その場で開く</span></div>${taskRows(rows.slice(4))}`;
  }
  function route(rows,o){
    const stop=firstStop(o.to);
    const step=(label,w,detail)=>`<div><small>${label}</small><b>${w?short(w):'そのまま進む'}</b><span>${detail}</span></div>`;
    return `<div class="route28">${step('出発',s.now,stamp(s.now))}
      ${step(stop?stop.label:'途中の作業',stop?.at,stop?stop.at===o.to?'到着週に選ぶ':stop.at===38?'週末に処理':'残り '+(o.to-stop.at)+'週':'—')}
      ${step(o.to===s.now?'今週の作業':'到着予定',o.to,stamp(o.to))}</div>
      <div class="routes">${rows.map(o=>choice(o,`<b>${o.label}</b><span class="push">${arrival(o)}</span><strong>${distance(o)}</strong>`)).join('')}</div>`;
  }
  function resume(){
    if(!s.plan)return '';
    const o={id:'resume',to:s.plan.to};
    return `<div class="resume28">${choice(o,`<b>巡りの契り</b><span>${date(o.to)}まで</span><strong>あと${o.to-s.now}週</strong>`)}
        ${act('cancel','予定を取り消す')}</div>`;
  }
  function preview(o){
    const stop=firstStop(o.to);
    const note=o.to===s.now?'週は進みません。作業の内容を開きます。':
      stop?short(stop.at)+'　'+stop.label+(stop.at===o.to?'（到着週）':stop.at===38?'':stop.at===33?'ために、一度止まります。':'で一度止まります。'):
      '途中で止まる作業はありません。';
    const label=o.to===s.now?'今週の作業を開く':o.id==='resume'?o.label:'時を進める';
    return `<div class="preview28"><div class="row"><b>${date(o.to)}　／　第${week(o.to)}週</b><strong class="push">${distance(o)}</strong></div>
      <small>${s.plan&&s.pick!=='resume'&&o.to!==s.now?'別の予定に変更　／　':''}${note}</small>
      <div class="row"><div class="speeds">${['通常','瞬時'].map((t,i)=>`<button data-speed="${i}" aria-pressed="${s.instant===!!i}">${t}</button>`).join('')}</div>
      ${act('go',label+icon('right'))}</div></div>`;
  }
  function moving(){
    return `<section class="moving"><div>暦をめくっています</div>
      <b>${short(s.now)}</b><p>${stamp(s.now)}</p>
      <progress max="${s.plan.to-s.plan.from}" value="${s.now-s.plan.from}"></progress>
      <p>${date(s.plan.to)} まで　あと ${s.plan.to-s.now}週</p>
      ${act('skip','残りの演出を省く')}</section>`;
  }
  function panel(k){
    const o=selection();
    const layout=()=>{
      const rows=options();
      if(!onCover)return `<div class="layout28">${({A:list,B:calendar,C:clocks,D:route})[covers?'D':k](rows,o)}</div>`;
      return timeCovers.layout(k,{s,o,stop:firstStop(o.to),rows,choice,short,week,season,station});
    };
    return `<section class="time28 ${s.plan?'planned':''}"><div class="instrument-name">TIME　 /　 48 WEEKS${covers&&!s.busy?timeCovers.tabs(onCover,view):''}</div>
      <div class="row head"><strong>時を進める</strong><b class="push">${date(s.now)}　／　第${week(s.now)}週</b></div>
      ${s.busy?moving():`${resume()}${layout()}${preview(o)}`}</section>`;
  }
  function book(k){
    const phase=s.now>48?'empty':s.harvest?'done':s.now>=33?'ready':'growing';
    const label={empty:'未作付',growing:'栽培中',ready:'収穫可能',done:'収穫済み'}[phase];
    const line={empty:'田に水が戻り、空が映る。',growing:s.now===13?'植えたばかりの苗が、水面に並ぶ。':'風が抜けるたび、葉の裏が光る。',
      ready:'一面の穂が、畦に向かって頭を垂れる。',done:'束ねた稲の向こうまで、畦が見える。'}[phase];
    const side=(id,ic,title,note)=>act(id,icon(ic)+`<span>${title}<small>${note}</small></span>`);
    const event=s.now===61?'去年の今日、あなたは山霞を植えました。':s.harvest?'山霞　／　1年目 第'+s.harvest+'週に収穫':'山霞　／　1年目 第13週に作付';
    return `<article class="notebook"><div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 第一圃場
      <b class="push">${season(s.now)}</b><em></em>${icon('calendar',16)} ${date(s.now)}　第${week(s.now)}週</div>
      <div class="motif"><div class="land"><small>${season(s.now)}　／　${year(s.now)}年目</small>
      <strong>${phase==='empty'?'第一圃場':'山霞　／　自殖'}</strong><p>${line}</p><div>＋　FIG. 01　 /　 PADDY FIELD</div></div>
      ${fieldScene(phase,week(s.now),season(s.now))}</div>
      ${panel(k)}
      <aside><h2>${icon('calendar')} 今週の手帳</h2><p>第一圃場　／　${label}</p>
        ${side('work','grain','今週の作業',workLabel())}
        ${side('seed','seed','種籾を見る','手元　'+(s.old+s.units)+' 単位')}
        ${side('plan','calendar','進行予定',s.plan?'あと '+(s.plan.to-s.now)+' 週':'予定なし')}
        <div class="index-info">今年の畑<b>${label}</b></div>
        <div class="index-info">配合待機<b>${s.held?'小雨':'なし'}</b></div>
      </aside>
      <div class="bottom">${act('history',icon('book')+' '+event)}
        <span class="push">1年 48週　／　1季節 12週</span><button disabled data-menu>パネルを選ぶ　⌃</button></div></article>`;
  }
  function workLabel(){
    if(s.old&&s.now===16)return '小雨の使用期限';
    if(!s.harvest)return s.now>=33?(s.wait==='last'?'最終週まで待機中':'今週収穫できます'):'第33週から収穫';
    if(s.now===64)return s.units?'山霞の使用期限':'山霞の採取期限';
    if(s.now>64)return '今週の作業なし';
    if(!s.units)return '種籾を採れます';
    return s.now>=61?'今週作付できます':year(s.now)===1?'翌年の第13週から作付':'第13週から作付';
  }
  function fit(){
    const size=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+size+')';
    $('#viewport').style.width=board.offsetWidth*size+'px';
    $('#viewport').style.height=board.offsetHeight*size+'px';
  }
  function draw(focus){
    const many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?keys:[view]).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong>
      <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const [key,value] of Object.entries({view,start})){
      document.querySelectorAll('nav [data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===value));
    }
    history.replaceState(null,'','#'+view+'-'+start);
    if(station)station.paint(board,week(s.now),s.busy);
    fit();
    if(station&&focus==='.caption')focus='.time28 [aria-pressed=true]';
    if(focus)$(`[data-case="${source}"] ${focus}`)?.focus({preventScroll:true});
  }
  function show(title,body,buttons=act('close','閉じる')){
    $('#detail').textContent=title;
    $('#content').innerHTML=body;
    $('#buttons').innerHTML=buttons;
    if(!dialog.open)dialog.showModal();
    $('#buttons button').focus();
  }
  function remaining(){
    return s.plan?`<p>巡りの契り　／　${short(s.plan.to)}まで、あと${s.plan.to-s.now}週</p>`:'';
  }
  function work(){
    if(!s.harvest&&s.now>=33){
      if(s.wait){
        show('今週収穫できます',`<p>山霞　／　第${s.now}週</p>第38週末まで待つと自動で収穫します。${remaining()}`,act('close','戻る')+act('harvest','今週収穫する'));
        return;
      }
      show('山霞を収穫できます',`<p>${short(s.now)}　／　収穫期は第33〜38週です。</p>${remaining()}`,
        act('wait','もう少し待つ')+act('harvest','今週収穫する')+act('last','最終週まで待つ'));
    }else if(s.harvest&&s.now<=64&&!s.units){
      show('山霞から種籾を採る',`<p>1年目 第${s.harvest}週の収穫　／　収量 35</p>
        <p>採取上限は4単位。今回は1単位を採る見本です。後から追加できません。</p>
        <p>期限　2年目 第16週末</p>${remaining()}`,act('close','保留する')+act('collect','1単位を採る'));
    }else if(s.now>=61&&s.units){
      show('今週作付できます','<p>第一圃場　／　山霞　第2世代　1単位</p>作期は第13〜16週です。候補を開いたところで、この見本は終了です。作付は確定していません。');
    }else if(s.old&&s.now===16&&!s.held){
      show('小雨を基幹親として待機させる',`<p>山霞　／　小雨　2 → 1単位</p>使用する1単位は、待機を取り消しても戻りません。${remaining()}`,act('close','戻る')+act('hold','1単位を使って待機'));
    }else{
      show('今週の作業',workLabel()+remaining());
    }
  }
  function expiry(){
    const amount=s.now===16?'小雨　／　使用 '+s.old+'単位':s.units?'山霞　／　使用 1単位':'山霞　／　採取 最大4単位';
    show('今週を終える前に',`<p>${short(s.now)}　／　今週末で機会を失います。</p>
      <div class="warning">1件　　<b>${amount}</b></div>${remaining()}`,
      act('return','今週の作業に戻る')+act('pass','このまま時を進める'));
  }
  function stop(){
    clearTimeout(timer);
    if(s)s.busy=false;
  }
  function pause(){
    stop();
    s.pick=s.plan?'resume':'week';
    draw('.caption');
  }
  function advance(fast,confirmed=false){
    s.busy=true;
    while(s.now<s.plan.to){
      if(due(s.now)&&!confirmed){
        pause();expiry();return;
      }
      confirmed=false;
      if(s.now===16)s.old=0;
      if(s.now===38&&!s.harvest)s.harvest=38;
      if(s.now===64)s.units=0;
      s.now++;
      const arrived=s.now===s.plan.to;
      if(arrived)s.plan=null;
      if(s.now===33){
        pause();work();return;
      }
      if(arrived){
        pause();
        $('#status').textContent=short(s.now)+'に到着';
        if(s.now>=61&&s.now<=64&&s.units)show('今週作付できます','<p>'+short(s.now)+'に着きました。</p>山霞　第2世代　1単位　／　作期は第16週末まで。作付はまだ確定していません。');
        return;
      }
      if(!fast){
        draw('[data-do="skip"]');
        timer=setTimeout(()=>advance(false),115);return;
      }
    }
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset,a=d.do;
    if(dialog.open){
      if(!dialog.contains(b))return;
      dialog.close();
      if(a==='pass'){advance(s.instant,true);return}
      if(a==='return'){work();return}
      if(a==='close')return;
      if(a==='harvest')s.harvest=s.now;
      if(a==='wait'||a==='last')s.wait=a;
      if(a==='collect')s.units=1;
      if(a==='hold'){s.old--;s.held=true}
      s.pick=s.plan?'resume':'week';
      draw('.caption');
      if(a==='harvest')work();
      return;
    }
    if(b.id==='reset'||(station&&d.start))view=initialView;
    if(b.id==='reset'||d.start){reset(d.start);draw();return}
    if(s.busy){
      if(a==='skip'){stop();advance(true)}
      return;
    }
    source=b.closest('[data-case]')?.dataset.case;
    if(d.view){
      view=d.view;draw(source?'.caption':null);
      if(source)document.activeElement.scrollIntoView({block:'nearest'});
      return;
    }
    if(d.cover){
      onCover=true;
      source=view=d.cover;
      draw(`[data-cover="${view}"]`);return;
    }
    if(d.sheet){
      onCover=d.sheet==='cover';
      draw(`[data-sheet="${d.sheet}"]`);return;
    }
    if(d.speed!==undefined){
      s.instant=d.speed==='1';
      draw(`[data-speed="${d.speed}"]`);return;
    }
    b.focus({preventScroll:true});
    if(d.pick){
      if(b.getAttribute('aria-disabled')==='true'){
        const o=options().find(o=>o.id===d.pick);
        show(o.label,o.reason+'。'+(o.id==='sow'?'未採取の収穫物や待機中の片親は作付候補に含めません。':''));
        return;
      }
      s.pick=d.pick;
      draw(`[data-pick="${s.pick}"]`);return;
    }
    switch(a){
      case 'go':{
        const o=selection();
        if(o.to===s.now){work();return}
        if(o.id!=='resume')s.plan={from:s.now,to:o.to};
        advance(s.instant);return;
      }
      case 'work':work();return;
      case 'cancel':
        s.plan=null;if(s.pick==='resume')s.pick='week';
        draw(`[data-pick="${s.pick}"]`);return;
      case 'history':show('山霞の記録','1年目 第13週　／　第一圃場に山霞を作付。'+(s.harvest?' <p>1年目 第'+s.harvest+'週に収穫しました。</p>':''));return;
      case 'seed':show('種籾を見る',`<p>手元の小雨　${s.old}単位　／　配合待機　${s.held?'小雨':'なし'}</p>
        <p>山霞の初収穫から採った種籾　${s.units}単位</p>${workLabel()}`);return;
      case 'plan':show('進行予定',s.plan?short(s.plan.from)+' に出発。'+remaining():'今は予定がありません。');return;
    }
  });
  dialog.addEventListener('cancel',()=>{if(!s.busy)$('#status').textContent=short(s.now)+'の手帳に戻りました'});
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  document.body.classList.toggle('export',new URLSearchParams(location.search).has('export'));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',load);
  load();
})();
