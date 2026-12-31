'use strict';
(()=>{
  const $=q=>document.querySelector(q),board=$('#board'),dialog=$('dialog');
  const titles={A:'六つのものさし',B:'二親の輪郭',C:'ひとつまみずつ',D:'星を蒔く田'};
  // 第56回の表紙比較では、比較案と手帳のパネル形式を別々に選ぶ。
  const study=window.moonStudy;
  const cases=study?.titles ?? titles;
  const formatAttr=study?'data-format':'data-view';
  let format='D';
  const activeFormat=()=>study?format:view;
  const labels=taste.map(row=>row[0]);
  const parents=[[90,75,65,95,30,35],[75,75,65,75,50,55]];
  const blank=()=>Array(6).fill(null);
  const sets={scent:[,,95],pair:[85,,90],limit:[,,,95,,90],empty:[],...study?.sets};
  const copy=values=>blank().map((_,i)=>values[i]??null);
  const family=['今回','基幹親','提供親'];
  const glyphs=['compare','branch','pencil'];
  Object.assign(icons,{
    ruler:'M3 6h18M3 12h18M3 18h18M8 3v6M16 9v6M11 15v6',
    radar:'M12 2l9 5v10l-9 5-9-5V7ZM12 2v20M3 7l18 10M3 17L21 7',
    fine:'M2 18h20M4 6v8M8 10v4M12 6v8M16 10v4M20 6v8',
    sky:'M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5Z'
  });
  // 比較表はA〜Dのまま、手帳では表紙から並べる。
  const formats=['D','A','B','C'];
  const sym={D:'sky',A:'ruler',B:'radar',C:'fine'};
  let view,scene,axis,draft,reading,who,drag;
  const num=v=>v==null?'—':v.toFixed(1);
  const actual=()=>[70,75,scene==='pair'?95:91.5,80,45,50];
  const goals=()=>[draft,copy([75,,,80]),copy([70,,95])][who];
  const count=row=>row.filter(v=>v!=null).length;
  const act=(a,t,attr='')=>`<button data-act="${a}" ${attr}>${t}</button>`;
  function preset(s){
    scene=s;
    draft=copy(sets[s]);
    axis=s==='limit'?3:2;
    who=0;reading=false;
  }
  function decision(){
    const row=goals(),n=count(row);
    const hits=row.filter((v,i)=>v===actual()[i]).length;
    if(!n)return '目標なし';
    if(!hits)return '重なりなし';
    if(n===1)return '重なった';
    return hits===n?'すべて重なった':'一部が重なった';
  }
  function header(){
    return `<div class="instrument-name">TASTE　 /　 ${reading?'HARVEST':'DRAFT'}`+
      formats.map(k=>`<button ${formatAttr}="${k}" aria-pressed="${activeFormat()===k}" title="${titles[k]}" aria-label="${titles[k]}">${icon(sym[k],18)}</button>`).join('')+'</div>';
  }
  function panel(k){
    return `<section class="goal">${header()}
      <div class="heading row"><h2>未だ見ぬ一膳</h2><span class="push">月白　×　山霞</span>
      ${act('help',icon('light',16)+(reading?'照合の見方':'ヒント'))}</div>
      ${reading?`<div class="row legend42">${family.map((s,i)=>`<button data-who="${i}" aria-pressed="${i===who}">◆ ${s}の目標</button>`).join('')}</div>`:
        `<div class="key row"><span style="color:#8bd6dc">● 月白</span> □ 山霞　／　品種標準<span class="push gold">◆ 目標　0.0 〜 100.0</span></div>`}
      <div class="plate42"></div>
      <div class="editor row">
        ${act('axis','<span></span> ▾','aria-label="食味の軸を選ぶ" style="width:156px"')}
        ${reading?'<span class="diff"></span>':`<button data-step="-1">−0.1</button>
        <input type="text" inputmode="decimal" maxlength="6" placeholder="—">
          <button data-step="1">＋0.1</button>${act('remove','◆ を外す','class="push"')}`}
      </div>
      <div class="actions42 row">${reading?`${act('ledger','配合台帳')}<span class="result42"></span>${act('edit','下書きへ戻る','class="push main"')}`:
       `${act('ledger','台帳から写す')}<span class="result42"></span>${act('read','収穫の見本へ　→','class="push main"')}`}</div></section>`;
  }
  function book(k){
    const side=(a,i,name,sub)=>act(a,icon(glyphs[i])+`<span>${name}<small>${sub}</small></span>`);
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em> ${reading?'収穫結果　／　見本':'配合の下書き'}<b class="push">第一圃場</b><em></em> ${reading?'秋':'春'}</div>
      <div class="motif"><div class="bookline">＋　FIG. 42　 /　 ${reading?'HARVEST':'PARENTS'}
        <h2>月白 × 山霞</h2><p>${reading?'炊き上がる前から、ふわりと香る。':'来年の一膳に、何を望みますか。'}</p></div>
        <svg class="plate" viewBox="0 0 464 668"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>
        ${reading?earDrawing:`<g transform="translate(232 280)"><circle r="180" stroke="#999" fill="#fff"/><circle r="188" stroke="#888" stroke-dasharray="1 6" fill="none" stroke-width="6"/>
          <g transform="translate(-72 -26)">${seed(.81)}</g><g transform="translate(72 34)">${seed(.81)}</g>
          <path d="M-124 16h-80v188M116 60h88v144" stroke="#666" fill="none"/>
          <text x="-204" y="234" font-size="19">基幹親　月白</text><text x="204" y="234" text-anchor="end" font-size="19">提供親　山霞</text></g>`}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 配合の索引</h2><p>月白と山霞の一作</p>
      ${side('edit',2,'目標を描く','下書きに戻る')}${side('read',0,'透かし合わせ','収穫の見本を開く')}${side('ledger',1,'配合台帳','以前の目標を見る')}
      <div class="count"></div></aside>
      <div class="bottom">${act('help',icon('light')+' 読み方')}<span class="push">比較用の一作　／　保存なし</span>
      ${act('axis','食味を選ぶ　⌃','class="seed-switch"')}${act('views','パネルを選ぶ　⌃','data-menu')}</div>
    </article>`;
  }
  function update(){
    const row=goals(),v=row[axis];
    for(const box of board.children){
      const find=q=>box.querySelector(q);
      find('.plate42').innerHTML=goalCharts({k:study?format:box.dataset.case,variant:study?box.dataset.case:null,axis,labels,goals:row,parents,actual:reading?actual():null});
      find('.editor span').textContent=labels[axis];
      if(reading){
        const a=actual()[axis];
        find('.diff').innerHTML=`<span style="color:#8bd6dc">● 実績 ${num(a)}</span>　<span class="gold">◆ ${num(v)}</span>　実績 − 目標　${v==null?'—':delta(a,v)}`;
      }else{
        const input=find('input');
        input.value=v==null?'':num(v);
        input.setAttribute('aria-label',labels[axis]+'の目標');
        find('[data-act=remove]').disabled=v==null;
        find('[data-step="-1"]').disabled=v==null||v===0;
        find('[data-step="1"]').disabled=v==null||v===100;
      }
      find('.result42').textContent=reading?decision():count(row)?`◆ ${count(row)} 項目　／　下書き`:'目標なしでも配合できます';
      if(find('.count'))find('.count').innerHTML=`${reading?family[who]:'今回'}の目標<br>${labels[axis]}　<b>${num(v)}</b>`;
    }
    if(study)board.dataset.panel=format;
    study?.sync?.(draft,sets);
    $('#notice').textContent=`${labels[axis]}　目標 ${num(v)}${reading?'　'+decision():''}`;
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform=`scale(${scale})`;
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(){
    board.className=view.length===1?'one':view;
    board.innerHTML=(view.length===1?[view]:Object.keys(cases)).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${view.length===1?'grid':k}"><b>${k}</b><strong>${cases[k]}</strong>
      <span class="push">${view.length===1?'四案へ　↖':'全景で開く　↗'}</span></button>${view==='grid'?panel(k):book(k)}</div>`).join('');
    $('#question').textContent=reading?'収穫実績は比較用の固定値。◆を一つずつ切り替えて、今年の一作に重ねます。':
      '好きな軸にだけ◆を置く。目盛りをクリック・ドラッグ、または下の欄で直接入力。四案の下書きは共通です。';
    for(const b of document.querySelectorAll('.toolbar button')){
      const d=b.dataset;
      b.setAttribute('aria-pressed',d.view===view||d.set===scene||d.mode===(reading?'read':'edit'));
    }
    history.replaceState(null,'','#'+[view,scene,reading?'read'+who:'edit'].join('-'));
    update();
    study?.paint?.(board,{reading});
    fit();
  }
  function set(v){
    draft[axis]=v==null?null:Math.max(0,Math.min(100,Math.round(v*10)/10));
    update();
  }
  function commit(input){
    const s=input.value.normalize('NFKC').trim();
    if(!s)set(null);
    else if(/^(?:\d{1,3}(?:\.\d?)?|\.\d)$/.test(s)&&Number(s)<=100)set(Number(s));
    else{
      update();
      show('目標は 0.0 〜 100.0','小数第1位まで入力できます。下書きは変更していません。');
    }
  }
  function move(e){
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(drag.inverse);
    const [x,y,u,v]=drag.line,dx=u-x,dy=v-y;
    set(100*((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy));
  }
  board.addEventListener('pointerdown',e=>{
    const track=e.target.closest('[data-track]');
    if(!track||reading||e.button!==0||drag)return;
    if(document.activeElement.matches('.editor input'))document.activeElement.blur();
    if(dialog.open)return;
    e.preventDefault();
    axis=+track.dataset.track;
    drag={id:e.pointerId,line:track.dataset.line.split(',').map(Number),inverse:track.getScreenCTM().inverse()};
    board.setPointerCapture(e.pointerId);
    move(e);
  });
  board.onpointermove=e=>{if(drag?.id===e.pointerId)move(e)};
  board.onlostpointercapture=()=>{drag=null};
  board.onchange=e=>{if(e.target.matches('input'))commit(e.target)};
  board.onkeydown=e=>{
    if(!e.target.matches('input'))return;
    if(e.key==='Enter')e.target.blur();
    if(e.key==='Escape'){update();e.target.blur()}
    if(['ArrowUp','ArrowDown'].includes(e.key)&&draft[axis]!=null){
      e.preventDefault();set(draft[axis]+(e.key==='ArrowUp'?.1:-.1));
    }
  };
  function show(title,html){
    dialog.querySelector('h2').textContent=title;
    $('#message').innerHTML=html;
    dialog.showModal();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,[data-axis]');
    if(!b||b.disabled)return;
    const d=b.dataset,k=b.closest('[data-case]')?.dataset.case;
    if(study&&d.act==='views'&&k&&view==='full'){view=k;draw()}
    if(dialog.open)dialog.close();
    if(d.close!=null)return;
    if(d.format){
      // 四案で同じものさしを四つ並べず、押した一冊で別の形式へ。
      if(k)view=k;
      format=d.format;draw();
    }
    else if(d.view){view=d.view;format='D';draw()}
    else if(d.set){preset(d.set);format='D';draw()}
    else if(d.who!=null){who=+d.who;draw()}
    else if(d.axis!=null){axis=+d.axis;update()}
    else if(d.step)set(draft[axis]+Number(d.step)/10);
    else switch(d.act||d.mode){
      case 'remove':set(null);break;
      case 'axis':show('食味を選ぶ',labels.map((l,i)=>`<button data-axis="${i}">${l}　${num(goals()[i])}</button>`).join(''));break;
      case 'views':show('パネルを選ぶ',formats.map(t=>`<button ${formatAttr}="${t}">${activeFormat()===t?'✓ ':''}${titles[t]}</button>`).join(''));break;
      case 'edit':case 'read':reading=(d.act||d.mode)==='read';who=0;draw();break;
      case 'ledger':show('配合台帳　／　以前の一作','山霞 × 風待　　◆ 甘み 85.0　◆ 香り 90.0<br>この二つを写すと、今回の下書きが置き換わります。以前の一作はそのまま残ります。'+act('copy','今回の下書きに写す'));break;
      case 'copy':draft=copy(sets.pair);axis=0;reading=false;who=0;draw();break;
      case 'help':show(reading?'透かし合わせ':'余白の叡智',reading?
        '● は収穫した米の実績です。今回と両親がそれぞれ描いた ◆ を一組ずつ重ねます。差は実績から目標を引いた値。点の重なりは好みの評価とは別です。':
        '◆ は好きなところにだけ置けます。どの軸も空けたままでも構いません。<br><br>粘りとほぐれやすさには、互いに譲り合わなければならないところがあるようです。'+act('limit','知られている上限を見る'));break;
      case 'limit':show('余白の叡智　／　公開済みの法則','粘りとほぐれやすさの合計は最大160。両方の望みが同時に叶わなくても、描いた印はそのまま残せます。');break;
    }
    if((d.view||d.format)&&dialog.contains(b)){
      board.querySelector('[data-act=views]')?.focus({preventScroll:true});
    }else if(k&&!dialog.open&&!b.isConnected&&b.tagName==='BUTTON'){
      const scope=board.querySelector(`[data-case="${k}"]`)||board;
      const next=d.who?`[data-who="${who}"]`:d.format?`[data-format="${format}"]`:d.view?`[data-view="${view}"]`:'.editor [data-act=axis]';
      scope.querySelector(next)?.focus({preventScroll:true});
    }
  });
  function open(){
    const [v,s,m]=location.hash.slice(1).split('-');
    view=study?.cover??([...formats,'full','grid'].includes(v)?v:formats[0]);
    format='D';
    preset(Object.hasOwn(sets,s)?s:(study?.initial??'scent'));
    if(/^read[012]$/.test(m)){reading=true;who=+m[4]}
    draw();
  }
  addEventListener('resize',fit);
  addEventListener('hashchange',open);
  study?.setup?.(draw);
  open();
})();
