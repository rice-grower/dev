'use strict';
// 第34回。収穫結果の中にだけ表紙を差し込む。数値と操作は同じ手帳を使う。
// 統合見本の入口で表紙・採取・確定の組み合わせを指定できる。
const harvestOptions = new URLSearchParams(document.querySelector('[data-harvest]')?.dataset.harvest);
for (const [key,value] of new URLSearchParams(location.search)) harvestOptions.set(key,value);
const harvestCover=(()=>{
  let variant=harvestOptions.get('cover');
  if(!/^[ABCD]$/.test(variant)) return;
  let open=true;
  const formats={
    D:['刈り跡の秋','M2 18h20M2 15l6-8 6 8m-2-3 4-4 6 7M15 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z'],
    A:['竹ざるの収穫札','M2 10a10 4 0 1 0 20 0 10 4 0 1 0-20 0M2 10q1 9 10 9t10-9M7 14l2 4m3-4v5m5-5-2 4'],
    B:['一粒の標本','M17 5Q5 4 5 17Q18 18 17 5ZM4 18 13 9M17 5l3-3'],
    C:['収穫票','M5 3h14v18H5ZM8 8h8M8 12h8M8 16h4']
  };
  function formatPicker(){
    return '<div class="push cover-formats" role="group" aria-label="収穫の表紙を切り替える">'+
      Object.entries(formats).map(([key,[name,path]])=>
        `<button data-format="${key}" aria-pressed="${variant===key}" title="${name}" aria-label="${name}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>
        </button>`).join('')+'</div>';
  }
  const illustration=()=>harvestIllustration(variant,rich);
  function decorate(){
    if(page!==0) return;
    stage.dataset.cover=variant;
    const tabs=select('.tabs'), menu=select('#panel-options');
    const panel=select('.panel');
    if(open){
      tabs.querySelector('.selected')?.classList.remove('selected');
      menu.querySelector('[aria-pressed=true] svg:last-child')?.remove();
      menu.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
      select('.switch')?.remove();
      panel.replaceChildren(select('.section'));
      select('.section').insertAdjacentHTML('beforeend',formatPicker());
      select('.waypoint[aria-current] small').textContent=(rich?'第12':'第2')+'世代　表紙';
      panel.insertAdjacentHTML('beforeend','<div class="frontispiece">'+illustration()+'</div>');
    }
    tabs.insertAdjacentHTML('afterbegin',`<button data-cover class="${open?'selected':''}" aria-pressed="${open}">表紙</button>`);
    menu.insertAdjacentHTML('afterbegin',`<button data-cover aria-pressed="${open}">${icon('book',20)}表紙${open?icon('check',20):''}</button>`);
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button:enabled');
    if(!b) return;
    const {cover,panel,read,action,format}=b.dataset;
    if(format && b.closest('.cover-formats')){
      if(variant!==format){
        variant=format;
        stage.dataset.cover=variant;
        select('.cover-formats [aria-pressed=true]').setAttribute('aria-pressed','false');
        b.setAttribute('aria-pressed','true');
        select('.frontispiece').innerHTML=illustration();
      }
      return;
    }
    if(cover!==undefined||read!==undefined){
      e.stopImmediatePropagation();
      open=cover!==undefined;
      if(!open){state.tab=0;state.item=Number(read)}
      const fromMenu=b.closest('#panel-options');
      render();
      select(fromMenu?'[data-panels]':open?'[data-cover]':'[data-action=tab0]').focus({preventScroll:true});
    }else if(panel!==undefined||/^(tab\d|favorite|compare)$/.test(action)){
      open=false;
    }
  },true);
  return {decorate};
})();

// 第65回でも同じ収穫の表紙を使う。最終週まで待った年は十月。
function harvestIllustration(variant,rich,month='九月'){
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const serif='"Hiragino Mincho ProN","Yu Mincho",serif';
  const ink='#2f342f', paper='#f6f2e7';
  function label(x,y,text,size,color=ink,extra=''){
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${extra}>${text}</text>`;
  }
  function gradient(id,a,b){
    return `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  }
  // 籾殻の縦筋と芒。ざる・標本・記録の三か所で同じ輪郭を使う。
  // 第71回。手帳の一粒を横に寝かせる。ざるの小粒には採取印の省略を使う。
  const grainShape=['cover-hull','cover-small'].map((id,i)=>
    `<g id="${id}" transform="rotate(-124)" stroke-linecap="round">
      ${riceHusk71.specimen(.41,'D',{tiny:i===1,fill:'url(#husk)',edge:'#574632',ink:'#6d583e',vein:'#94774a'})}
    </g>`).join('');
  function hull(x,y,rotation,scale){
    return `<use href="#${scale<.68?'cover-small':'cover-hull'}" transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})"/>`;
  }

  function sieve(rand){
    const mesh=`<pattern id="weave" width="16" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
      <rect width="16" height="12" fill="#776548"/><path d="M0 3H16 M0 9H16" stroke="#c5b28a" stroke-width="5"/>
      <path d="M4 0V12 M12 0V12" stroke="#968059" stroke-width="7"/><path d="M0 3H8 M8 9H16" stroke="#d0bb94" stroke-width="5"/></pattern>`;
    const rows=repeat(15,i=>{
      const y=(i-7)/7.5,w=150*Math.sqrt(1-y*y);
      return repeat(Math.ceil(w/8),j=>hull(243-w+16*j+rand()*9,181+y*98+rand()*8,rand()*180,.17+rand()*.08));
    });
    return mesh+`<rect width="562" height="374" fill="#e7e2d4"/>
      ${repeat(140,i=>`<path d="M0 ${i*3}q180 -${rand()*14} 562 -30" fill="none" stroke="#8e7a58" opacity=".12" stroke-width="${rand()*2}"/>`)}
      <ellipse cx="251" cy="212" rx="202" ry="143" fill="#655640" opacity=".16"/>
      <ellipse cx="238" cy="193" rx="200" ry="142" fill="#988057" stroke="#594c37" stroke-width="2"/>
      <ellipse cx="238" cy="184" rx="198" ry="140" fill="url(#weave)" stroke="#ddc597" stroke-width="10"/>
      ${repeat(6,i=>`<ellipse cx="238" cy="184" rx="${203-i*3}" ry="${145-i*3}" fill="none" stroke="${i%2?'#eed7aa':'#655135'}" stroke-width="1.4"/>`)}
      ${repeat(72,i=>{const a=i*Math.PI/36;return `<path d="M${238+205*Math.cos(a)} ${184+147*Math.sin(a)}l${-19*Math.cos(a)-4*Math.sin(a)} ${-19*Math.sin(a)+4*Math.cos(a)}" stroke="#6f5a3d" stroke-width="5"/>`})}
      <ellipse cx="238" cy="184" rx="181" ry="123" stroke="#534429" fill="none" stroke-width="8" opacity=".42"/>
      ${rows}
      <path d="M414 85Q440 9 477 92Q426 50 414 94" stroke="#705437" fill="none" stroke-width="3"/>
      <g transform="translate(423 76) rotate(9)">
        <path d="M5 18L22 2H76L95 18V218H5Z" fill="#392c20" opacity=".2"/>
        <path d="M0 16L16 0H76L92 16V212H0Z" stroke="#827762" fill="${paper}"/>
        <circle cx="46" cy="16" r="5" fill="#554633"/><path d="M46 16Q46 -14 16 -23" stroke="#8c734f" fill="none" stroke-width="3"/>
        ${label(46,40,rich?'初霜':'山霞',32,ink,'writing-mode="tb" letter-spacing="8" font-weight="600"')}
        <path d="M12 132H80" stroke="#948e7d"/>
        ${label(46,157,'収 量',14,ink,'text-anchor="middle"')}
        ${label(46,192,select('.stat b').textContent,32,ink,'text-anchor="middle"')}
      </g>
      ${hull(420,324,-55,.24)+hull(440,312,18,.22)+hull(478,339,-30,.22)}`;
  }

  function specimen(){
    const [name,value,base]=taste[rich?2:0];
    return `<defs>
      <pattern id="points" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#b6cfc5" opacity=".32"/></pattern>
      <radialGradient id="lens"><stop stop-color="#516257"/><stop offset="1" stop-color="#253431"/></radialGradient>
      </defs>
      <rect width="562" height="374" fill="#172423"/><rect width="562" height="374" fill="url(#points)"/>
      <g transform="translate(183 188)" fill="none" stroke="#a9c4b7">
        <circle r="148" fill="url(#lens)"/><circle r="156" stroke-dasharray="1 5"/>
        <circle r="116" opacity=".3"/>
        ${repeat(72,i=>`<path d="M0 -148v${i%6?5:14}" transform="rotate(${i*5})"/>`)}
        <path d="M-168 0H168M0-168V168" stroke-dasharray="3 5" opacity=".6"/>
        ${hull(6,-5,-48,2.18)}
        <circle cx="35" cy="-52" r="5" fill="#f9f1da"/>
        <path d="M40 -52l48 -64H165"/>
      </g>
      ${label(364,82,name,26,paper,'letter-spacing="6"')}
      ${label(360,168,num(value),60,paper,'font-family="Menlo,monospace"')}
      <path d="M364 192H532" stroke="#849a92"/>
      ${label(364,228,state.compareParent?(rich?'秋の雫':'導入時'):'品種標準',16,'#c3d5ca')}
      ${label(532,228,num(base),19,paper,'text-anchor="end" font-family="Menlo,monospace"')}
      ${label(364,276,'差',16,'#c3d5ca')}
      ${label(532,276,delta(value,base),28,'#f4d6a2','text-anchor="end" font-family="Menlo,monospace"')}
      ${label(364,336,'食味をひらく　→',16,paper)}`;
  }

  // 同じ圃場の遠景。記録票の小さな版画と、刈り跡の見開きに使う。
  function valley(rand){
    const sun=rich?'#ffd697':'#fff6dc';
    const layers=rich?['#b48472','#8f6661','#664f50','#453f41','#302e33']:
      ['#a5b4ac','#81958e','#58716c','#3e5852','#233c39'];
    const ridge=(k)=>{
      const y=146+k*16;
      return `<path fill="${layers[k]}" d="M0 ${y}${repeat(143,i=>{
        const x=i*4;
        return `L${x} ${Math.round(y-28*Math.cos(x/59+k*1.7)-13*Math.sin(x/31+k)+5*Math.cos(x/8)+rand()*5)}`;
      })}V270H0Z"/>`;
    };
    const trees=repeat(112,i=>{
      const x=i*5,y=216+7*Math.sin(i/8),h=rand()*22+9;
      return `<path d="M${x-6} ${y}l6 -${h} 5 ${h}Z" fill="${layers[3]}"/>`;
    });
    const house=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0V-24H60V0" fill="${paper}"/><path d="M-9 -22L8 -42H48L69 -22Z M5 0V-17H18V0M25-6V-17H53V-6Z" fill="${layers[4]}"/>
      <path d="M35 -17v11M45 -17v11" stroke="${sun}"/><path d="M14 -42v-6h5v6" fill="${layers[3]}"/></g>`;
    return `<defs>${gradient('sky',rich?'#635566':'#9bb8b4',rich?'#ffbf86':'#f8e9cc')}
      ${gradient('field',rich?'#e0a36d':'#e5d5a9',layers[4])}</defs>
      <rect width="562" height="200" fill="url(#sky)"/>
      <circle cx="162" cy="112" r="60" fill="${sun}" opacity=".14"/><circle cx="162" cy="112" r="43" fill="${sun}"/>
      ${repeat(36,()=>`<ellipse cx="${rand()*562}" cy="${rand()*120+39}" rx="${rand()*113}" ry="${rand()*1.8}" opacity=".19" fill="${sun}"/>`)}
      ${ridge(0)+ridge(1)+ridge(2)+trees}
      <path d="M0 205Q270 230 562 191V374H0Z" fill="${layers[3]}"/>
      ${house(53,211,.48)+house(104,218,.8)+house(168,216,.45)+house(368,212,.52)}
      <path d="M0 217Q216 232 562 202V374H0Z" fill="url(#field)"/>
      ${repeat(20,i=>`<path d="M${i*32-40} 374 Q${i*12+20} 282 307 221" stroke="${layers[4]}" stroke-width="${1+rand()*4}" opacity=".55" fill="none"/>`)}
      ${repeat(1150,()=>{
        const x=rand()*562,y=rand()*146+228,h=(y-210)*.084;
        return `<path d="M${x|0} ${y|0}l-3 -${h|0}m3 ${h|0}l2 -${h*1.2|0}" stroke="${rand()<.5?sun:layers[4]}" opacity=".58" stroke-width="${h/8}"/>`;
      })}
      <path d="M0 374Q120 298 346 218Q187 272 82 374Z" fill="${layers[4]}"/>
      <path d="M20 374Q157 287 346 218" fill="none" stroke="${sun}" opacity=".6" stroke-width="3"/>
      <g transform="translate(258 240) rotate(4)" stroke="${layers[4]}">
        <path d="M-10 -48H218M0 5L12-65 26 9M185 15L201-73 214 16" stroke-width="5" fill="none"/>
        ${repeat(10,i=>`<g transform="translate(${16+i*19} -48)"><path d="M0 -6Q-9 -3-6 10L-14 39Q-4 42 13 39L6 10Q9-5 0-6" fill="${rich?'#cb8e51':'#ceba88'}"/>
          ${repeat(6,j=>`<path d="M0 -4Q${j*3-8} 2 0 9L${j*4-10} ${38+rand()*6}" fill="none" opacity=".62"/>`)}<path d="M-6 9H6" stroke-width="3"/></g>`)}
      </g>
      ${repeat(6,i=>`<path d="M${224+i*23} ${75-i*6+Math.sin(i)*10}q5 -1 9 4q2 -6 8 -7" stroke="${layers[4]}" stroke-width="1.6" fill="none"/>`)}
      ${repeat(52,()=>{const x=rand()<.5?rand()*78:562-rand()*108,h=24+rand()*99;
        return `<path d="M${x} 378q7 -${h*.7} -17 -${h}q23 ${h*.32} 23 ${h}Z" fill="${layers[4]}"/>`})}`;
  }
  function journal(rand){
    const entry=rich?['二十二','初霜','秋の雫 × 白露','初恋　　第12世代']:['一','山霞','山霞　自殖','第2世代'];
    return `<rect width="562" height="374" fill="#4b6058"/>
      ${repeat(52,i=>`<path d="M0 ${8*i}H562" stroke="#ffffff" opacity=".06"/>`)}
      <g transform="rotate(-5 280 180)"><rect x="37" y="31" width="474" height="319" fill="#c7b898"/></g>
      <rect x="44" y="24" width="474" height="324" fill="${paper}"/>
      <path d="M68 48H494V324H68ZM68 92H494M68 96H494M68 276H494M284 276V324" fill="none" stroke="#667369"/>
      ${label(84,78,'収 穫 票',19)}${label(478,77,entry[0]+'年目　九月　第一週',16,ink,'text-anchor="end"')}
      <svg x="84" y="112" width="184" height="148" viewBox="0 0 562 374" preserveAspectRatio="xMidYMid slice">${valley(rand)}</svg>
      <path d="M148 108l55 -6 2 14 -56 5Z" fill="#c8b995" opacity=".8"/>
      ${label(296,150,'第一圃場',15)}${label(292,209,entry[1],48,ink,'letter-spacing="6" font-weight="600"')}
      ${label(296,249,entry[3],17)}
      ${hull(441,181,-52,.6)+hull(461,199,-61,.43)}
      ${label(84,306,rich?'交配':'親',14)}${label(266,307,entry[2],17,ink,'text-anchor="end"')}
      ${label(300,306,rich?'特別認定':'収穫',14)}${label(478,308,rich?'稲華':'初収穫',20,ink,'text-anchor="end"')}`;
  }
  function landscape(rand){
    return valley(rand)+`<rect x="458" y="24" width="60" height="212" fill="${paper}" opacity=".94"/>
      <rect x="462" y="28" width="52" height="204" stroke="#756a52" fill="none"/>
      ${label(488,44,rich?'二十二年目の秋。':'はじめての秋。',21,ink,'writing-mode="tb" letter-spacing="3" font-weight="600"')}
      <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#181b1b" stop-opacity="0"/><stop offset=".72" stop-color="#181b1b" stop-opacity=".8"/></linearGradient>
      <rect y="286" width="562" height="88" fill="url(#shade)"/>
      ${label(110,344,rich?'初霜　／　初恋':'山霞',22,paper,'letter-spacing="3"')}
      <path d="M106 355H448" stroke="${paper}" opacity=".6"/>
      ${label(448,344,'第一圃場　'+month,15,paper,'text-anchor="end"')}`;
  }

  // 同じ米を開き直しても粒や刈り跡を動かさない。
  let seed=34;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const draw={A:sieve,B:specimen,C:journal,D:landscape}[variant];
  const description={A:'竹ざると収量の札',B:(rich?'香り':'甘み')+'の比較。食味をひらく',C:'圃場と親を記した収穫票',D:rich?'二十二年目の秋。':'はじめての秋。'}[variant];
  const art=`<svg width="562" height="374" role="img" aria-label="${description}" style='font-family:${serif}' xmlns="http://www.w3.org/2000/svg">
    <defs>${gradient('husk','#fffbea',rich?'#df9f37':'#cabda1')}${grainShape}</defs>${draw(rand)}</svg>`;
  if(variant!=='B') return art;
  const item=rich?2:0;
  const [,value,base]=taste[item];
  const other=state.compareParent?(rich?'秋の雫':'導入時'):'品種標準';
  const name=description+'　'+num(value)+'　'+other+'との差 '+delta(value,base);
  return `<button aria-label="${name}" data-read="${item}">${art}</button>`;
}
