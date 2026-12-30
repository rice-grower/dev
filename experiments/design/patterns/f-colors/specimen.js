'use strict';
(()=>{
  const $=sel=>document.querySelector(sel);
  const book=$('#book'),art=$('#art'),ui=$('#ui');
  const {apply,theories}=colorRoles73;
  const samples={
    idle:['未採取','まだ選べます'],
    review:['数量を確認','2単位を採る予定'],
    busy:['保存中…','2単位　処理中'],
    failed:['保存できません','2単位　空き容量が不足しています。空けて再試行'],
    done:['採取済み','2単位　保存しました']
  };
  function mark(){
    const state=$('#phase').value,saved=state==='done';
    $('.record').dataset.state=state;
    [$('#status').textContent,$('#note').textContent]=samples[state];
    const ring=saved?'M-36 31C-66 -6 10 -73 42 -33 C75 8 -7 68 -37 30Q-46 20 -41 6':'M-32 36C-80 1 14 -80 45 -30Q61 1 20 34';
    $('#seed').innerHTML=riceHusk71.specimen(.22,'D',{edge:'var(--rg-text)',ink:'var(--rg-text)',vein:'var(--rg-sub)',fill:'var(--rg-paper)'})
      +(state==='idle'?'':`<path class="ring" d="${ring}" stroke-width="${saved?4:2}" fill="none" stroke-linecap="round"/>`);
  }
  $('#phase').value='done';$('#phase').onchange=mark;mark();
  $('#scale').innerHTML=[['甘み',50,50],['旨み',79.5,75],['香り',62,65]].map(([label,x,y])=>
    `<div class="row"><b>${label}</b><div class="plot" style="--a:${x}%;--b:${y}%"><i></i><i></i></div><strong>${x}</strong><span>${y}</span><code class="${x===y?'equal':x>y?'up':'down'}">${x===y?'±':x>y?'+':'−'}${Math.abs(x-y)}</code></div>`).join('');
  const tabs=[...$('#tabs').children];
  function choose(tab){
    tabs.forEach(el=>el.setAttribute('aria-pressed',el===tab));
    $('#tabNote').textContent=tab.textContent+'を表示中。因子はこの見本では開けません。';
  }
  tabs.forEach(t=>t.onclick=()=>choose(t));choose(tabs[0]);
  const badges=$('#badges');
  let pin=null,over=null,focus=null;
  function highlight(){
    const active=over||focus||pin;
    for(const b of badges.children){
      b.setAttribute('aria-pressed',pin===b);
      b.classList.toggle('lit',active===b);
    }
    $('.trace').style.setProperty('--hint',active?'var(--rg-'+active.dataset.key+')':'transparent');
    $('#hint').textContent=active?active.textContent+(active===pin?'　固定':'　手掛かり'):'実際の継承';
  }
  theories.forEach(([key,title],i)=>{
    const b=document.createElement('button');
    b.dataset.key=key;b.textContent=['❖','≋','⋈','∞'][i]+' '+title;
    b.style.setProperty('--tag','var(--rg-'+key+')');
    b.style.setProperty('--fill','var(--rg-'+key+'Fill)');
    b.onfocus=()=>{focus=b;highlight()};b.onblur=()=>{focus=null;highlight()};
    b.onpointerenter=e=>{if(e.pointerType!=='touch'){over=b;highlight()}};b.onpointerleave=()=>{over=null;highlight()};
    b.onclick=()=>{pin=pin===b?null:b;over=focus=null;highlight()};
    badges.append(b);
  });
  highlight();
  $('#mon').innerHTML=specialCrests.markup(4);
  for(const b of document.querySelectorAll('.crest')){
    const sample=document.createElement('div');sample.innerHTML=b.innerHTML;b.replaceWith(sample);
  }
  for(const el of [art,ui]){
    for(const [id,p] of Object.entries(colors66))el.add(new Option(id+'　'+p.title,id));
    el.value='B';el.onchange=paint;
  }
  const labels={paper:'紙',text:'本文',sub:'補足',card:'札',current:'表示中',onCurrent:'表示中の文字',action:'主操作',onAction:'主操作の文字',focus:'操作の枠',disabled:'非活性',pencil:'確認中',saved:'採取済みの丸',warning:'期限',error:'保存失敗',face:'計器の面',body:'計器の奥',reading:'数値',unit:'単位',measure:'測定の見出し',origin:'起点',peer:'比較相手',plus:'正方向',minus:'負方向',path:'継承線',target:'目標',gold:'黄金の一粒',grid:'補助目盛り',rule:'飾り罫'};
  for(const [key,name] of theories){labels[key]=name;labels[key+'Fill']=name+'の地'}
  function paint(){
    const {roles}=apply(book,art.value,ui.value);
    $('.picture img').src='images/first-'+art.value+'.jpg';
    $('#pair').textContent='挿絵 '+art.value+'　×　操作系 '+ui.value;
    $('#swatches').innerHTML=Object.entries(labels).map(([key,label])=>
      `<div><i style="background:${roles[key]}"></i><span>${label}<code>${key}</code></span><code>${roles[key]}</code></div>`).join('');
  }
  $('#gray').onclick=e=>{
    const on=book.classList.toggle('mono');
    e.currentTarget.setAttribute('aria-pressed',on);e.currentTarget.textContent=on?'色を戻す':'白黒で見る';
  };
  $('#reset').onclick=()=>{art.value=ui.value='B';if(book.classList.contains('mono'))$('#gray').click();paint()};
  paint();
})();
