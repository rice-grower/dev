// 将来の見た目を比べる標本。今見ている一作の格と、各因子に残った認定を分ける。
window.rankStudy=(()=>{
 const query=new URLSearchParams(location.search);
 const gallery=document.querySelector('#specimens');
 if(!gallery&&(!query.has('gold')||!query.has('ranks'))) return null;
 let level=[1,2,3].includes(Number(query.get('ranks')))?Number(query.get('ranks')):3;
 const names=['通常','白銀','白輝','稲華'];
 const inks=['#fff','#d5deea','#89e0ff','#ffbdcd'];
 const shapes=[
   '<path d="M-5 7Q-10 -5 5 -8Q9 4 -5 7Z"/><path d="M-6 8L3 -5" stroke="#222"/>',
   '<path d="M0 -10L8 0L0 10L-8 0Z"/><path d="M0 -7V7L5 0Z" fill="#778293"/>',
   '<path d="M0 -11L3 -3L10 0L3 3L0 11L-3 3L-10 0L-3 -3Z"/><circle r="2" fill="#fff"/>',
   series(5,i=>`<path transform="rotate(${i*72})" d="M0 1Q-7 -7 -2 -10L0 -8L2 -10Q7 -7 0 1Z"/>`)+'<circle r="2.4" fill="#8e4357"/>'
 ];
 const symbol=i=>`<g fill="${inks[i]}">${shapes[i]}</g>`;
 const mark=(i=0)=>`<svg class="rank-icon" viewBox="-11 -11 22 22" role="img" aria-label="${names[i]}" data-grade="${i}">${symbol(i)}</svg>`;
 const legend=names.map((n,i)=>mark(i)+n).join('　');
 const tracks=[
   {origin:'山霞',name:'甘み＋①',grade:3,branch:0},
   {origin:'山霞',name:'甘み＋②',grade:0,branch:1},
   {origin:'大地',name:'甘み＋',grade:2,branch:0},
   {origin:'月白',name:'甘み−',grade:1,branch:1}
 ];
 const trace=(i,l=level)=>`../f-lineage/index.html?badges&gold&ranks=${l}&copy=${i+1}#D`;
 const list=(l=level)=>`../f-factors/switch.html?gold&ranks=${l}#list`;
 function rail(current=-1){
   return `<section class="rank-links"><h3>今年の甘み　／　継承元</h3>${[3,2,0].map(i=>{
     const {grade,origin,name}=tracks[i];
     return `<a href="${trace(i)}" ${i===current?'aria-current="true"':''}><span>${mark(grade)}</span><b>${names[grade]}</b>${origin} ${name[2]} ${icon('right',16)}</a>`;
   }).join('')}</section>`;
 }

 // 同じ84粒に固定の順番を与え、55粒から71粒へ増やす。稲華も71粒のまま。
 const order=Array.from({length:84},(_,i)=>i);
 let seed=57;
 for(let i=83;i>0;i--){
   seed=seed*16807%2147483647;
   const j=seed%(i+1);
   [order[i],order[j]]=[order[j],order[i]];
 }
 const pigments=[['#f6cb4e','#b3680e'],['#ffdf73','#c18515'],['#efaf26','#9b520e']];
 const grains=pigments.map(([light,shade],i)=>`<linearGradient id="amber${i}" x2="95%" y2="25%">
   <stop stop-color="${shade}"/><stop offset=".32" stop-color="${light}"/><stop offset=".5" stop-color="#fff1a8"/>
   <stop offset=".68" stop-color="${light}"/><stop offset="1" stop-color="${shade}"/></linearGradient>`+
   hull.replace('id="hull"',`id="ripe${i}"`).replace('#fff',`url(#amber${i})`).replace('#222','#93530c').replace('#666','#ba730a')).join('');
 document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${grains}
   <linearGradient id="jade" x1="0" y1="1" x2="0" y2="0">
    <stop stop-color="#103f39"/><stop offset=".4" stop-color="#00755a"/><stop offset=".7" stop-color="#1ca36e"/>
    <stop offset=".91" stop-color="#8bc74a"/><stop offset="1" stop-color="#e2e678"/>
   </linearGradient></defs></svg>`);
 const outline='M326 694C309 491 345 228 426 92C367 267 358 496 336 694Z';
 const veins='M331 684C328 478 354 255 425 95M328 524Q344 278 410 128M349 452Q365 273 407 151';
 const jade=`<g class="jade"><path d="${outline}" fill="url(#jade)" stroke="#176d47" stroke-width="1.6"/>
   <path d="M331 684C328 478 354 255 425 95C367 267 358 496 336 694Z" fill="#dded58" opacity=".28"/>
   <path d="${veins}" stroke="#e0f898" fill="none" stroke-width="1" opacity=".84"/></g>`;
 const shortOutline='M328 688C333 583 279 536 229 493Q303 520 320 573Q338 623 328 688Z';
 const shortVeins='M328 680Q340 570 232 495 M328 639Q330 552 253 510';
 const front=`<g class="jade"><path d="${shortOutline}" fill="url(#jade)" stroke="#176d47" stroke-width="1.6"/>
   <path d="M328 680Q340 570 232 495Q303 520 320 573Q338 623 328 680Z" fill="#dded58" opacity=".32"/>
   <path d="${shortVeins}" stroke="#e0f898" fill="none" stroke-width="1" opacity=".84"/></g>`;
 function plant(l=level){
   let n=0;
   const count=Math.round(order.length*(l===1 ? .65 : .85));
   const art=panicle({
     leaf:l===3?jade:blade(outline,veins),
     front:l===3?front:null,
     nextHull(){
       const number=order[n++];
       return number<count?'ripe'+number%3:'hull';
     }
   });
   return figure(0,0,art).replaceAll('収穫した稲穂',names[l]+'品種');
 }
 if(gallery){
   gallery.innerHTML=[1,2,3].map(l=>`<section><header><small>0${l}</small><b>${names[l]}</b>${['','黄金色の籾　約65％','黄金色の籾　約85％','白輝に、緑の葉を二枚'][l]}</header>${plant(l)}
    <footer><a href="${list(l)}">因子一覧</a><a href="${trace(0,l)}">継承元</a></footer></section>`).join('');
 }else{
   document.body.classList.add('ranked');
   document.querySelector('nav').insertAdjacentHTML('afterend',`<div class="rank-samples"><a href="../f-ranks/index.html">三株を並べる</a>　今年の稲　
   ${[1,2,3].map(l=>`<button data-level="${l}" aria-pressed="${l===level}">${names[l]}</button>`).join('')}</div>`);
   // 試作用の切替。選択中の世代・パネル・読み位置は動かさない。
   document.querySelector('.rank-samples').addEventListener('click',e=>{
     const b=e.target.closest('[data-level]');
     if(!b) return;
     e.stopPropagation();
     level=Number(b.dataset.level);
     document.querySelectorAll('[data-level]').forEach(el=>el.setAttribute('aria-pressed',el===b));
     document.querySelectorAll('.motif .plate').forEach(el=>{
       const tmp=document.createElement('template');
       tmp.innerHTML=plant();
       el.replaceWith(tmp.content.querySelector('.plate'));
     });
     document.querySelectorAll('a[href*="ranks="]').forEach(el=>{
       const url=new URL(el.href);
       url.searchParams.set('ranks',level);
       el.href=url;
     });
   });
 }
 return {names,inks,tracks,trace,list,plant,rail,symbol,mark,legend};
})();
