'use strict';
// 第51回の手帳と同じ一冊を、五つの入口から開く。
const six52 = (() => {
  const names = {A:'水彩の品種帖', B:'作付の暦', C:'六枚の短冊', D:'食卓の六膳', E:'一枚、一膳'};
  const groups = {grid:['A','B','C','D'], CE:['C','E']};
  const capacity=6;
  const trials={E8:8,E10:10};
  const count=view=>trials[view] || varieties52.length;
  // 横送りの試験専用。器と計測例は同時に並ばない元の札から借りる。
  const samples=[
    ['東雲','しののめ','朝の一膳に、ほのかな甘み。','E'],
    ['木陰','こかげ','おむすびにして、木の下で。','G'],
    ['里山','さとやま','噛むほどに、懐かしい香り。','D'],
    ['旅路','たびじ','冷めても、ひと粒ずつほどける。','F']
  ];
  const catalog=varieties52.concat(samples.map(([name,reading,intro,scene],source)=>({
    ...varieties52[source],name,reading,intro,scene,source,
    note:'横送り用の仮札。数値と器は「'+varieties52[source].name+'」の見本です。'
  })));
  const source=i=>catalog[i].source ?? i;
  const seasons = [
    ['早生',3,16,'7月 第1週 〜 8月 第2週'],
    ['中生',4,20,'9月 第1週 〜 10月 第2週'],
    ['晩生',5,23,'10月 第4週 〜 12月 第2週']
  ];
  const season = i => seasons[Math.floor(source(i)/2)];
  const tabs = ['食味','米粒','生産・生育','因子'];
  const tones = ['#344a78','#28715f','#93633f','#236989','#15605e','#a34f29'];
  function art(i,bowl=false) {
    const v=catalog[i], n=source(i);
    const style=v.scene&&!bowl ? `background:url(../f-title/art/${v.scene}.jpg) center/cover`
      : `--col:${n%3*50}%;--row:${n>2?100:0}%`;
    return `<i class="portrait${bowl?' bowl':''}" aria-hidden="true" style="${style}"></i>`;
  }
  // 長い紹介文は読点で区切り、縦書きでも「炊き上がり」を一続きで読めるように。
  function intro(v) {
    const pos=v.intro.lastIndexOf('、')+1;
    return v.intro.slice(0,pos)+'<br>'+v.intro.slice(pos);
  }
  function item(k,i) {
    const v=catalog[i], [kind,month]=season(i);
    return `<button class="choice" data-i="${i}" style="--tone:${tones[source(i)]}">
      ${art(i)}<span class="variety"><b>${v.name}</b><small>${v.reading}</small></span>
      <span class="intro">${intro(v)}</span>
      ${k==='E'?art(i,true):''}
      <span class="season">${kind}　${month}月作付</span>
    </button>`;
  }
  function list(k,total) {
    const cards=catalog.slice(0,total).map((v,i)=>item(k,i));
    if(k==='B') return seasons.map(([kind,m],j)=>`<div class="month">
      <div class="monthHead"><strong>${m}月</strong><span>作付</span><b>${kind}</b></div>
      ${cards[2*j]}${cards[2*j+1]}</div>`).join('');
    return cards.join('');
  }
  function values(i,t) {
    const v=catalog[i], [,m,weeks,harvest]=season(i);
    if(t===3) return `<table><thead><tr><th>公開因子</th><th>発現度</th><th>伝達率</th></tr></thead>
      <tbody>${v.factors.map(([trait,a,b])=>`<tr><td>${trait}</td><td>${a}%</td><td>${b}%</td></tr>`).join('')}</tbody></table>`;
    if(t===2) return `<table><tbody>${[['収量（一面）',v.yieldValue],['生育速度の補正','0週'],['標準成長期間',weeks+'週間'],['作付',m+'月 第1〜4週'],['標準収穫期',harvest]].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
    const labels=t===0?['甘み','旨み','香り','粘り','硬さ','ほぐれやすさ']:['粒の大きさ','形状','強度','艶'];
    return (t===0?v.taste:v.grain).map((n,j)=>`<div class="bar">${labels[j]}<i><b style="width:${n}%"></b></i><strong>${n}</strong></div>`).join('');
  }
  function detail(k,i,t,held) {
    const v=catalog[i], [kind,m,weeks,harvest]=season(i);
    return `<div class="spec">
      <div class="plate" style="--tone:${tones[source(i)]}">${art(i)}
        <div class="turn"><button data-step="-1" aria-label="前の品種">←</button>
          <h3>${v.name}<small>${v.reading}</small></h3><button data-step="1" aria-label="次の品種">→</button></div>
        <p>${intro(v)}</p>
        <div class="period"><span>${kind}　${weeks}週間</span>作付　${m}月 第1〜4週<br>標準収穫期　${harvest}</div>
      </div>
      <div class="measures">
        <div class="tabline">${tabs.map((x,j)=>`<button data-tab="${j}" aria-pressed="${t===j}">${x}</button>`).join('')}</div>
        <div class="metrics">${values(i,t)}</div>
        <div class="rating">秘めたる力 <span aria-label="星${v.stars.split('☆')[0].length}つ">${v.stars}</span></div>
      </div>
      <div class="letter"><b>${v.scene?'操作見本':'先人の一筆'}</b><span>${v.note}</span></div>
      <button class="take" data-take="${i}" ${v.scene||held?'disabled':''}>${v.scene?'仮札のため導入できません':held?'この手帳に迎えました':v.name+'を迎える　→'}<small>${v.name}　／　1単位</small></button>
    </div>`;
  }
  function pager() {
    return `<div class="pager" role="group" aria-label="短冊を横に送る">
      <button data-page="-1" aria-label="前の短冊を表示">‹</button>
      <span aria-live="polite" aria-atomic="true"></span>
      <button data-page="1" aria-label="次の短冊を表示">›</button>
    </div>`;
  }
  function bindRail(board,offset,remember) {
    const rail=board.querySelector('.rail');
    if(!rail) return;
    const total=rail.children.length, end=total-capacity;
    const stride=(rail.scrollWidth-rail.clientWidth)/end;
    const prev=board.querySelector('[data-page="-1"]'), next=board.querySelector('[data-page="1"]');
    const range=board.querySelector('.pager span');
    const position=()=>Math.max(0,Math.min(end,Math.round(rail.scrollLeft/stride)));
    function update() {
      const first=position();
      if(rail.isConnected) remember(first);
      prev.disabled=first===0;
      next.disabled=first===end;
      const label=`${first+1}〜${first+capacity} / ${total}品種`;
      if(range.textContent!==label) range.textContent=label;
    }
    function slide(first) {
      rail.scrollTo({left:first*stride,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    prev.onclick=()=>slide(position()-capacity);
    next.onclick=()=>slide(position()+capacity);
    rail.onscroll=update;
    // 端から覗く札は一度全体を見せる。六枚の内側はそのまま詳細へ。
    rail.onclick=e=>{
      const card=e.target.closest('.choice');
      if(!card) return;
      const i=Number(card.dataset.i), first=position();
      if(i>=first && i<first+capacity) return;
      e.stopPropagation();
      card.focus({preventScroll:true});
      slide(i<first?i:i-capacity+1);
    };
    rail.onkeydown=e=>{
      const i=Number(e.target.dataset.i);
      const dest={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:total-1};
      // ブラウザの自動中央寄せで何枚も飛ばないよう、札の間だけTabも一枚ずつ。
      const adjacent=i+(e.shiftKey?-1:1);
      if(adjacent>=0 && adjacent<total) dest.Tab=adjacent;
      if(!Object.hasOwn(dest,e.key)||e.altKey||e.ctrlKey||e.metaKey) return;
      e.preventDefault();
      const j=Math.max(0,Math.min(total-1,dest[e.key]));
      rail.children[j].focus({preventScroll:true});
      const first=position();
      if(j<first||j>=first+capacity) {
        const target=j<first?j:j-capacity+1;
        if(e.key==='Tab') rail.scrollLeft=target*stride;
        else slide(target);
      }
    };
    rail.scrollLeft=offset*stride;
    update();
  }
  function render(view,i,t,stock) {
    const total=count(view), extended=total>capacity;
    const grid=Object.hasOwn(groups,view), pair=view==='E';
    const hint=i<0?'品種を選ぶと、特徴が読めます。':catalog[i].scene?'仮の品種　／　表示例':'品種標準　／　導入時';
    const caption=extended?`　（${total}品種・7枚目から仮札）`:'';
    return (groups[view] || [extended?'E':view]).map(k=>`<article data-key="${k}">
      <a class="caption" href="#six-${grid?k:extended?'E':pair?'CE':'grid'}"><b>${k}</b>${names[k]}${caption}<span>${grid?'一案で開く　↗':extended?'六品種に戻る　↖':pair?'CとEを比較　↖':'四案に戻る　↖'}</span></a>
      <div class="frame"><section class="six layout${k} ${k==='C'||k==='E'?'slips ':''}${i<0?'list':'detail'}" aria-label="${names[k]}">
        <div class="headline"><button data-back>←　${i<0?'手帳に戻る':'一覧に戻る'}</button>
          <h2>はじまりの品種</h2>${extended&&i<0?pager():`<span>${hint}</span>`}</div>
        ${i<0?`<div class="choices${extended?' rail':''}">${list(k,total)}</div>`:detail(k,i,t,stock.some(s=>s.i===i))}
      </section></div></article>`).join('');
  }
  function untilPlant(i,week) {
    const start=(season(i)[1]-1)*4;
    const now=week%48;
    if(now>=start && now<start+4) return 0;
    return (start+48-now)%48;
  }
  return {render,names,groups,trials,count,capacity,bindRail,untilPlant};
})();
