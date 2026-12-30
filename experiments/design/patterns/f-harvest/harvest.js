'use strict';
// 各手帳を独立したフレームに置き、比較対象・表示形式・採取の状態を別々に保つ。
const stage=document.querySelector('#stage');
const rich=factorExamples.golden;
const choices=[...defaults];
let page=0;
const plate=rankStudy.specimen(rich?3:0).art;
const seriesData=factorExamples.choices.map((_,i)=>factorExamples.read(i,false));
const readings=seriesData.slice(0,10).map(({name,standard,crops})=>
  [name==='粒の大きさ'?'大きさ':name,crops[0].score,Number(standard)]);
// 親の記録もこの見本用の仮値。品種標準比は比較相手を替えても変えない。
const parentValues=[53,68,72,74,43,63,62,50,68,75];
const detail=document.querySelector('dialog');
const select=selector=>stage.querySelector(selector);

function describe(title,html){
  detail.querySelector('h2').textContent=title;
  detail.querySelector('#detail').innerHTML=html;
  detail.showModal();
}
function showRichRecord(key){
  if(key==='parent'){
    describe('親の記録','<p>基幹親　秋の雫　／　第11世代</p><p>提供親　白露　／　第10世代</p>'+
      '<p>秋の雫　収穫時の食味</p>'+readings.slice(0,6).map(([name],i)=>
        '<div class="row">'+name+'<b class="mono push">'+num(parentValues[i])+'</b></div>').join('')+
      '<button class="primary" data-action="compare">秋の雫と比べる</button>');
  }else if(key==='history'){
    describe('初恋の歩み','<p>3年目　ブランド設立「稲光こまちの初恋」</p><p>10年目　第33週　品種確立権を獲得</p><p>11年目　第33週　「初恋」を品種として確立</p><p>21年目　第33週　直接の子が五品種となり、稲華に認定</p>');
  }else{
    describe('発現・特記事項','<p>名族の矜持　／　盟約の契り</p><p>いつ交わされたとも知れぬ約束が、果たされた。</p><p>判明した作用項目　香り</p>'+
      '<p>特殊配合</p><div class="mon-list">'+[...stage.querySelectorAll('.crest')].map(b=>
        '<div class="row '+(b.dataset.badge===key?'chosen':'')+'">'+b.innerHTML+'</div>').join('')+'</div>'+
      '<a target="_blank" rel="noopener" href="../f-lineage/index.html?badges&gold&ranks=3&ripe&special=4#D">継承元の比較見本を開く ↗</a>');
  }
}

function addRice(win){
  win.classList.add('note-by-rice');
  if(select('.bench')) select('.panel-note').remove();
  const motif=select('.motif');
  if(page!==1){
    const art=document.createElement('template');
    art.innerHTML=plate;
    select('.plate').replaceWith(art.content.querySelector('.plate'));
    if(!rich) select('.plate>text:last-of-type').textContent='収穫した稲穂';
  }
  // 親の記録には、導入時の世代と見出しを残す。
  if(rich){
    select('.bookmark>div').innerHTML='初恋　／　第12世代<strong>初霜</strong>';
    motif.insertAdjacentHTML('beforeend','<div class="brand">稲光こまちの初恋</div>'+specialCrests.markup());
  }
  const note=rich?'ひと口目は、ほのかな甘み。<br>あとから、香りが追いかけてきます。':summary.replace('、','、<br>');
  if(rich || page!==1) select('.bookmark strong').insertAdjacentHTML('afterend','<p class="crop-note">'+note+'</p>');
  if(page===2 || (state.saved && page===0)){
    // 採取を迷っている間は鉛筆の一粒だけ。確定したら同じ位置で囲む。
    const ring='<path d="M12 61C-15 16 56 -19 75 25C99 78 10 101 7 47Q6 36 11 29" stroke="#b23a2a" stroke-width="3" stroke-linecap="round" fill="none"/>';
    motif.insertAdjacentHTML('beforeend',
      '<svg class="kernel '+(state.saved?'saved':'pending')+'" viewBox="0 0 84 84" role="img" aria-label="'+
      (state.saved?'採取済みの赤丸':'採取を考えている一粒')+'"><g transform="translate(42 42)">'+seed(.23)+'</g>'+
      (state.saved?ring:'')+'</svg>');
    if(!rich) select('.plate>text:last-of-type').textContent=state.saved?'採取済み':'採取する一粒';
  }
}

function dressRich(win){
  win.classList.add('ripe');
  select('.date').firstChild.data='22年目　9月 第1週　';
  select('.instrument').innerHTML=icon('grain',16)+' HATSUKOI　 /　 12　 /　 '+(page===2?'SELECT':'CROP')+'<i></i>';
  select('.identity').innerHTML='<h1>初霜</h1><span class="generation">初恋　／　第12世代</span><span class="tag">交配</span><span class="rank push">✿　稲華</span>';
  const [,value,standard]=readings[2];
  select('.identity').insertAdjacentHTML('afterend',
    '<button class="favorite" data-action="favorite">偏愛の一項　 <b>香り</b><strong class="mono">'+num(value)+'</strong> 品種標準比 <b class="mono">'+delta(value,standard)+'</b>'+icon('right',16)+'</button>');
  if(state.compareParent && select('.bench')){
    const base=select('[data-only=base]');
    if(base) base.innerHTML='<span>○</span>秋の雫　収穫時';
    // 差分図には比較相手のボタンがない。個別図の目盛りにも同じ時点を記す。
    const diff=select('.diverging .legend>span');
    if(diff) diff.textContent='秋の雫の収穫時との差';
    const focus=select('.focus-pair span');
    if(focus) focus.firstChild.data='秋の雫　収穫時';
    const title=select('.bench-head>span:nth-last-child(2)');
    if(title) title.textContent='親の収穫';
    select('.radar svg')?.setAttribute('aria-label','初霜と秋の雫の収穫時の比較');
  }
  const yieldValue=seriesData[10].crops[0].score;
  select('.stat b').textContent=yieldValue;
  select('.stars').textContent='★★★★☆';
  select('.stars').setAttribute('aria-label','星四つ');
  select('.stat:last-child dd').textContent='23年目 4月 第4週の終了まで';
  select('.field').textContent='第一圃場　／　交配';
  const links=stage.querySelectorAll('.waypoint small');
  links[0].textContent='秋の雫 × 白露';
  links[1].textContent=links[1].textContent.replace('第2世代','第12世代');
  select('.rail-links').insertAdjacentHTML('afterend',
    '<button class="records" data-record="effects">発現・特記事項 '+icon('right',16)+
    '<span data-tone="pride">名族の矜持</span><span data-tone="pact">盟約の契り</span></button>'+
    '<button class="records" data-record="history">品種の歩み '+icon('right',16)+'<b>11年目 確立　／　稲華</b></button>');
  select('.memory strong').textContent=state.compareParent?'秋の雫　収穫時':'品種標準';
  select('.memory:last-child').remove();
  if(page===2){
    select('.line b').textContent='23年目 4月 第4週の終了まで';
    select('footer .status').innerHTML=icon('seed')+'採取元　初霜・第12世代';
  }else if(state.tab===2){
    const cells=stage.querySelectorAll('.details b');
    cells[0].textContent=yieldValue;
    cells[2].textContent=seriesData[11].crops[0].display+'週';
    cells[3].textContent=(20-seriesData[11].crops[0].score)+'週';
    select('.panel-note').textContent='この作の収穫可能期間は第32〜37週です。';
  }else if(state.tab===3){
    select('.factors').innerHTML='<div class="trait-list">'+seriesData.map(row=>{
      const crop=row.crops[0];
      return '<div><b>'+row.name+'</b><span><span data-delta="plus">＋ '+crop.groups[0].length+
        '</span>　<span data-delta="minus">− '+crop.groups[1].length+'</span></span></div>';
    }).join('')+'</div>';
    select('.panel-note').innerHTML='<a target="_blank" rel="noopener" href="../f-factors/switch.html?gold&ranks=3&ripe#list">因子一覧の比較見本を開く ↗</a>';
  }
}

function render(){
  if(rich) readings.forEach(([name,x,y],i)=>{
    const rows=i<6?taste:grain;
    const base=referenceStudy?.lastYear()?seriesData[i].crops[1].score:y;
    rows[i<6?i:i-6]=[name,x,state.compareParent?parentValues[i]:base];
  });
  stage.innerHTML=variantScreen('F',page,state,s=>chartWithPicker(s,choices));
  const win=select('.window');
  if(!rich && state.compareParent && select('.bench-head')){
    select('.bench-head>span:nth-last-child(2)').textContent='親の導入';
  }
  if(rich) dressRich(win);
  addRice(win);
  placePanelPicker(win);
  if(rich && page===0 && state.tab===0) showStudy();
  referenceStudy?.decorate();
  collectStudy?.decorate();
  boundaryStudy?.decorate();
  harvestCover?.decorate();
}
function setPanel(i){
  if(state.tab!==i) page=applyAction('tab'+i,state,page);
  render();
}
panelPicker.init(setPanel);
document.addEventListener('click',event=>{
  const btn=event.target.closest('button:enabled');
  if(!btn) return;
  const {action,chart,record,badge}=btn.dataset;
  if(record||badge||(rich&&action==='parent')) return showRichRecord(record||badge||action);
  if(!action&&!chart) return;
  // 同じ位置の［採る単位数を選ぶ］のダブルクリックで確定しない。
  if(collectStudy&&action==='take'&&event.detail>1) return;
  const before=page;
  // 親の小窓では「秋の雫と比べる」を再度押しても同じ親を選ぶ。
  const keepParent=(referenceStudy || harvestCover) && detail.open && action==='compare' && state.compareParent;
  if(detail.open) detail.close();
  if(keepParent) page=0;
  else if(chart) choices[state.tab]=Number(chart);
  else if(action==='favorite'){page=0;state.tab=0;state.item=2}
  else page=applyAction(action,state,page);
  collectStudy?.after(action,before);
  boundaryStudy?.after(action);
  render();
  if(event.detail) boundaryStudy?.focus(action);
  else collectStudy?.focus(action,before);
  if(!event.detail) select(chart?'[data-chart="'+chart+'"]':'[data-action="'+action+'"]:enabled')?.focus();
});
referenceStudy?.start();
if(collectStudy){
  stage.dataset.collect='';
  collectStudy.start();
  boundaryStudy?.start();
}
render();
if(referenceStudy?.phase==='parent') showRichRecord('parent');
