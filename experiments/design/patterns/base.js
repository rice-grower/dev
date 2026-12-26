// Mac 01 · shared data, drawings and controls, frozen at ef1f71c.
'use strict';
const names=['収穫結果','親の記録','採取確認'];
const note=['品種標準と比べる','導入時の一粒を辿る','来年に残す数を決める'];
const ink='#202020';
const icons={
 book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
 right:'M4 12H20M13 5L20 12L13 19',left:'M20 12H4M11 5L4 12L11 19',
 branch:'M5 9V14Q5 19 10 19H16 M5 9Q5 5 10 5H16 M5 9V19 M19 2a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M19 16a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
 calendar:'M3 5H21V21H3ZM3 10H21M7 3V7M17 3V7',
 fold:'M7 4H20V17L15 22H4V4H7M15 22V16H20M9 9H16M9 13H12',
 compare:'M5 7H21L17 3M19 17H3L7 21',
 pencil:'M4 15L16 3L21 8L9 20L3 21ZM14 5L19 10',
 light:'M9 21H15M9 17C9 13 5 13 5 9a7 7 0 1 1 14 0C19 13 15 13 15 17Z',
 info:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20ZM12 11V17M12 7V7.5',
 plus:'M4 12H20M12 4V20',minus:'M4 12H20',check:'M3 12L9 18L21 5',
 seed:'M4 20C-1 8 11 2 21 3C22 13 16 23 4 20ZM4 20L15 9',
 grain:'M3 21L18 6M14 10Q12 3 21 3Q21 11 14 10ZM10 14Q5 12 7 5Q12 7 10 14ZM10 14Q17 12 19 17Q12 19 10 14Z',
};
function icon(key,size=20){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
}
function button(label,action='',style='',symbol=''){
 return `<button class="${style}" ${action?'data-action="'+action+'"':'disabled'}>${symbol?icon(symbol):''}${label}</button>`;
}
// Specimen drawings use a common 464 × 668 registration grid.
const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
function blade(d,veins){
 return `<path d="${d}" fill="#fafafa" stroke="#333" stroke-width="1.6"/>
   <path d="${veins}" stroke="#777" stroke-width=".88" fill="none"/>`;
}
function panicle(study=null){
 const longLeaves=[
  study?.leaf || blade('M334 692 Q344 336 426 92 Q390 178 377 242 Q321 425 327 692Z',
    'M332 688Q337 331 424 97 M336 464Q355 248 417 121 M332 530Q324 373 401 168'),
  blade('M342 682 Q320 454 227 417 Q152 382 66 481 Q168 364 276 485 Q333 548 342 682Z',
    'M342 676Q278 281 68 480 M124 432Q261 379 320 565 M113 443Q231 386 307 535 M146 429Q245 399 303 526'),
 ].join('');
 const shortLeaves=[
  study?.right || blade('M326 690 C350 500 371 345 469 297 Q371 314 345 481 Q326 571 326 690Z',
    'M327 684Q350 337 465 298 M355 450Q383 323 457 302 M349 499Q396 341 444 313'),
  study?.front || blade('M328 688 C333 583 279 536 229 493 Q303 520 320 573 Q338 623 328 688Z',
    'M328 688Q340 570 233 496 M328 639Q330 552 253 510')
 ].join('');
 // A drooping rachis, secondary branches and individually angled hulls.
 const point=study?.curve??((x,y)=>[x,y]);
 const rise=study?.rise??0;
 const shoulder=68*rise;
 const marks=rise?`M328 692C${327+shoulder} 520 ${point(357,96)} ${point(217,102)}
   M${323+32*rise} 559l11 ${1+rise*2} M${323+33*rise} 555l11 ${1+rise*2}`:
   `M328 686Q333 429 ${point(316,308)} M323 559l12 1 M323 555l12 1`;
 const stalk=`<path d="M332 692 C${331+shoulder} 520 ${point(362,95)} ${point(217,100)} Q${point(113,96)} ${point(48,364)} Q${point(119,102)} ${point(217,103)} C${point(352,98)} ${323+shoulder} 520 324 692Z" fill="white" stroke="#282828" stroke-width="2"/>
 <path d="${marks}" fill="none" stroke="#666"/>`;
 const branches=[
  [310,238,294,54,161,96],[292,177,235,39,121,149],[267,120,162,38,96,225],
  [226,101,119,93,63,277],[186,110,85,150,37,327],[152,140,62,214,51,391],
  [299,194,197,77,144,272],[263,123,167,100,105,331],
  [225,108,146,162,102,384],[303,200,252,118,164,361],
  [308,219,253,176,224,336],[313,250,278,217,259,303]
 ];
 if(study?.extra) branches.push(...study.extra);
 const ears=branches.map(([x0,y0,a0,b0,c0,d0,grains],j)=>{
  const [x,y]=point(x0,y0),[a,b]=point(a0,b0),[c,d]=point(c0,d0);
  const count=grains??(6+j%3);
  let shapes='';
  const stems=series(count,i=>{
   const t=.19+.81*i/(count-1), u=1-t, s=(i+j)%2?1:-1;
   const px=u*u*x+2*t*u*a+t*t*c, py=u*u*y+2*t*u*b+t*t*d;
   const angle=Math.atan2(-(u*(a-x)+t*(c-a)),u*(b-y)+t*(d-b));
   const r=angle*.70+(i===count-1?0:s*(.35+.12*Math.sin(i*j)));
   const xx=px-16*Math.sin(r), yy=py+16*Math.cos(r);
   const size=.94+.12*Math.cos(i+j);
   // 先端の籾の芒（2,38）まで品種名の引き出し線を伸ばす。
   if(study?.onTip&&j===5&&i===count-1){
     study.onTip([xx+size*(2*Math.cos(r)-38*Math.sin(r)),yy+size*(2*Math.sin(r)+38*Math.cos(r))]);
   }
   shapes+=`<use href="#${study?study.nextHull():'hull'}" transform="translate(${xx} ${yy}) rotate(${r*180/Math.PI}) scale(${size})"/>`;
   return `M${px} ${py} Q${px} ${py+6} ${xx} ${yy}`;
  });
  return `<path d="M${x} ${y} Q${a} ${b} ${c} ${d} ${stems}" fill="none" stroke="#555" stroke-width="1.32"/>${shapes}`;
 }).join('');
 // 根元で左右の短い葉が茎を包み、長い葉はその奥に伸びる。
 return study?.layered?longLeaves+stalk+shortLeaves+ears:longLeaves+shortLeaves+stalk+ears;
}
const hull=`<g id="hull" stroke-linecap="round" stroke-linejoin="round">
 <path d="M0 0 Q-5 2 -4 5 C-12 21 -4 29 1 33 C10 26 10 13 4 5 L4 0 L1 2Z" fill="#fff" stroke="#222" stroke-width="1.35"/>
 <path d="M-3 5L3 6M-2 7Q-9 20 1 32M1 7Q5 20 1 32M3 8Q9 20 2 30M1 33L2 38" fill="none" stroke="#666" stroke-width=".84"/>
</g>`;
function seed(scale=1){
 const hatch=series(19,i=>`M${-53+i*5} ${-106+i*10}l92 -48`);
 return `<g transform="rotate(34) scale(${scale})" stroke-width="1.8">
 <path d="M-6 -123Q-88 -63 -60 51Q-45 109 -10 116L-6 126L6 127L12 115Q58 89 62 4Q70 -82 -6 -123Z" stroke="#252525" fill="white"/>
 <path d="M-6 -123L-8 -151M-7 114L0 109L12 115 M-10 115L12 120M-6 -120Q13 -79 3 -10Q-16 81 0 112" stroke="#333" fill="none"/>
 <path d="${series(7,i=>`M-6 -122 C${-120+i*38} -14 ${-29+i*14} 99 0 112`)}" fill="none" stroke="#777" stroke-width=".85"/>
 <path d="${hatch}" clip-path="url(#sliver)" stroke-width=".9" stroke="#999"/>
 </g>`;
}
function mark(saved){
 return `<g transform="translate(142 556)">
 ${seed(.27)}
 <path d="${saved?'M-36 31C-66 -6 10 -73 42 -33 C75 8 -7 68 -37 30Q-46 20 -41 6':'M-32 36C-80 1 14 -80 45 -30Q61 1 20 34'}" stroke="${saved?'#222':'#888'}" stroke-width="${saved?3.4:1.6}" fill="none" stroke-linecap="round"/>
 </g>`;
}
function figure(page,saved,drawing=earDrawing,tip=null){
 const leader=tip?`M124 592H20V${Math.min(556,tip[1]+24)}L${tip}`:'M124 532H20V464L46 438';
 const parent=page===1;
 const label=parent?'導入種籾':page===2?'採取する一粒':saved?'採取済み':'収穫した稲穂';
 const art=parent?`<circle cx="224" cy="308" r="156" fill="#fff" stroke="#bbb"/>
 <circle cx="224" cy="308" r="164" stroke="#aaa" fill="none" stroke-dasharray="1 6" stroke-width="6"/>
 <path d="M224 106V523 M37 308H410" stroke="#aaa" stroke-dasharray="5 6"/>
 <g transform="translate(224 308)">${seed(1.09)}</g>
 <path d="M179 400L113 466H40" stroke="#555" fill="none"/><circle cx="179" cy="400" r="4" fill="#333"/>
 <text x="40" y="490" font-size="15">山霞の種籾</text>
 <text x="224" y="564" font-size="18" text-anchor="middle" style="font-family:var(--serif)">いつもの食卓に、いつもの一膳。</text>`
 :drawing+(page===2||saved?mark(saved):'');
 return `<div class="motif">
 <svg class="plate" viewBox="0 0 464 668" role="img" aria-label="${label}の線画">
 <rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>
 <path d="M24 36h16m-8 -8v16 M24 616h16m-8 -8v16 M412 616h16m-8 -8v16" stroke="#888"/>
 <text x="52" y="42" fill="#666" font-size="13" letter-spacing="2" style="font-family:var(--mono)">FIG. 0${parent?'1':'2'}　/　${parent?'SEED':'PANICLE'}</text>
 ${art}
 ${parent?'':`<path d="${page===2||saved?'M40 532H88L110 541':leader}" stroke="#555" fill="none"/><text x="40" y="${tip?576:516}" font-size="14">${label}</text>`}
 </svg>
 ${parent?button('元の一作へ','return','fold','fold'):''}</div>`;
}
const earDrawing=panicle();
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${hull}
<pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".88" fill="#c9c9c9"/></pattern>
<clipPath id="sliver"><path d="M-6 -122 Q100 -42 16 103Q60 -40 -6 -122Z"/></clipPath>
</defs></svg>`);
const frame=`<svg class="frame" width="688" height="436" viewBox="0 0 688 436" fill="none" aria-hidden="true">
 <path d="M17 1H671L687 17V419L671 435H17L1 419V17Z" stroke="#333" stroke-width="1.6"/>
 <path d="M8 28V20L20 8H28 M660 428H668L680 416V408" stroke="#888"/>
 <path d="M1 84V112M687 324V352" stroke="#222" stroke-width="4"/>
</svg>`;
// Fixed public values from the Yamagasumi first-crop worksheet.
const taste=[['甘み',79.5,75],['旨み',75,75],['香り',62,65],['粘り',79.2,75],['硬さ',50,50],['ほぐれやすさ',55,55]];
const grain=[['大きさ',55,55],['形状',36.5,40],['強度',60,60],['艶',70,70]];
const factors=[['甘み ＋',90,90],['粘り ＋',85,85],['形状 −',70,65],['香り −',60,70]];
// One observation for this harvest, shared across pages and tabs.
const summary='甘みと粘りが増し、香りは少し控えめです。';
const initial=()=>({advanced:false,tab:0,item:0,quantity:1,saved:0,compareParent:false});
let state=initial();
const delta=(a,b)=>(a===b?'±':a>b?'＋':'−')+Math.abs(a-b).toFixed(1);
function reference(s){return s.compareParent?'親の導入時':'品種標準'}
function chart(rows,s){
 const n=rows.length;
 const point=(i,r)=>[166+Math.sin(i*Math.PI*2/n)*r,136-Math.cos(i*Math.PI*2/n)*r];
 const pts=arr=>arr.map((v,i)=>point(i,v*1.04).join(',')).join(' ');
 const seriesShape=(j,kind)=>`<g class="${kind}"><polygon points="${pts(rows.map(v=>v[j]))}" stroke="${j===1?ink:'#555'}" stroke-width="${j===1?2.6:1.8}" stroke-dasharray="${j===1?'none':'5 4'}" fill="${j===1?'#0001':'none'}"/>
 ${rows.map((v,i)=>{const [x,y]=point(i,v[j]*1.04);return `<circle cx="${x}" cy="${y}" r="${j===1?4:6.5}" fill="${j===1?ink:'white'}" stroke="${j===1?'white':'#444'}" stroke-width="1.4"/>`}).join('')}</g>`;
 return `<div class="plot">
 <svg width="332" height="272" aria-label="● 今回の収穫と ○ ${reference(s)}の比較" role="img">
 ${series(5,i=>`<polygon points="${pts(rows.map(()=>20*(i+1)))}" stroke="${i===4?'#999':'#ccc'}" fill="none"/>`)}
 ${series(n,i=>`<path d="M166 136L${point(i,104)}" stroke="#bbb"/>`)}
 ${seriesShape(2,'base')}${seriesShape(1,'crop')}
 </svg>
 ${rows.map(([k],i)=>{
  let [x,y]=point(i,128);
  if(n===6 && i===5){x=48;y-=12}
  return `<button class="axis ${s.item===i?'active':''}" data-action="item${i}" style="left:${x}px;top:${y}px">${k}</button>`;
 }).join('')}
 <div class="row legend">${['今回の収穫',reference(s)].map((t,i)=>`<button data-only="${i?'base':'crop'}" title="押している間は${t}だけを表示"><svg width="34" height="16"><path d="M1 8H33" stroke="#333" stroke-dasharray="${i?'4 3':'none'}" stroke-width="1.6"/><circle cx="17" cy="8" r="4.5" fill="${i?'white':ink}" stroke="#222" stroke-width="1.5"/></svg>${t}</button>`).join('')}</div>
 </div>`;
}
function readout(rows,s){
 const [k,a,b]=rows[s.item];
 if(s.advanced) return `<table><thead><tr><th>項目</th><th>収穫</th><th>${s.compareParent?'親の標準':'標準'}</th><th>差</th></tr></thead><tbody>
 ${rows.map(([key,x,y],i)=>`<tr class="${i===s.item?'current':''}"><td>${button(key,'item'+i)}</td><td>${x.toFixed(1)}</td><td>${y.toFixed(1)}</td><td>${delta(x,y)}</td></tr>`).join('')}</tbody></table>`;
 return `<div class="measure"><p class="sub">選択中の項目</p><h2>${k}</h2><div class="number">${a.toFixed(1)}</div><p>${reference(s)}　${b.toFixed(1)}　<span class="mono">${delta(a,b)}</span></p><p class="sub note">グラフの項目名を選ぶと、<br>その値を読み取れます。</p></div>`;
}
function factorTable(parent){
 const rate=n=>`<td><span class="meter"><i style="width:${n}%"></i></span>${n}%</td>`;
 return `<div class="factors"><table><thead><tr><th>公開因子</th><th>発現度</th><th>伝達率</th><th>由来</th></tr></thead><tbody>
 ${factors.map(([k,a,b])=>`<tr><td>${k}</td>${rate(a)}${rate(b)}<td>山霞</td></tr>`).join('')}</tbody></table></div>
 <p class="row panel-note">${icon('info')}${parent?'導入時にこの一粒が持っていた因子です。':'発現度は今回の作用の強さ、伝達率は種籾に残る確率です。'}</p>`;
}
function panel(s){
 const tabs=['食味','米粒','生産・生育','因子'];
 const rows=s.tab===0?taste:grain;
 const body=s.tab===3?factorTable(false):s.tab===2?
 `<div class="details">${[['収量','35'],['作期','中生'],['生育速度','補正なし'],['成長期間','20週'],['作付週','第13週'],['収穫週','第33週']].map(([a,b])=>`<p>${a}<b>${b}</b></p>`).join('')}</div><p class="row panel-note">${icon('calendar')}この作の収穫可能期間は第33〜38週です。</p>`:
 `<div class="chart-area">${chart(rows,s)}${readout(rows,s)}</div>
 <p class="row panel-note">${icon('grain',24)}${summary}</p>`;
 return `<div class="row section"><div class="row tabs">${tabs.map((t,i)=>button(t,'tab'+i,s.tab===i?'selected':'')).join('')}</div>
 ${s.tab<2?`<div class="row switch">${button('エンジョイ','simple',s.advanced?'':'selected')}${button('アドバンス','advanced',s.advanced?'selected':'')}</div>`:''}</div>${body}`;
}
function parentPanel(){
 return `<div class="row section"><h2>導入時の因子</h2><span class="push sub">第1世代　／　導入種籾</span></div>${factorTable(true)}`;
}
function quantityPanel(s){
 const q=s.quantity;
 return `<div class="row section"><h2>種籾をいくつ採りますか？</h2><span class="sub push">採取はこの一作につき一度だけ</span></div>
 <div class="row stepper">
 <button class="outline" aria-label="1単位減らす" data-action="minus" ${q===1?'disabled':''}>${icon('minus',24)}</button>
 <div class="amount" aria-live="polite"><b>${q}</b>　単位</div>
 <button class="outline" aria-label="1単位増やす" data-action="plus" ${q===4?'disabled':''}>${icon('plus',24)}</button>
 <button class="outline max" data-action="max" ${q===4?'disabled':''}>最大</button></div>
 <div class="row slots">${series(4,i=>`<i class="${i<q?'on':''}"></i>`)}</div>
 <p class="line">今回採らない分<b>${4-q} 単位</b></p>
 <p class="line">採取後の種籾の使用期限<b>2年目 4月 第4週の終了まで</b></p>
 <div class="row warning">${icon('info')}<p><strong>確定後に追加で採ることはできません。</strong><br>何単位採っても、受け継ぐ因子はすべて同じです。</p></div>`;
}
function stats(parent,saved){
 const star='<span class="stars" aria-label="星ひとつ">★☆☆☆☆</span>';
 const fields=parent?
 [['作期','中生'],['秘めたる力',star],['導入時の数量','<b>1</b> 単位'],['作付の記録','1年目 4月 第1週・自殖']]:
 [['収量','<b>35</b>'],['秘めたる力',star],saved?['採取済み','<b>'+saved+'</b> 単位']:['採取可能数','最大 <b>4</b> 単位'],[saved?'種籾の使用期限':'採取期限','2年目 4月 第4週の終了まで']];
 return `<dl class="stats">${fields.map(([k,v])=>`<div class="stat"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}
function footer(p,s){
 if(p===2) return `<div class="row status">${icon('seed')}採取元　山霞・第2世代</div>
 ${button('もう少し考える','return','outline push')}${button(s.quantity+'単位を採取する','take','primary','check')}`;
 if(p===1) return `${button('戻る','return','outline','left')}
 <div class="row status push">${icon('branch')}自殖した子　山霞・第2世代</div>
 ${button('この米と比べる','compare','primary','compare')}`;
 return `${button(s.compareParent?'品種標準へ':'親と比べる','compare','','compare')}${button('系譜','parent','','branch')}${button('心控に記す','','','pencil')}${button('余白の叡智','','','light')}
 ${button('手帳に戻る','','outline push')}
 ${s.saved?`<span class="row status" role="status">${icon('check')}${s.saved}単位を採取済み</span>`:button('種籾を採る'+icon('right'),'quantity','primary')}`;
}
function screen(p,s){
 const parent=p===1;
 const tag=parent?'導入時':p===2?'収穫物':'自殖';
 return `<article class="window" aria-label="${names[p]}">
 <header class="row"><div class="lights"><i></i><i></i><i></i></div>${icon('book')}農業手帳<span class="rule"></span><strong>${names[p]}</strong>
 <span class="push">第一圃場</span><span class="rule"></span>${icon('calendar',17)}<span class="date">1年目　9月 第1週　<span class="faded">第33週</span></span></header>
 <main>
 <div class="row identity"><h1>山霞</h1><span class="generation">第${parent?1:2}世代</span><span class="tag">${tag}</span>
 ${p===0?button('親の記録'+icon('right',18),'parent','outline push','branch'):p===1?'<span class="push sub">初めに迎えた一粒</span>':'<span class="push sub">第一圃場で収穫</span>'}</div>
 ${stats(parent,s.saved)}
 <section class="panel">${frame}${p===0?panel(s):p===1?parentPanel():quantityPanel(s)}</section>
 </main>${figure(p,s.saved)}<footer class="row">${footer(p,s)}</footer></article>`;
}
