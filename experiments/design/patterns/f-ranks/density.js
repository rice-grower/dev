// 枝ごとに粒を追加し、同じ実りで穂のしなりを比べる。数は収量の計算とは独立。
(()=>{
 const {grades,specimen}=rankStudy;
 const gallery=document.querySelector('[data-density]');
 const buttons=document.querySelectorAll('[data-rank]');
 const bow=document.querySelector('#bow');
 const arch=document.querySelector('#arch');
 const query=new URLSearchParams(location.search);
 const layers=document.querySelector('#layers');
 layers.value=query.has('wrap')?'wrap':query.has('layers')?'between':'front';
 layers.addEventListener('change',show);
 arch.checked=query.has('arch');
 bow.checked=query.has('bow')||arch.checked;
 bow.addEventListener('change',()=>{
   if(!bow.checked) arch.checked=false;
   show();
 });
 arch.addEventListener('change',()=>{
   if(arch.checked) bow.checked=true;
   show();
 });
 function show(){
   const mode=Array.from(buttons).find(b=>'#'+b.dataset.rank===location.hash)?.dataset.rank||'3';
   const graded=mode==='grades'||mode==='four';
   const pair=mode==='arch-pair';
   bow.disabled=arch.disabled=pair;
   const first=mode==='grades'?1:0;
   gallery.classList.toggle('four',mode==='four');
   document.querySelector('.density-base').hidden=!graded;
   buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.rank===mode));
   const ratios=pair?[grades[3],grades[3]]:graded?grades.slice(first):[100,125,135];
   gallery.innerHTML=ratios.map((ratio,i)=>{
     const level=pair?3:graded?i+first:Number(mode);
     const title=rankStudy.names[level];
     const {count,art}=specimen(level,ratio,{
       bow:pair||bow.checked,arch:pair?i===1:arch.checked,layers:layers.value
     });
     const heading=pair?`<b>稲華</b>109 粒　${i?'茎も反らせる':'穂を垂らす'}`:graded?`<b>${title}</b>通常比 ${ratio}%　${count} 粒`:
       `<b>${ratio}%</b>${title}　${count} 粒`;
     return `<section><header><small>0${i+1}</small>${heading}</header>
       ${art}</section>`;
   }).join('');
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{
   history.replaceState(null,'','#'+b.dataset.rank);
   show();
 }));
 window.addEventListener('hashchange',show);
 show();
})();
