// 因子一覧。選択中の項目と一覧の読み位置を別々に覚えておく。
const factorList=(()=>{
  const gold=factorExamples.golden, study=window.rankStudy;
  if(gold){
    document.body.classList.add('gold');
    document.querySelector('#dense').nextSibling.textContent=' 今年を120個の例に替える';
    document.querySelector('[data-page=launch]').textContent='黄金入り　A・C';
    document.querySelector('[data-page=all]').textContent='全四形式';
    const link=document.querySelector('#example');
    link.href='switch.html#list';
    link.textContent='通常のみの例';
    document.title='通常・黄金品種因子 ｜ 将来版の試作';
    document.querySelector('#sample-note').textContent=
      '← → で因子を切り替え、Esc で一覧へ　／　黄金は仮値1.5。白銀・白輝・稲華の効果差は未反映です。';
  }
  if(study){
    document.title='白銀・白輝・稲華 ｜ 因子一覧';
    document.querySelector('[data-page=launch]').textContent='三段階　A・C';
    document.querySelector('#sample-note').textContent='見た目の比較用。昇格分は仮値1.5で共通。稲の格と因子の格は別々に表示します。';
  }
  const goldTotal=(traits,i)=>traits.reduce((n,t)=>n+t.crops[i].goldCount,0);
  const labels=['二作比較','今年の米','去年の米'];
  const routes=['list','year','last'];
  const categories=[...new Set(factorExamples.choices.map(t=>t.category))];
  const menuSymbols=[icons.compare,icons.grain,icons.calendar];
  const dense=document.querySelector('#dense');
  const newPage=()=>({filter:0,scroll:0,folded:new Set(),row:''});
  let visible=false,scope=0,positions=labels.map(newPage);
  let refresh,setView,returning=false;
  const position=()=>positions[scope];
  const total=(traits,i)=>traits.reduce((n,t)=>n+t.crops[i].count,0);
  const chevron='<svg width="16" height="16" aria-hidden="true"><path d="M5 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  function kernels(group,sign){
    const count=group.length;
    const goldCount=group.filter(row=>row[3]).length;
    return `<span class="kernels k${sign}" aria-label="${sign?'マイナス':'プラス'}${count}個${study?group.map(row=>'、'+study.names[row[3]||0]).join(''):gold?'、うち黄金'+goldCount+'個':''}">
      ${count?group.map(row=>study&&row[3]?study.mark(row[3]):row[3]?'<i class="gem"></i>':'<i></i>').join(''):'<span>―</span>'}
    </span>`;
  }
  function matrix(traits){
    const columns=i=>`<div class="harvest-head"><strong>${i?'○':'●'}　${labels[i+1]}<small>${gold?`${total(traits,i)}個<em>${study?"昇格 ":"◆"}${goldTotal(traits,i)}</em>`:total(traits,i)+' 個'}</small></strong>
      <div class="crop-grid"><span>収穫値</span><span>＋</span><span>−</span></div></div>`;
    return `<div class="matrix">
      <div class="matrix-head"><b>項目</b>${columns(0)}${columns(1)}</div>
      ${traits.map((t,i)=>{
        const category=t.category!==traits[i-1]?.category;
        const name=categories.indexOf(t.category);
        const id='item-'+i;
        return `<button data-inspect="${i}" data-entry="${id}" class="matrix-row ${category?'start':''}" aria-current="${position().row===id}">
          <span class="trait-name"><small>${category?['食味','米粒','生産','生育'][name]:''}</small>${t.name}</span>
          ${t.crops.map(c=>`<span class="crop-grid"><b>${c.display}${t.unit?`<small>${t.unit}</small>`:''}</b>
            ${kernels(c.groups[0],0)}${kernels(c.groups[1],1)}</span>`).join('')}
          ${chevron}
        </button>`;
      }).join('')}
    </div>
    <div class="list-note row">${study?study.legend+"　― 保有なし":gold?'<span class="kernels" style="width:16px"><i></i></span>通常品種因子　<em>◆ 黄金品種因子</em>　― 保有なし':'<span class="kernels"><i></i></span>籾一粒で因子1個　　― 保有なし'}<span class="push">行を選んで因子の内訳へ</span>${icon('right',16)}</div>`;
  }

  function gauge(n){
    return `<span class="rate"><i style="--rate:${n}%"></i>${n}%</span>`;
  }
  // 同じ品種に由来する二つの因子も、一覧と内訳で一つずつ照合する。
  function copy(group,index,sign,trait){
    const origin=group[index][0];
    const matches=group.filter(row=>row[0]===origin);
    const n=matches.indexOf(group[index]);
    return {id:`${trait}-${sign}-${origin}-${n}`,label:origin+(matches.length>1?'①②③'[n]:'')};
  }
  function records(t,stacks){
    const crop=t.crops[scope-1];
    return crop.groups.map((group,sign)=>{
      const origins=new Map();
      for(const row of group){
        if(!origins.has(row[0])) origins.set(row[0],[]);
        origins.get(row[0]).push(row);
      }
      return Array.from(origins,([origin,rows])=>{
        const title=`${t.name} ${sign?'−':'＋'}`;
        const key=`${t.index}-${sign}-${origin}`;
        const stacked=rows.length>1;
        if(stacked) stacks.push(key);
        const open=!position().folded.has(key);
        const bundle=stacked?`<button class="record stack" data-stack="${key}" aria-expanded="${open}">
          <b>${title}</b><span>${origin}</span><span>${rows.length}個の重ね掛け　／　2個目の効率 80％</span>${chevron}</button>`:'';
        if(!open) return bundle;
        return bundle+rows.map(row=>{
          const [,expression,transfer]=row;
          const {id,label}=copy(group,group.indexOf(row),sign,t.index);
          return `<button class="record ${stacked?'nested':''}" data-entry="${id}" data-inspect="${t.index}" aria-current="${position().row===id}">
            <b>${title}</b><span class="origin">${study?study.mark(row[3]):gold?(row[3]?'<em aria-label="黄金">◆</em>':'<i aria-label="通常">◇</i>'):''}${label}</span>
            ${gauge(expression)}${gauge(transfer)}${chevron}</button>`;
        }).join('');
      }).join('');
    }).join('');
  }
  function ledger(traits){
    const state=position();
    const sections=['全分類',...categories];
    const rows=traits.filter(t=>!state.filter||t.category===sections[state.filter]);
    const count=total(rows,scope-1);
    const stacks=[];
    const entries=rows.map(t=>records(t,stacks)).join('');
    const folded=stacks.some(key=>state.folded.has(key));
    return `<div class="record-filter">
      ${sections.map((category,i)=>`<button data-filter="${i}" aria-pressed="${state.filter===i}">${category}</button>`).join('')}
      <strong class="push">${count} 個${gold?`　<em>${study?"昇格":"◆"} ${goldTotal(rows,scope-1)}</em>`:''}</strong>
    </div>
    <div class="record-sheet">
      <div class="record columns"><span>因子</span><span>由来品種</span><span>発現度</span><span>伝達率</span></div>
      <div class="scroll-records" aria-label="${labels[scope]}の公開因子" role="region">
        ${entries}
      </div>
    </div>
    <div class="list-note row">${study?study.legend:gold?'<span>◇ 通常品種因子</span>　<em>◆ 黄金品種因子</em>':icon('info',16)+'伝達率は種籾を採るときに残る確率です。'}
      ${stacks.length?`<button class="push" data-fold-all>${folded?'すべて展開':'重なりを畳む'}</button>`:
        `<span class="push">行を選んで因子の内訳へ</span>${icon('right',16)}`}
    </div>`;
  }

  function screen(){
    const traits=factorExamples.choices.map((_,i)=>traitNavigator.read(i));
    const main=`<main class="catalog">
      <div class="instrument mono">${icon('grain',16)} 公開因子　/　12 TRAITS　/　HARVEST <i></i></div>
      <div class="row list-heading"><h1>因子一覧</h1>
        <div class="view-switch push">${labels.map((name,i)=>`<button data-scope="${i}" aria-pressed="${i===scope}">${name}</button>`).join('')}</div>
      </div>
      ${scope?ledger(traits):matrix(traits)}
    </main>`;
    return {main,breakdown:gold?`通常 ${total(traits,0)-goldTotal(traits,0)}　${study?"昇格":"黄金"} ${goldTotal(traits,0)}`:'',label:labels[scope],menu:panelPicker.markup(labels,scope,menuSymbols),
      help:`<span class="row list-guide">${icon('book')}収穫時の記録　／　${scope?labels[scope]:'今年と去年'}</span>`};
  }

  function restore(){
    const scroller=document.querySelector('.scroll-records');
    if(scroller){
      const state=position();
      scroller.scrollTop=state.scroll;
      scroller.addEventListener('scroll',()=>{state.scroll=scroller.scrollTop;});
    }
    if(returning){
      const row=document.querySelector('.catalog [aria-current=true]');
      row?.focus({preventScroll:true});
      returning=false;
    }
  }
  function inspect(index,row){
    const scroller=document.querySelector('.scroll-records');
    if(scroller) position().scroll=scroller.scrollTop;
    position().row=row||'';
    traitNavigator.select(index);
    visible=false;
    setView(1,scope,row);
    refresh();
    document.querySelector('[data-list]').focus({preventScroll:true});
  }
  function back(){
    visible=true;
    returning=true;
    refresh();
  }
  function changeScope(index){
    scope=index;
    refresh();
  }
  function route(hash){
    visible=routes.includes(hash)||hash==='max';
    if(visible) scope=hash==='max'?1:routes.indexOf(hash);
    if(hash==='max') dense.checked=true;
  }
  function reset(){
    positions=labels.map(newPage);
    scope=0;
    dense.checked=false;
  }
  function init(render,select){
    refresh=render;
    setView=select;
    dense.addEventListener('change',()=>{positions=labels.map(newPage);refresh();});
    document.addEventListener('keydown',e=>{
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey) return;
      if(e.key==='Escape'&&!visible&&document.querySelector('[data-list]')){
        e.preventDefault();
        back();
      }
      if(!visible||!e.target.matches?.('[data-entry],[data-stack]')) return;
      const dir={ArrowUp:-1,ArrowDown:1}[e.key];
      if(!dir) return;
      e.preventDefault();
      const rows=Array.from(document.querySelectorAll('[data-entry],[data-stack]'));
      rows[rows.indexOf(e.target)+dir]?.focus();
    });
  }
  function handle(b,keyboard){
    const d=b.dataset;
    if(d.list!==undefined){back();return true;}
    if(!visible) return false;
    const state=position();
    const scroller=document.querySelector('.scroll-records');
    if(scroller) state.scroll=scroller.scrollTop;
    let focus;
    if(d.scope!==undefined){
      changeScope(Number(d.scope));
      focus=`[data-scope="${d.scope}"]`;
    }else if(d.inspect!==undefined){
      inspect(Number(d.inspect),d.entry);
      return true;
    }else if(d.filter!==undefined){
      state.filter=Number(d.filter);
      state.scroll=0;
      state.row='';
      refresh();
      focus=`[data-filter="${d.filter}"]`;
    }else if(d.stack!==undefined){
      if(!state.folded.delete(d.stack)) state.folded.add(d.stack);
      refresh();
      focus=`[data-stack="${d.stack}"]`;
    }else if(b.hasAttribute('data-fold-all')){
      const expand=document.querySelector('[data-stack][aria-expanded=false]');
      for(const el of document.querySelectorAll('[data-stack]')){
        if(expand) state.folded.delete(el.dataset.stack);
        else state.folded.add(el.dataset.stack);
      }
      state.scroll=0;
      refresh();
      focus='[data-fold-all]';
    }else return false;
    if(keyboard) document.querySelector(focus)?.focus();
    return true;
  }
  const selected=(year,id)=>scope===year&&position().row===id;
  return {init,screen,restore,route,reset,inspect,back,handle,changeScope,copy,selected,get visible(){return visible;}};
})();
