'use strict';
// 交配前の表示実験。第24回の月白どうし専用。乱数・実際の収穫処理とは独立。
const tasteRanges=(()=>{
  const standard={'甘み':90,'旨み':75,'香り':65,'粘り':95,'硬さ':30,'ほぐれやすさ':35};
  // 同じ由来・項目・方向はこの見本で最大2個。各項目に影響する因子だけを全列挙。
  function branch(label,rows,spread=10){
    const relevant=rows.filter(([,trait])=>trait.slice(0,-1)===label);
    let min=Infinity,max=-Infinity,sum=0,total=0;
    function visit(index,groups,weight){
      if(index===relevant.length){
        let value=standard[label];
        for(const [key,values] of groups){
          const [first,second=0]=values.sort((a,b)=>b-a);
          value+=(key.endsWith('＋')?1:-1)*(first+second*0.8)*0.05;
        }
        value=Math.min(100,Math.max(0,value));
        min=Math.min(min,value);max=Math.max(max,value);
        sum+=weight*value;total+=weight;
        return;
      }
      const [origin,trait,rate]=relevant[index],key=origin+trait;
      for(let delta=-spread;delta<=spread;delta++){
        const next=rate+delta;
        if(next<0||next>100)continue;
        const copy=new Map(groups);
        copy.set(key,[...(copy.get(key)||[]),next]);
        visit(index+1,copy,weight*(spread+1-Math.abs(delta)));
      }
    }
    visit(0,new Map(),1);
    return {min,avg:sum/total,max};
  }
  function calculate(base,donor){
    const origins=[...new Set(donor.map(f=>f[0]))];
    return Object.entries(standard).map(([label,normal])=>{
      const parts=origins.map(origin=>({origin,...branch(label,base.concat(donor.filter(f=>f[0]===origin)))}));
      return {label,normal,parts,parent:branch(label,base,0).avg,min:Math.min(...parts.map(p=>p.min)),
        avg:parts.reduce((sum,p)=>sum+p.avg,0)/parts.length,max:Math.max(...parts.map(p=>p.max))};
    });
  }
  const number=v=>(Math.round((v+1e-9)*10)/10).toFixed(1);
  const values=s=>`<span>${number(s.min)}</span><b>${number(s.avg)}</b><span>${number(s.max)}</span>`;
  const difference=s=>{
    const delta=Math.round(number(s.avg)*10)-Math.round(number(s.parent)*10);
    return (delta>0?'＋':delta<0?'−':'')+number(Math.abs(delta)/10);
  };
  // 横棒の左端とレーダーの中心を0%、右端と外周を100%とする。
  function position(s,x,scale){
    if(scale==='absolute')return x;
    return 50+(x-(scale==='relative'?s.normal:s.parent))*(scale==='parent'?50/6:5);
  }
  function formats(mode){
    const shapes=[
      ['bars','横棒','M2 2V18 M5 4H17 M5 10H12 M5 16H15 M17 3V5 M12 9V11 M15 15V17'],
      ['radar','レーダー','M10 1 18 5.5V14.5L10 19 2 14.5V5.5Z M10 4 16 7 14 13 10 16 4 13 6 8Z']
    ];
    return `<span class="formats" role="group" aria-label="予想の表示形式">${shapes.map(([key,label,path])=>
      `<button data-do="${key}" aria-label="${label}" title="${label}" aria-pressed="${mode===key}">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><path d="${path}"/></svg></button>`).join('')}</span>`;
  }
  function radar(stats,scale){
    const point=(i,p)=>{
      const a=i*Math.PI/3;
      return [282+Math.sin(a)*p*1.24,182-Math.cos(a)*p*1.24];
    };
    const at=(i,key)=>point(i,position(stats[i],stats[i][key],scale));
    const polygon=key=>stats.map((s,i)=>typeof key==='number'?point(i,key):at(i,key)).join(' ');
    const labelPoints=[[282,28],[478,102],[478,262],[282,336],[86,262],[86,102]];
    const rings=scale==='parent'?[100/6,200/6,50,400/6,500/6,100]:[20,40,60,80,100];
    const bounds={parent:'基幹親 ±6',relative:'品種標準 ±10',absolute:'0 〜 100'};
    const markers=stats.map((s,i)=>{
      const [x,y]=at(i,'parent'),[a,b]=at(i,'avg');
      return `<circle cx="${x}" cy="${y}" r="6.5" fill="#202020" stroke="#fff" stroke-width="1.5"/>
        <path d="M${a} ${b-5}l5 5 -5 5 -5 -5Z" fill="white" stroke="#202020"/>`;
    }).join('');
    return `<div class="taste-radar">
      <svg viewBox="0 0 564 364" role="img" aria-label="食味の六軸。${bounds[scale]}。外ほど値が大きく、斜線は最小から最大。">
        <defs><pattern id="limits" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#ffffff24"/><path d="M-1 1l2 -2M0 6l6 -6M5 7l2 -2" stroke="#bbb" stroke-width="1.2"/>
        </pattern></defs>
        <g stroke="#595959" fill="none">
          ${rings.map(r=>`<polygon points="${polygon(r)}" stroke="${r===100?'#aaa':'#505050'}"/>`).join('')}
          ${stats.map((s,i)=>`<path d="M282 182L${point(i,100)}" stroke="#888"/>`).join('')}
          <path d="M274 182h16M282 174v16" stroke="#eee"/>
        </g>
        <polygon points="${polygon('avg')}" fill="#fff" opacity=".09"/>
        <path d="M${polygon('max')}Z M${polygon('min')}Z" fill="url(#limits)" fill-rule="evenodd" stroke="#aaa" stroke-width="1"/>
        <polygon points="${polygon('parent')}" stroke="#fff" fill="none" stroke-width="1.6" stroke-dasharray="4 4"/>
        <polygon points="${polygon('avg')}" stroke="#fff" fill="none" stroke-width="2"/>
        ${markers}
      </svg>
      ${stats.map((s,i)=>`<button class="taste-label" data-do="trait-${i}" style="left:${labelPoints[i][0]}px;top:${labelPoints[i][1]}px" aria-label="${description(s)}">
        <span><strong>${s.label}</strong><span>${difference(s)}</span></span>
        <span>${values(s)}</span></button>`).join('')}
      <small class="rim">${bounds[scale]}</small>
    </div>
    <div class="radar-key"><span>○　基幹親</span><span>◆　子の平均</span><span>▧　最小 〜 最大</span><span>上段の差 ＝ 平均 − 基幹親</span></div>
    <div class="radar-note">下段は 最小・平均・最大。項目を押すと由来別の範囲を開きます。</div>`;
  }
  const description=s=>`${s.label}、最小${number(s.min)}、平均${number(s.avg)}、最大${number(s.max)}、基幹親${number(s.parent)}、差${difference(s)}。由来別に見る`;
  function render(base,donor,stats,scale,mode){
    const absolute=scale==='absolute';
    function chart(s,i){
      const pos=x=>position(s,x,scale);
      const bar=(a,b,style)=>`<i class="${style}" style="left:${pos(a)}%;width:${pos(b)-pos(a)}%"></i>`;
      return `<button class="range-line" data-do="trait-${i}" aria-label="${description(s)}">
        <strong>${s.label}<small>○　${number(s.parent)}</small></strong>
        <span class="track" aria-hidden="true">
          <i class="zero" style="left:${absolute?50:pos(scale==='parent'?s.parent:s.normal)}%"></i>
          ${bar(s.min,s.max,'extent')}
          ${s.parts.map(p=>bar(p.min,p.max,'possible')).join('')}
          ${bar(Math.min(s.parent,s.avg),Math.max(s.parent,s.avg),'change')}
          <i class="basepoint" style="left:${pos(s.parent)}%"></i>
          <i class="mean" style="left:${pos(s.avg)}%"></i>
        </span>${values(s)}<span class="delta-value">${difference(s)}</span></button>`;
    }
    return `<div class="forecast estimates">
      <div class="instrument-name">${icon('branch',16)} PROJECTION　/　23・12</div>
      <div class="heading"><h2>子のパラメータ予想</h2><small>食味　／　試算</small>
        <button data-do="how" class="push">${icon('info',16)} 試算の条件</button></div>
      <div class="odds">基幹親　<b>${base.name}</b>× 提供親　<b>${donor.name}</b>
        <button class="push" data-do="factors">公開因子を見る ${icon('right',16)}</button></div>
      <div class="scale-row">${formats(mode)}<div class="push">
        <button data-do="parent" aria-pressed="${scale==='parent'}">基幹親を中心に</button>
        <button data-do="relative" aria-pressed="${scale==='relative'}">品種標準を中心に</button>
        <button data-do="absolute" aria-pressed="${absolute}">0 〜 100</button></div></div>
      ${mode==='radar'?radar(stats,scale):`<div class="range-line range-head"><span>食味</span>
        <span class="ticks-range">${absolute?'<span>0</span><span>50</span><span>100</span>':scale==='parent'?'<span>−6</span><span>基幹親</span><span>＋6</span>':'<span>−10</span><span>品種標準</span><span>＋10</span>'}</span>
        <span>最小</span><b>平均</b><span>最大</span><span>親との差</span></div>
      ${stats.map(chart).join('')}
      <div class="legend"><span>○　基幹親</span><span>━　由来別の範囲</span><span>◆　平均</span><span>親との差 ＝ 平均 − 基幹親</span></div>
      <div class="reading">基幹親は種籾の参考値。項目を押すと由来別の予想を開きます。
        <small>公開因子と通常の揺らぎで試算。各項目の最大値が同時に出るとは限りません。</small></div>`}
      <div class="forecast-actions"><button data-do="swap">${icon('compare')} 親を入れ替える</button>
        <button data-do="return">${icon('left')} 親選びに戻る</button></div></div>`;
  }
  function detail(s){
    return `<p>月白の標準　${number(s.normal)}　／　基幹親　${number(s.parent)}　／　差　${difference(s)}</p>
      <div class="breakout"><div><span>由来</span><span>選出率</span><span>最小</span><b>平均</b><span>最大</span></div>
      ${s.parts.map(p=>`<div><span>${p.origin}</span><span>${100/s.parts.length}%</span>${values(p)}</div>`).join('')}
      <div><span>全体</span><span></span>${values(s)}</div></div>
      <p>平均は、各由来での平均を選出率で重み付けした値です。${s.parts.every(p=>s.avg<p.min||s.avg>p.max)?'この組み合わせでは平均が二つの範囲の間にあり、平均そのものは出ません。':''}</p>`;
  }
  const help=`<p>子を育てて収穫したときの食味を、公開済みの情報だけで試算します。実際の結果を保証するものではありません。</p>
    <p>○ は基幹親の公開因子と現在の発現度から求めた参考値です。差は表示した平均から表示した基幹親の値を引きます。</p>
    <p>月白の品種標準に、基幹親の公開因子と、提供親から等確率で選ばれる一つの由来の公開因子を合わせます。</p>
    <p>各因子の発現度は独立に±10ポイントの範囲で変動し、中心ほど起こりやすいと仮定。通常の逓減を含めて全通りを集計します。採取時の伝達率は使いません。</p>
    <p>相性・配合理論・副作用・突然変異・奇跡は除外。横棒の太い部分は由来別の範囲です。レーダーの斜線は各項目の最小と最大を結んだ目安で、間のすべての値が出るとは限りません。全項目が同時に最大になる保証もありません。平均と出やすい値は異なる場合があります。</p>`;
  return {calculate,render,detail,help};
})();
