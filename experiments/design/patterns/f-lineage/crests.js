// 左の稲に添える特別な印。比較用に記録を差し替え、成立条件の判定は行わない。
const specialCrests=(()=>{
 const query=new URLSearchParams(location.search);
 // 表示優先順を仮置き。希少度や能力値は用いず、受け取った公開分の先頭四つを表示する。
 const records=[
   {key:'balance',name:'相剋相生',disk:'#392714',light:'#ffe39a',metal:['#87500f','#fbe39a','#cb8c29','#fff5c6','#9a5915']},
   {key:'fracture',name:'破調の美',disk:'#212e47',light:'#edf7ff',metal:['#536680','#eef9ff','#9dacc8','#ffffff','#50607a']},
   {key:'accord',name:'和衷協同',disk:'#103d34',light:'#cff6de',metal:['#245a46','#cdffe2','#68b894','#edfff4','#1e604e']},
   {key:'equity',name:'不偏不党',disk:'#38234d',light:'#f0e5ff',metal:['#634080','#f3e5ff','#b18ed5','#fff8fc','#714c91']}
 ];
 const options=['なし','一つ','二つ','三つ','四つ・横一列','四つ・二段'];
 const count=Number(query.get('special'));
 let sample=Number.isInteger(count)&&count>=0&&count<=4?count:0;
 if(sample===4&&query.get('layout')==='grid') sample=5;
 function setup(onChange){
   const chooser=document.createElement('div');
   chooser.className='crest-samples';
   chooser.setAttribute('role','group');
   chooser.setAttribute('aria-label','特殊配合の表示見本');
   chooser.innerHTML='特殊配合の見本　'+options.map((s,i)=>
     `<button data-sample="${i}" aria-pressed="${sample===i}">${s}</button>`).join('');
   document.querySelector('#badge-tools').prepend(chooser);
   chooser.addEventListener('click',event=>{
     const button=event.target.closest('[data-sample]');
     if(!button) return;
     sample=Number(button.dataset.sample);
     const url=new URL(location.href);
     url.searchParams.set('special',Math.min(sample,4));
     if(sample===5) url.searchParams.set('layout','grid');
     else url.searchParams.delete('layout');
     history.replaceState(null,'',url);
     chooser.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
     onChange();
   });
 }
 function crest({key,disk,light,metal}){
   const rim=`url(#metal-${key})`;
   const rotate=(n,draw)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360*i/n})">${draw(i)}</g>`).join('');
   // 二粒が互いを包む形と、一枚の花弁だけが輪を抜けた花。
   let mon;
   if(key==='balance') mon=rotate(2,()=>`
     <path d="M-17 12 Q-4 19 9 9 C20 0 17 -12 10 -17 Q18 -12 20 -5 Q24 9 11 17 Q-4 26 -17 12Z" fill="${rim}"/>
     <path d="M-18 9 C-21 -8 -8 -20 5 -20 C7 -4 -3 6 -18 9Z" fill="${light}"/>
     <path d="M-18 10 Q-6 1 2 -14" stroke="${disk}" stroke-width="1.8" fill="none"/>`);
   if(key==='fracture') mon=rotate(8,i=>`<g transform="${i===1?'translate(1 -4) rotate(9)':''}">
       <path d="M0 -5Q-10 -14 0 -22Q10 -14 0 -5Z" fill="${i===1?'#ffdb80':rim}"/>
       <path d="M0 -6V-16" stroke="${disk}" stroke-width="1.3"/></g>`);
   // 三枚の葉が中心で結び合う紋と、四方に等しく伸びる星。
   if(key==='accord') mon=rotate(3,()=>`
     <path d="M0 -2C-13 -5 -12 -16 0 -23C11 -16 13 -7 0 -2Z" fill="${rim}"/>
     <path d="M0 -1V-17M0 -8L-5 -13" stroke="${disk}" stroke-width="1.8" fill="none"/>
     <path d="M10 -4Q14 -12 20 -12Q19 -5 10 -4Z" fill="${light}"/>`);
   if(key==='equity') mon=rotate(4,()=>`
     <path d="M-6 -7L0 -23L6 -7L0 -3Z" fill="${light}"/>
     <path d="M0 -23L6 -7L0 -3Z" fill="#b18ed5"/>
     <path d="M8 -8L11 -16L16 -16L16 -11Z" fill="${rim}"/>`);
   return `<svg viewBox="-36 -36 72 72" width="60" height="60" aria-hidden="true">
     <defs><linearGradient id="metal-${key}" x1="0%" y1="0%" x2="80%" y2="100%">
       ${metal.map((c,i)=>`<stop offset="${i*25}%" stop-color="${c}"/>`).join('')}
     </linearGradient></defs>
     <circle r="34" fill="${rim}" stroke="${metal[0]}" stroke-width="1"/>
     <circle r="31" fill="${disk}" stroke="${light}" stroke-width="1"/>
     <circle r="26" fill="none" stroke="${rim}" stroke-width="1.3"/>
     ${rotate(4,()=>`<path fill="${light}" d="M0 -34L3 -29L0 -24L-3 -29Z"/>
       <path d="M6 -28A29 29 0 0 1 28 -6" stroke="${light}" stroke-width="1.6" stroke-dasharray="1.7 3.3" fill="none"/>`)}
     ${mon}
     ${key==='balance'?'':'<circle r="3.6" fill="#ffdd80"/>'}
   </svg>`;
 }
 function markup(count=sample){
   const visible=records.slice(0,Math.min(4,count));
   if(!visible.length) return '';
   return `<div class="special-crests ${count===5?'grid':'single-row'}" data-count="${visible.length}" role="group" aria-label="今回の収穫で成立した特殊配合">${visible.map(item=>
     `<button class="crest" data-badge="${item.key}" data-tone="${item.key}" aria-pressed="false">
       ${crest(item)}<span>${item.name}</span></button>`).join('')}</div>`;
 }
 return {setup,markup};
})();
