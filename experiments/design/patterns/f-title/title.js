'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board'), books=$('#books'), motion=matchMedia('(prefers-reduced-motion: reduce)');
  const variants={
    A:'一滴の宇宙',B:'黄金の海',C:'一株の肖像',D:'日本の原風景',
    E:'星の名残',F:'あぜ道の向こう',G:'百年の朝',H:'月の文箱'
  };
  const keys=Object.keys(variants);
  const menu=['はじめから','つづきから','環境設定'];
  const links=['../f-settings/index.html','../f-letter/index.html#D-title'];
  const star='<path d="M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13" fill="currentColor"/>';
  const leafMark=`<svg viewBox="0 0 40 36" aria-hidden="true"><g fill="currentColor">
    <path d="M2 30Q15 10 34 9Q17 12 2 30M10 21Q14 9 3 3Q3 15 10 21M17 15Q22 6 16 2Q13 8 17 15M23 12Q31 7 29 2Q22 4 23 12M26 11Q35 16 39 10Q31 6 26 11M18 16Q24 24 33 19Q27 13 18 16M12 21Q12 30 23 30Q21 23 12 21"/>
  </g></svg>`;
  const envelope=`<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M2 2H30V22H2ZM2 3L16 14L30 3M2 22L12 11M20 11L30 22" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>`;
  function hat(i){
    const shapes=[
      '<path d="M26 38L22 4Q50 0 78 4L74 38Z" fill="#292632" stroke="#eddaa8" stroke-width="2"/><path d="M26 27H75V36H26Z" fill="#ac4d37"/><path d="M5 35Q50 42 95 35Q91 46 50 45T5 35" fill="#f6e5b4"/>',
      '<path d="M20 35Q22 5 50 5T80 35" fill="#dfac59"/><path d="M23 23Q50 29 77 23L81 35H19" fill="#628da0"/><ellipse cx="50" cy="35" rx="49" ry="8" fill="#eaba6b"/><ellipse cx="50" cy="36" rx="44" ry="5" stroke="#a87332" fill="none"/>',
      '<path d="M23 34Q24 5 50 5Q77 5 77 34L88 47H70L65 34" fill="#b69761"/><path d="M24 26Q50 33 76 26V34H24Z" fill="#6f865a"/><path d="M7 38Q51 26 92 38Q68 47 7 38" fill="#805e33"/>'
    ];
    return `<div class="mascot"><svg viewBox="0 0 100 50" aria-hidden="true">${shapes[i]}</svg>${['W(n.g)e','H(v.e)t','r(i.c)o'][i]}</div>`;
  }
  function logo(){
    return `<div class="identity">
      <div class="reading">ライグロ</div>
      <h2>稲星霜</h2>
      <div class="english" lang="en">Legacy of the Grain</div>
    </div>`;
  }
  function scene(k,grid){
    return `<article data-key="${k}">
      <a class="caption" href="#${grid?k:'grid'}"><b>${k}</b>${variants[k]}<span>${grid?'全景で開く　↗':'八案に戻る　↖'}</span></a>
      <div class="frame"><section class="screen ${k}" aria-label="${variants[k]}">
        <img alt="" src="art/${k}.jpg">
        <div class="veil"></div>${dew(k)}${logo()}
        <p class="copy"><span>朝になっても、</span><span>星は、またたいている。</span></p>
        <div class="choices">${menu.map((m,i)=>`<button data-menu="${i}" class="${i===1?'chosen':''}">${leafMark}${m}</button>`).join('')}</div>
        <a class="letter" href="${links[1]}">${envelope} 稲便り</a>
        <div class="credit">© Wingee Lab</div>
      </section></div></article>`;
  }

  let current,opening,opener;
  const reduce=()=>document.body.classList.contains('still');
  function fit(){
    const first=$('.frame');
    if(!first)return;
    board.style.setProperty('--zoom',first.clientWidth/1200);
  }
  // 通常の入口だけで抽選。手帳や設定から戻るときは選んだ朝を保つ。
  let morning;
  function launch(){
    morning=keys[Math.floor(Math.random()*keys.length)];
    history.replaceState({morning},'',location.href.split('#')[0]);
    draw();
    if(!reduce())replay();
  }
  function draw(){
    if(opening)skip();
    if(books.open)books.close();
    current=location.hash.slice(1)||history.state?.morning||morning;
    if(!keys.includes(current))current='grid';
    board.className=current;
    for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',String(a.hash==='#'+current));
    board.innerHTML=(current==='grid'?keys:[current]).map(k=>scene(k,current==='grid')).join('');
    $('#replay').disabled=current==='grid';
    $('#replay').title=current==='grid'?'A〜Hの一案を開くと再生できます':'三つの帽子から再生';
    fit();
    window.scrollTo(0,0);
  }
  function skip(){
    if(!opening)return;
    $('#replay').disabled=false;
    opening.remove();
    opening=null;
    $('.screen').classList.remove('intro');
    $('.chosen').focus({preventScroll:true});
  }
  function replay(){
    if(opening||current==='grid')return;
    const root=$('.screen');
    opening=document.createElement('button');
    opening.className='introFilm';
    opening.setAttribute('aria-label','起動を省略してタイトルへ');
    opening.innerHTML=`<div class="studio">${hat(0)}Wingee Lab</div>
      <div class="series">${hat(1)}穣クラフト シリーズ</div><div class="riceLogo">${hat(2)}</div>`;
    root.classList.add('intro');
    root.append(opening);
    opening.focus({preventScroll:true});
    opening.onclick=skip;
    $('#replay').disabled=true;
    opening.addEventListener('animationend',e=>{
      if(e.animationName==='sun'&&opening===e.currentTarget)skip();
    });
  }
  function pause(still){
    document.body.classList.toggle('still',still);
    $('#still').setAttribute('aria-pressed',String(still));
    $('#still').textContent=still?'動きを再開':'動きを止める';
    if(still)skip();
  }
  function choose(button){
    for(const b of button.parentElement.children)b.classList.toggle('chosen',b===button);
  }
  function shelf(button){
    const action=Number(button.dataset.menu);
    if(action===2){location.href=links[0];return}
    opener=button;
    const empty=action===0;
    const slots=[['我稲庵','125年目　9月 第3週'],['我稲庵','2年目　4月 第1週'],['空き枠','まだ記録がありません']];
    $('#shelfContent').innerHTML=`<small>農業手帳　／　全三冊</small>
      <h2 id="shelf">${empty?'新しい農場を始める手帳':'続きを開く手帳'}</h2>
      ${slots.map(([name,date],i)=>`<button class="slot" ${(i===2)!==empty?'disabled':''}>
        <span>${'一二三'[i]}冊目</span><strong>${name}</strong><span>${date}</span></button>`).join('')}
      <p role="status">${empty?'空いている手帳を選べます。':'同じ名前の農場も、別々の記録です。'}</p>
      <div class="routes"><button id="back">タイトルへ</button><a href="../f-case/index.html">星霜の文箱</a></div>`;
    books.showModal();
    $('#back').onclick=()=>books.close();
    for(const b of books.querySelectorAll('.slot:enabled'))b.onclick=()=>{
      if(empty){
        const origin=button.closest('article').dataset.key;
        location.href='../f-first/index.html?morning='+origin+'#E';
        return;
      }
      for(const slot of books.querySelectorAll('.slot'))slot.setAttribute('aria-pressed',String(slot===b));
      books.querySelector('p').textContent=b.children[0].textContent+'を選択。見本はここまでです。';
    };
  }
  books.onclose=()=>opener?.focus({preventScroll:true});
  board.addEventListener('click',e=>{
    const b=e.target.closest('[data-menu]');
    if(b)shelf(b);
  });
  for(const type of ['pointerover','focusin'])board.addEventListener(type,e=>{
    const b=e.target.closest('[data-menu]');
    if(b)choose(b);
  });
  document.addEventListener('keydown',e=>{
    if(books.open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(opening){if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();skip()}return}
    if(e.key==='Escape'&&current!=='grid'){location.hash='grid';return}
    const b=e.target.closest('[data-menu]')||(current!=='grid'&&e.target===document.body?$('.chosen'):null);
    if(b&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      const step=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;
      b.parentElement.children[(Number(b.dataset.menu)+step+3)%3].focus();
    }
    if(e.key==='Enter'&&b&&e.target===document.body)b.click();
  });
  function init(){
    $('nav').insertAdjacentHTML('beforeend',keys.map(k=>`<a href="#${k}" title="${variants[k]}">${k}</a>`).join(''));
    $('#launch').onclick=launch;
    $('#replay').onclick=replay;
    $('#still').onclick=()=>pause(!reduce());
    pause(motion.matches);
    motion.addEventListener('change',()=>pause(motion.matches));
    window.addEventListener('resize',fit);
    window.addEventListener('hashchange',draw);
    const returning=performance.getEntriesByType('navigation')[0]?.type==='back_forward';
    if(location.hash||returning&&history.state?.morning)draw();
    else launch();
    if(new URLSearchParams(location.search).get('book')==='3' && keys.includes(current)){
      history.replaceState(history.state,'',location.pathname+location.hash);
      shelf($('[data-menu="0"]'));
    }
  }

  // 静止画上の露の位置。手前の一滴、隣の一滴、落下距離、見かけの大きさ。
  const points={
    A:[588,635,521,499,184,1.4],B:[286,662,252,512,148,.82],
    C:[533,612,739,564,176,.93],D:[869,630,930,577,148,.87],
    E:[496,530,377,467,168,1],F:[226,686,200,620,132,.8],
    G:[1088,646,1009,609,124,.8],H:[683,484,935,417,76,.9]
  };
  function dew(k){
    const [x,y,u,v,h,s]=points[k],id='dew'+k;
    const bead=`<circle cy="5" r="7" fill="url(#${id})" stroke="#f8fbeb99" stroke-width="1"/>
      <ellipse cx="-2" cy="1.5" rx="2.2" ry="1.3" fill="#fffeea"/>`;
    return `<svg viewBox="0 0 1200 800" class="dews" aria-hidden="true" style="--period:${7.2+keys.indexOf(k)*.31}s;--fall:${h/s}px">
      <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#fff9dacc"/><stop offset=".43" stop-color="#133d3a80"/><stop offset="1" stop-color="#ffedac"/></linearGradient></defs>
      <g transform="translate(${u} ${v}) scale(${s*.83})"><g class="bead">${bead}</g><g class="glow">${star}</g></g>
      <g class="neighbor" transform="translate(${x} ${y}) scale(${s})"><g class="falling">${bead}</g><g class="glow">${star}</g></g>
      ${k==='H'?`<g transform="translate(${x} ${y+h})"><g class="ring" fill="none" stroke="#ffdf97"><ellipse rx="83" ry="22"/><ellipse rx="69" ry="18"/></g></g>`:''}
    </svg>`;
  }
  init();
})();
