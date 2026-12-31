'use strict';
(()=>{
  const $=s=>document.querySelector(s),board=$('#board'),dialog=$('dialog');
  const titles={A:'評価の原簿',B:'二枚の栞',C:'四十八週の星盤',D:'風鈴の夜'};
  // 比較表はA〜D、手帳の切り替えは表紙から。
  const views=Object.keys(titles),panelOrder=['D','A','B','C'];
  const symbols={A:'fold',B:'book',C:'dial44',D:'bell44'};
  Object.assign(icons,{
    dial44:'M12 2a10 10 0 1 1-.01 0M12 5v2m0 10v2M5 12h2m10 0h2M12 12l4-4',
    bell44:'M12 2v3M4 13a8 8 0 1 1 16 0Q12 16 4 13ZM12 14v3l-5 4 1 1 6-3-2-2'
  });
  const {stars,seal,night,dial}=starArt;
  // 閲覧専用。収穫物と種籾を分け、同数でも配列中の評価順を保つ。
  const rec=(stage,year,week,n)=>({stage,year,week,n});
  const cases={
    summer:{name:'夏音',variety:'玉響',gen:17,harvest:[rec('収穫時',27,42,4)],
      seed:[rec('採取時',27,43,3),rec('再評価',28,20,3)],fact:['耐暑性','92.0']},
    moon:{name:'月影',variety:'玉響',gen:17,harvest:[rec('収穫時',27,42,4)],
      seed:[rec('採取時',27,43,5),rec('再評価',28,20,2)],fact:['醸造適性','99.0']},
    boat:{name:'笹舟',variety:'笹舟',gen:2,harvest:[rec('収穫時',1,26,4)],
      seed:[rec('採取時',1,26,1)],parent:rec('導入時',1,9,4)},
    first:{name:'山霞',variety:'山霞',gen:2,harvest:[rec('収穫時',1,33,3)],seed:[]}
  };
  const labels={summer:'夏音　／　同じ星',moon:'月影　／　あの日の風',boat:'笹舟　／　採取直後',first:'山霞　／　未採取'};
  const wisdom='第一の叡智';
  const when=r=>`${r.year}年目　第${r.week}週`;
  const typeName={seed:'種籾',harvest:'収穫物'};
  const btn=(a,label,attr='')=>`<button data-act="${a}" ${attr}>${label}</button>`;
  const toggle=(data,label,pressed)=>`<button ${data} aria-pressed="${pressed}">${label}</button>`;
  const note=(r,title)=>`<div class="read44"><div><b>${title}</b><small>${when(r)}　${wisdom}</small></div>${stars(r.n)}</div>`;
  let view,scene,type,index,seedIndex,source,restore;
  const item=()=>cases[scene],records=()=>item()[type],current=()=>records()[index];
  function sample(key,t,i){
    scene=key;
    type=t==='harvest'||!item().seed.length?'harvest':'seed';
    seedIndex=type==='seed'&&i==='0'?0:Math.max(0,item().seed.length-1);
    index=type==='seed'?seedIndex:0;
    draw();
  }
  function page(k){
    const rows=records();
    const head={A:`<div class="logtitle"><b>${typeName[type]}の評価履歴</b><span>評価日順　／　${rows.length}件</span></div>`,B:'',C:dial(rows,index),D:night};
    return head[k]+rows.map((r,i)=>{
      const title=`${typeName[type]}・${r.stage}`,date=when(r),rank=stars(r.n);
      let body;
      if(k==='A')body=`<span class="no44">0${i+1}</span><span><strong>${title}</strong><small>${date}　${wisdom}</small></span>${rank}`;
      if(k==='B')body=`${seal(i>0)}<strong>${title}</strong><span class="date44">${date}</span><small>${wisdom}</small>${rank}`;
      if(k==='C')body=`<strong>${title}</strong><small>${date}</small>${rank}<small>${wisdom}</small>`;
      if(k==='D')body=`<strong>${title}</strong><small>${date}　${wisdom}</small>${rank}`;
      return toggle(`class="event44" data-event="${i}"`,body,index===i);
    }).join('');
  }
  function panel(k){
    const r=item(),row=current(),seedPage=type==='seed';
    const formats=panelOrder.map(v=>toggle(`data-view="${v}" title="${titles[v]}" aria-label="${titles[v]}"`,icon(symbols[v],18),view===v)).join('');
    return `<section class="history44">
      <div class="instrument-name">POTENTIAL　 /　 LOG${formats}</div>
      <div class="head44 row"><h2>星霜の一頁</h2><span class="push">${r.name}</span><small>${r.name===r.variety?'':r.variety+'　'}第${r.gen}世代</small>${btn('about',icon('info',16)+' 星の読み方')}</div>
      <div class="type44 row">${toggle('data-kind="harvest"','収穫物',!seedPage)}
      ${toggle('data-kind="seed" '+(r.seed.length?'':'disabled'),'種籾'+(r.seed.length?'':'　―　未採取'),seedPage)}</div>
      <div class="art44 ${k}">${page(k)}</div>
      <div class="selection44 row"><div><small>${typeName[type]}の秘めたる力　／　${wisdom}</small>
        <b>${index?'青天の霹靂による再評価':typeName[type]+'・'+row.stage}</b>
        <span class="date44">${when(row)}</span></div>
        ${btn('record',stars(row.n)+icon('right',16),`aria-label="星${row.n}つ　選んだ記録を開く"`)}</div>
      <div class="actions44 row">${seedPage?btn('compare','収穫時と比べる')+btn('hints',icon('light',16)+' 余白の叡智'):
        '<small>収穫した日に測った星を表示しています。</small>'}
        ${seedPage&&r.fact?btn('wind',icon('bell44')+' 青天の霹靂','class="push wind44"'):
          btn('record','記録を開く','class="push"')}</div>
    </section>`;
  }
  function book(k){
    const r=item(),grain=type==='seed';
    const link=(a,ic,t,sub)=>btn(a,icon(ic)+`<span>${t}<small>${sub}</small></span>`);
    const intro=grain?(r.fact?'手元に残る種籾はありません。':'この秋、採取した一粒。'):'収穫した日の一穂。';
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> 系譜　／　秘めたる力<b class="push">第一圃場</b><em></em>評価の記録</div>
      <div class="motif"><div class="bookline">＋　FIG. 44　 /　 ${grain?'SEED':'HARVEST'}
        <h2>${r.name}</h2><p>${r.variety}　第${r.gen}世代<br>${intro}</p></div>
        <svg class="plate" viewBox="0 0 464 668" aria-hidden="true"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>
        ${grain?`<g transform="translate(232 302)"><circle r="166" stroke="#888" fill="#fff"/>
          <circle r="176" stroke="#777" fill="none" stroke-width="6" stroke-dasharray="1 6"/>
          ${seed(1)}<path d="M-30 78L-172 214H-205" stroke="#444" fill="none"/><text x="-205" y="244" font-size="18">${when(r.seed[0])}　採取</text></g>`:earDrawing}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 系譜の索引</h2><p>星霜の一頁</p>
        ${link('select','seed','一作を選ぶ','四つの見本')}
        ${link('record','fold','評価の記録',typeName[type]+'・'+current().stage)}
        ${grain&&r.fact?link('wind','bell44','青天の霹靂','あの日の風'):link('about','info','星の読み方','秘めたる力について')}
        <div class="stamp44">${typeName[type]}の記録　${records().length}件<br>${wisdom}</div></aside>
      <div class="bottom">${btn('about',icon('info')+' 星の読み方')}<span class="push">閲覧用の見本</span>
      ${btn('select','一作を選ぶ　⌃','class="seed-switch"')}${btn('views','パネルを選ぶ　⌃','data-menu')}</div>
    </article>`;
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform=`scale(${z})`;
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const one=view.length===1;
    board.className=one?'one':view;
    board.innerHTML=(one?[view]:views).map(k=>`<div data-format="${k}"><button class="caption" data-view="${one?'grid':k}"><b>${k}</b>
      <strong>${titles[k]}</strong><span class="push">${one?'四案へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.case===scene);
    $('#question').textContent=type==='harvest'?'収穫物に残るのは、収穫した日の記録。種籾の評価とは別に読み返せます。':
      item().fact?'同じ一作を四つの見方で。評価を選び、［青天の霹靂］でその日に判明した一項目を読み返せます。':
      '笹舟を自殖した年。［収穫時と比べる］で、採った種籾と収穫物を並べられます。';
    history.replaceState(null,'','#'+[view,scene,type,index].join('-'));
    window.chime92?.paint(board);
    fit();
    const scope=board.querySelector(`[data-format="${source}"]`)||board;
    if(restore)scope.querySelector(restore)?.focus({preventScroll:true});
    const r=current();
    $('#notice').textContent=`${item().name}　${typeName[type]}　${r.stage}　${when(r)}　${wisdom}　星${r.n}つ`;
  }
  function show(title,html){
    $('#title').textContent=title;
    $('#message').innerHTML=html;
    if(!dialog.open)dialog.showModal();
    else dialog.querySelector('[data-act=close]').focus();
  }
  function readings(){
    const hints=['収穫した米と、次の春に託した種籾。同じ穂から生まれたものにも、違いがあります。','星は、受け継いだものによって、その輝きを変えることがあるようです。','星が少なくなったことで、あなたの望む米に近づいていることもあります。残った因子や、次の秋の収穫を確かめてみてください。','失われて初めて、姿を現すものもある。','種籾に残るものが、すべてとは限らない。'];
    return hints.map((h,i)=>`<details><summary>${['同じ穂から','星の輝き','望む米','失うもの','残るもの'][i]}</summary><p>${h}</p>${i===1?'<details><summary>もう少し読む</summary><p>親のすべてを受け継ぐとは限りません。<br>また、受け継がなかったことで、<br>新たな個性が際立つこともあるようです。</p></details>':''}</details>`).join('');
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const d=b.dataset,r=item();
    if(!dialog.open){
      source=b.closest('[data-format]')?.dataset.format;
      restore=b.matches('[data-menu],.seed-switch')?'.bottom [data-act="'+d.act+'"]':null;
    }
    if(d.view){
      if(b.closest('.instrument-name'))restore=`.instrument-name [data-view="${d.view}"]`;
      view=d.view;dialog.close();draw();return;
    }
    if(d.case){dialog.close();sample(d.case);return}
    if(d.kind){
      if(d.kind===type)return;
      type=d.kind;index=type==='seed'?seedIndex:0;
      restore=`[data-kind="${type}"]`;draw();return;
    }
    if(d.event!=null){
      index=+d.event;
      if(type==='seed')seedIndex=index;
      restore=`[data-event="${index}"]`;draw();return;
    }
    const identity=`${r.name}　／　第${r.gen}世代`;
    switch(d.act){
      case 'close':dialog.close();break;
      case 'views':show('パネルを選ぶ',panelOrder.map(v=>toggle(`data-view="${v}"`,titles[v],view===v)).join(''));break;
      case 'select':show('一作を選ぶ',Object.entries(labels).map(([s,l])=>toggle(`data-case="${s}"`,l,scene===s)).join(''));break;
      case 'about':show('秘めたる力','<p>この米には、まだ知られていない個性があります。<br>今の叡智で測ることのできる、その個性の強さを示しています。</p><details><summary>もう少し読む</summary><p>星の多い米が、あなたの望む米とは限りません。</p></details>');break;
      case 'hints':show('余白の叡智',readings());break;
      case 'record':show(identity,note(current(),typeName[type]+'・'+current().stage)+(index?btn('wind','青天の霹靂　／　あの日の風'):''));break;
      case 'wind':
        if(type==='seed'&&r.fact)show('青天の霹靂　／　あの日の風',
          `<p>${identity}・種籾<br>${when(r.seed[1])}　夏　5月第4週　／　保有数量 0</p>
           <div class="fact44"><span>${r.fact[0]}</span><span>${r.fact[1]}</span></div>`+
          note(r.seed[0],'解放直前の星')+note(r.seed[1],'解放直後の星')+'<p>日付はそれぞれの星を測った時点です。</p>');
        break;
      case 'compare':
        show('収穫時と比べる',`<p>${identity}</p>`+note(r.harvest[0],'収穫物・収穫時')+note(r.seed[0],'種籾・採取時')+
          (r.parent?'<details><summary>自殖した親を辿る</summary>'+note(r.parent,'笹舟　第1世代・導入種籾')+'</details>':''));
        break;
    }
  });
  function open(){
    const [v,s,t,i]=location.hash.slice(1).split('-');
    view=[...views,'grid','full'].includes(v)?v:panelOrder[0];
    restore=null;
    sample(Object.hasOwn(cases,s)?s:'summer',t,i);
  }
  addEventListener('resize',fit);
  addEventListener('hashchange',open);
  window.chime92?.setup(draw);
  open();
})();
