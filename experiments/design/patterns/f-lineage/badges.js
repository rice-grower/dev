// 一作の配合記録と、一粒の継承履歴を重ねるための固定例。
// node は選んだ因子を渡した一作、partner はその隣に表示するもう一方の親。
// 白い継承線は変更せず、その横に今回読んでいる手掛かりを重ねる。
const theoryBadges=(()=>{
 const params=new URLSearchParams(location.search);
 const enabled=params.has('badges')||params.has('covers');
 const names={pride:'名族の矜持',pulse:'血脈の躍動',meeting:'邂逅の導き',pact:'盟約の契り'};
 const slots=[['pride','pact'],['pulse'],['meeting'],[]];
 // 数字は図の行位置。両親が同じ祖先に繋がることは、表示例の公開記録から指定する。
 const hints=[
   {pride:{nodes:[1,2,3],partners:[1],edges:[1,2,3],roots:[3]},
    pact:{nodes:[1],partners:[1],edges:[1]},
    pulse:{nodes:[2],partners:[2],edges:[2]},
    meeting:{nodes:[3],partners:[3],edges:[3]}},
   {pride:{nodes:[1],partners:[1,2],edges:[1],roots:[],otherRoot:2},
    pact:{nodes:[1],partners:[1],edges:[1]},
    pulse:{nodes:[2],partners:[2],edges:[2]},
    meeting:{nodes:[3],partners:[3],edges:[3]}}
 ];
 let pinned='',hover='',focus='',copy=0;
 const tools=document.querySelector('#badge-tools');
 tools.innerHTML=enabled?'バッジに触れて手掛かりを見る　／　押すと固定・もう一度押すと解除　<a href="?">白黒版へ</a>':'<a href="?badges">配合理論のバッジを付けて比べる</a>';
 function labels(p,rows){
   return rows.map(([,n,,,role],i)=>{
     const xTree=i===0?282:role==='基幹親'?144:420;
     const [x,y]=[[96,108+i*92],[xTree-112,82+i*100],[364,244+i*48],[76,102+i*92]][p];
     return slots[i].map((key,j)=>`<button class="theory-tag" data-badge="${key}" data-tone="${key}"
       style="left:${x+j*84}px;top:${y}px" aria-label="${n}の${names[key]}" aria-pressed="false">${names[key]}</button>`).join('');
   }).join('');
 }
 function paint(){
   const key=hover||focus||pinned;
   // 特殊配合の手掛かりは今回の両親。甘みの継承線には作用を示す色を載せない。
   const special=key&&document.querySelector(`.special-crests [data-badge="${key}"]`);
   const hint=special?{nodes:[1],partners:[1],edges:[]}:hints[copy][key];
   document.querySelectorAll('[data-badge]').forEach(el=>{
     el.classList.toggle('lit',key===el.dataset.badge);
     el.setAttribute('aria-pressed',String(pinned===el.dataset.badge));
   });
   document.querySelectorAll('.badge-plot').forEach(plot=>{
     plot.dataset.tone=key;
     plot.classList.toggle('common-origin',key==='pride'&&copy===0);
     for(const part of plot.querySelectorAll('[data-node],[data-partner],[data-edge]')){
       const {node,partner,edge}=part.dataset;
       const active=hint&&(hint.nodes.includes(+node)||hint.partners.includes(+partner)||hint.edges.includes(+edge));
       part.classList.toggle('related',!!active);
       part.classList.toggle('ancestor',!!hint&&(hint.roots?.includes(+node)||hint.otherRoot===+partner));
     }
   });
 }
 function reset(nextCopy){
   if(nextCopy!==copy||!document.querySelector(`[data-badge="${pinned}"]`)) pinned='';
   copy=nextCopy;
   hover=focus='';
   paint();
 }
 if(enabled){
   for(const type of ['pointerover','pointerout','focusin','focusout']){
     document.addEventListener(type,e=>{
       const b=e.target.closest('[data-badge]');
       if(!b) return;
       const key=b.dataset.badge;
       if(type==='focusin') focus=b.matches(':focus-visible')?key:'';
       if(type==='focusout') focus='';
       if(type==='pointerover'&&e.pointerType!=='touch') hover=key;
       if(type==='pointerout') hover='';
       paint();
     });
   }
   document.addEventListener('click',e=>{
     const b=e.target.closest('[data-badge]');
     if(!b) return;
     const key=b.dataset.badge;
     pinned=pinned===key?'':key;
     hover=focus='';
     paint();
   });
   document.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&(pinned||hover||focus)&&!document.querySelector('#panel-options:not([hidden]),#copies:not([hidden])')){
       e.preventDefault();
       pinned=hover=focus='';
       paint();
     }
   });
 }
 return {enabled,labels,reset};
})();
