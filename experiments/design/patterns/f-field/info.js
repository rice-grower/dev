'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board'),dialog=$('dialog');
  const stages={
    empty:{label:'未作付',week:13,line:'まだ、空だけが映っている。'},
    growing:{label:'栽培中',week:23,line:'風が抜けるたび、葉の裏が光る。'},
    ready:{label:'収穫可能',week:33,line:'一面の穂が、畦に向かって頭を垂れる。'},
    done:{label:'収穫済み',week:39,line:'束ねた稲の向こうまで、畦が見える。'}
  };
  const ids=Object.keys(stages);
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const date=w=>Math.ceil(w/4)+'月 第'+((w-1)%4+1)+'週';
  const season=w=>'春夏秋冬'[Math.floor((w-1)/12)];
  const btn=(action,label)=>`<button data-do="${action}">${label}</button>`;
  const crop=s=>s.solo?'空色（山霞）':'山霞 × 月白';
  const stage=s=>s.harvest?'done':!s.planted?'empty':s.week<33?'growing':'ready';
  function sample(k){
    return {week:stages[k].week,planted:k!=='empty',harvest:k==='done'?38:0,wait:'',solo:false,choosing:false};
  }
  let view,current;
  // 週の一目盛は10px。全場面で作期、生育、収穫の行と年内の位置を動かさない。
  function year(s){
    const now=s.week;
    const line=(label,from,to,last,mark)=>`<div class="band"><span>${label}</span><div>
      ${repeat(48,i=>{
        const w=i+1,hot=w>=from&&w<=to;
        const cls=!hot?'':w===mark?'event':w<=last?'elapsed':'period';
        return `<i class="${cls}"></i>`;
      })}</div></div>`;
    return `<div class="year" role="img" aria-label="年間48週。今は第${now}週。作期は第13〜16週、生育は20週間、収穫期は第33〜38週。">
      <div class="year-title row">${icon('calendar',18)}<b>山霞の暦</b><span>1年 48週</span>
        <span class="push">▧ 期間　■ 経過　◆ 記録　▼ 今週</span></div>
      <div class="quarters"><span>23年目</span>${['春','夏','秋','冬'].map(q=>`<b>${q}</b>`).join('')}</div>
      <div class="months27"><span>月</span>${repeat(12,i=>`<span>${i+1}</span>`)}</div>
      <div class="strips">
        ${line('作付期',13,16,0,s.planted?13:0)}
        ${line('生育',13,32,s.planted?now-1:0)}
        ${line('収穫期',33,38,0,s.harvest)}
        <div class="cursor" style="left:${84+(now-1)*10+5}px"></div>
      </div>
      <div class="week-nums"><span>週</span>${[1,13,25,37,48].map(n=>`<span style="left:${84+(n-1)*10+5}px">${n}</span>`).join('')}</div>
    </div>`;
  }
  function focusBand(s,k){
    const w=s.week;
    const rows={
      empty:['山霞の作付期','第13〜16週','今週植えると、収穫は第33〜38週。',13,4],
      growing:['生育の進み具合',(w-13)+' / 20 週','第13週に作付　／　収穫できるのは第33〜38週。',13,20],
      ready:['収穫できる週','第33〜38週',w===38?'今週が最後です。週末まで待つと自動で収穫します。':'今週を含めて '+(39-w)+' 週。第38週の終わりに自動で収穫します。',33,6],
      done:['今年の記録','第13週 → 第'+s.harvest+'週','次の山霞の作期は、24年目の第13〜16週です。',33,6]
    };
    const [label,count,hint,from,n]=rows[k];
    return `<div class="focus-band"><div class="row"><b>${label}</b><span class="push">${count}</span></div>
      <div class="zoom ${k}">${repeat(n,i=>{
        const wk=from+i,point=k==='done'?s.harvest:w;
        const cls=wk===point?'here':wk<point?'past':'';
        return `<span class="${cls}">${wk}</span>`;
      })}</div>
      <small>${hint}</small></div>`;
  }
  function actions(s,k){
    const w=s.week;
    if(k==='empty')return btn('choose','作付する　'+icon('right'));
    if(k==='growing')return btn('advance','収穫できる時期まで進む　'+icon('right'));
    if(k==='done')return btn('record','収穫の記録を見る　'+icon('book'));
    if(s.wait||w>33)return btn('harvest','今週収穫する　'+icon('grain'));
    return btn('harvest','今週収穫する')+btn('wait','もう少し待つ')+btn('last','最終週に収穫する');
  }
  function header(s,title){
    return `<div class="instrument-name">FIELD　01　 /　 23 · ${s.week}</div>
      <div class="row head"><strong>第一圃場</strong><span>${title}</span>
      <b class="push">23年目　${date(s.week)}　／　第${s.week}週</b></div>`;
  }
  function choosing(s){
    return `<section class="field">${header(s,'年に一作')}
      <div class="row pending">${icon('branch',16)} 作付待ち　山霞 × 月白<span class="push">期限　23年目 4月第4週末</span></div>
      ${fieldFork({now:true,pair:!s.solo,title:'山霞 × 月白'},s.solo?'solo':'pair','第16週末まで','空色')}
      <div class="decision"><div class="row"><b>${crop(s)}</b><span class="push">${s.solo?'空色　1 → 0 単位':'追加消費なし'}　／　収穫 第33〜38週</span></div>
        <small>${s.solo?'！ 山霞 × 月白 を植える最後の機会を失います。':'両親は使用済みです。作付待ちの枠が空きます。'}</small>
        <div class="row">${btn('cancel','畑に戻る')}${btn('plan','作付を確認する')}</div>
      </div></section>`;
  }
  function panel(s,k){
    if(s.choosing)return choosing(s);
    const w=s.week;
    const [subject,value,unit,context]={
      empty:['今植えられる品種','山霞','','作付待ち　山霞 × 月白'],
      growing:['収穫まで、あと',33-w,'週',crop(s)+'　／　生育 20 週'],
      ready:['今週を含めて、あと',39-w,'週',crop(s)+'　／　最終 第38週'],
      done:['山霞を収穫した週',s.harvest,'週目',crop(s)+(w>s.harvest?'　／　自動収穫':'　／　手動収穫')]
    }[k];
    const status={
      empty:'一面で年に一作。配合と空色から選べます。',
      growing:w===16?'今週末に使用期限を迎える種籾があります。':'第'+w+'週　／　'+date(w)+'　・　経過 '+(w-13)+' 週',
      ready:s.wait==='last'?'最終週の収穫を選択中。週を進めるまで、このままです。':s.wait?'待っています。今週のうちに収穫することもできます。':'今年の山霞が実りました。いつ穫りますか？',
      done:'今年の作付は終了。種籾はまだ採っていません。'
    }[k];
    return `<section class="field info">${header(s,stages[k].label)}
      <div class="metric"><div><small>${subject}</small><strong>${value}</strong> ${unit}</div>
        <div>${context}<small>${k==='empty'?'作付期限　今年4月第4週末':'作付　4月 第1週　／　第13週'}</small></div></div>
      ${year(s)}${focusBand(s,k)}
      <div class="choices"><p>${status}</p><div class="row">${actions(s,k)}</div></div></section>`;
  }
  function book(s,k){
    const w=s.week;
    const action=(id,ic,title,note)=>btn(id,icon(ic)+`<span>${title}<small>${note}</small></span>`);
    const canAdvance=k==='growing'||k==='ready'&&(s.wait||w>33);
    const info=s.choosing?'作付を検討中':k==='empty'?'今年はまだ空き':k==='done'?'今年の作付は終了':'今年の一作';
    const line=w===13&&s.planted?'植えたばかりの苗が、水面に並ぶ。':stages[k].line;
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 畑
        <b class="push">第一圃場</b><em></em>${icon('calendar',16)} 23年目　${date(w)}　第${w}週</div>
      <div class="motif"><div class="land"><small>${season(w)}　／　23年目</small>
        <strong>${s.planted?crop(s):'第一圃場'}</strong><p>${line}</p>
        <div>＋　FIG. 01　 /　 PADDY FIELD</div></div>${fieldScene(k,w,season(w))}</div>
      ${panel(s,k)}
      <aside><h2>${icon('grain')} 畑の手帳</h2><p>第一圃場　／　一面</p>
        ${action('dates','calendar','作期を見る','山霞　／　中生型')}
        ${action('parents','branch','配合の記録',!s.planted?'作付待ち　1 件':s.solo?'機会喪失':'小雨 × 忘れ香')}
        ${action('seeds','seed','種籾を見る',k==='done'?'今回の収穫は未採取':'手元の種籾')}
        <div class="index-info">今年の畑<b>${stages[k].label}</b></div>
        <div class="index-info">次の作業<b>${['作付','生育を待つ','収穫','種籾の採取'][ids.indexOf(k)]}</b></div>
      </aside>
      <div class="bottom">${btn('dates',icon('calendar')+' 週の内訳')}
        <span class="push">${info}</span>
        ${k==='ready'&&canAdvance&&w<38?btn('advance','第38週へ進む'):''}
        ${canAdvance?btn('next',w===38?'今週を終える　→':'1週間進める　→'):'<button disabled data-menu>パネルを選ぶ　⌃</button>'}
      </div></article>`;
  }
  function render(focus){
    const many=['full','grid'].includes(view);
    board.className=many?view:'one';
    board.innerHTML=(many?ids:[stage(current)]).map(k=>{
      const s=many?sample(k):current;
      const title=s.choosing?'作付する':stages[k].label;
      return `<div data-case="${k}"><button class="caption" data-view="${many?k:'full'}">
        <b>0${ids.indexOf(k)+1}</b><strong>${title}　／　第${s.week}週</strong>
        <span class="push">${many?'この場面を開く　↗':'四場面に戻る　↖'}</span></button>
        ${view==='grid'?panel(s,k):book(s,k)}</div>`;
    }).join('');
    document.querySelectorAll('nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===(many?view:stage(current))));
    fit();
    if(focus)$(focus)?.focus({preventScroll:true});
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function openView(id){
    view=ids.includes(id)||id==='grid'?id:'full';
    current=ids.includes(view)?sample(view):null;
    // ハッシュは見本の開始地点。個別の操作結果は保存しない。
    history.replaceState(null,'','#'+view);
    render();
  }
  function details(action,s){
    const plant=action==='plan',expiry=action==='expiry';
    if(!expiry)delete s.target;
    const messages={
      expiry:['第16週を終える前に',`<p>今週末で使用期限を迎える種籾</p><div class="warning"><b>小雨　2 単位</b>${s.solo?'':'<p><b>空色　1 単位</b></p>'}</div><p>第一圃場の山霞はそのまま育ちます。</p>第${s.target}週まで進めますか？`],
      plan:['この米を作付しますか？',`<p>第一圃場　／　23年目 4月 第1週</p>
        <p><b>${crop(s)}</b>　${s.solo?'空色　1 → 0 単位':'追加消費なし'}</p><p>収穫予定　第33〜38週</p>
        ${s.solo?'<div class="warning">今年、この畑で栽培できるのは一作だけです。次の配合を作付する機会が失われます。<p><b>山霞 × 月白　／　小雨 × 忘れ香</b><br>作付期限　23年目 4月第4週末</p>使用済みの親は戻りません。</div>':'両親は各1単位を使用済みです。' }`],
      dates:['山霞の作期',`<p>第13〜16週　作付できる期間</p><p>第13週に植えると20週後の第33週に実り、第38週まで穫れます。</p>◆ は作付・収穫の記録。▼ は今週です。`],
      parents:['山霞 × 月白',`<p>基幹親　小雨　／　提供親　忘れ香</p>第9週に忘れ香、第13週に小雨を各1単位使用。<p>${!s.planted?'成立済み。第16週末まで作付できます。':s.solo?'第13週に空色を植えたため、作付の機会を失いました。':'第13週に作付しました。追加消費はありません。'}</p>`],
      seeds:['手元の種籾',s.week>16?'小雨と空色は第16週末で使用期限を迎えました。':`小雨　2 単位　／　空色　${s.planted&&s.solo?0:1} 単位<p>使用期限　今年4月第4週末</p>`],
      record:['今年の収穫',`<p>${crop(s)}　／　第一圃場</p><p>作付　23年目 第13週<br>収穫　23年目 第${s.harvest}週　${s.week>s.harvest?'週末に自動収穫':'手動で収穫'}</p>
        種籾は未採取。24年目の第16週末まで採取できます。<p>山霞の次の作期は24年目の第13〜16週です。</p>`]
    };
    const [title,body]=messages[action];
    $('#detail').textContent=title;
    $('#content').innerHTML=body+(s.harvest&&action==='seeds'?'<p>今回の山霞は未採取です。採取期限は24年目の第16週末です。</p>':'');
    $('[data-plant]').hidden=!(plant||expiry);
    $('[data-plant]').textContent=expiry?'このまま時を進める':'この米を作付する';
    $('[data-close]').textContent=plant?'もう一度考える':expiry?'第16週に戻る':'閉じる';
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(dialog.open){
      if(b.hasAttribute('data-close')){dialog.close();return}
      if(b.hasAttribute('data-plant')&&current?.target){
        dialog.close();
        current.week=current.target;
        delete current.target;
        render('.caption');
      }else if(b.hasAttribute('data-plant')&&current?.choosing){
        dialog.close();
        current.choosing=false;
        current.planted=true;
        render('.caption');
      }
      return;
    }
    if(d.view){
      openView(d.view);
      if(b.classList.contains('caption')){$('.caption').focus();$('.caption').scrollIntoView({block:'nearest'})}
      return;
    }
    const action=d.do,k=b.closest('[data-case]').dataset.case;
    if(['dates','parents','seeds','record','plan'].includes(action)){
      b.focus();
      return details(action,current||sample(k));
    }
    if(!current){openView(k);window.scrollTo(0,0)}
    const s=current;
    let focus='.caption';
    if(d.pick){
      s.solo=d.pick==='solo';
      focus=`[data-pick="${d.pick}"]`;
    }else if(action==='choose'){
      s.choosing=true;
      focus='[data-pick="pair"]';
    }else if(action==='cancel'){
      s.choosing=false;
      s.solo=false;
      focus='[data-do="choose"]';
    }else if(action==='harvest'){
      s.harvest=s.week;
    }else if(action==='wait'||action==='last'){
      s.wait=action;
      focus='[data-do="next"]';
    }else if(action==='advance'||action==='next'){
      const before=stage(s);
      if(s.week===38)s.harvest=38;
      const target=action==='next'?s.week+1:s.week<33?33:38;
      if(s.week<=16&&target>16){
        s.week=16;
        s.target=target;
        render('[data-do="'+action+'"]');
        return details('expiry',s);
      }
      s.week=target;
      if(stage(s)===before)focus='[data-do="next"]';
    }
    render(focus);
  });

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&current?.choosing&&!dialog.open)$('[data-do="cancel"]').click();
  });
  function load(){dialog.close();openView(location.hash.slice(1))}
  document.body.classList.toggle('export',new URLSearchParams(location.search).has('export'));
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',load);
  load();
})();
