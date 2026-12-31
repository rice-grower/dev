'use strict';
// 第81回。光の時計だけを進め、選択、在庫、使用期限は種籾帳に任せる。
(()=>{
  const query=new URLSearchParams(location.search);
  if(!query.has('covers')||!query.has('light')||query.has('sky')||location.hash)return;
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href=new URL('ledger.css',document.currentScript.src);
  document.head.append(style);
  const $=s=>document.querySelector(s);
  const board=$('#board');
  const samples=[
    [8,'春の朝','春の種支度。','#ffefd7'],
    [21,'夏の昼','青田を渡る風。','#e1f2df'],
    [33,'秋の西日','実りの西日。','#ffd39c'],
    [45,'星霜の夜','星霜の夜。','#adbfdc']
  ];
  document.title='種籾帳にも、季節が巡る。 ｜ 稲星霜 081';
  $('.title span').textContent='稲星霜　/　MAC　81';
  $('.title h1').textContent='種籾帳にも、季節が巡る。';
  $('#question').innerHTML='<a href="../f-colors/ledger.html">← 四季を並べる</a>　23年目 第12週の在庫見本です。光を替えても期限は進みません。初霜の［稲を見る］で採取の朱の丸も見られます。';
  const tabs=document.createElement('div');
  tabs.className='lights';
  tabs.setAttribute('role','group');
  tabs.setAttribute('aria-label','光の見本');
  $('.toolbar').prepend(tabs);
  let scene;
  function illuminate(){
    const {frame,slip,name}=scene;
    const bar=$('.macbar');
    if(!bar)return;
    bar.lastChild.textContent='在庫見本　23年目　第12週';
    let label=bar.querySelector('.clock81');
    if(!label){
      label=document.createElement('span');
      label.className='clock81';
      bar.querySelector('b').before(label);
    }
    label.textContent=name+'　'+frame.time;
    const plate=$('.rice70 .plate');
    if(plate){
      // 第79回と同じ緑の二葉。黄金の籾と通常の籾に同じ塗りをかけない。
      const jade=['#103f39','#00755a','#1ca36e','#8bc74a','#e2e678'];
      document.querySelectorAll('#jade stop').forEach((stop,i)=>{
        stop.setAttribute('stop-color',day74.mix(jade[i],i<2?'#12345b':'#8ddceb',frame.ink*.26));
      });
    }
    const sill=$('.sill');
    if(!sill)return;
    // 同じ額縁の中で、山と水田だけを差し替える。袋の陰に日月が隠れない向きで固定。
    sill.querySelector('text').textContent=slip;
    const old=sill.querySelector('canvas');
    if(old)old.replaceWith(scene.view);
    else sill.prepend(scene.view);
  }
  function choose([w,name,slip,tint]){
    const frame=passage74(w), t=frame.tone, mix=day74.mix;
    const night=frame.ink===1, deep=frame.ink>=.5;
    const page=night?'C':'A', panel=deep?'C':'A';
    const a=colors66[page], c=colors66[panel];
    const {roles}=colorRoles73.resolve(page,page);
    const body=mix(t.body,deep?'#151731':'#fff9e8',deep ? .75:.55);
    const face=mix(t.face,deep?'#151731':'#fff9e8',deep ? .54:.42);
    const leaf=[mix(frame.field,'#dee07e',.5),mix(frame.shade,'#61713c',.72),mix(frame.near,'#163c36',.55)];
    const palette={
      leaf:leaf[1],leafShine:leaf[0],leafEdge:leaf[2],stem:mix(leaf[0],leaf[1],.5),
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,navInk:a.navInk,cta:roles.action,ctaInk:roles.onAction,
      saved:w===33?'#8c291a':roles.saved,focus:roles.focus,warning:roles.warning,
      body,face,ink:t.reading,muted:t.unit,fresh:t.measure,grid:mix(body,t.reading,.43),
      selected:deep?'#ffdfa0':c.nav,high:deep?'#334b71':c.nav,
      sheet:mix(t.paper,a.card,.36),ruling:mix(t.paper,t.text,.12),
      tint,tagInk:'#292521',tag:mix('#fff1d6',tint,night ? .74:.58),chosen:mix(tint,'#6997b1',.32)
    };
    for(const [k,v] of Object.entries(palette)) board.style.setProperty('--b-'+k,v);
    document.body.dataset.light=w;
    const view=document.createElement('canvas');
    view.width=1200;view.height=720;
    view.setAttribute('aria-hidden','true');
    // 横長の窓に収めても、太陽と月は真円に。
    valley74(view,frame,(270/360)/(564/600));
    scene={frame,view,name,slip};
    illuminate();
    for(const tab of tabs.children)tab.setAttribute('aria-pressed',Number(tab.dataset.light)===w);
  }
  for(const sample of samples){
    const btn=document.createElement('button');
    btn.dataset.light=sample[0];
    btn.textContent=sample[1]+'　'+passage74(sample[0]).time;
    btn.onclick=()=>{
      if($('.rice70'))query.set('rice','');
      else query.delete('rice');
      query.set('light',sample[0]);
      history.replaceState(history.state,'','?'+query);
      choose(sample);
    };
    tabs.append(btn);
  }
  // 袋や表示形式を変えたときも同じ空を戻す。
  new MutationObserver(illuminate).observe(board,{childList:true});
  if(query.has('rice'))$('[data-grain-mode=rice]')?.click();
  choose(samples.find(([w])=>w===Number(query.get('light')))||samples[0]);
})();
