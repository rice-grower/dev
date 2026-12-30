'use strict';
window.shopTrip=({board,layouts,controls,today,latest,num,next,action,cost,ancestor,draw,fit})=>{
  const titles={A:'一行の帰り道',B:'藍の栞',C:'手帳ごと店先へ',D:'お預かりの半券',E:'栞と半券'};
  const initialView='E';
  const groups={grid:['A','B','C','D'],pair:['D','E']};
  // 店の履歴カーソルとは別に、出発時の袋を導入順で保持。0 は採取した夕凪。
  let bag=0, page='shop', panel='D', view;
  const $=s=>document.querySelector(s);
  const name=id=>id?'月白　導入 '+num(id):'夕凪';
  const generation=id=>id?'第1世代':'第12世代';
  const units=id=>id?1:10;
  const back=(content,cls='')=>`<button data-trip="back" class="back57 ${cls}" aria-label="種籾帳の${name(bag)}へ戻る">${content}</button>`;
  const stamp='<i class="crest57" aria-hidden="true"></i>';
  const historyButton=`<button data-log>導入履歴　›</button>`;
  const date=`<div class="dateLine"><span>${today}</span>${historyButton}</div>`;
  const full='月白を、もう一度。';
  const origin=()=>`${icon('book',24)} 種籾帳　／　${name(bag)}`;
  const label=()=>`<small>新しい第1世代</small><strong>月白</strong><span>${next()}</span>`;
  const story='三年目の春に迎えた月白は、<br>十一作を経て、夕凪になりました。';
  const total=()=>10+latest();
  const ribbon=()=>back(`<i class="knot57"></i><i class="land"></i><b class="${bag?'long57':''}">${bag?`月白　導入 <span>${num(bag)}</span>`:'夕凪'}</b><small>種籾帳へ戻る</small>${icon('left',26)}`,'ribbon57');
  function ticket(withRibbon){
    return `<div class="order">${date}
      <div class="moon57"><i class="${withRibbon?'bowl':'land'}"></i><small>つきしろ</small></div>
      <h2>${full}</h2><p>${story}</p>
      <p>今年の月白には、<br>まだ、子も孫もいません。</p>${ancestor()}
      <div class="slice57"><span>新しい第1世代</span><span>${next()}</span></div></div>
      ${withRibbon?ribbon():''}
      <div class="receipt57">
      ${withRibbon?`<div class="before57">${stamp}<span>手元の月白<b>${total()} 単位</b></span>${icon('right',24)}</div>`:back(`${stamp}<span>種籾帳に戻る<b>${name(bag)}</b></span>${icon('left',22)}`)}
      <div class="pledge57"><small>月白　／　迎えたあとの合計</small><b>${total()+1} 単位</b><small>${cost}</small></div>
      ${action()}</div>`;
  }
  const shop={
    A:()=>back(`${icon('left')} ${origin()} に戻る`,'crumb57')+layouts.D(),
    B:()=>`<div class="order">${date}
      <div class="brush57"><h2>${full}</h2><p>三年目の春に迎えた月白は、<br>十一作を経て、夕凪になりました。</p>
      <p>今年の月白には、<br>まだ、子も孫もいません。</p></div>
      <div class="stub">${label()}</div>
      <div class="price">${cost}</div>${action()}${ancestor()}</div>
      ${ribbon()}`,
    C:()=>`<div class="instrument57">
      <div class="rule57">SEED　 /　 RETURN</div>${date}
      <h2>${full}</h2><p>${story}</p>
      <div class="quote57"><i class="bowl"></i><span>新しい第1世代<b>月白</b>${next()}</span></div>
      <div class="volume57"><span>手元の月白　／　合計</span><strong>${total()} <em>→</em> ${total()+1} <small>単位</small></strong>
      <span>うち夕凪は 10 単位のまま</span></div>${ancestor()}</div>
      <div class="bar57">${back(`${icon('left')} ${origin()} に戻る`)}<span>${cost}</span>${action()}</div>`,
    D:()=>ticket(false),
    E:()=>ticket(true)
  };
  function ledger(){
    const ids=Array.from({length:latest()+1},(_,i)=>i);
    return `<div class="ledger57">
      <div class="ledgerHead57">${icon('book',26)} 農業手帳　／　種籾帳<span>第一圃場　　　${today}</span></div>
      <aside class="book57">${seedPage70.page({title:bag?'導入 '+num(bag):'夕凪',caption:'月白　／　'+generation(bag),
        note:bag?'導入種籾　早生':'育種種籾　早生',foot:'甘く、柔らかく、どこまでも粘り強い。'})}</aside>
      <section class="stock57"><div class="rule57">SEED　 /　 STOCK　　 14・09</div>
        <h2>種籾帳　<span>月白　／　${ids.length}袋　${total()}単位</span></h2>
        <div class="window57"><div class="bag57">${stamp}<b>${name(bag)}</b><span>${units(bag)}単位　／　${generation(bag)}</span></div></div>
        <div class="shelf57">${ids.map(id=>`<button data-bag="${id}" aria-pressed="${bag===id}">
          <b>${name(id)}</b><span>${generation(id)}</span><strong>${units(id)} 単位</strong></button>`).join('')}</div>
      </section>
      <section class="index57"><h3>選んだ袋</h3><b>${name(bag)}</b>
        <p>${bag?'今春に迎えた初代。<br>新しい枝の一粒です。':'三年目の月白から<br>十一作、育てた枝。'}</p>
        <div>作付期限<br><b>3月 第4週末</b></div>${historyButton}${ancestor()}
      </section>
      <div class="bar57">${icon('book',26)}<strong>選択中　／　${name(bag)}</strong><span>この袋に栞を挟んで、店先へ。</span>
        <button data-trip="visit">米屋へ　${icon('right')}</button></div></div>`;
  }
  function route(){
    const hash=location.hash.slice(1);
    view=Object.hasOwn(titles,hash)||Object.hasOwn(groups,hash)?hash:initialView;
    page=hash==='ledger'?'ledger':'shop';
    panel='D';
  }
  function focus(k,selector){
    const area=board.querySelector('[data-key="'+k+'"]')||board;
    area.querySelector(selector)?.focus({preventScroll:true});
  }
  function paint(){
    const grid=Object.hasOwn(groups,view),inside=page==='ledger';
    board.className=grid&&!inside?'grid':'';
    // 比較中も同じ位置にパネル選択を置き、開くときは一冊に絞る。
    const buttons=controls(panel,grid);
    const keys=inside?['ledger']:grid?groups[view]:[view];
    board.innerHTML=keys.map(k=>{
      const content=inside?ledger():panel==='D'?shop[k]():layouts[panel]()+back(icon('left')+' 種籾帳の'+name(bag)+'へ','alt57');
      const pair=k==='E';
      const caption=inside?'種籾帳　／　月白':titles[k];
      return `<article data-key="${k}">
        ${inside?'<div class="caption">'+caption+'</div>':`<a class="caption" href="#${grid?k:pair?'pair':'grid'}"><b>${k}</b>${caption}<span>${grid?'一案で開く　↗':pair?'Dと比べる　↖':'四案に戻る　↖'}</span></a>`}
        <div class="frame"><section class="scene ${inside?'from57':'view'+panel+' adopted'}" aria-label="${caption}">${content}${inside?'':buttons}</section></div>
      </article>`;
    }).join('');
    for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',String(!inside&&a.hash==='#'+view));
    $('#ledger').setAttribute('aria-pressed',String(inside));
    fit();
    if(inside){
      const row=board.querySelector('[data-bag][aria-pressed=true]');
      row.parentNode.scrollTop=row.offsetTop;
    }
  }
  function openBook(k){
    if(k&&Object.hasOwn(groups,view))chooseView(k);
    page='ledger';panel='D';draw();focus('ledger','[data-bag][aria-pressed=true]');
  }
  function chooseView(k){
    view=k;history.replaceState(null,'','#'+k);
  }
  function handle(b){
    const k=b.closest('article').dataset.key;
    if(b.dataset.bag!=null){bag=Number(b.dataset.bag);openBook();return true}
    if(b.dataset.view){chooseView(k);return false}
    switch(b.dataset.trip){
      case 'pick':
        chooseView(k);draw();$('[data-panels]').click();
        $('#panel-options [aria-pressed=true]').focus({preventScroll:true});
        return true;
      case 'back':openBook(k);return true;
      case 'visit':page='shop';chooseView(view);draw();focus(view,'.back57');return true;
      default:return false;
    }
  }
  $('#ledger').onclick=()=>openBook();
  for(const a of document.querySelectorAll('nav a'))a.onclick=e=>{
    e.preventDefault();page='shop';panel='D';chooseView(a.hash.slice(1));draw();
  };
  route();
  return {draw:paint,handle,route,reset(){bag=0;page='shop';panel='D';if(location.hash==='#ledger')chooseView(initialView)},panel(key){panel=key;draw()}};
};
