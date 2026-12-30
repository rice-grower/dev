// 採用画面でだけ動く比較用の薄い層。原案の在庫、週、選択、確認ダイアログは原案に任せる。
(()=>{
  'use strict';
  const $=s=>document.querySelector(s);
  const query=new URLSearchParams(location.search);
  const book=$('#books'),board=$('#board'),field=!board;
  function mode(value){
    if(['before','layout','final'].includes(value))document.body.dataset.pass=value;
  }
  mode(query.get('pass')||'final');
  function go(path){
    const target=new URL(path,location.href);
    target.searchParams.set('pass',document.body.dataset.pass);
    location.assign(target);
  }
  function dew(){
    for(const drop of document.querySelectorAll('.dews :is(.bead,.falling)')){
      if(drop.querySelector('image'))continue;
      const light=document.createElementNS('http://www.w3.org/2000/svg','image');
      for(const [k,v] of Object.entries({x:-12,y:-7,width:24,height:24,href:'../f-spring/assets/05-dew.svg'}))light.setAttribute(k,v);
      // 八景それぞれの遠近に合わせた縮尺から、露だけを16〜19pxに収める。
      const scale=drop.parentElement.transform.baseVal.getItem(1).matrix.a;
      light.style.setProperty('--glint',Math.min(19/24/scale,Math.max(16/24/scale,.83)));
      drop.append(light);
    }
  }
  function sync(){
    const morning=location.hash.slice(1);
    let scene,count;
    if(book){
      dew();
      scene=book.open?'binding':'dew';
    }else if(field){
      scene=$('.A.planted')?'shoot':$('.A.multi')?'slips':$('[data-op="advance"]')?'paddy':'hollow';
      count=document.querySelectorAll('.A .option').length;
    }else{
      scene=$('.six.detail')?'ruler':$('.six.list')?'bowls':'pencil';
      count=Number(morning.slice(5))||6;
    }
    if(parent!==window)parent.postMessage({scene,morning,count,paused:document.body.classList.contains('still')},'*');
  }
  window.addEventListener('message',e=>{
    if(e.source!==parent||!e.data)return;
    const {finish,morning,pause,count,rows}=e.data;
    if(finish)mode(finish);
    if(book&&/^[A-H]$/.test(morning))location.hash=morning;
    if(book&&pause)$('#still').click();
    if($('.six.list')&&[6,8,10].includes(count))location.hash='six-E'+(count===6?'':count);
    if(field&&[2,5].includes(rows))$(rows===2?'[data-start="two"]':'[data-start="five"]').click();
    sync();
  });
  // 第二便の外へ出るリンクは別に開き、比較中の手帳をそのまま残す。
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href]');
    if(link||e.target.closest('[data-menu="2"]')){
      e.preventDefault();
      e.stopImmediatePropagation();
      window.open(link?.href||'../f-settings/index.html','_blank','noopener');
      return;
    }
    // 新しい三冊目と、初作の笹舟だけを隣の実験へつなぐ。
    const empty=e.target.closest('.slot:enabled');
    if(book&&empty&&empty===book.querySelectorAll('.slot')[2]){
      e.stopImmediatePropagation();
      go('first.html?morning='+location.hash.slice(1)+'#E');
    }
    const state=history.state;
    if(e.target.closest('[data-action="plan"]')&&state?.elapsed===0&&state.stock.length===1&&state.stock[0].i===1){
      e.stopImmediatePropagation();
      go('paddy.html?start=welcome#A');
    }
  },true);
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-action="name"]'))$('dialog[open] input')?.focus();
    if(field&&e.target.closest('[data-op]'))$('dialog[open] #back')?.focus();
  });
  if(book){
    new MutationObserver(sync).observe(book,{attributes:true,attributeFilter:['open']});
    // 版の比較中は Escape で八案の縮小一覧へ抜けない。
    window.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!book.open)e.stopImmediatePropagation();
    },true);
  }
  new MutationObserver(sync).observe(board||$('main'),{childList:true});
  const key=query.get('scene');
  if(key==='binding')$('[data-menu="0"]')?.click();
  if(key==='ruler')$('[data-i="3"]')?.click();
  // 「13 初苗」から開くときだけ、保存のない見本を作付後の位置まで送る。
  if(field&&key==='shoot'&&query.get('start')==='one'){
    $('[data-op="confirm"]').click();
    $('#ok').click();
  }
  sync();
})();
