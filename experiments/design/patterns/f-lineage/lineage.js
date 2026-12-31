// 収穫時の表示例。上から子→親。継承元は記録に沿って手で指定し、世代番号や名前から推定しない。
(()=>{
 const badges=theoryBadges.enabled;
 const query=new URLSearchParams(location.search);
 const season=window.lineageSeason;
 const covers=!!season||query.has('covers');
 let page=0;
 if(covers) lineageCovers.setup();
 const patterns=[
   ['A','縦型タイムライン'],
   ['B','系譜ツリー'],
   ['C','継承記録表'],
   ['D','継承線と両親']
 ];
 // 各行は [世代, 名前, 発現度, 伝達率, 子に対する役割, もう一方の親の世代と名前]。
 // 同じ山霞由来の甘み＋でも、どちらを選んだかで辿る先が異なる。
 const paths=[
   [[12,'稲光こまち',16,84],[11,'秋の雫',8,88,'基幹親',10,'白露'],
    [8,'月の宴',0,92,'提供親',10,'宵待ち'],[7,'朝霧',6,89,'基幹親',5,'小春']],
   [[12,'稲光こまち',12,62],[10,'白露',19,68,'提供親',11,'秋の雫'],
    [9,'夕凪',26,76,'基幹親',7,badges?'朝霧':'風花'],[6,'春の音',21,72,'提供親',8,'千秋']]
 ];
 const nav=document.querySelector('nav'),sheet=document.querySelector('#sheet');
 const printing=new URLSearchParams(location.search).has('export');
 document.body.classList.toggle('printing',printing);
 // 第18回の名称比較の上段だけ旧表記を残す。
 const grainLabel=query.has('legacyFactorLabel')?'因子を選ぶ':'一粒を選ぶ';
 const gold=!covers&&badges&&query.has('gold');
 if(gold){
   paths[1][0][2]=10;
   document.querySelector('#sample-note').textContent=
     '将来の仮例。◆は黄金品種因子の印です。白銀・白輝・稲華は認定元の親品種の格です。';
 }
 const study=gold&&window.rankStudy;
 if(study){
   // 大地＋、月白−はそれぞれ山霞①、②と同じ親を通る別の因子。
   const extra=(branch,values)=>paths[branch].map(([g,n,,, ...rest],i)=>[g,n,...values[i],...rest]);
   paths.push(extra(0,[[44,36],[40,40],[36,48],[32,50]]),extra(1,[[94,84],[91,78],[88,80],[80,76]]));
   document.querySelector('#sample-note').textContent='種籾採取で昇格した因子の仮例。稲の格は今年の一作を示します。';
   document.querySelector('.tools a').href=study.list();
 }
 let copy=(gold||covers)&&paths[query.get('copy')-1]?query.get('copy')-1:0;
 const initialStep=Number(query.get('step')??(season?2:0));
 let step=covers?(paths[copy][initialStep]?initialStep:0):(window.trailStudy?.initialStep??0);
 const selectedTrack=()=>study.tracks[copy];
 const branchIndex=()=>study?selectedTrack().branch:copy;
 const origin=()=>study?selectedTrack().origin:'山霞';
 const promoted=()=>gold&&(study?selectedTrack().grade>0:copy===0);
 const promotion=()=>study?study.names[selectedTrack().grade]:'黄金';
 const rank=i=>promoted()&&i<2?(study?promotion():'◆ 黄金'):'◇ 通常';
 const stage=i=>promoted()&&i===2?'収穫時は通常、種籾採取で'+promotion()+'に昇格':rank(i)+'品種因子';
 const wireClass=i=>promoted()&&i<=2?'wire golden':'wire';
 const name=()=>study?selectedTrack().name:'甘み＋'+'①②'[copy];
 const chain=()=>paths[copy];
 const generation=g=>'第'+g+'世代';
 const opposite=role=>role==='基幹親'?'提供親':'基幹親';
 const mode=()=>{
   const hash=location.hash||(covers?'#D':'');
   return patterns.findIndex(([key])=>hash==='#'+key);
 };
 const txt=(x,y,s,cls='',anchor='start')=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
 const box=(x,y,w,h,fill,stroke='none',r=0,cls='')=>
   `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
 const line=(d,cls='hair')=>`<path class="${cls}" d="${d}"/>`;
 const dot=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
 const tag=(x,y,s,w=60)=>box(x,y-12,w,24,'#e9e9e9','none',4)+txt(x+w/2,y,s,'quiet invert','middle');
 function grain(x,y,i){
   const active=i===step;
   const gilded=promoted()&&i<2;
   return `<g transform="translate(${x} ${y})">
     ${dot(0,0,active?18:14,active?'#fff':'#292929','#f4f4f4')}
     ${gilded&&study?dot(0,0,active?16:12,'#232323',study.inks[selectedTrack().grade])+study.symbol(selectedTrack().grade):gilded?dot(0,0,active?16:12,'#362e1c','#ffda84')+line('M0 -10L8 0L0 10L-8 0Z','facet'):`<path d="M-6 7Q-10 -2 7 -9Q11 6 -6 7Z" fill="${active?'#222':'#fafafa'}"/>
     <path d="M-7 9L3 -4" stroke="${active?'white':'#222'}" fill="none"/>`}
   </g>`;
 }
 function target(i,content){
   if(badges) content=`<g data-node="${i}">${content}</g>`;
   if(!covers&&mode()<0) return content;
   const [g,n,e,t]=chain()[i];
   return `<g class="selectable" data-row="${i}" role="button" tabindex="0" aria-pressed="${i===step}"
     aria-label="${generation(g)} ${n} ${gold?stage(i):''} 発現度${e}％ 伝達率${t}％">${content}</g>`;
 }
 // 本線の脇に細い色線を重ねる。白い継承線と、親子関係だけの破線を保つ。
 function echo(i,d){
   return badges?`<path class="echo" data-edge="${i}" d="${d}"/>`:'';
 }
 function spine(x){
   return line(`M${x} 96V372`,'wire')+
     (promoted()?line(`M${x} 96V264`,'wire golden'):'')+[1,2,3].map(i=>echo(i,`M${x+6} ${4+i*92}v92`)).join('');
 }
 // 白露のもう一方の親は朝霧。甘み＋①の継承線にこの枝を混ぜない。
 function otherBranch(p){
   if(!badges||branchIndex()!==0) return '';
   const routes={
     1:'M544 172H548Q556 172 556 180V412Q556 422 546 422H154Q144 422 144 412',
     3:'M548 188Q556 188 556 196V412Q556 422 546 422H212Q202 422 202 412'
   };
   if(!routes[p]) return '';
   return `<g class="ancestry"><path d="${routes[p]}"/><circle cx="${p===1?144:202}" cy="412" r="4"/></g>`;
 }
 function branch(i,d){
   return `<path class="kin" data-partner="${i}" d="${d}"/>`;
 }
 function backdrop(i,x,y,w,h,always=false){
   const active=i===step;
   return box(x,y,w,h,active?'#414141':always?'#303030':'transparent',
     active?'#f5f5f5':always?'#7d7d7d':'transparent',4,'backdrop');
 }
 function track(x,y,value,striped){
   return box(x,y-4,100,8,'#515151')+box(x,y-4,value,8,striped?'url(#diagonal)':'#fff')+
     txt(x+152,y,value+'%','num','end');
 }
 function timeline(rows){
   return txt(24,24,'収穫の記録','meta')+box(292,20,32,8,'#fff')+txt(336,24,'発現度','meta')+
     box(424,20,32,8,'url(#diagonal)')+txt(468,24,'伝達率','meta')+
     line('M0 48H564')+spine(52)+
     rows.map(([g,n,e,t,role],i)=>{
       const y=96+i*92;
       const caption=promoted()&&i===2?'採取で'+promotion()+'へ':i===0?'今回の収穫':i===3?'突然変異で発生':role+'として伝達';
       return target(i,backdrop(i,80,y-40,468,80)+grain(52,y,i)+
         txt(96,y-(badges?26:16),generation(g),'quiet')+txt(172,y-(badges?26:16),caption,'quiet')+
         txt(96,y+(badges?-4:12),n,'title')+(e===0?tag(204,y+(badges?-4:12),'未発現'): '')+
         txt(292,y-14,'発現','quiet')+track(348,y-14,e,false)+
         txt(292,y+14,'伝達','quiet')+track(348,y+14,t,true));
     }).join('');
 }
 function tree(rows){
   const xs=rows.map((r,i)=>!i?282:r[4]==='基幹親'?144:420);
   let wires='',nodes='';
   rows.forEach(([g,n,e,t,role,otherG,other],i)=>{
     const x=xs[i],y=72+i*100;
     if(badges){
       if(i){
         const px=xs[i-1],ox=564-x;
         wires+=branch(i,`M${px} ${y-60}V${y-50}H${ox}V${y-40}`)+
           line(`M${px} ${y-60}V${y-50}H${x}V${y-40}`,wireClass(i))+
           echo(i,`M${px+5} ${y-60}V${y-55}H${x+5}V${y-40}`);
         nodes+=`<g data-partner="${i}">${box(ox-124,y-32,248,64,'#262626','#606060',4,'relative')}
           ${txt(ox-108,y-12,opposite(role)+'　'+generation(otherG),'quiet')}
           ${txt(ox-108,y+12,other,'meta kin-name')}${txt(ox+108,y+12,'もう一方の親','quiet','end')}</g>`;
       }
       nodes+=target(i,backdrop(i,x-124,y-40,248,80,true)+
         txt(x-112,y-24,generation(g),'quiet')+txt(x-36,y-24,n,'name')+
         grain(x+100,y,i)+txt(x-112,y-2,role||'起点','role')+
         txt(x-40,y-2,e+'%  /  '+t+'%','num')+(i===3?txt(x-112,y+20,'突然変異で発生','quiet'):''));
       return;
     }
     if(i){
       const px=xs[i-1],ox=564-x;
       wires+=line(`M${px} ${y-68}V${y-50}H${ox}V${y-32}`,'kin')+
         line(`M${px} ${y-68}V${y-50}H${x}V${y-32}`,'wire')+
         `<path d="M${x-5} ${y-38}l5 -8 5 8Z" fill="#fff"/>`;
       nodes+=box(ox-124,y-32,248,64,'#262626','#606060',4)+
         txt(ox-108,y-12,opposite(role)+'　'+generation(otherG),'quiet')+
         txt(ox-108,y+12,other,'meta')+txt(ox+108,y+12,'もう一方の親','quiet','end');
     }
     nodes+=target(i,backdrop(i,x-124,y-32,248,64,true)+
       txt(x-108,y-12,generation(g),'quiet')+txt(x-28,y-12,n,'name')+
       grain(x+100,y,i)+txt(x-108,y+12,role||'起点','role')+
       txt(x-44,y+12,e+'%  /  '+t+'%','num'));
   });
   return line('M20 20H48','wire')+txt(56,20,'継承','quiet')+line('M120 20H148','kin')+
     txt(156,20,'親子関係','quiet')+txt(544,20,'発現度  /  伝達率','quiet','end')+wires+nodes+
     (badges?'':txt(xs[3],418,'突然変異で発生','quiet','middle'));
 }
 function ledger(rows){
   const px=i=>72+i*144,py=v=>152-v;
   let graph=box(px(step)-24,44,48,116,'#393939')+
     line('M24 20H48','wire')+txt(56,20,'発現度','meta')+
     line('M144 20H168','kin')+txt(176,20,'伝達率','meta')+
     txt(544,20,'今回の収穫　→　発生元','quiet','end');
   for(const v of [0,50,100]) graph+=txt(48,py(v),v+'%','quiet','end')+line(`M60 ${py(v)}H536`);
   rows.forEach(([g],i)=>{graph+=line(`M${px(i)} 52V152`)+txt(px(i),172,generation(g),'quiet','middle');});
   for(const k of [2,3]){
     graph+=line(rows.map((r,i)=>(i?'L':'M')+px(i)+' '+py(r[k])).join(' '),k===2?'wire':'kin');
     rows.forEach((r,i)=>{
       const x=px(i),y=py(r[k]);
       const near=study&&Math.abs(r[2]-r[3])<24;
       const below=near?(k===2?r[2]<=r[3]:r[3]<r[2]):k===3&&r[k]>80;
       graph+=(k===2?dot(x,y,5,'#fff'):box(x-4,y-4,8,8,'#282828','#eee'))+
         txt(x,y+(below?18:-18),r[k]+'%','num chart-label','middle');
     });
   }
   if(badges) return graph+box(0,192,564,40,'#383838')+
     ['世代','米の名前','発現度','伝達率','成立した配合理論'].map((s,i)=>txt([20,100,220,288,364][i],212,s,'meta')).join('')+
     rows.map(([g,n,e,t],i)=>{
       const y=256+i*48;
       return target(i,box(px(i)-3,40,6,8,'transparent','none',0,'link-mark')+
         line(`M12 ${y-24}H552`)+backdrop(i,8,y-22,548,44)+
         (study&&promoted()&&i<2?`<g transform="translate(84 ${y}) scale(.72)">${study.symbol(selectedTrack().grade)}</g>`:
          promoted()&&i<=2?txt(84,y,i===2?'↑':'◆','gilded','middle'):'')+
         txt(20,y,generation(g),'meta')+txt(100,y,n,'name')+txt(264,y,e+'%','num','end')+
         txt(332,y,t+'%','num','end'));
     }).join('');
   return graph+box(0,192,564,40,'#383838')+
     ['世代','米の名前','発現度','伝達率','記録'].map((s,i)=>txt([24,108,248,348,444][i],212,s,'meta')).join('')+
     rows.map(([g,n,e,t,role],i)=>{
       const y=256+i*48;
       return target(i,line(`M12 ${y-24}H552`)+backdrop(i,8,y-22,548,44)+
         txt(24,y,generation(g),'meta')+txt(108,y,n,'name')+txt(296,y,e+'%','num','end')+
         txt(396,y,t+'%','num','end')+txt(444,y,i===3?'突然変異':role||'今回の収穫','meta'));
     }).join('');
 }
 function hybrid(rows){
   let graphic=txt(24,24,'継承元','meta')+txt(176,24,'発現度  /  伝達率','quiet')+
     txt(384,24,'もう一方の親','meta')+line('M0 48H564');
   for(let i=1;i<4;i++){
     const y=96+i*92;
     graphic+=badges?branch(i,`M340 ${y-72}H348Q358 ${y-72} 358 ${y-62}V${y-10}Q358 ${y} 368 ${y}H376`):
       line(`M312 ${y-72}H332Q344 ${y-72} 344 ${y-60}V${y-12}Q344 ${y} 356 ${y}H376`,'kin');
   }
   return graphic+spine(40)+
    rows.map(([g,n,e,t,role,og,on],i)=>{
      const y=96+i*92;
      const kin=i?box(376,y-32,172,64,'#292929','#626262',4,'relative')+
        txt(388,y-12,generation(og)+'　'+opposite(role),'quiet')+
        txt(388,y+12,on,'meta kin-name'):promoted()?
        box(376,y-32,172,64,study?'#303030':'#342e21',study?study.inks[selectedTrack().grade]:'#ac8b46',4)+
        txt(462,y-12,generation(chain()[2][0])+'・種籾採取時','quiet','middle')+
        txt(462,y+12,'通常 → '+(study?'':'◆ ')+promotion(),'gilded','middle'):txt(462,y,'―','quiet','middle');
      if(badges) return `<g data-partner="${i}">${kin}</g>`+
         target(i,grain(40,y,i)+backdrop(i,64,y-40,276,80,true)+
           txt(76,y-16,generation(g),'quiet')+txt(152,y-16,n,'name')+
           txt(328,y-16,role||'収穫時','role','end')+
           (i===3?txt(76,y+18,'突然変異で発生','quiet'):'')+
           txt(328,y+18,e+'% / '+t+'%','row-stat','end'));
      return kin+target(i,grain(40,y,i)+backdrop(i,68,y-36,244,72,true)+
        txt(80,y-14,generation(g),'quiet')+txt(156,y-14,n,'name')+
        txt(80,y+14,i===3?'突然変異':role||'収穫時','role')+
        txt(296,y+14,e+'%  /  '+t+'%','num','end'));
    }).join('');
 }
 function diagram(p){
   const rows=chain();
   const direction=covers&&p===3?rows.slice(1).map((r,i)=>{
     const y=142+i*92;
     return line(`M32 ${y+5}l8 -10 8 10`,'wire')+
       (r[2]===0?txt(168,y+64,'未発現','quiet'):'');
   }).join(''):'';
   const svg=`<svg class="trace" width="564" height="432" viewBox="0 0 564 432"
       aria-label="${patterns[p][1]}　${name()}　${rows.map(r=>r[1]).join('、')}">
       ${[timeline,tree,ledger,hybrid][p](rows)}${otherBranch(p)}${direction}</svg>`;
   if(!badges) return svg;
   const plot=!covers&&mode()<0?`<button class="tile" data-open="${patterns[p][0]}" aria-label="${patterns[p][1]}の全景">${svg}</button>`:svg;
   return `<div class="badge-plot">${plot}${theoryBadges.labels(p,rows)}</div>`;
 }

 function board(){
   if(badges) return `<div class="lineage-board">${patterns.map(([key,title],i)=>
     `<div><button class="factorCaption badge-caption" data-open="${key}"><b>${key}</b>${title}<small>${name()}　／　${origin()}由来</small>${icon('right')}</button>
       ${diagram(i)}</div>`).join('')}</div>`;
   return `<div class="lineage-board">${patterns.map(([key,title],i)=>
     `<button class="tile" data-open="${key}">
       <span class="factorCaption"><b>${key}</b>${title}<small>${name()}　／　${origin()}由来</small>${icon('right')}</span>
       ${diagram(i)}
     </button>`).join('')}</div>`;
 }
 function switches(p){
   const symbol=[
     'M5 2V18M2 4H8M2 10H8M2 16H8M11 4H18M11 10H18M11 16H18',
     'M8 2H12V6H8ZM10 6V10M4 14V10H16V14M2 14H6V18H2ZM14 14H18V18H14Z',
     'M2 3H18V17H2ZM2 8H18M2 13H18M8 3V17',
     'M3 2V18M1 4H5M1 10H5M1 16H5M8 4H13V10H18M8 10H11V16H18'
   ];
   return `<div class="lineage-switches" role="group" aria-label="継承元の表示形式">${patterns.map(([key,title],i)=>
     `<button data-chart="${key}" aria-label="${title}" title="${title}" aria-pressed="${p===i}">
       <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="${symbol[i]}" stroke="currentColor" fill="none" stroke-width="1.5"/></svg>
     </button>`).join('')}</div>`;
 }
 function instrument(p){
   const [,,e,t]=chain()[step];
   const status=['今回の収穫', '子の「'+chain()[0][1]+'」に渡した', '子の「'+chain()[1][1]+'」に渡した','突然変異でこの因子が発生'][step];
   return `<main>
     <div class="instrument mono">${icon('branch',16)} 継承元　/　LINEAGE　/　${patterns[p][0]}　${patterns[p][1]} <i></i>${badges?switches(p):''}</div>
     <div class="row lineage-title"><h1>一縷の血脈</h1><strong class="push">${name()}</strong>${gold?`<span class="${promoted()?'rank-gold':''}">${study&&promoted()?study.mark(selectedTrack().grade):""}${rank(0)}品種因子</span>`:''}<span>${origin()}由来</span></div>
     ${diagram(p)}
     ${navigation()}
     <div class="lineage-detail">${icon('info',16)}${gold?stage(step)+(step===2&&promoted()?'':'　／　'+(step===3?'突然変異':step===0?'今回の収穫':chain()[step][4])):status}
       <span class="push">発現度　<b>${e}%</b>　　伝達率　<b>${t}%</b></span>
     </div>
   </main>`;
 }
 function navigation(){
   const [g,n]=chain()[step];
   return `<div class="row lineage-nav">
       <button data-move="-1" ${step===0?'disabled':''}>${icon('left',16)}子へ戻る</button>
       <strong aria-live="polite"><small>${generation(g)}</small>${n}</strong>
       <button data-move="1" ${step===3?'disabled':''}>親を辿る${icon('right',16)}</button>
     </div>`;
 }
 function coverPanel(p,single=false){
   return lineageCovers.panel(p,chain(),copy,step,page,navigation(),page?diagram(page===1?3:2):'',single);
 }
 function menus(p){
   const symbols=[icons.grain,icons.branch,icons.book,icons.compare];
   return `<div class="lineage-menu push"><button class="primary" data-factors aria-expanded="false" aria-controls="copies">${grainLabel}
     <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 13l6-6 6 6" stroke="currentColor" stroke-width="2"/></svg></button>
     <section id="copies" hidden><p>${study?'今年の甘み　／　継承元の例　4個':'山霞由来　／　今年の甘み＋　2個'}</p>
     ${paths.map((r,i)=>`<button data-copy="${i}" aria-pressed="${i===copy}">${study?
       study.mark(study.tracks[i].grade)+study.tracks[i].origin+'　'+study.tracks[i].name:
       (gold?(i?'◇ ':'◆ '):'')+'甘み＋'+'①②'[i]+'　'+r[1][1]+'から'}
      <small>${r[0][2]}% ／ ${r[0][3]}%</small>${i===copy?icon('check',16):''}</button>`).join('')}
     </section></div>${covers?panelPicker.markup(lineageCovers.pages,page,[icons.book,icons.branch,icons.compare]):panelPicker.markup(patterns.map(r=>r[1]),p,symbols)}`;
 }
 function full(p){
   const motif=(window.rankStudy?rankStudy.plant():figure(0,0)).replace('</svg>',`</svg><div class="bookmark">${icon('grain',24)}
     <div>今回の収穫<strong>稲光こまち　／　第12世代</strong><p>ひと口目は、ほのかな甘み。<br>あとから、香りが追いかけてきます。</p></div></div>
     ${badges&&!covers?specialCrests.markup():''}`);
   return `<article class="window indexed metered vF">
     <header class="row"><div class="lights"><i></i><i></i><i></i></div>${icon('book')}農業手帳<span class="rule"></span><strong>収穫結果</strong>
       <span class="push">第一圃場</span><span class="rule"></span>${icon('calendar',17)}今年の収穫</header>
     ${motif}${covers?coverPanel(p,true):instrument(p)}
     <aside class="rail"><h2>${icon('book')}この一作</h2><p class="sub">第一圃場　／　今年</p>
       <div class="rail-links">
         <div class="waypoint row">${icon('seed')}<div>親の記録<small>導入時・収穫時</small></div></div>
         <div class="waypoint row" aria-current="page">${icon('grain')}<div>収穫結果<small>保有因子　／　継承元</small></div></div>
         <div class="waypoint row">${icon('fold')}<div>採取確認<small>未採取</small></div></div>
       </div>
       ${study?study.rail(copy):`<div class="memory">${icon('fold')}<div>出発点<strong>稲光こまち　収穫時</strong></div></div>
       <div class="memory">${icon('branch')}<div>選んだ因子<strong>${name()}　山霞由来</strong></div></div>`}
     </aside>
     <footer class="row"><button data-open="">${icon('compare')}四案を並べる</button>
       ${study?`<a class="to-holdings" href="${study.list()}">因子一覧へ</a>`:gold?'<a class="to-holdings"  href="../f-factors/switch.html?gold#held">保有因子へ</a>':''}
       <button data-first ${step===0?'disabled':''}>${icon('fold')}出発点に戻る</button>${menus(p)}</footer>
   </article>`;
 }
 function fit(){
   const w=sheet.offsetWidth,h=sheet.offsetHeight;
   const scale=printing?1:Math.min(1,(innerWidth-24)/w,mode()<0||innerWidth<=840?1:Math.max(580,innerHeight-nav.offsetHeight-96)/h);
   sheet.style.transform=`scale(${scale})`;
   Object.assign(sheet.parentElement.style,{width:w*scale+'px',height:h*scale+'px'});
 }
 function render(focus){
   const p=mode();
   const tile=covers&&document.activeElement.closest('[data-tile]')?.dataset.tile;
   if(tile&&focus) focus=`[data-tile="${tile}"] ${focus}`;
   nav.innerHTML=[['','四案を並べる'],...(covers?lineageCovers.patterns:patterns)].map(([k,title],i)=>
     `<button data-open="${k}" aria-pressed="${i===p+1}">${k?k+'　':''}${title}</button>`).join('');
   sheet.innerHTML=p===-1?(covers?lineageCovers.board(coverPanel):board()):full(p);
   if(covers) lineageCovers.update(copy,p);
   if(study) document.body.style.setProperty('--selected',study.inks[selectedTrack().grade]);
   if(badges) theoryBadges.reset(branchIndex());
   if(!covers&&p>=0) window.trailStudy?.decorate(copy,chain(),step,patterns[p][0]);
   season?.paint(sheet);
   fit();
   if(focus) document.querySelector(focus)?.focus({preventScroll:true});
 }
 function open(key,focus){
   if(covers&&!key) key='grid';
   history.replaceState(null,'',key?'#'+key:location.pathname+location.search);
   render(focus);
   window.scrollTo(0,0);
 }
 function move(next,focus){
   step=Math.max(0,Math.min(3,next));
   render(focus);
 }
 function menu(show,focus){
   const button=document.querySelector('[data-factors]');
   if(!button) return;
   const list=document.querySelector('#copies');
   list.hidden=!show;
   button.setAttribute('aria-expanded',String(show));
   if(focus) (show?list.querySelector('[aria-pressed=true]'):button).focus({preventScroll:true});
 }
 sheet.insertAdjacentHTML('beforebegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
   <pattern id="diagonal" patternUnits="userSpaceOnUse" width="6" height="6"><path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="white" stroke-width="2"/></pattern></defs></svg>`);
 function changePage(i,focus){
   page=i;
   render(focus);
 }
 panelPicker.init(p=>covers?changePage(p):open(patterns[p][0]));
 for(const type of ['pointerdown','focusin']) document.addEventListener(type,e=>{
   if(!e.target.closest('.lineage-menu')) menu(false,false);
 });
 document.addEventListener('click',e=>{
   const b=e.target.closest('button,[data-row]');
   if(!b||b.disabled) return;
   const d=b.dataset;
   if(d.open!==undefined){
     if(covers) page=0;
     open(d.open);
   }
   if(d.cover){
     page=0;
     open(d.cover,`[data-cover="${d.cover}"]`);
   }
   if(d.page!==undefined) changePage(+d.page,`[data-page="${d.page}"]`);
   if(d.chart) open(d.chart,`[data-chart="${d.chart}"]`);
   if(d.move!==undefined){
     const i=step+Number(d.move);
     move(i,i===0?'[data-move="1"]':i===3?'[data-move="-1"]':`[data-move="${d.move}"]`);
   }
   if(d.row!==undefined) move(Number(d.row),`[data-row="${d.row}"]`);
   if(d.first!==undefined) move(0);
   if(d.factors!==undefined) menu(document.querySelector('#copies').hidden,!e.detail);
   if(d.copy!==undefined){
     const i=Number(d.copy);
     if(i!==copy){copy=i;step=0;}
     render(covers&&mode()<0?`[data-copy="${i}"]`:'[data-factors]');
   }
 });
 document.addEventListener('keydown',e=>{
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||document.querySelector('#panel-options:not([hidden])')) return;
   const dir={ArrowUp:-1,ArrowDown:1}[e.key];
   if(document.querySelector('#copies:not([hidden])')){
     if(e.key==='Escape'){e.preventDefault();menu(false,true);}
     if(dir){e.preventDefault();document.querySelectorAll('#copies [data-copy]')[(Number(e.target.dataset.copy??copy)+dir+paths.length)%paths.length].focus();}
     return;
   }
   if(e.target.matches('[data-factors]')&&e.key==='ArrowUp'){e.preventDefault();menu(true,true);return;}
   if(e.key==='Escape'&&mode()>=0){
     if(covers) page=0;
     if(!covers&&window.trailStudy) sheet.querySelector('.to-holdings').click();
     else open('');
   }
   if(/^[1-4]$/.test(e.key)){
     if(covers) page=0;
     open(patterns[Number(e.key)-1][0]);
   }
   if(!covers&&mode()<0) return;
   if(dir){e.preventDefault();move(step+dir,`[data-row="${Math.max(0,Math.min(3,step+dir))}"]`);}
   if(e.target.matches('[data-row]')&&['Enter',' '].includes(e.key)){
     e.preventDefault();move(Number(e.target.dataset.row),`[data-row="${e.target.dataset.row}"]`);
   }
 });
 window.addEventListener('hashchange',()=>render());
 window.addEventListener('resize',fit);
 if(badges&&!covers) specialCrests.setup(()=>render());
 season?.setup(()=>render());
 render();
})();
