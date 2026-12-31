'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board');
  const titles={A:'印影を確かめる',B:'三代の甘みを辿る',C:'三つの名前を並べる',D:'初めての米袋'};
  const generations=[49,48,48];
  const segmenter=new Intl.Segmenter('ja',{granularity:'grapheme'});
  const count=s=>Array.from(segmenter.segment(s)).length;
  let view=location.hash.slice(1), draft='稲光こまち', state='edit';
  const seasonal=window.brand88;
  if(seasonal){view='D';draft=''}
  if(![...Object.keys(titles),'full','grid'].includes(view))view='D';

  // 稲・米粒は見本間で同じ版を使う。
  $('#defs').innerHTML=hull+'<clipPath id="sliver"><path d="M-6 -122Q100 -42 16 103Q60 -40 -6 -122Z"/></clipPath>'+
    '<g id="plant">'+panicle({layered:true,nextHull:()=>'hull'})+'</g><g id="sample">'+seed(.26)+'</g>';
  const seal='<span class="seal" data-name></span>';
  const rice='<svg class="rice" viewBox="0 0 464 668" aria-hidden="true"><use href="#plant"/></svg>';
  const act=(key,label)=>`<button data-do="${key}">${label}</button>`;
  function proof(){
    return `<div class="proof">
      <svg viewBox="0 0 564 272" aria-hidden="true" fill="none">
        <path stroke="#555" d="M0 136H564M282 0V272" stroke-dasharray="4 5"/>
        <circle cx="282" cy="136" r="116" stroke="#777"/>
        <path stroke="#bbb" d="${series(72,i=>{
          const a=i*Math.PI/36,r=i%6?120:126;
          return 'M'+(282+116*Math.cos(a))+' '+(136+116*Math.sin(a))+'L'+(282+r*Math.cos(a))+' '+(136+r*Math.sin(a));
        })}"/>
        <path stroke="#ddd" d="M16 36V16H36M528 16H548V36M548 236V256H528M36 256H16V236"/>
      </svg><span>印影</span><small>原寸</small>${seal}</div>`;
  }
  function historyPanel(){
    return `<div class="generations">${generations.map((n,i)=>`<div>
      <small>第${i+1}世代</small>
      <svg viewBox="-52 -52 104 104" aria-hidden="true"><circle r="50" stroke="#888" fill="${i===2?'#eee':'#333'}"/><use href="#sample"/></svg>
      <span>甘み <b>${n}</b></span>
    </div>`).join('')}<div class="lineName">この枝のブランド<span data-name></span></div></div>`;
  }
  function ledger(){
    return `<div class="names">
      <div>${icon('branch',22)}品種<strong>山霞</strong></div>
      <div>${icon('pencil',22)}ブランド<strong data-name></strong></div>
      <div>${icon('seed',22)}種籾<strong>初霜</strong></div>
    </div>`;
  }
  function sack(){
    if(seasonal)return seasonal.sack(seal);
    return `<div class="sack">${namingArt.autumn()}
      <svg viewBox="0 0 564 272" aria-hidden="true" stroke-linejoin="round">
        <ellipse cx="280" cy="255" rx="110" ry="8" fill="#161616" opacity=".65"/>
        <path d="M222 42L212 11Q230 6 245 12T283 11Q300 6 317 12T351 9L341 43Q362 60 362 90L370 235Q373 252 353 252Q280 260 211 252Q192 253 194 235L202 90Q202 60 222 42" fill="#f4f3ef" stroke="#111" stroke-width="2"/>
        <path d="M213 66L201 229L215 243L230 233L222 222L222 77ZM353 70L341 85L344 224L336 237L358 247L365 235Z" fill="#dad9d6"/>
        <path d="M224 12L235 39M252 14L259 40M272 16L274 39M307 12L301 39M334 15L324 40M204 240L218 227M362 240L349 227M210 91L221 71M346 77L356 93M215 246Q282 251 349 246" stroke="#999" fill="none"/>
        <path d="M220 38Q289 45 344 38L345 45Q288 51 219 45Z" fill="#555"/>
        <path d="M334 43C303 12 301 52 334 43C372 11 373 53 334 43Q354 53 369 79M334 43L328 75" stroke="#444" stroke-width="3" fill="none"/>
        <path d="M223 221L242 206L254 215L263 210M305 216L326 205L341 214M224 227Q251 214 282 225T341 222M224 234Q251 221 282 232T341 229" stroke="#888" fill="none"/>
      </svg><span class="bagName">山霞</span>${seal}</div>`;
  }
  function entry(k){
    if(state==='edit')return `<label for="brand-${k}" class="row">${icon('pencil',18)}ブランド名<small class="push counter"></small></label>
      <input id="brand-${k}" type="text" placeholder="ブランド名を入力" autocomplete="off" aria-describedby="hint-${k}">
      <p class="hint" id="hint-${k}" aria-live="polite"></p>
      <div class="actions">${act('wait','今は見送る')}${act('save',icon('check',18)+'この名でブランドを設立する')}</div>`;
    const done=state==='done';
    return `<div class="result" role="status">${done?
      '<small>3年目　第33週　／　ブランド設立</small><strong data-name></strong>':
      '<small>山霞　第3世代　／　ブランド米資格あり</small><strong>名前は、また今度。</strong>'}
      <p>${done?'品種は山霞、種籾の名は初霜のままです。':'資格を保ったまま、育て続けられます。'}</p></div>
      <div class="actions">${act('lineage','三代の記録')}${done?act('record','設立の記録を読む'):act('edit','ブランドを立てる')}</div>`;
  }
  function panel(k){
    return `<section class="brand32">
      <div class="instrument-name">LINEAGE　 /　 BRAND　＋　03</div>
      <div class="row heading"><strong>山霞　／　第3世代</strong><span class="push">${state==='done'?'設立済み':'ブランド米資格あり'}</span></div>
      <div class="row trait">${icon('branch')}控えめな甘みを三代、守りました。<small class="push">${state==='edit'?'試し押し':state==='done'?'設立の記録':'未設立'}</small></div>
      <div class="scene">${({A:proof,B:historyPanel,C:ledger,D:sack})[k]()}</div>
      <div class="entry">${entry(k)}</div></section>`;
  }
  function book(k){
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')}農業手帳 <em></em> 系譜　／　ブランド設立<b class="push">第一圃場</b><em></em>${icon('calendar',16)} 3年目　第33週</div>
      <div class="motif"><small>品種　／　種籾の名</small><h2>山霞　<span>初霜</span></h2>
        <p>甘みはひかえめ。<br>噛むほどに、香りがほどける。</p>
        <div class="fig">＋　FIG. 03　 /　 山霞</div>${rice}${seal}</div>
      ${panel(k)}
      <aside><h2>${icon('book')} この枝</h2><p>山霞　／　第3世代</p>
        ${act('lineage',icon('branch')+'<span>三代の記録<small>甘みの推移</small></span>')}
        ${act('record',icon('fold')+'<span>ブランド<small>'+(state==='done'?'設立の記録':'資格と設立')+'</small></span>')}
        ${act('names',icon('seed')+'<span>三つの名前<small>何に付ける名前？</small></span>')}
        <div class="index-info">品種<b>山霞</b></div><div class="index-info">種籾<b>初霜</b></div>
      </aside>
      <div class="bottom">${act('lineage',icon('branch')+' 系譜を読む')}<span class="push">${state==='done'?'設立済み':state==='edit'?'下書き　／　未確定':'資格あり　／　未設立'}</span><button disabled data-menu>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function update(){
    const name=draft.trim(), n=count(name), valid=n>0&&n<=8;
    board.querySelectorAll('[data-name]').forEach(el=>{
      el.textContent=valid?name:state==='wait'?'未設立':'—';
      if(el.classList.contains('seal')){
        el.hidden=!valid;
        if(valid)el.style.height=(18*n+18)+'px';
      }
    });
    board.querySelectorAll('input').forEach(el=>{
      if(el!==document.activeElement)el.value=draft;
      el.setAttribute('aria-invalid',String(n>8));
    });
    board.querySelectorAll('.counter').forEach(el=>el.textContent=n+' / 8 文字');
    board.querySelectorAll('.hint').forEach(el=>el.textContent=n>8?'8文字までです。あと'+(n-8)+'文字減らしてください。':
      n?'品種「山霞」と種籾の名「初霜」は変わりません。':'名前は8文字まで。今は資格のままでも構いません。');
    board.querySelectorAll('[data-do=save]').forEach(el=>el.disabled=!valid);
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function draw(source){
    const many=view.length>1;
    board.className=many?view:'one';
    board.innerHTML=(many?Object.keys(titles):[view]).map(k=>
      `<div data-case="${k}"><button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${titles[k]}</strong>
       <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>${view==='grid'?panel(k):book(k)}</div>`).join('');
    document.querySelectorAll('nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
    history.replaceState(null,'','#'+view);
    update();
    seasonal?.paint(board,state);
    fit();
    if(source){
      const pane=$('[data-case="'+source+'"] .entry');
      pane.querySelector('input,button:last-child').focus({preventScroll:true});
    }
  }
  function details(key){
    $('#detail').textContent={lineage:'三代の記録',record:'ブランドの記録',names:'三つの名前'}[key];
    const brand=state==='done'?draft:'未設立';
    const lines={
      lineage:['山霞　／　甘みの収穫値',...generations.map((n,i)=>'第'+(i+1)+'世代　　甘み '+n),'同じ枝で三代続けて、控えめな甘みを守りました。'],
      record:['3年目　第33週　ブランド米資格を獲得',state==='done'?'同じ週に「'+brand+'」を設立。':'まだブランドを立てていません。資格のままでも育てられます。','設立しても品種標準と能力は変わりません。'],
      names:['品種　／　山霞','この枝のブランド　／　'+brand,'この一粒の呼び名　／　初霜','品種の確立は、別の機会に選びます。']
    };
    $('#content').replaceChildren(...lines[key].map(s=>{
      const p=document.createElement('p');p.textContent=s;return p;
    }));
    $('dialog').showModal();
  }
  board.addEventListener('input',e=>{draft=e.target.value;update()});
  board.addEventListener('keydown',e=>{
    if(e.target.matches('input')&&e.key==='Escape'&&!e.isComposing&&e.keyCode!==229){
      e.preventDefault();
      e.target.closest('.entry').querySelector('[data-do=wait]').click();
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const {example,view:next,do:key}=b.dataset;
    if(next){view=next;draw();return}
    if(example!==undefined){state='edit';draft=example;draw();return}
    if(!key)return;
    if(key==='save'){state='done';draft=draft.trim()}
    else if(key==='wait'){state='wait';draft=''}
    else if(key==='edit')state='edit';
    else return details(key);
    draw(b.closest('[data-case]').dataset.case);
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  seasonal?.setup(()=>draw());
  window.addEventListener('resize',fit);
  draw();
})();
