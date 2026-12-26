// 第5回の四案を同じ収穫結果の中で切り替える。試作画面の状態はページ内だけで保持。
window.factorPicker = (() => {
  const charts = {
    A: ['上下の棒','M1 10H19 M5 8V2H9V8Z M11 12V18H15V12Z'],
    C: ['合流図','M2 2H8V7H2Z M12 2H18V7H12Z M5 7V11H15V7 M10 11V18 M7 15L10 18L13 15'],
    B: ['比較表','M2 3H18V17H2Z M2 8H18 M2 12H18 M7 3V17 M13 3V17'],
    D: ['共通の目盛り','M2 2V18 M2 6H13 M2 14H7 M14 4a2 2 0 1 0 .1 0 M8 12a2 2 0 1 0 .1 0']
  };
  const launch = ['A','C'];
  const pages = ['launch','all','compare','views'];
  let page='launch', active='A';
  let refresh, setView;
  const folded = new Set();
  const tabs=document.querySelector('#tabs');
  const viewTitle=name=>`<span class="view-title push">${name}</span>`;

  function panelMenu(views,view){
    const symbols=[
      'M2 12H7 M17 12H22 M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10 M12 11v2',
      'M3 6H5 M3 12H5 M3 18H5 M9 6H21 M9 12H18 M9 18H21',
      'M2 12H22 M6 9V3H11V9Z M13 15H18V21H13Z'
    ];
    return panelPicker.markup(views,view,symbols);
  }

  function initPanels(){
    tabs.checked=new URLSearchParams(location.search).get('tabs')!=='off';
    const showTabs=()=>document.body.classList.toggle('without-tabs',!tabs.checked);
    tabs.addEventListener('change',showTabs);
    showTabs();
    panelPicker.init(index=>{
      if(factorList.visible) factorList.changeScope(index);
      else {setView(index);refresh();}
    });
  }

  function legend(key,mode,trait){
    if(mode===0) return `<div class="legend row">● 今年の米　 ○ 去年の米　<span class="push mono">${trait.scale.join('–')}${trait.unit}</span></div>`;
    if(mode===1&&window.rankStudy) return `<div class="legend row">${rankStudy.legend}<span class="push">発現度・伝達率　0–100%</span></div>`;
    if(mode===1&&factorExamples.golden) return '<div class="legend row"><span>◇ 通常品種因子</span><em>◆ 黄金品種因子</em><span class="push">発現度・伝達率　0–100%</span></div>';
    if(mode===1) return '<div class="legend row">由来品種ごとの因子<span class="push">発現度・伝達率　<span class="mono">0–100%</span></span></div>';
    const keys=page==='all'?Object.keys(charts):launch;
    return `<div class="legend row">
      <span>＋ ${trait.directions[0]}</span><span>− ${trait.directions[1]}</span>
      <div class="chart-picker icons" role="group" aria-label="発現効果の表示形式">
      ${keys.map(id=>{
        const [name,path]=charts[id];
        return `<button data-chart="${id}" aria-label="${name}" aria-pressed="${key===id}">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><path d="${path}"/></svg></button>`;
      }).join('')}</div></div>`;
  }

  function gauge(n){
    return `<span class="rate"><i style="--rate:${n}%"></i>${n}%</span>`;
  }
  function group(year,direction,data,trait){
    if(!data.length) return '';
    const name=trait.name,crop=year?'去年':'今年',sign=direction?'−':'＋';
    const id=name+crop+sign;
    const open=!folded.has(id);
    return `<button class="bundle" data-group="${id}" aria-expanded="${open}" aria-label="${crop}の${name}${sign}、${data.length}個">
      <svg width="16" height="16" aria-hidden="true"><path d="M5 3l5 5-5 5" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>
      ${name} ${sign}<span class="push">${data.length} 個</span></button>
      ${open?data.map(([,expression,transmission,gold],i)=>{
        const copy=factorList.copy(data,i,direction,trait.index);
        const mark=window.rankStudy?rankStudy.mark(gold):factorExamples.golden?(gold?'<em aria-label="黄金">◆</em>':'<span aria-label="通常">◇</span>'):'';
        const sample=factorExamples.golden&&!trait.index&&!year&&!document.querySelector('#dense').checked;
        const track=direction?(i===0?3:null):({0:0,1:1,4:2})[i];
        const trace=window.rankStudy&&track!=null?rankStudy.trace(track):
          !direction&&i<2?`../f-lineage/index.html?badges&gold&copy=${i+1}#D`:null;
        const origin=sample&&trace?`<a href="${trace}" aria-label="${copy.label}の継承元へ" title="${copy.label}の継承元へ">${copy.label} ↗</a>`:copy.label;
        return `<div class="factor-line" aria-current="${factorList.selected(year+1,copy.id)}">
          <span>${mark}${origin}</span>${gauge(expression)}${gauge(transmission)}
        </div>`;
      }).join(''):''}`;
  }
  function holdings(trait){
    const {name,crops}=trait;
    const heading='<div class="factor-line headings"><span>由来品種</span><span>発現度</span><span>伝達率</span></div>';
    return `<div class="holdings">${crops.map(({groups,count},i)=>{
      if(count) return `<div class="${count>8?'crowded':''}">${heading}${group(i,0,groups[0],trait)}${group(i,1,groups[1],trait)}</div>`;
      return `<div class="no-factors">
        <svg width="116" height="116" viewBox="-58 -58 116 116" aria-hidden="true">
          <circle r="48" stroke="#aaa" fill="none" stroke-dasharray="3 5"/>
          <path d="M-56 0h16M40 0h16M0 -56v16M0 40v16" stroke="#aaa"/>
          ${seed(.26)}
        </svg><span>${name}に関わる因子は<br>持っていません。</span>
      </div>`;
    }).join('')}</div>`;
  }

  function readHash(){
    const hash=location.hash.slice(1);
    factorList.route(hash);
    page=pages.includes(hash)?hash:'launch';
    setView(hash==='result'?0:hash==='held'?1:2);
    if(page==='compare'||page==='views') folded.clear();
    if(page!=='all'&&!launch.includes(active)) active='A';
    if(hash==='C'||hash==='A') active=hash;
  }
  function init(render,select){
    traitNavigator.init(()=>{
      if(factorList.visible) factorList.inspect(traitNavigator.current().index);
      else render();
    });
    initPanels();
    factorList.init(render,(view,scope,row)=>{
      if(scope&&row){
        const sign=row.split('-')[1]==='0'?'＋':'−';
        folded.delete(traitNavigator.current().name+(scope===1?'今年':'去年')+sign);
      }
      select(view);
    });
    refresh=render;
    setView=select;
    readHash();
    window.addEventListener('hashchange',()=>{readHash();refresh();});
  }
  function render(full,instrument){
    tabs.disabled=factorList.visible||['views','compare'].includes(page);
    const currentPage=factorList.visible?'list':page;
    document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===currentPage));
    if(factorList.visible) return full(active,factorList.screen());
    if(!['views','compare'].includes(page)) return full(active);
    const panels=page==='views'?
      [['result','発現結果',0],['held','保有因子',1],[active,'発現効果',2]]:
      [['A','A　上下の棒',2],['C','C　合流図',2],['held','保有因子',1]];
    return `<div class="trio metered">${panels.map(([id,label,mode])=>`<div>
      <button data-open="${id}">${label}${icon('right')}</button>
      ${instrument(id,mode)}
    </div>`).join('')}</div>`;
  }
  function handle(b,keyboard){
    if(factorList.handle(b,keyboard)) return true;
    if(traitNavigator.handle(b,keyboard)) return true;
    const d=b.dataset;
    const trio=b.closest('.trio');
    const open=trio&&d.view!==undefined?['result','held',active][Number(d.view)]:
      trio&&d.chart&&page==='compare'?d.chart:d.open;
    const panel=trio?Array.from(trio.querySelectorAll('main')).indexOf(b.closest('main')):-1;
    let focus;
    if(b.closest('.panel-picker')) return true;
    if(d.chart&&!open){
      active=d.chart;
      focus=`[data-chart="${active}"]`;
    }else if(d.group){
      if(!folded.delete(d.group)) folded.add(d.group);
      focus=`[data-group="${d.group}"]`;
    }else if(d.page==='list'){
      if(['views','compare'].includes(page)) page='launch';
      history.replaceState(null,'','#list');
      factorList.back();
      return true;
    }else if(d.page || open || b.hasAttribute('data-reset')){
      if(b.hasAttribute('data-reset')){
        folded.clear();
        document.querySelector('#test').checked=false;
        active='A';
        traitNavigator.reset();
        factorList.reset();
      }
      history.replaceState(null,'','#'+(open||d.page||'launch'));
      readHash();
      focus='nav [aria-pressed=true]';
    }else return false;
    refresh();
    if(keyboard){
      const container=document.querySelectorAll('.trio main')[panel]||document;
      container.querySelector(focus)?.focus({preventScroll:true});
    }
    return true;
  }
  return {init,legend,holdings,render,handle,panelMenu,viewTitle};
})();
