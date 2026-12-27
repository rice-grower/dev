// 将来の見た目を比べる標本。今見ている一作の格と、各因子に残った認定を分ける。
window.rankStudy=(()=>{
 const query=new URLSearchParams(location.search);
 const gallery=document.querySelector('#specimens');
 const harvest=document.querySelector('[data-harvest]');
 if(!gallery&&!harvest&&(!query.has('gold')||!query.has('ranks'))) return null;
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
 const ripe=!gallery&&query.has('ripe');
 const variant=ripe?'&ripe':'';
 const trace=(i,l=level)=>`../f-lineage/index.html?badges&gold&ranks=${l}${variant}&copy=${i+1}#D`;
 const list=(l=level)=>`../f-factors/switch.html?gold&ranks=${l}${variant}#list`;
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
 // 短い右葉の先はそのまま、付け根の幅を茎の反りに合わせる比較案。
 function sheath(rise=0){
   const side=t=>`M${324+9*t+rise*5} 690 C${342+22*t+rise*(44+12*t)} 540 ${359+20*t} 339 469 297`;
   return blade(side(1)+` C359 339 ${342+44*rise} 540 ${324+5*rise} 690Z`,side(.42)+side(.75));
 }
 function plant(l=level,extra=[],{curve,rise,layers='front'}={}){
   let n=0;
   const ratio=[0,.65,.85,.85][l];
   const count=Math.round(order.length*ratio);
   let tip=null;
   const art=panicle({
     extra,curve,rise,layered:layers!=='front',
     right:layers==='wrap'?sheath(rise):null,
     onTip:curve?position=>{tip=position;}:null,
     leaf:l===3?jade:blade(outline,veins),
     front:l===3?front:null,
     nextHull(){
       // 密度比較でも元の84粒は固定。追加分だけで同じ比率に近づける。
       if(n>=order.length){
         const i=n++;
         return Math.round((i+1)*ratio)>Math.round(i*ratio)?'ripe'+i%3:'hull';
       }
       const number=order[n++];
       return number<count?'ripe'+number%3:'hull';
     }
   });
   return figure(0,0,art,tip).replaceAll('収穫した稲穂',names[l]+'品種');
 }
 const extra=[
   [151,141,73,222,77,348,7],
   [229,102,146,191,136,336,7],
   [286,166,200,228,195,345,7],
   [244,105,208,148,187,231,4],
   [309,217,294,287,277,339,4]
 ];
 const base=84;
 const grades=[100,120,125,130];
 // 画面上での試作。穂首より先は重みで下がり、末端ほど深く垂れる。
 // 枝の制御点から粒の向きを再計算し、籾の形・葉・茎の根元は変えない。
 function bend(count,arched){
   const load=Math.min(1.15,((count-base)/25)**2);
   const rise=arched?load:0;
   // 穂首が右へ張る分だけ枝元も右へ。穂先は重みでさらに下がる。
   function curve(x,y){
     const neck=Math.max(0,(x-195)/120);
     return [
       x+load*(-25+.16*(y-188)+.05*(240-x))+rise*(6+39*neck*neck),
       y+load*(12+.27*(318-x)-.024*(y-150))+rise*(.12*(y-250))
     ];
   }
   return {curve,rise};
 }

 function specimen(l,ratio=grades[l],{bow=true,arch=true,layers='wrap'}={}){
   const count=Math.round(base*ratio/100);
   let left=count-base;
   const branches=[];
   for(const [x,y,a,b,c,d,size] of extra){
     if(!left) break;
     const grains=Math.min(size,left);
     branches.push([x,y,a,b,c,d,grains]);
     left-=grains;
   }
   const pose=bow?bend(count,arch):undefined;
   return {count,art:plant(l,branches,{...pose,layers})};
 }
 function currentPlant(){
   return ripe?specimen(level).art:plant(level);
 }
 if(harvest||gallery?.hasAttribute("data-density")) return {specimen,grades,names};
 if(gallery){
   gallery.innerHTML=[1,2,3].map(l=>`<section><header><small>0${l}</small><b>${names[l]}</b>${['','黄金色の籾　約65％','黄金色の籾　約85％','白輝に、緑の葉を二枚'][l]}</header>${plant(l)}
    <footer><a href="${list(l)}">因子一覧</a><a href="${trace(0,l)}">継承元</a></footer></section>`).join('');
 }else{
   document.body.classList.add('ranked');
   document.body.classList.toggle('ripe',ripe);
   const compare=ripe?'density.html?bow&arch&wrap#four':'index.html';
   document.querySelector('nav').insertAdjacentHTML('afterend',`<div class="rank-samples"><a href="../f-ranks/${compare}">${ripe?"四株":"三株"}を並べる</a>　今年の稲　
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
       tmp.innerHTML=currentPlant();
       el.replaceWith(tmp.content.querySelector('.plate'));
     });
     document.querySelectorAll('a[href*="ranks="]').forEach(el=>{
       const url=new URL(el.href);
       url.searchParams.set('ranks',level);
       el.href=url;
     });
   });
 }
 return {names,inks,tracks,trace,list,plant:currentPlant,rail,symbol,mark,legend};
})();
