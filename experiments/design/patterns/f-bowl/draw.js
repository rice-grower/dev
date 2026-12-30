'use strict';
// 茶碗が小さくなっても、寄ったときと同じ粒を辿る。位置と回転は第38回が決める。
function cook72(steam){
  const stock=document.getElementById('stock');
  const {origin,other}=selectionStudy().s;
  const art=harvestCovers.breakfast(null,steam);
  const {pearl,paint}=cookedRice72;
  const cards=[origin,other].map((r,i)=>`<text x="${i?419:145}" y="337" fill="#ffefd4" text-anchor="middle" font-family="Hiragino Mincho ProN,serif" font-size="20">${r.year}年目　${r.name}　甘み ${r.values[0]}</text>`).join('');
  stock.innerHTML=pearl+`<g id="morning">${art.back}</g><g id="cards">${cards}</g>`+
    [...'ABCD'].map(key=>`<g id="dish${key}">${key==='A'?art.dish:harvestCovers.breakfast(paint(key),steam).dish}</g>`).join('');
}
function plate72(key,row){
  const box=['101 146 88 58','2 114 286 189','0 3 564 372'][row];
  return `<svg viewBox="${box}" aria-hidden="true"><use href="#morning"/>
    <use href="#dish${key}" x="145" y="194"/>${row===2?`<use href="#dish${key}" x="419" y="194"/><use href="#cards"/>`:''}</svg>`;
}
