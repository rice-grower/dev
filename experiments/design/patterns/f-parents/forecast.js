'use strict';
// 第24回の試作用。表示できる因子だけを受け取り、由来ごとの場合分けを描く。
// 導入月白は構想書3.5節。育種した二作はこの画面で比べるための仮例。
const parentForecast=(()=>{
  // 由来品種・因子と方向・現在の発現度・現在の伝達率
  const records={
    moon:[['月白','甘み−',70,65],['月白','硬さ−',90,85],['月白','ほぐれやすさ−',85,75],['月白','収量−',95,90]],
    scent:[['月白','硬さ−',88,82],['月白','ほぐれやすさ−',72,65],['山霞','甘み＋',76,90],['山霞','粘り＋',60,72]],
    dusk:[['月白','甘み−',48,62],['月白','硬さ−',90,85],['月白','収量−',64,78],['風待','香り＋',0,45]]
  };
  const factors=s=>records[s.batch||s.id];
  function render(base,donor,highlight){
    const fromBase=factors(base),fromDonor=factors(donor);
    const origins=[...new Set(fromDonor.map(f=>f[0]))];
    const selected=origins[highlight];
    const column=i=>selected===undefined?'':i===highlight?'lit':'dim';
    const row=([source,name,expression,transmission],isBase)=>`<tr>
      <th scope="row">${name}</th><td>${source}</td><td>${expression}%</td><td>${transmission}%</td>
      ${origins.map((o,i)=>`<td class="mark ${column(i)}">${isBase||o===source?'<span aria-label="候補">●</span>':'<span aria-label="候補外">―</span>'}</td>`).join('')}</tr>`;
    const group=(s,list,isBase)=>`<tbody><tr class="band"><th colspan="${4+origins.length}"><span>${isBase?'基幹親':'提供親'}</span>
      ${s.name}<small>${isBase?'すべての公開因子が候補':'選ばれた由来の因子だけが候補'}</small></th></tr>
      ${list.map(f=>row(f,isBase)).join('')}</tbody>`;
    const note=selected?`仮に${selected}なら、${donor.name}からは${fromDonor.filter(f=>f[0]===selected).map(f=>f[1]).join('・')}が候補。`:
      origins.length===1?`${donor.name}の公開因子は、すべて${origins[0]}由来です。`:
      '列の見出しを押すと、その由来の場合を強調します。';
    return `<div class="forecast">
      <div class="instrument-name">${icon('branch',16)} INHERITANCE　/　23・12</div>
      <div class="heading"><h2>公開因子の継承予想</h2><small>交配前</small>
        <button data-do="how" class="push">${icon('info',16)} 数字の見方</button><button data-do="ranges">子の予想</button></div>
      <div class="odds">交配成立時に提供親の由来を一つ抽選<span class="push">由来ごとの確率</span>
        <strong>${origins.length===1?'100%':'各 '+100/origins.length+'%'}</strong></div>
      <table aria-label="由来ごとの上限適用前の候補">
        <colgroup><col style="width:140px"><col style="width:68px"><col style="width:72px"><col style="width:72px"></colgroup>
        <thead><tr><th>公開因子</th><th>由来</th><th>発現度</th><th>伝達率</th>
        ${origins.map((o,i)=>`<th class="${column(i)}">${origins.length===1?o+'なら':`<button data-do="origin-${i}" aria-pressed="${i===highlight}">${o}なら</button>`}</th>`).join('')}</tr></thead>
        ${group(base,fromBase,true)}${group(donor,fromDonor,false)}
      </table>
      <div class="keyline"><b>●　上限適用前の候補</b><span>―　候補外</span><small class="push">採取時の継承は未確定</small></div>
      <div class="reading" aria-live="polite">${note}<small>発現度・伝達率は親の現在値。次の採取では収穫時の伝達率を使います。</small></div>
      <div class="forecast-actions"><button data-do="swap">${icon('compare')} 親を入れ替える</button>
        <button data-do="return">${icon('left')} 親選びに戻る</button></div></div>`;
  }
  const help=`<p><b>配合が成立したら</b><br>提供親の公開因子の由来品種から、一つを等確率で選びます。同じ由来の因子が多くても、選出率は同じです。</p>
    <p><b>● は候補入り</b><br>基幹親の因子と、選ばれた由来の提供親の因子を合わせます。保有上限を超えると、基幹親の因子も外れることがあります。</p>
    <p><b>発現度と伝達率</b><br>親での効果の強さと、種籾に残る確率を表す現在値です。発現度が0%でも候補に入ります。次に種籾を採るときの伝達率は、収穫時に決まります。</p>
    <p>ここでは由来ごとの場合分けだけを表示します。列を押しても、実際の抽選には影響しません。</p>`;
  return {render,help,factors};
})();
