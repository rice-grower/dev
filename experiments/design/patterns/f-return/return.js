'use strict';
(() => {
  const $=s=>document.querySelector(s);
  const board=$('#board'), dialog=$('dialog'), moon=varieties52[0];
  const names={A:'短冊のとなりに',B:'つながらない二粒',C:'三つの種袋',D:'月白を、もう一度。'};
  const formats=['D','A','B','C'];
  const labels=['米屋の店先','種籾帳','系譜','三つの種袋'];
  const symbols=[
    'M3 4h18l1 6a3 3 0 0 1-5 2 4 4 0 0 1-5 0 4 4 0 0 1-5 0 3 3 0 0 1-5-2ZM4 14v7h16v-7M12 14v7M7 12l1-8m9 8-1-8',
    icons.book,icons.branch,'M5 3h14v5l2 12H3L5 8ZM5 8h14M12 8l-3 4m3-4 3 4'
  ];
  function controls(view,compact=false){
    const buttons=formats.map((k,i)=>`<button data-view="${k}" title="${labels[i]}" aria-label="${labels[i]}" aria-pressed="${view===k}">
      <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[i]}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"/></svg>
    </button>`).join('');
    const picker=compact?'<button class="pick57" data-trip="pick">パネルを選ぶ　⌃</button>':panelPicker.markup(labels,formats.indexOf(view),symbols);
    return `<div class="formats" role="group" aria-label="月白の見方">${buttons}</div>${picker}`;
  }
  const today='14年目　3月 第1週';
  const first={year:1,order:1,role:'嚆矢の一粒',units:0,state:'期限切れ',story:'農場で最初に迎えた月白。一度も植えずに春を終えた。最初の印はこの一粒に残る。'};
  const root={year:3,order:1,role:'夕凪の始祖',units:0,state:'使用済み',story:'この一粒から十一作。手元の「夕凪」は第12世代、10単位。夕凪の作付期限は14年目の3月第4週。'};
  const historyRows=[root,first];
  let selected=root;
  const num=n=>String(n).padStart(2,'0');
  const latest=()=>historyRows[0].year===14?historyRows[0].order:0;
  const ticket=r=>r.year+'年目・導入 '+num(r.order);
  const seal='<i class="firstSeed" aria-hidden="true"></i>';
  function recordButton(r,body,cls='',index=historyRows.indexOf(r)){
    return `<button class="${cls}" data-record="${index}">${body}</button>`;
  }
  function heading(title){
    return `<div class="head"><button data-log>導入履歴　${historyRows.length}件　›</button><h2>${title}</h2><span>${today}</span></div>`;
  }
  function action(){
    return `<button class="welcome" data-welcome>月白を迎える<span>1単位　→</span></button>`;
  }
  const next=()=>ticket({year:14,order:latest()+1});
  const cost='無料　・　週は進みません';
  function bottom(){
    return `<div class="bottom"><div>新しい第1世代　<span>${next()}</span><small>${cost}</small></div>${action()}</div>`;
  }
  function A(){
    return `<aside class="order70">${seedPage70.page({title:'月白',caption:'つきしろ　／　早生',note:'導入種籾　3月作付',foot:moon.intro})}</aside>
      <div class="book">${heading('月白の種籾帳')}
        <div class="table">
          <h3>手元の月白<small>今回の導入後</small></h3>
          <div class="quantity">${10+latest()} <em>単位</em> <b>→</b> <strong>${11+latest()} <em>単位</em></strong></div>
          <div class="line labels"><span>月白の記録</span><span>導入・採取</span><span>世代</span><span>手元</span></div>
          ${recordButton(first,`<span>${seal} 嚆矢の一粒</span><span>${ticket(first)}</span><span>第1世代</span><span>期限切れ</span>`,'line')}
          ${recordButton(root,`<span>夕凪の始祖</span><span>${ticket(root)}</span><span>第1世代</span><span>使用済み</span>`,'line')}
          <div class="line"><span>夕凪</span><span>13年目・第一圃場</span><span>第12世代</span><span>10単位</span></div>
          <div class="line highlight"><span>＋ 迎える月白</span><span>${next()}</span><span>第1世代</span><span>＋1単位</span></div>
          <p>${latest()?'今春の月白はすでに'+latest()+'単位。導入履歴で一粒ずつ見られます。':'夕凪の残数と期限はそのまま。新しい月白は別の枝になります。'}</p>
        </div>${bottom()}
      </div>`;
  }
  function B(){
    return `${heading('月白の系譜')}
      <div class="diagram">
        <div class="railLabel">育てた枝</div>
        ${recordButton(root,`<i class="land"></i><b>月白</b>第1世代　／　始祖<small>${ticket(root)}</small>`,'node parent')}
        <div class="link">自殖　11作</div>
        <div class="node child"><i></i><b>夕凪</b>第12世代　／　10単位<small>13年目・第一圃場</small></div>
        <div class="railLabel lower">新しい枝</div>
        <div class="node fresh"><i class="land"></i><b>月白</b>第1世代　／　1単位<small>${next()}</small></div>
        <div class="apart">ここから、別の系譜。<small>夕凪の世代や因子は引き継ぎません。</small></div>
        ${recordButton(first,`${seal} 農場の始まり　　月白　${ticket(first)}　／　期限切れ　›`,'origin')}
      </div>${bottom()}`;
  }
  function C(){
    function packet(r,note){
      return `<span class="tag">${r?r.role:'今春の一粒'}</span><i class="land"></i><b>月白</b>
        <small>${r?ticket(r):next()}</small><span class="packetNote">${note}</span>`;
    }
    return `${heading('月白を包む')}
      <div class="packets">
        ${recordButton(first,packet(first,'植えずに期限切れ'),'packet old')}
        ${recordButton(root,packet(root,'夕凪へ、十一作'),'packet used')}
        <div class="packet new">${packet(null,'新しい第1世代')}</div>
      </div>${bottom()}`;
  }
  function D(){
    return `<div class="order">
      <div class="dateLine"><span>${today}</span><button data-log>導入履歴　›</button></div>
      <h2>月白を、もう一度。</h2>
      <p>三年目の春に迎えた月白は、<br>十一作を経て、夕凪になりました。</p>
      <p>今年の月白には、<br>まだ、子も孫もいません。</p>
      <div class="stub"><small>新しい第1世代</small><strong>月白</strong><span>${next()}</span></div>
      <div class="price">${cost}</div>${action()}
      ${recordButton(root,'夕凪の始祖を辿る　›','ancestor')}
    </div>`;
  }
  const layouts={A,B,C,D};
  // 第57回は店の外にある種籾帳への往復だけを追加し、導入と履歴を共用する。
  const trip=window.shopTrip?.({board,layouts,controls,formats,today,latest,num,next,action,cost,
    ancestor:()=>recordButton(root,'夕凪の始祖を辿る　›','ancestor'),draw,fit});
  function fit(){board.style.setProperty('--zoom',$('.frame').clientWidth/1200)}
  function draw(){
    if(trip)return trip.draw();
    const grid=location.hash==='#grid';
    const hash=formats.includes(location.hash.slice(1))?location.hash.slice(1):'D';
    board.className=grid?'grid':'';
    board.innerHTML=(grid?Object.keys(names):[hash]).map(k=>`
      <article data-key="${k}">
        <a class="caption" href="#${grid?k:'grid'}"><b>${k}</b>${names[k]}<span>${grid?'一案で開く　↗':'四案に戻る　↖'}</span></a>
        <div class="frame"><section class="scene view${k}${grid?'':' adopted'}" aria-label="${names[k]}">${layouts[k]()}${grid?'':controls(k)}</section></div>
      </article>`).join('');
    for(const a of document.querySelectorAll('nav a')) a.setAttribute('aria-current',String(a.hash===(grid?'#grid':'#'+hash)));
    fit();
  }
  function select(index){
    const r=historyRows[index];
    selected=r;
    for(const b of $('#entries').children) b.setAttribute('aria-pressed',String(Number(b.dataset.record)===index));
    $('#facts').innerHTML=`<h3>${r===first?seal:''} 月白　${ticket(r)}</h3>
      <p>${r.year}年目 3月 第1週　／　第1世代　／　第1版</p>
      <strong>${r.role}　・　${r.state}　・　${r.units}単位</strong>
      <p>${r.story}</p>
      <div class="factors">導入時の公開因子　　発現度 ／ 伝達率
        ${moon.factors.map(([name,x,y])=>`<div>${name}<span>${x}%　／　${y}%</span></div>`).join('')}
      </div>`;
  }
  function show(index,added){
    $('#notice').textContent=today+'　／　月白の在庫 '+(10+latest())+'単位';
    $('#recordTitle').textContent=added?'月白を一粒、迎えました。':'月白の導入履歴';
    $('#entries').innerHTML=historyRows.map((r,i)=>recordButton(r,`<b>${r.role}</b><small>${ticket(r)}</small>`,'',i)).join('');
    select(index);
    dialog.showModal();
    $('#entries').children[index].focus();
  }
  $('#entries').onclick=e=>{
    const b=e.target.closest('button');
    if(b)select(+b.dataset.record);
  };
  function switchTo(key){
    if(trip)return trip.panel(key);
    history.replaceState(null,'','#'+key);
    draw();
  }
  panelPicker.init(i=>switchTo(formats[i]));
  board.onclick=e=>{
    const b=e.target.closest('button');
    if(!b||dialog.open||b.closest('.panel-picker')||e.detail>1) return;
    if(trip?.handle(b))return;
    if(b.dataset.view){
      const key=b.dataset.view;
      switchTo(key);
      board.querySelector(`[data-view="${key}"]`).focus({preventScroll:true});
      return;
    }
    if(b.hasAttribute('data-welcome')){
      historyRows.unshift({year:14,order:latest()+1,role:'迎え直した初代',units:1,state:'未使用',
        story:'新しい枝の一粒。今春の3月第4週まで使えます。夕凪は第12世代、10単位のままです。'});
      const key=b.closest('article').dataset.key;
      draw();
      board.querySelector('article[data-key="'+key+'"] .welcome').focus({preventScroll:true});
      show(0,true);
    }else if(b.hasAttribute('data-log'))show(historyRows.indexOf(selected),false);
    else if(b.hasAttribute('data-record'))show(Number(b.dataset.record),false);
  };
  $('.close').onclick=$('#dismiss').onclick=()=>dialog.close();
  $('#reset').onclick=()=>{historyRows.splice(0,historyRows.length-2);selected=root;trip?.reset();draw()};
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',()=>{dialog.close();trip?.route();draw();window.scrollTo(0,0)});
  draw();
})();
