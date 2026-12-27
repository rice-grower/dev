'use strict';
// 第11回。四案は同じ収穫を読む。通常の統合版と A はそのまま描く。
const showStudy=(()=>{
 const id=new URLSearchParams(location.search).get('study');
 if(!['B','C','D'].includes(id)) return ()=>{};
 let pinned=true;
 // 第3〜10世代は推移のための仮例。前年の米と第11世代の基幹親は別の記録。
 const history=[
  [28,34,52,46,62,70,65,54],
  [64,62,68,65,67,68,68,65],
  [43,47,41,50,49,60,64,73],
  [53,56,67,63,64,70,73,78],
  [63,67,62,53,54,47,46,41],
  [66,59,61,67,53,null,57,62]
 ];
 const title={B:'内訳',C:'二作比較',D:'世代推移'}[id];
 const number=v=>v==null?'未記録':num(v);
 const fixed=v=>v.toFixed(2);
 function breakdown(){
   const {name,crops,standard}=seriesData[state.item];
   const {score,amounts,groups,effects}=crops[0];
   const branches=groups.map((group,side)=>{
     const sign=side?'−':'＋';
     return `<div class="branch">
       <div class="row"><b>${side?'抑える':'強める'}因子</b>　${group.length}個<strong class="push mono">${sign}${fixed(amounts[side]*5)}</strong></div>
       ${group.map(([origin],i)=>{
         const second=i>0&&origin===group[i-1][0];
         const contribution=effects[side][i]*.05;
         const suffix=second?'②':origin===group[i+1]?.[0]?'①':'';
         return `<button data-origin="${side}-${i}"><span>${origin}${suffix}</span>
          <span class="track"><i style="width:${contribution*100/7.5}%"></i></span>
          <span class="mono">${sign}${fixed(contribution)}</span></button>`;
       }).join('')||'<p>該当する因子はありません</p>'}
      </div>`;
   }).join('');
   return `<div class="row overview"><label>食味　<select aria-label="内訳を見る項目">${readings.slice(0,6).map(([label],i)=>
     `<option value="${i}" ${i===state.item?'selected':''}>${label}</option>`).join('')}</select></label>
     <span class="push">品種標準　<b class="mono">${num(+standard)}</b></span>→ 収穫 <strong class="mono">${num(score)}</strong></div>
     <div class="fork">${branches}</div>
     <div class="row summary">${name}の品種標準比 <b class="mono">${delta(score,+standard)}</b><span class="push">由来を選んで発現度・伝達率を見る</span></div>`;
 }
 function comparison(){
   const last=pinned&&!state.compareParent;
   const ref=last?'去年の収穫':state.compareParent?'秋の雫':'品種標準';
   select('.memory strong').textContent=ref;
   return `<div class="row study-top">今回の収穫　／　初霜
    <button class="push" data-pin aria-pressed="${last}">${icon('fold',16)}${last?'去年を固定中　×':'去年を固定'}</button></div>
    <div class="twin labels"><span>項目</span><span>今回</span><span>${ref}</span><span>差</span></div>
    ${readings.slice(0,6).map(([label,x,base],i)=>{
      const y=last?seriesData[i].crops[1].score:state.compareParent?parentValues[i]:base;
      const bar=(n)=>`<span class="row"><span class="track"><i style="width:${n}%"></i></span>${num(n)}</span>`;
      return `<button class="twin" data-action="item${i}" aria-pressed="${state.item===i}"><span>${label}</span>${bar(x)}${bar(y)}<b>${delta(x,y)}</b></button>`;
    }).join('')}
    <div class="row summary">共通目盛り　0–100<span class="push">差 ＝ 今回 − ${ref}</span></div>`;
 }
 const values=i=>[...history[i],parentValues[i],readings[i][1]];
 function line(data){
   const points=data.map((v,i)=>v==null?null:[8+32*i,41-v*.38]);
   const path=points.map((p,i)=>!p?'':(points[i-1]?'L':'M')+p).join('');
   return `<svg viewBox="0 0 304 44" width="304" height="44" aria-hidden="true">
    <path d="M8 22H296" stroke="#727272" stroke-dasharray="2 4"/>
    <path d="${path}" fill="none" stroke="#e1e7e4" stroke-width="1.6"/>
    ${points.map((p,i)=>p?`<circle cx="${p[0]}" cy="${p[1]}" r="${i===9?4:2.5}" fill="${i===9?'#ffe19d':'#e1e7e4'}"/>`:
      `<text x="${8+i*32}" y="26" text-anchor="middle" fill="#ccc" font-size="12">欠</text>`).join('')}</svg>`;
 }
 function timeline(){
   return `<div class="row study-top">基幹親をたどる　／　直近10世代<span class="push">収穫時の値　0–100</span></div>
    <div class="trend labels"><span>項目</span><div class="row">第3世代<span class="push">第12世代</span></div><span>今回</span></div>
    ${readings.slice(0,6).map(([name,x],i)=>`<button class="trend" data-trend="${i}" aria-pressed="${state.item===i}">
      <span>${name}</span>${line(values(i))}<b>${num(x)}</b></button>`).join('')}
    <div class="row summary">点線は50　／　欠は未記録<span class="push">項目を選んで各世代の値を見る</span></div>`;
 }
 const draw={B:breakdown,C:comparison,D:timeline}[id];
 function display(){
   const panel=select('.panel');

   panel.querySelector('.switch').outerHTML=`<span class="push study-title">食味　／　${title}</span>`;
   panel.querySelector('.bench').outerHTML=`<div class="study">${draw()}</div>`;
   // B は品種標準で作用を分解し、D は同じ経路を追う。親に切り替えたら通常の比較を使う。
   if(id!=='C') select('.memory strong').textContent=id==='B'?'品種標準':'基幹親の系譜';
   const menu=panel.querySelector('select');
   if(menu) menu.onchange=()=>{state.item=Number(menu.value);render();select('.study select').focus()};
   panel.onclick=e=>{
     const btn=e.target.closest('button');
     if(!btn)return;
     const {origin,trend,pin}=btn.dataset;
     if(origin){
       const [side,i]=origin.split('-').map(Number);
       const row=seriesData[state.item].crops[0].groups[side][i];
       describe(btn.firstElementChild.textContent+'　／　'+seriesData[state.item].name+(side?'−':'＋'),
        `<p>発現度　${row[1]}％</p><p>種籾への伝達率　${row[2]}％</p><p>今回の寄与　${btn.lastElementChild.textContent}</p>
        <p>${row[3]?rankStudy.names[row[3]]+'由来の黄金品種因子':'通常品種因子'}。伝達率は採取時に残る確率です。</p>`);
     }
     if(trend!=null){
       const i=Number(trend);
       state.item=i;
       render();
       select('[data-trend="'+i+'"]').focus();
       describe(readings[i][0]+'　／　収穫時の値',values(i).map((v,j)=>
        `<div class="row">第${j+3}世代<b class="mono push">${number(v)}</b></div>`).join(''));
     }
     if(pin!=null){
       pinned=state.compareParent||!pinned;
       state.compareParent=false;
       render();select('[data-pin]').focus();
     }
   };
 }
 return ()=>{if(id==='C'||!state.compareParent)display()};
})();
