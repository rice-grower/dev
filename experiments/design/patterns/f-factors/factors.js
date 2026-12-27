// 四案の比較と、同じ二作の項目別表示で図を共有する。
(() => {
  const variants = {
    A: ['ゼロを挟む', '上下の棒'],
    B: ['一行ずつ照らす', '比較表'],
    C: ['甘みをたどる', '合流図'],
    D: ['差を拾う', '共通の目盛り']
  };
  const views = ['発現結果', '保有因子', '発現効果'];
  const sheet = document.querySelector('#sheet');
  const nav = document.querySelector('nav');
  const test = document.querySelector('#test');
  const picker = window.factorPicker; // switch.html のみ。四案の比較は元の状態で残す。
  const printing = new URLSearchParams(location.search).has('export');
  document.body.classList.toggle('printing', printing);
  const gold=picker&&factorExamples.golden;
  let view = 2;
  let hint = false;

  const label = (x,y,s,cls='',anchor='middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${s}</text>`;
  const line = (d,cls='') => `<path d="${d}" class="${cls}"/>`;
  const both = draw => [0,1].map(i=>draw(i,141+i*280)).join('');
  const svg = (desc,body) => `<svg class="diagram" viewBox="0 0 562 268" role="img" aria-label="${desc}">${body}</svg>`;
  const split = line('M281 16V252','divider');
  const year = ['今年の米','去年の米'];
  let trait;
  const value = (i,k) => trait.crops[i].amounts[k].toFixed(2);
  const direction = k => trait.name+(k?' −':' ＋');
  const rows = (data,emphasis) => `<div class="ledger">${data.map(([key,a,b],i)=>
    `<div class="${emphasis.includes(i)?'emphasis':''}"><span>${a}</span><b>${key}</b><span>${b}</span></div>`).join('')}</div>`;

  const extent=()=>gold&&trait.crops.some(c=>Math.max(...c.amounts)>3)?6:3;
  function bars(){
    return split + both((i,x)=>{
      const unit=96/extent();
      const [up,down]=trait.crops[i].amounts.map(n=>n*unit);
      const [plus,minus]=trait.crops[i].goldAmounts.map(n=>n*unit);
      return [-3,-2,-1,0,1,2,3].map(t=>{
        const y=134-t*32;
        return line(`M${x-84} ${y}h${t?116:184}`,t?'guide':'baseline')+
          label(x-96,y+5,(t>0?'+':'')+t*extent()/3,'tick','end');
      }).join('') +
      line(`M${x} 38v192`, 'dashed') +
      `<rect x="${x-26}" y="${134-up}" width="52" height="${up}" fill="#fafafa"/>
       <rect x="${x-26}" y="134" width="52" height="${down}" fill="url(#shade)"/>` +
      (gold?`<rect x="${x-26}" y="${134-up}" width="52" height="${plus}" fill="#f2c86c"/>
       <rect x="${x-26}" y="${134+down-minus}" width="52" height="${minus}" fill="url(#goldShade)"/>`:'')+
      line(`M${x-28} 134h56`,!up&&!down?'zero':'seam') +
      label(x+40,140-Math.max(up,24),value(i,0),'digit','start') +
      label(x+40,140+Math.max(down,24),value(i,1),'digit','start') +
      label(x,23,direction(0),'direction') + label(x,256,direction(1),'direction');
    });
  }

  function flow(){
    return split + both((i,x)=>{
      const route = i ? 'dashed' : 'route';
      const input = (dx,sign) => {
        const u=x+dx,k=dx<0?0:1;
        const fraction=trait.crops[i].goldAmounts[k]/(trait.crops[i].amounts[k]||1);
        return `<rect x="${u-52}" y="20" width="104" height="72" rx="4" class="${i?'empty':'source'}"/>`+
          label(u,45,trait.name+' '+sign,trait.name.length>=5?'long-direction':'direction')+label(u,76,value(i,k),'digit')+
          (fraction?`<rect x="${u-48}" y="84" width="96" height="4" fill="#eee"/>
            <rect x="${u-48}" y="84" width="${96*fraction}" height="4" fill="#f2c86c"/>`:'');
      };
      return input(-60,'＋') + input(60,'−') +
        line(`M${x-60} 92v12q0 24 24 24h72q24 0 24-24V92M${x} 128v40`,route)+
        `<circle cx="${x}" cy="128" r="6" fill="${i?'#282828':'white'}" stroke="white"/>`+
        line(`M${x-6} 162l6 6 6-6`,'baseline')+
        label(x,194,'合成効果','direction')+label(x,230,trait.crops[i].total,'total');
    });
  }

  function tracks(){
    // 上段と下段はどちらも絶対量。起点と相手で目盛りを変えない。
    return [direction(0),direction(1)].map((name,k)=>{
      const y=20+128*k;
      return label(12,y+16,name,trait.name.length>=5?'long-direction':'direction','start')+
        [0,1,2,3].map(t=>label(128+112*t,y+16,t*extent()/3,'tick')+
          line(`M${128+112*t} ${y+24}v76`,'guide')).join('') +
        both(i=>{
          const v=y+44+i*36, n=336/extent()*trait.crops[i].amounts[k];
          const part=336/extent()*trait.crops[i].goldAmounts[k];
          return label(24,v+5,i?'○  去年':'●  今年','series','start')+
            line(`M128 ${v}h336`,'divider')+
            line(`M128 ${v}h${n}`,'route')+
            (part?line(`M${128+n-part} ${v}h${part}`,'gold-track'):'')+
            (i?line(`M128 ${v}h336`,'compare-line'):'')+
            `<circle cx="${128+n}" cy="${v}" r="7" fill="${i?'#282828':'white'}" stroke="white" stroke-width="2"/>`+
            label(538,v+6,value(i,k),'digit','end');
        });
    }).join('') + line('M20 134H542','divider');
  }

  function result(){
    const {scale:[lo,hi],name,crops,unit,diff,same}=trait;
    const ticks=lo===-3?6:4;
    const points=crops.map(c=>49+464*(c.score-lo)/(hi-lo));
    const title=`${name}　今年 ${crops[0].display}${unit}、去年 ${crops[1].display}${unit}`;
    // 同値の印だけを目盛りの上下に分ける。横位置は二作とも実測値のまま。
    if (window.cycleStudy?.split && same) {
      const x=points[0], dx=x>410?-20:20, anchor=dx<0?'end':'start';
      return svg(title,
        label(281,52,'収穫時の'+name,'direction')+
        line('M49 134H513','baseline')+
        series(21,i=>line(`M${49+i*23.2} 128v12`,'divider'))+
        line(`M${x} 102V166`,'baseline')+
        `<circle cx="${x}" cy="102" r="8" fill="white"/>
         <circle cx="${x}" cy="166" r="8" fill="#292929" stroke="white" stroke-width="2"/>`+
        label(x+dx,108,'今年  '+crops[0].display+unit,'digit',anchor)+
        label(x+dx,172,'去年  '+crops[1].display+unit,'digit',anchor)+
        series(ticks+1,i=>label(49+i*464/ticks,198,lo+i*(hi-lo)/ticks,'tick'))+
        label(281,236,'今年と去年の差　'+diff+unit,'direction'));
    }
    return svg(title,
      label(281,52,'収穫時の'+name,'direction')+
      line('M49 134H513','baseline')+
      series(21,i=>line(`M${49+i*23.2} 134v${i%5?6:12}`,'divider'))+
      series(ticks+1,i=>label(49+i*464/ticks,170,lo+i*(hi-lo)/ticks,'tick'))+
      `<circle cx="${points[1]}" cy="134" r="14" fill="#292929" stroke="white" stroke-width="2"/>
       <circle cx="${points[0]}" cy="134" r="7" fill="white" stroke="#292929"/>`+
      (same?label(points[0],105,crops[0].display,'total'):
        label(152,100,'● '+crops[0].display,'digit')+label(410,100,'○ '+crops[1].display,'digit'))+
      label(281,224,'今年と去年の差　'+diff+unit,'direction'));
  }

  function content(key,mode){
    const {crops,name,standard}=trait;
    if(mode===0) return result();
    if(mode===1 && picker) return picker.holdings(trait);
    if(mode===1) return rows([
      ['甘み ＋','複数',test.checked?'1 個':'なし'],['甘み −','複数','なし'],
      ['保有状況','正負ともに保有',test.checked?'正のみ保有':'保有なし']
    ],[0,1]);
    if(key==='B') return rows([
      ['品種標準',standard,standard],[direction(0),value(0,0),value(1,0)],[direction(1),value(0,1),value(1,1)],
      ['合成効果',...crops.map(c=>c.total)],['標準との差',...crops.map(c=>c.diff)]
    ],[1,2]);
    const chart={A:bars,C:flow,D:tracks}[key];
    return svg(name+'　'+crops.map((c,i)=>`${year[i]} ＋${value(i,0)}、−${value(i,1)}、${c.state}`).join('。'),chart());
  }

  function panel(key,mode){
    const {name,crops,standard,unit}=trait;
    const facts=crops.map(c=>{
      if(mode===0) return '品種標準 '+standard+unit;
      if(picker&&mode===1) return name+'の因子'+(c.count?'　'+c.count+'個':'なし');
      return c.state;
    });
    const sub=crops.map((c,i)=>{
      if(mode===0) return '標準との差 '+c.diff+unit;
      if(mode===1){
        if(picker) return c.state==='保有・未発現'?c.state:c.countText;
        return !i?'甘み＋と甘み−':test.checked?'発現度 0％　伝達率 100％':'甘みへの作用なし';
      }
      if(!['B','C'].includes(key)) return '合成 '+c.total;
      if(picker) return c.countText;
      return !i?'正負ともに複数':test.checked?'甘み＋のみ':'正負ともになし';
    });
    return `<div class="reading">
      <div class="pair">${both(i=>`<div>
        <div class="crop">${i?'○':'●'}　${year[i]}<i></i><small>収穫時</small>${window.cycleStudy?.counts?
          `<span class="fixed-count">保有数 <b>${crops[i].count}</b> 個</span>`:''}</div>
        <div class="score"><span class="${name.length>=5?'long-label':''}">${name}</span>
          <strong class="${crops[i].display.length>3?'compact-value':''}">${crops[i].display}</strong>${unit?`<small>${unit}</small>`:''}</div>
      </div>`)}</div>
      ${content(key,mode)}
      <div class="pair findings">${both(i=>`<div><strong>${facts[i]}</strong><small>${sub[i]}</small></div>`)}</div>
    </div>`;
  }

  function overview(){
    return `<div class="factor-board">${Object.entries(variants).map(([key,[title,method]])=>
      `<button class="tile" data-key="${key}" aria-label="${key} ${title}を F 案で見る">
        <span class="factorCaption"><b>${key}</b>${title}<small>${method}</small>${icon('right')}</span>
        ${panel(key,2)}
      </button>`).join('')}</div>`;
  }

  function instrument(key,mode){
    const {name,same,diff,unit}=trait;
    const factorCaption = [same?`${name}は同じ${trait.crops[0].display}${unit}。因子の内訳には違いがあります。`:
      `今年と去年の${name}の差は ${diff}${unit} です。`,
      picker?'伝達率は、種籾を採るときにその因子が残る確率です。':'保有している因子が、すべて種籾に残るとは限りません。',
      trait.note][mode];
    const parts=trait.crops.map(c=>c.goldAmounts.map(v=>v.toFixed(2)).join(' / '));
    const breakdown=gold&&mode===2?`<em>${window.rankStudy?"昇格":"◆ 黄金"}分（＋ / −）</em>今年　${parts[0]}　　去年　${parts[1]}`:factorCaption;
    const clue=trait.index===0?'同じ甘さの米でも、同じように甘くなるとは限らない。':
      '今年の一膳に現れたものと、種籾に残りやすいものを比べてみよう。';
    return `<main>
        ${picker?traitNavigator.heading(trait):`<div class="instrument mono">${icon('grain',16)} TASTE　 /　 01　 /　 SWEETNESS <i></i></div>`}
        <div class="identity row">${picker?traitNavigator.selector(trait):'<h1>甘み</h1><span class="tag">共通点</span>'}
          ${picker?picker.viewTitle(views[mode]):''}
          <div class="view-switch push">${views.map((name,i)=>`<button data-view="${i}" aria-pressed="${mode===i}">${name}</button>`).join('')}</div>
        </div>
        ${picker?picker.legend(key,mode,trait):''}
        ${panel(key,mode)}
        <div class="footnote row">${icon(hint?'light':'info')}${hint?clue:breakdown}</div>
      </main>`;
  }

  function full(key,list=null){
    const named=gold&&!document.querySelector('#dense').checked;
    const observation=named?'ひと口目は、ほのかな甘み。<br>あとから、香りが追いかけてきます。':picker&&document.querySelector('#dense').checked?
      'ひと口目は控えめな甘み。<br>去年の一膳と比べてみたくなります。':
      'ひと口目の甘みも、後に残る香りも、<br>去年の一膳を思い出します。';
    const motif = (window.rankStudy?rankStudy.plant():figure(0,0)).replace('</svg>',`</svg><div class="bookmark">${icon('grain',24)}
      <div>今回の収穫<strong>${named?'稲光こまち　／　第12世代':'今年の米　／　収穫時'}</strong><p>${observation}</p></div></div>`);
    return `<article class="window indexed metered vF">
      <header class="row"><div class="lights"><i></i><i></i><i></i></div>${icon('book')}農業手帳<span class="rule"></span><strong>収穫結果</strong>
        <span class="push">第一圃場</span><span class="rule"></span>${icon('calendar',17)}今年の収穫</header>
      ${motif}
      ${list?list.main:instrument(key,view)}
      <aside class="rail"><h2>${icon('book')}この一作</h2><p class="sub">第一圃場　／　今年</p>
        <div class="rail-links">
          <div class="waypoint row">${icon('seed')}<div>親の記録<small>導入時・収穫時</small></div></div>
          <div class="waypoint row" aria-current="page">${icon('grain')}<div>収穫結果<small class="${trait.name.length>=5?'long-trait':''}">${list?'因子一覧　'+list.label:trait.name+'　'+views[view]}</small></div></div>
          <div class="waypoint row">${icon('fold')}<div>採取確認<small>未採取</small></div></div>
        </div>
        ${window.rankStudy&&named?rankStudy.rail():`<div class="memory">${icon('compare')}<div>比較相手<strong>去年の米　収穫時</strong></div></div>
        <div class="memory">${icon('branch')}<div>${gold&&list?'今年の内訳':'比較項目'}<strong class="trait-memory">${list?.breakdown||(list?'公開因子　全12種類':trait.category+' ／ '+trait.name)}</strong></div></div>`}
      </aside>
      <footer class="row">
        ${list?list.help:`<button data-hint aria-pressed="${hint}">${icon('light')}${hint?'ヒントを閉じる':'余白の叡智'}</button>
        ${picker?`<button class="push" data-list>${icon('left')}因子一覧</button>`:''}`}
        ${picker?traitNavigator.footerSelector(!!list):''}
        ${list?list.menu:picker?picker.panelMenu(views,view):`
          <button class="outline push" data-view="${view===0?1:0}">${views[view===0?1:0]}</button>
          <button class="primary" data-view="${view===2?1:2}">${views[view===2?1:2]}を見る ${icon('right')}</button>`}
      </footer>
    </article>`;
  }

  const current = () => Object.hasOwn(variants,location.hash.slice(1)) ? location.hash.slice(1) : '';
  function fit(){
    const w=sheet.offsetWidth,h=sheet.offsetHeight;
    const narrow=innerWidth<=840;
    const scale=printing?1:Math.min(1,(innerWidth-24)/w,narrow?1:Math.max(600,innerHeight-nav.offsetHeight-64)/h);
    sheet.style.transform=`scale(${scale})`;
    Object.assign(sheet.parentElement.style,{width:w*scale+'px',height:h*scale+'px'});
  }
  function render(){
    trait=picker?traitNavigator.current():factorExamples.read(0,test.checked);
    if(picker){
      sheet.innerHTML=picker.render(full,instrument);
      if(factorList.visible) factorList.restore();
      fit();
      return;
    }
    const key=current();
    nav.innerHTML=[['',['四案を並べる']],...Object.entries(variants)].map(([k,[name]])=>
      `<button data-key="${k}" aria-pressed="${k===key}">${k?k+'　':''}${name}</button>`).join('');
    sheet.innerHTML=key?full(key):overview();
    fit();
  }
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs><pattern id="shade" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="#555"/><path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="white" stroke-width="2"/>
    </pattern>
    <pattern id="goldShade" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="#674d22"/><path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="#ffda84" stroke-width="2"/>
    </pattern></defs></svg>`);
  if(picker) picker.init(render,mode=>{view=mode; hint=false;});
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b) return;
    if(picker && picker.handle(b,e.detail===0)) return;
    if(b.hasAttribute('data-key')) { location.hash=b.dataset.key; return; }
    if(b.hasAttribute('data-view')) { view=Number(b.dataset.view); hint=false; }
    else hint=!hint;
    const next=b.hasAttribute('data-hint')?'[data-hint]':b.closest('footer')?'footer .'+b.classList[0]:`.view-switch [data-view="${view}"]`;
    render();
    if(e.detail===0) sheet.querySelector(next).focus();
  });
  document.addEventListener('keydown',e=>{
    if(picker) return;
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key==='Escape') location.hash='';
    if(/^[1-4]$/.test(e.key)) location.hash=Object.keys(variants)[Number(e.key)-1];
  });
  test.addEventListener('change',render);
  if(!picker) window.addEventListener('hashchange',()=>{view=2; hint=false;render();});
  window.addEventListener('resize',fit);
  render();
})();
