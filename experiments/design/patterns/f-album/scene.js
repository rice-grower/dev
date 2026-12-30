(()=>{
 'use strict';
 const params=new URLSearchParams(location.search);
 const n=Number(params.get('plate'));
 const body=document.body;
 const $=q=>document.querySelector(q);
 body.dataset.plate=n;
 function pass(value){
   if(['before','layout','final'].includes(value))body.dataset.pass=value;
 }
 pass(params.get('pass')||'final');
 addEventListener('message',e=>{
   if(e.source===parent)pass(e.data?.finish);
 });
 // 比較に使う固定例を元のワイヤーの操作で開く。確定や保存は行わない。
 const actions={
   18:['[data-speed="1"]','[data-do="go"]'],
   32:['[data-do="self"]'],
   34:['[data-do="slots"]'],
   43:['[data-act="search"]'],
   44:['[data-act="detail"]'],
   47:['[data-do="edit"]'],
   57:['[data-act="cover"]']
 };
 for(const selector of actions[n]||[])$(selector).click();
 // 1200×800上の原案の要素を基準に置く。位置は [左,上,幅,高さ]、横二コマは0/1。
 const files='leaves ripe bench punch weeks sheaf fold dots circle section window cord rules stub moon rests radar paths loop calendar wait pair fork husk scale forces stars joint village tabs ear bag twig clip reflection match thread date chime bases shade path dial post clasp'.split(' ');
 function paint(){
   const final=body.dataset.pass==='final';
   document.querySelectorAll('.finish-art').forEach(el=>el.remove());
   if(body.dataset.pass==='before')return;
   function put(id,anchor,layout,finish=layout,slice=null,opacity=1,style={}){
     const el=typeof anchor==='string'?$(anchor):anchor;
     if(!el||!el.getClientRects().length)return;
     const [x,y,w,h]=final?finish:layout;
     const r=el.getBoundingClientRect();
     const art=document.createElement('i');
     art.className='finish-art';
     art.setAttribute('aria-hidden','true');
     art.dataset.art=id;
     Object.assign(art.style,{left:(r.left+x)+'px',top:(r.top+y)+'px',width:w+'px',height:h+'px',
       backgroundImage:'url("assets/'+id+'-'+files[id-14]+'.svg")',opacity:final?opacity:1},final?style:{});
     if(slice!==null){art.style.backgroundSize='200% 100%';art.style.backgroundPosition=slice?'right':'left'}
     (el.closest('dialog')||body).append(art);
     return art;
   }
   const all=(s,fn)=>document.querySelectorAll(s).forEach(fn);
   if(n===14||n===15){
     for(const [stage,id] of [['growing',14],['ready',15]]){
       put(id,'[data-case='+stage+'] .motif',[98,472,168,196],[120,504,140,164],null,.96,{filter:'drop-shadow(0 1px 2px #16251080)'});
     }
   }
   if(n===16||n===17){
     const platform=$('.cover40 svg[aria-label^=田園線]');
     if(platform){
       let node=platform.querySelector('path[d^="M43 133"]');
       for(let i=0;node&&i<10;i++,node=node.nextElementSibling)node.classList.add('bench-old');
       const trip=!!$('.time28.planned');
       put(16,platform,[24,8,248,124],trip?[56,57,100,50]:[52,74,128,64]);
       if(trip)put(17,platform,[268,172,28,28],[272,176,20,20]);
     }
   }
   if(n===18&&$('[data-do=harvest]'))put(18,'dialog[open] #content',[0,24,320,24],[0,25,320,16],null,1,{filter:'brightness(.58)'});
   if(n===19&&$('.cover-formats [data-format=D][aria-pressed=true]'))put(19,'.frontispiece',[20,188,196,164],[4,216,96,80]);
   if(n===20&&$('#heading')?.textContent.includes('親の記録'))put(20,'dialog[open]',[412,0,44,44],[428,0,28,28]);
   if(n===22){
     const grain=$('.kernel');
     if(grain)put(22,grain,[4,4,64,64],[8,8,56,56],grain.classList.contains('saved')?1:0);
   }
   if(n===23)put(23,'.seed-meter .cap',[158,-16,72,88],[180,3,38,46]);
   if(n===24)put(24,'.sill',[0,0,564,252],[0,-7,564,284],null,.85);
   if(n===26)put(26,'.tray + .tray',[0,-11,440,10],[4,-11,556,10]);
   if(n===27)put(27,'.adopted .ribbon57',[72,264,156,112],[96,316,110,79],null,1,{transform:'rotate(6deg)',filter:'drop-shadow(2px 3px 2px #39251c44)'});
   if(n===28)put(28,'.art37.art-D',[90,62,384,156],[140,108,284,115]);
   if(n===30)put(30,'.taste-radar',[154,54,256,256],[166,66,232,232],null,.78);
   if(n===31)put(31,'.forecast:not(.estimates) .odds',[218,-8,216,64],[280,8,96,30]);
   if(n===32&&$('.review.self'))put(32,'.use-row',[174,8,80,80],[78,4,44,44]);
   if(n===33)put(33,'.parallel',[74,88,416,64],[199,112,174,24],null,.84);
   if(n===34)all('dialog[open] #content h3',el=>{
     if(el.textContent.startsWith('配合待機')&&el.textContent.includes('1 / 1'))put(34,el,[382,-4,116,48],[399,0,90,37]);
   });
   if(n===35&&$('.slots25 button:last-child')?.textContent.includes('1 / 1'))put(35,'.parallel .route[aria-pressed=true]',[238,36,100,56],[251,42,70,39]);
   if(n===36){
     const el=$('.fork .twins:last-child>div:last-child');
     if(el)put(36,el,[184,0,88,56],[180,0,66,42],el.textContent.includes('失う')?1:0);
   }
   if(n===37)all('.holdings .factor-line:not(.headings)',el=>put(37,el,[44,0,30,32],[48,4,20,24]));
   if(n===38)put(38,'.diagram:has(.baseline)',[24,128,514,28],[39.57,122.67,482.86,45.27],null,.78);
   if(n===39&&$('[data-chart=A][aria-pressed=true]')){
     put(39,'.diagram',[8,32,56,44],[4,60,22,18],0);
     put(39,'.diagram',[8,198,56,44],[4,184,22,18],1);
   }
   if(n===40)put(40,'.scene39',[156,156,252,136],[178,202,170,90],null,.86);
   if(n===41&&$('.trace')?.textContent.includes('もう一方の親')){
     const trace=$('.trace');
     const index=Number(trace.querySelector('[data-row][aria-pressed=true]')?.dataset.row||0);
     const y=142+92*Math.min(2,index);
     put(41,trace,[28,y-22,24,44],[26,y-14,28,28]);
   }
   if(n===42)put(42,'.scene.D',[64,158,436,94],[112,165,340,72]);
   if(n===43){
     put(43,'dialog[open] #lookup .fields',[0,-3,36,44],[164,-2,22,26],0);
     put(43,'dialog[open] #lookup .fields',[406,-3,36,44],[190,-2,22,26],1);
   }
   if(n===44&&$('#title')?.textContent.includes('当時'))put(44,'dialog[open]',[220,0,60,80],[272,0,36,48]);
   if(n===45)put(45,'.scene .sack',[185,-6,194,282],[187,2,190,266],null,.86);
   if(n===46)put(46,'.night',[12,8,190,128],[214,2,128,88]);
   if(n===47)put(47,'.editor .pair',[240,-24,84,56],[256,-16,52,34]);
   if(n===48)put(48,'.plate42',[128,146,214,88],[130,202,124,48],null,.76);
   if(n===49&&$('.legend42 [data-who]'))put(49,'.legend42',[0,32,564,16],[0,36,564,6],null,.84);
   if(n===50)put(50,'.records.D',[0,0,48,312],[-4,0,30,312]);
   if(n===51){
     const tag=put(51,'.records.B [data-entry][aria-pressed=true]',[0,0,128,26],[6,42,116,22]);
     const week=$('.entry43 small')?.textContent.match(/第[0-9]+週/);
     if(tag&&week&&final)tag.textContent=week[0]+' 作付';
   }
   if(n===52)put(52,'.art44.D',[292,0,252,200],[320,4,214,188]);
   if(n===53)all('.art44.B .event44>svg',(el,i)=>{
     put(53,el,[-12,-24,144,144],[-6,-18,132,132],i%2);
   });
   if(n===54)put(54,'.desk45',[0,148,404,192],[184,145,196,88],null,.5,{mixBlendMode:'multiply'});
   if(n===55)put(55,'.art46.view-A',[0,112,252,172],[14,196,132,90]);
   if(n===57)put(57,'.post48',[-20,-2,160,260],[-10,4,140,248]);
   if(n===58){
     // 風呂敷の結び目、鞄の留め口、漆箱の組紐。金具の大きさを揃え、取り付け位置を合わせる。
     const clasp={B:[266,226],C:[260,181],D:[260,224]};
     const view=$('.art49')?.closest('[data-format]')?.dataset.format;
     if(clasp[view])put(58,'.art49',[242,210,80,72],[...clasp[view],44,40]);
   }
 }
 const observer=new MutationObserver(update);
 function update(){
   observer.disconnect();
   paint();
   observer.observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','data-pass','aria-pressed','aria-expanded']});
 }
 update();
 addEventListener('resize',update);
})();
