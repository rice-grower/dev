'use strict';
(()=>{
  const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q),board=$('#board'),dialog=$('dialog');
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+scenery46.glow+'</defs></svg>');
  const variants={A:'音の設定表',B:'二枚の音景',C:'音の調整卓',D:'仕事机のラジオ',E:'田園ナビ',F:'納屋のミニコンポ'};
  const keys=Object.keys(variants),labels=['環境音','効果音'],samples=['秋の田んぼ','朝露の一滴'];
  const skins=['A','D','F'],initialSkin='D';
  let skin=initialSkin;
  const modes=['エンジョイ','アドバンス'];
  Object.assign(icons,{
    A:'M3 8H21M3 16H21M8 5V11M16 13V19',
    B:'M2 5H22V19H2ZM2 16L8 10L15 17L19 13L22 16M16 8v1',
    C:'M7 3V21M17 3V21M4 14H10M14 8H20',
    D:'M2 7H22V21H2ZM5 7L19 2M6 11H11M6 14H11M6 17H11M17 12a2 2 0 1 0 .1 0',
    E:'M2 5H22V19H2ZM12 7L17 17L12 14L7 17Z',
    F:'M3 4H21V20H3ZM7 15V11M12 15V7M17 15V9',
    play:'M6 4V20L20 12Z',stop:'M5 5H19V19H5Z'
  });
  let mode=0,levels=[60,35],enabled=[true,true],last=0;
  const sound=preview47(paint);
  const button=(a,text)=>`<button data-act="${a}">${text}</button>`;
  const choices=()=>keys.map(k=>`<button data-view="${k}">${k}　${variants[k]}</button>`).join('');
  const viewKey=()=>[...keys,'grid','full','eq'].includes(location.hash.slice(1))?location.hash.slice(1):'first';
  const help={
    mode:['手帳の読み方','エンジョイでは次の予定を、アドバンスでは出発週と経過も見られます。どちらも同じ一作です。切り替えても週は進みません。'],
    plan:['巡りの契り','1年目の第13週に出発。いまは秋、9月第1週です。20週が過ぎて、あと28週で2年目の第13週に届きます。'],
    sound:['田んぼの音と手元の音','環境音は風と稲穂と虫の声。効果音は朝露の一滴。［試聴］でだけ鳴ります。切っても音量は覚えています。つまみは上下ドラッグか矢印キーで。環境音 EQの三本で田んぼの低音・中音・高音を調整できます。［フラット］で三本とも0 dBへ。'],
    menu:['パネルを選ぶ',choices()]
  };
  function channel(k,i){
    const title=`<strong>${labels[i]}</strong>`;
    const toggle=`<button class="power" role="switch" aria-label="${labels[i]}" data-switch="${i}"></button>`;
    const value=`<span class="value" data-value="${i}"></span>`;
    const attr=`data-volume="${i}" aria-label="${labels[i]}の音量"`;
    const range=`<input type="range" min="0" max="100" ${attr} ${k==='C'?'aria-orientation="vertical"':''}>`;
    const reading=`<div class="row">${title}${toggle}</div>`;
    if(k==='A')return `<div>${reading}<div class="row">${range}${value}</div></div>`;
    if(k==='B')return `<div>${i?art47.drop:art47.field}${reading}${value}${range}</div>`;
    if(k==='C')return `<div>${reading}<div class="fader">${range}<i></i>
      <div class="scale">${series(6,n=>'<span>'+(100-n*20)+'</span>')}</div></div>${value}</div>`;
    return `<div class="dial">${title}${value}${toggle}
      <div role="slider" class="knob" ${attr} tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" title="上下にドラッグ、または矢印キーで調整">${art47.ticks}<i></i></div></div>`;
  }
  function equalizer(horizontal=false){
    return `<div class="${horizontal?'toneRows':'eq47'}" role="group" aria-label="環境音のイコライザー">
      <b>環境音 EQ</b>
      <div>${['低','中','高'].map((name,i)=>`<label>${name}
        <input type="range" min="-6" max="6" step="1" data-eq="${i}" aria-label="環境音の${name}音" aria-orientation="${horizontal?'horizontal':'vertical'}">
        <span></span></label>`).join('')}</div>
      <button data-act="flat" title="環境音の三帯域を0 dBに戻す">フラット</button>
    </div>`;
  }
  function controls(k,first){
    if(first&&k==='A')return channel(k,0)+channel(k,1)+equalizer(true);
    if('ABC'.includes(k))return series(2,i=>channel(k,i));
    const dials=`<div class="dials">${channel(k,0)}${equalizer()}${channel(k,1)}</div>`;
    if(k==='D')return art47.desk+`<div class="radio"><div class="face">
      <div class="speaker"></div><div class="tuner">${art47.scale}<i></i></div>
      ${dials}</div></div>`;
    const display=k==='E'?art47.map:`<div class="glass" aria-hidden="true">
      <div class="readout"><span>FIELD　01</span><b>秋の田んぼ</b><em></em></div>
      <div class="scope">${series(28,()=>'<i></i>')}</div>
      <div class="hz"><span>63</span><span>250</span><span>1k</span><span>4k</span><span>12k Hz</span></div></div>`;
    return `<div class="unit"><div class="badge">${k==='E'?'INAHO　/　NAVIGATION':'INAHO　/　STEREO SYSTEM'}<span>${k==='E'?'GPS　●　田園線':'3 BAND EQ　　RG-75'}</span></div>
      <div class="display">${display}</div>${dials}</div>`;
  }
  let timer;
  const peaks=Array(28).fill(0);
  function meter(){
    clearTimeout(timer);
    const scope=$('.scope');
    if(!scope)return;
    const data=sound.spectrum();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('.readout em').textContent=data?'▶ PLAY':'■ STOP';
    Array.from(scope.children).forEach((bar,i)=>{
      const n=data&&!reduced?Math.round(data[i]*16):0;
      peaks[i]=data&&!reduced?Math.max(n,peaks[i]-.32):0;
      bar.style.setProperty('--h',n*4+'px');
      bar.style.setProperty('--peak',Math.round(peaks[i])*4+'px');
    });
    if(data&&!reduced)timer=setTimeout(meter,65);
  }
  function paintEQ(){
    for(const e of all('[data-eq]')){
      const db=sound.tone[e.dataset.eq];
      e.value=db;
      if(e.getAttribute('aria-orientation')==='horizontal')e.style.setProperty('--level',(db+6)*100/12+'%');
      e.disabled=!enabled[0];
      const signed=(db>0?'+':'')+db;
      e.nextElementSibling.textContent=signed;
      e.setAttribute('aria-valuetext',signed+' dB');
      e.title=e.getAttribute('aria-label')+'　'+signed+' dB';
    }
  }
  function panel(k,first=false){
    return `<section class="sound47" aria-label="${variants[k]}">
      <div class="instrument-name">NOTEBOOK　 /　 SETTINGS
        ${first?`<span class="skinTitle">${variants[k]}</span>`:`<div class="formats">${keys.map(t=>`<button data-view="${t}" title="${variants[t]}" aria-label="${variants[t]}" aria-pressed="${t===k}">${icon(t,16)}</button>`).join('')}</div>`}</div>
      <div class="row heading47"><h2>手帳の設定</h2><div class="row push" role="group" aria-label="表示モード">
        ${modes.map((t,i)=>`<button data-mode="${i}">${t}</button>`).join('')}</div></div>
      <button data-act="plan" class="ticket"><span>巡りの契り<small>表示見本</small></span>
        <span>2年目　夏　4月第1週まで<small class="elapsed"></small></span>
        <span>あと <b>28</b> 週</span></button>
      <div class="soundbox ${k}">${controls(k,first)}</div>
      <div class="row listen">${series(2,i=>`<button data-play="${i}"></button>`)}</div>
    </section>`;
  }
  function skinPicker(){
    return `<div class="skins">
      <div class="skinNow">${art47.mini[skin]}${variants[skin]}</div>
      <button id="skinToggle" aria-haspopup="menu" aria-expanded="false" aria-controls="skinList">
        ${window.appearance67?'音響機器を選ぶ':'スキンを選ぶ'}<span aria-hidden="true">⌃</span>
      </button>
      <div id="skinList" role="menu" aria-labelledby="skinToggle" hidden>
        ${skins.map(k=>`<button role="menuitemradio" aria-checked="${k===skin}" tabindex="-1" data-skin="${k}">
          ${art47.mini[k]}${variants[k]}${icon('check',16)}</button>`).join('')}
      </div>
    </div>`;
  }
  function showSkins(open,restore=false){
    const toggle=$('#skinToggle'),list=$('#skinList');
    toggle.setAttribute('aria-expanded',open);
    list.hidden=!open;
    if(open)list.querySelector('[aria-checked=true]').focus();
    else if(restore)toggle.focus({preventScroll:true});
  }
  function dismissOutside(e){
    if($('#skinList:not([hidden])')&&!e.target.closest('.skins'))showSkins(false);
  }
  document.addEventListener('pointerdown',dismissOutside);
  document.addEventListener('focusin',dismissOutside);
  board.addEventListener('keydown',e=>{
    if(!e.target.closest('.skins'))return;
    if(e.key==='Escape'||e.key==='Tab'){
      if(!$('#skinList').hidden)showSkins(false,true);
      return;
    }
    if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.preventDefault();
    if($('#skinList').hidden)return showSkins(true);
    const items=Array.from(all('#skinList button')),i=items.indexOf(e.target);
    const next={Home:0,End:items.length-1,ArrowUp:i-1,ArrowDown:i+1};
    items[Math.max(0,Math.min(items.length-1,next[e.key]))].focus();
  });
  function book(k,first=false){
    const entry=(a,key,l,sub)=>button(a,icon(key)+'<span>'+l+'<small>'+sub+'</small></span>');
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em>手帳の設定<b class="push">第一圃場</b><em></em>1年目　第33週</div>
      <div class="motif"><div class="bookline">＋　FIG. 47　 /　 HARVEST<h2>山霞</h2><p>初収穫　／　第2世代<br>${summary.replace('、','、<br>')}</p></div>
        <svg class="plate" viewBox="0 0 464 668" aria-hidden="true"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>${earDrawing}</svg></div>
      ${panel(k,first)}
      <aside><h2>${icon('book')} 手帳の索引</h2><p>山霞　／　初収穫</p>
        ${entry('mode','fold','表示モード','手帳の読み方')}
        ${entry('plan','calendar','巡りの契り','2年目　第13週まで')}
        ${entry('sound','info','試聴のしかた','風と稲穂と朝露')}
        <div class="index-info">現在の設定<strong></strong>
          ${first&&window.appearance67?'<button id="openAppearance" aria-haspopup="dialog">手帳の外観<small></small></button>':''}
          ${first?skinPicker():''}</div>
      </aside>
      <div class="bottom">${button('reset','見本をリセット')}<span class="push">操作の見本　／　画面内のみ</span>
      <button class="seed-switch" data-act="mute"></button><button ${first?'disabled':'data-act="menu"'} data-menu>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function paint(){
    paintEQ();meter();
    for(const b of all('[data-mode]'))b.setAttribute('aria-pressed',+b.dataset.mode===mode);
    for(const e of all('.elapsed'))e.textContent=mode?'出発　1年目 第13週　／　20週経過':'到着予定　2年目 第13週';
    for(const b of all('[data-act="mute"]'))b.textContent=enabled.some(Boolean)?'環境音と効果音を切る':'環境音と効果音を入れる';
    for(const e of all('.index-info strong'))e.innerHTML=modes[mode]+'<br>'+labels.map((t,i)=>t+'　'+(enabled[i]?levels[i]+'%':'切')).join('<br>');
    for(const e of all('.tuner i')){
      e.style.left=(10+levels[last]*2.5)+'px';
      e.parentElement.dataset.channel=labels[last];
    }
    for(const i of [0,1]){
      const v=levels[i],on=enabled[i];
      for(const b of all('[data-switch="'+i+'"]')){
        b.textContent=on?'入':'切';
        b.setAttribute('aria-checked',on);
      }
      for(const e of all('[data-value="'+i+'"]'))e.textContent=v+'%';
      for(const e of all('[data-volume="'+i+'"]')){
        e.setAttribute('aria-valuetext',v+'%');
        (e.closest('.fader')||e).style.setProperty('--level',v+'%');
        if(e.tagName==='INPUT'){
          e.disabled=!on;e.value=v;
        }else{
          e.tabIndex=on?0:-1;e.setAttribute('aria-disabled',!on);
          e.setAttribute('aria-valuenow',v);
          e.style.setProperty('--angle',(v*2.7-135)+'deg');
        }
      }
      for(const b of all('[data-play="'+i+'"]')){
        const playing=sound.active(i);
        b.disabled=!on||!v;
        b.innerHTML=icon(playing?'stop':'play',16)+samples[i]+'　'+(!on?'切':!v?'0%':playing?'停止':'試聴');
      }
    }
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+z+')';
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const view=viewKey(),one=keys.includes(view);
    $('#controls').hidden=view==='first';
    if(view==='first'){
      board.className='first';
      board.innerHTML=book(skin,true);
      window.appearance67?.mount(board.querySelector('.notebook'));
      paint();fit();
      return;
    }
    board.className=one?'one':view;
    const list=one?[view]:view==='eq'?keys.slice(3):keys.slice(0,4);
    board.innerHTML=list.map(k=>`<div data-format="${k}">
      <button class="caption" data-view="${one?('EF'.includes(k)?'eq':'grid'):k}"><b>${k}</b><strong>${variants[k]}</strong><span class="push">${one?'比較へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'||view==='eq'?panel(k):book(k)}</div>`).join('');
    for(const b of all('nav [data-view]'))b.setAttribute('aria-pressed',b.dataset.view===view);
    paint();fit();
  }
  function set(i,v){
    if(!enabled[i])return;
    levels[i]=Math.max(0,Math.min(100,Math.round(v)));
    last=i;sound.adjust(i,levels[i]);paint();
  }
  // スキンを替えるときは選択欄と再生中の音をそのまま残す。
  function switchSkin(key){
    skin=key;
    board.querySelector('.sound47').outerHTML=panel(skin,true);
    $('.skinNow').innerHTML=art47.mini[skin]+variants[skin];
    for(const item of all('[data-skin]'))item.setAttribute('aria-checked',item.dataset.skin===skin);
    $('#notice').textContent=variants[skin]+'に変更';
  }
  board.addEventListener('input',({target})=>{
    if(target.dataset.eq!==undefined){
      sound.tune(+target.dataset.eq,+target.value);
      paintEQ();
    }else set(+target.dataset.volume,+target.value);
  });
  board.addEventListener('keydown',e=>{
    const dial=e.target.closest('.knob');
    if(!dial)return;
    const i=+dial.dataset.volume,v=levels[i];
    const move={ArrowUp:v+1,ArrowRight:v+1,ArrowDown:v-1,ArrowLeft:v-1,Home:0,End:100,PageUp:v+10,PageDown:v-10};
    if(Object.hasOwn(move,e.key)){e.preventDefault();set(i,move[e.key]);}
  });
  board.addEventListener('pointerdown',e=>{
    const dial=e.target.closest('.knob[aria-disabled=false]');
    if(!dial||e.button!==0||!e.isPrimary)return;
    const i=+dial.dataset.volume,v=levels[i];
    last=i;paint();
    dial.setPointerCapture(e.pointerId);
    dial.onpointermove=p=>set(i,v+e.clientY-p.clientY);
    dial.onlostpointercapture=()=>{dial.onpointermove=null;};
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.id==='openAppearance')return window.appearance67.open();
    if(b.closest('#appearance'))return;
    if(b.id==='skinToggle')return showSkins($('#skinList').hidden,true);
    if(b.dataset.skin){
      if(b.dataset.skin!==skin)switchSkin(b.dataset.skin);
      showSkins(false,true);
      paint();
      return;
    }
    const {view,mode:m,switch:s,act,play}=b.dataset;
    if(view){
      const keyboard=e.detail===0;
      dialog.close();history.pushState(null,'','#'+view);draw();
      if(keyboard)board.querySelector('.formats [aria-pressed=true]').focus();
      return;
    }
    if(m!==undefined){mode=+m;$('#notice').textContent=modes[mode]+'に変更';}
    if(s!==undefined){
      last=+s;enabled[last]=!enabled[last];
      if(!enabled[last])sound.adjust(last,0);
    }
    if(play!==undefined){
      last=+play;
      sound.play(last,levels[last]).catch(()=>{
        $('#title').textContent='試聴できませんでした';
        $('#message').textContent='ブラウザの音声設定をご確認ください。';
        dialog.showModal();
      });
    }
    if(act==='mute'){
      enabled=Array(2).fill(!enabled.some(Boolean));
      if(!enabled[0])sound.silence();
    }
    if(act==='flat'||act==='reset')sound.tone.forEach((_,i)=>sound.tune(i,0));
    if(act==='reset'){
      sound.silence();mode=last=0;levels=[60,35];enabled=[true,true];
      if(viewKey()==='first'){
        switchSkin(initialSkin);
        window.appearance67?.reset();
      }
    }
    if(act==='close')dialog.close();
    if(help[act]){
      $('#title').textContent=help[act][0];$('#message').innerHTML=help[act][1];
      dialog.showModal();
    }
    paint();
  });
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',draw);
  draw();
})();
