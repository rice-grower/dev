'use strict';
(()=>{
  const $=q=>document.querySelector(q),board=$('#board');
  document.body.insertAdjacentHTML('beforeend','<svg class="defs48" width="0" height="0" aria-hidden="true"><defs>'+scenery46.glow+'</defs></svg>');
  const variants={A:'便りの索引',B:'穂を添えた封書',C:'春の絵葉書',D:'丸ポストと穂を添えた封書',P:'丸ポストと春の絵葉書'};
  const keys=Object.keys(variants),post=k=>k==='D'||k==='P',sources=['cover','title','book'];
  const pages=[
    ['はじめの一通','田んぼのあなたへ',
      '一面の田んぼと、六つの品種をお届けします。',
      '秋に穫れたお米を、二つ並べてみてください。<br>どちらも、甘みが五十。<br>それでも、次の一粒に残せるものは違います。',
      '来年も植えてみたいのは、どちらでしょう。'],
    ['はじまりの六品種','最初に迎える一粒',
      '早生には、月白と笹舟。<br>中生には、山霞と風待。<br>晩生には、玉響と大地。',
      '気になる名前があれば、そこからどうぞ。<br>六品種は、何度でも無料で迎えられます。',
      '種籾を迎えても、農場の週は進みません。'],
    ['三冊の手帳','三つの農場を、それぞれに',
      '一冊の農業手帳に、一つの農場を記録します。<br>違う一粒で始めるなら、空いている手帳をどうぞ。',
      '端末を替えるときは「星霜の文箱」へ。<br>三冊まとめて書き出し、端末の外にも保管します。',
      '復元すると、三冊とも書き出した時点に戻ります。']
  ];
  const btn=(action,txt,cls='')=>`<button data-act="${action}" class="${cls}">${txt}</button>`;
  const back=from=>from==='title'?'タイトルへ':'農業手帳へ';
  const entries=(current)=>pages.map(([text],i)=>`<button data-act="read${i}" ${current===i?'aria-current="page"':''}><small>0${i+1}</small>${text}${icon('right',16)}</button>`).join('');
  let view,start,states;
  function illustration(k,received=false){
    if(k==='A')return `<div class="art48 A"><div class="row">収録内容<span class="push">全 3 頁</span></div>${entries()}</div>`;
    const scene={
      B:`<span class="envelope">${post48.pressed}${post48.franks}<b>田んぼのあなたへ</b><em>穣クラフト</em></span>`,
      C:`<span class="postcard">${post48.spring}<span>水を張った日。<small>田園線　春</small></span></span>`,
      D:window.mail95 ? mail95.scene() : scenery46.sunset+post48.postbox
    };
    if(post(k)){
      const letter=k==='D'?'封書':'絵葉書';
      const item=received?`<button class="delivery" data-act="read0" aria-label="${letter}を開く">${scene[k==='D'?'B':'C']}</button>`:'';
      return `<div class="art48 D route48">${scene.D}${item}
        <button class="post48" data-act="${received?'cover':'receive'}" aria-label="${received?'便りをしまう':'丸ポストから便りを取り出す'}"></button></div>`;
    }
    return `<button data-act="read0" class="art48 ${k}" aria-label="第一通　田んぼのあなたへを読む">${scene[k]}</button>`;
  }
  function panel(k){
    const {page,from}=states[k];
    const top='<div class="instrument-name">INADAYORI　 /　 VOL. 01</div>';
    if(page==='entry'){
      const title=from==='title';
      return `<section class="letter48 entry48">${top}
        <div class="landing">${title?post48.spring:scenery46.plates[0]}
        <h2>${title?'稲星霜':'山霞の初収穫'}</h2>
        <p>${title?'Legacy of the Grain':'第一圃場　／　1年目　第33週'}</p></div>
        <div class="row foot48"><span>${title?'タイトル':'農業手帳'}　／　入口の見本</span>${btn('cover',icon('book')+' 稲便り','bright push')}</div></section>`;
    }
    const head=top+`<div class="row title48"><h2>稲便り</h2><span>第一通</span><small class="push">初回版　1.0.0</small></div>`;
    const leave=btn('leave',icon('left',16)+back(from));
    if(post(k)&&(page==='cover'||page==='receive')){
      const received=page==='receive',kind=k==='D'?'封書':'絵葉書';
      return `<section class="letter48">${head}
        ${illustration(k,received)}
        <div class="subject"><small>${received?kind+'を一通、取り出しました':'最初のご案内'}</small><h3>田んぼのあなたへ</h3>
        <p>一面の田んぼと、六つの品種をお届けします。</p></div>
        <div class="row foot48">${leave}${received?btn('cover','便りをしまう'):''}
          <span class="cue48 push">${received?'左の'+kind+'を開く':'赤いポストを押す'}</span></div></section>`;
    }
    if(page==='cover')return `<section class="letter48">${head}
      ${illustration(k)}
      <div class="subject"><small>最初のご案内</small><h3>田んぼのあなたへ</h3>
      <p>一面の田んぼと、六つの品種をお届けします。</p></div>
      <div class="row foot48">${leave}${btn('record','更新履歴')}${btn('read0','便りを読む '+icon('right',16),'bright push')}</div></section>`;
    const history=page==='record';
    const content=history?
      `<div class="paper history"><small>この端末に届いた便り　／　1通</small><h3>更新履歴</h3>
      ${btn('read0','1.0.0　初回版　田んぼのあなたへ '+icon('right',16))}
      <dl><dt>無料追加</dt><dd>まだありません</dd><dt>叡智の世代</dt><dd>初回のまま</dd></dl>
      <p>収録済みの便りは、通信せずに読めます。</p></div>`:
      `<div class="paper"><small>${pages[page][0]}　／　${page+1} 頁</small><h3>${pages[page][1]}</h3>
      ${pages[page].slice(2).map(t=>'<p>'+t+'</p>').join('')}<span>穣クラフト</span></div>`;
    const controls=history?btn('read0','第一通へ '+icon('right',16),'bright push'):
      `<div class="row page48 push">${page?btn('read'+(page-1),'前の頁'):''}
      <small>${page+1} / 3</small>${page<2?btn('read'+(page+1),'次の頁','bright'):btn('leave',back(from),'bright')}</div>`;
    return `<section class="letter48">${head}${content}<div class="row foot48">${btn('cover',icon('left',16)+' 表紙へ')}${history?'':btn('record','更新履歴')}${controls}</div></section>`;
  }
  function book(k){
    const {page,from}=states[k];
    if(from==='title')return `<div class="titleFrame">${panel(k)}</div>`;
    const entry=page==='entry';
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em>${entry?'初収穫':'稲便り'}<b class="push">第一圃場</b><em></em>1年目　第33週</div>
      <div class="motif"><div class="bookline">＋　FIG. 48　 /　 HARVEST<h2>山霞</h2><p>初収穫　／　第2世代<br>${summary.replace('、','、<br>')}</p></div>
        <svg class="plate" viewBox="0 0 464 668" aria-hidden="true"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>${earDrawing}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 手帳の索引</h2><p>山霞　／　初収穫</p>
      ${btn('cover',icon('fold')+'<span>稲便り<small>第一通</small></span>')}
      ${entry?'':post(k)&&(page==='cover'||page==='receive')?
        '<div class="index-info">収録内容'+pages.map(([name])=>'<strong>'+name+'</strong>').join('')+'</div>':
        entries(page)+btn('record',icon('calendar')+' 更新履歴')}
      <div class="index-info">初回版　1.0.0<strong>この端末に収録済み</strong></div></aside>
      <div class="bottom">${entry?'':btn('leave',icon('left')+' 農業手帳へ')}<span class="push">操作の見本　／　週は進みません</span>
      <button data-menu disabled>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+z+')';
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const one=keys.includes(view);
    board.className=one?'one':view==='pair'?'grid':view;
    board.innerHTML=(one?[view]:view==='pair'?['D','P']:keys.slice(0,4)).map(k=>`<div data-format="${k}">
      <button class="caption" data-view="${one?(post(k)?'pair':'grid'):k}">${post(k)?`<b class="combo48">${k==='D'?'D＋B':'D＋C'}</b>`:`<b>${k}</b>`}<strong>${variants[k]}</strong><span class="push">${one?'比較へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'||view==='pair'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.start===start);
    window.mail95?.paint(board);
    fit();
  }
  function open(){
    const [k,s]=location.hash.slice(1).split('-');
    view=window.mail95 ? (k==='P'?'P':'D') : ([...keys,'grid','full','pair'].includes(k)?k:'D');
    start=window.mail95 ? (s==='receive'?'receive':'cover') : (sources.includes(s)?s:'cover');
    states=Object.fromEntries(keys.map(t=>[t,{page:start==='receive'?'receive':start==='cover'?'cover':'entry',from:start==='title'?'title':'book'}]));
    draw();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const {view:target,start:src,act}=b.dataset;
    if(src){history.replaceState(null,'','#'+view+'-'+src);open();return;}
    if(target){
      if(window.mail95){history.replaceState(null,'','#'+target+'-cover');open();return;}
      view=target;history.replaceState(null,'','#'+view+'-'+start);draw();
      return;
    }
    if(!act)return;
    const k=b.closest('[data-format]').dataset.format,s=states[k],prev=s.page;
    s.page=act.startsWith('read')?Number(act.slice(4)):act==='leave'?'entry':act;
    draw();
    const region=$('[data-format="'+k+'"] .letter48');
    const focus=s.page==='receive'?'.delivery':post(k)&&s.page==='cover'?'.post48':s.page==='entry'?'[data-act="cover"]':s.page==='cover'?(prev==='record'?'[data-act="record"]':'.bright'):'h3';
    const el=region.querySelector(focus);
    if(el.tagName==='H3')el.tabIndex=-1;
    if(act==='receive'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      el.animate([{opacity:0,transform:'translate(104px,16px) scale(.6)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
    }
    el.focus({preventScroll:true});
    $('#notice').textContent=region.querySelector('h3,h2').textContent;
  });
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',open);
  window.mail95?.setup(draw);
  open();
})();
