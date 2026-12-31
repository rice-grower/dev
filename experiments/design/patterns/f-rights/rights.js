'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const board=$('#board'),dialog=$('dialog');
  const seasonal=window.bloom89;
  const titles={A:'山霞との違い',B:'一粒から十代へ',C:'二十五季の時計',D:'まだ、山霞。'};
  const tests={A:'日付のみ',B:'日付と一行',C:'日付と時間軸',D:'一行と時間軸'};
  const cases=Object.keys(titles);
  const glyphs={
    D:'M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 6M18 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    A:'M3 5v15h18M7 7h13M7 12h7M7 16h10',
    B:'M12 7v4M5 16v-5h14v5M9 2h6v5H9zM2 16h6v5H2zM16 16h6v5h-6z',
    C:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l5 3'
  };
  function picker(){
    if(view.length>1||trial||stage!=='open')return '';
    return '<div class="formats" role="group" aria-label="品種確立権の表示形式">'+Object.keys(glyphs).map(k=>
      `<button data-format="${k}" aria-pressed="${view===k}" aria-label="${titles[k]}" title="${titles[k]}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>
      </button>`).join('')+'</div>';
  }
  // 同じ枝を毎年一作ずつ育てた見本。暦と世代は別に持つ。
  const values=[49,48,48,46,47,45,48,47,45,48,44,47,46,46,45,44];
  const crops={
    now:{weeks:0,g:10,note:'甘さは控えめ。噛むほどに、<br>山霞の香りがほどける。'},
    next:{weeks:48,g:11,note:'ひと口目は、昨秋より淡い。<br>香りは長く残った。'},
    last:{weeks:300,g:16,note:'甘みは淡く、冷めてもなお、<br>粒の輪郭が残る。'}
  };
  const ancestor='冷めた飯を、もう一口食べたくなる米に。';
  const brand='稲光こまち';
  const date=w=>(10+Math.floor((32+w)/48))+'年目　第'+((32+w)%48+1)+'週';
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const act=(key,label,cls='')=>`<button class="${cls}" data-do="${key}">${label}</button>`;
  const [initial,example]=location.hash.slice(1).split('-');
  let view=[...cases,'grid','full'].includes(initial)?initial:'D';
  let scene,stage,crop,draft,variety,letter,trial,origin;
  const atEnd=()=>crop===crops.last;
  const recent=()=>values.slice(crop.g-3,crop.g);
  const standard=()=>recent().sort((a,b)=>a-b)[1];
  const now=()=>date(crop.weeks);
  const sweet=()=>values[crop.g-1];
  function load(id){
    scene=['now','next','last','expired','born','test'].includes(id)?id:'now';
    if(seasonal){
      if(scene==='test')scene='now';
      if(view.length>1)view='D';
    }
    trial=scene==='test';
    stage=scene==='expired'?'expired':scene==='born'?'record':'open';
    crop=crops[scene]||(scene==='born'&&!seasonal?crops.next:scene==='expired'?crops.last:crops.now);
    draft='淡雪';variety=scene==='born'?draft:'';letter='';

    draw();
  }
  function dates(){
    return `<div class="dates">
      <div><small>権利を得た週</small><strong>${date(0)}</strong></div>
      <span>⟶</span><div><small>行使期限</small><strong>${date(300)}末</strong></div>
    </div>`;
  }
  function science(){
    return `<div class="comparison">
      <div class="row"><span>今の枝　／　第${crop.g}世代</span><span class="push">山霞の標準との差</span></div>
      <div class="row"><strong>${sweet()}</strong><span>甘み</span><b class="push">−${75-sweet()}</b></div>
      ${rightArt.ruler(sweet())}</div>`;
  }
  function kin(){
    return `<div class="kin"><div class="row">山霞から続く十代<span class="push">収穫時の甘み</span></div>
      ${rightArt.lineage(values)}</div>`;
  }
  function clock(){
    return `<div class="seasons">${rightArt.dial(crop.weeks)}
      <div><small>獲得からの経過</small><p><b>${crop.weeks}</b> / 300 週</p>
      <span>一粒の目盛りが一季。<br>一季は12週間です。</span>
      <p class="key">${atEnd()?'今週末で失効':(25-crop.weeks/12)+' 季　／　'+(300-crop.weeks)+' 週後が最終週'}</p></div></div>`;
  }
  function landscape(){
    const season=atEnd()?'十六年目の冬':crop===crops.now?'十代目の秋':'十一代目の秋';
    if(seasonal)return seasonal.picture(season,'まだ、山霞。',false);
    return `<div class="night">${rightArt.night(atEnd())}
      <div class="verse"><span>${season}</span><strong>まだ、山霞。</strong></div></div>`;
  }
  function experiment(k){
    return `<div class="experiment"><div>山霞　／　第10世代<em>甘み　48</em></div>
      ${dates()}<p>${'BD'.includes(k)?'次の秋にも、この枝から品種を立てられます。':''}</p>
      ${'CD'.includes(k)?rightArt.axis():''}</div>`;
  }
  function opening(k){
    const picture=trial?experiment(k):({A:science,B:kin,C:clock,D:landscape})[k]();
    return `<div class="vista">${picture}</div>
      ${trial?'<div class="trialGap"></div>':dates()}
      <div class="cue">${atEnd()?'今週を終えると、この権利は失効します。':trial?'行使した日の枝が、新しい品種の基準になります。':'今の枝で品種を立てるか、もう少し育てるか。'}</div>
      <div class="choices">${act('wait',atEnd()?'今週を終える…':'今は見送る')}${act('edit',icon('pencil',18)+'品種名を付ける')}</div>`;
  }
  function paused(){
    if(atEnd())return `<div class="decision"><h3>今週が、最後の機会です。</h3>
      <p>週を終えると、この枝の権利は失効します。<br>十代目の記録はそのまま残ります。</p>
      ${dates()}</div><div class="choices">${act('back','この枝に戻る')}${act('expire','行使せずに週を終える')}</div>`;
    return `<div class="decision"><h3>この秋は、山霞のまま。</h3>
      <p>権利を残しました。今週もまだ行使できます。<br>次に開いたときも、期限は同じです。</p>${dates()}
      <small>場面の移動はこの見本だけの操作です。</small></div>
      <div class="choices">${act('back','今週の枝に戻る')}${act('advance',crop===crops.now?'翌秋の枝を見る　→':'最終週の枝を見る　→')}</div>`;
  }
  function compare(){
    return `<div class="pair">
      <div><small>権利を得た枝</small><strong>第10世代　甘み 48</strong><span>${date(0)}</span></div>
      <div><small>${variety?'品種を立てた枝':'今の枝'}</small><strong>第${crop.g}世代　甘み ${sweet()}</strong><span>${now()}</span></div>
    </div>`;
  }
  function naming(k){
    return `<div class="editor">${compare()}
      <div class="row measure33"><span>直近三代の甘み　${recent().join(' ・ ')}</span><b class="push">新品種の標準　${standard()}</b></div>
      <div class="row"><label for="name${k}">新しい品種名</label>${act('brand','ブランド名「'+brand+'」を使う','minor push')}</div>
      <input id="name${k}" autocomplete="off" aria-describedby="tip${k}" placeholder="品種名を入力">
      <small id="tip${k}">別の名も選べます。過去の山霞の記録は変わりません。</small>
      <p class="review">この枝で品種を立てると、やり直せません。<br>品種の誕生日は、${now()}です。</p>
      </div><div class="choices">${act('confirm','この名で品種を確立する')}${act('back','もう少し考える')}</div>`;
  }
  function reply(k){
    return `<div class="reply"><small>${now()}　／　品種確立</small>
      <h3 class="clip33">${esc(variety)}</h3>
      <div class="paper"><small>先人の一筆　／　山霞を育てた人</small><p>${ancestor}</p></div>
      <label for="letter${k}">我が一筆　<span>任意</span></label>
      <textarea id="letter${k}" placeholder="何も書かずに、閉じてもかまいません。"></textarea></div>
      <div class="choices">${act('finish','手帳に戻る')}</div>`;
  }
  function archive(){
    if(!variety)return `<div class="decision"><h3>十代目の秋の記録</h3>
      <p>山霞　／　第10世代　　甘み 48<br>品種を立てずに、行使期限を迎えました。</p>${dates()}
      <small>品種は山霞のまま。新しい標準は生まれていません。</small></div>
      <div class="choices">${act('roots','十代の歩みを読む')}${act('log','権利の履歴')}</div>`;
    if(seasonal)return `<div class="vista">${seasonal.picture('品種の誕生日',esc(variety),true)}</div>
      <div class="dates"><div><small>品種を立てた週</small><strong>${now()}</strong></div>
      <div><small>甘みの標準</small><strong>山霞 75　→　新品種 ${standard()}</strong></div></div>
      <div class="cue clip33"><span class="clip33">我が一筆　${esc(letter)||'（空欄）'}</span></div>
      <div class="choices">${act('norm','二つの基準を比べる')}${act('future','後世の系譜で読む')}</div>`;
    return `<div class="archive"><small>品種の誕生日　／　${now()}</small>
      <h3 class="clip33">${esc(variety)}</h3>
      ${compare()}<p>甘みの標準　　山霞　75　　→　　新品種　${standard()}</p>
      <div class="paper"><small>我が一筆　／　あなた</small><p>${esc(letter)||'（空欄）'}</p></div></div>
      <div class="choices">${act('norm','二つの基準を比べる')}${act('future','後世の系譜で読む')}</div>`;
  }
  function badge(){
    if(variety)return '行使済み';
    if(stage==='expired')return '失効';
    return atEnd()?'行使できる最終週':crop.weeks?'行使できます':'権利を獲得';
  }
  function panel(k){
    const content=stage==='open'?opening(k):stage==='wait'?paused():stage==='edit'?naming(k):stage==='letter'?reply(k):archive();
    return `<section class="rights">
      <div class="instrument-name">LINEAGE　 /　 YAMAGASUMI　＋　01${picker()}</div>
      <div class="row top33"><h2>品種確立権</h2><span class="mark33">${badge()}</span><span class="push">${stage==='expired'?date(301):now()}</span></div>
      <div class="row origin33">${icon('branch',18)}山霞　／　控えめな甘みを十代継承<span class="push">${act('roots','獲得の根拠　↗','minor')}</span></div>
      ${content}</section>`;
  }
  function book(k){
    return `<article class="notebook"><div class="macbar"><span>● ● ●</span>${icon('book')}農業手帳 <em></em> 系譜　／　品種確立<b class="push">第一圃場</b><em></em>${icon('calendar',16)} ${stage==='expired'?date(301):now()}</div>
      <div class="motif"><small>${variety?'確立品種':'所属品種'}　／　第${crop.g}世代</small><h2 class="clip33">${esc(variety)||'山霞'}</h2>
        <p>${crop.note}</p><div class="fig">＋　FIG. ${crop.g}　 /　 収穫の記録</div>
        <svg class="rice" viewBox="0 0 464 668" aria-hidden="true"><use href="#plant"/></svg>
        <span class="seal33">${brand}</span></div>
      ${panel(k)}
      <aside><h2>${icon('book')} この枝</h2><p>起点　／　山霞</p>
        ${act('roots',icon('branch')+'<span>十代の歩み<small>甘みの変化</small></span>')}
        ${act('log',icon('fold')+'<span>権利の履歴<small>獲得と行使期限</small></span>')}
        ${act('norm',icon('compare')+'<span>標準を比べる<small>山霞とこの枝</small></span>')}
        <div class="index-info">この一作の甘み<b>${sweet()}</b></div>
        <div class="index-info">ブランド<b>${brand}</b></div>
      </aside>
      <div class="bottom">${act('log',icon('book')+' 系譜の記録')}<span class="push">${badge()}</span><button disabled data-menu>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function detail(key){
    const end=stage==='expired'?'16年目　第45週末　失効':variety?now()+'　行使済み':'まだ行使していません。';
    const cards={
      log:['権利の履歴',`<p>起点　山霞　／　稲光こまちの枝</p>${dates()}<p>${end}</p>
        <p>権利を得た日から25シーズン。期限の週を終えるまで行使できます。種籾の保存期限は別です。</p>`],
      roots:['山霞から続く十代',kin()+`<p>同じ枝で控えめな甘みを十代守り、山霞の標準75との違いが認められました。</p><p>第10世代　甘み48（標準との差 −27）</p><p>獲得　${date(0)}　／　形質の収穫記録</p>`],
      norm:['甘みの基準',compare()+`<p>10年目の甘み48は山霞の標準75に対して −27。</p>`+
        (stage==='expired'?'<p>権利は失効し、新しい標準はありません。</p>':
        `<p>直近三代　${recent().join(' ・ ')}　／　中央値 ${standard()}</p>
        <p>${variety?'「'+esc(variety)+'」を':'今この枝で品種を立て、その品種を'}基幹親にして次の収穫で甘み48なら、標準${standard()}に対して ＋${48-standard()}。以前の山霞の記録は変わりません。</p>
        <small>試算例です。標準は行使時に決まり、その後の収穫では更新しません。</small>`)],
      future:['後世の系譜',`<p>山霞　→　${esc(variety)}　／　${now()} 確立</p>
        <div class="paper"><small>先人の一筆　／　あなた</small><p>${esc(letter)||'（空欄）'}</p></div>
        <p>起点に残る一筆　／　山霞を育てた人</p><p>${ancestor}</p>`]
    };
    $('#detail').textContent=cards[key][0];
    $('#content').innerHTML=cards[key][1];
    dialog.showModal();
  }
  function fit(){
    const scale=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+scale+')';
    $('#viewport').style.width=board.offsetWidth*scale+'px';
    $('#viewport').style.height=board.offsetHeight*scale+'px';
  }
  function sync(){
    board.querySelectorAll('input,textarea').forEach(el=>{
      if(document.activeElement!==el)el.value=stage==='edit'?draft:letter;
    });
    board.querySelectorAll('[data-do=confirm]').forEach(b=>b.disabled=!draft.trim());
  }
  function draw(focus){
    const many=view.length>1;
    document.body.classList.toggle('adopted',!many&&!trial);
    const heading={edit:'品種を立てる日',wait:'この枝の行方',letter:'我が一筆',record:'品種の誕生日',expired:'失効後の記録'}[stage];
    board.className=many?view:'one';
    board.innerHTML=(many?cases:[view]).map(k=>`<div data-case="${k}">
      <button class="caption" data-view="${many?k:'grid'}"><b>${k}</b><strong>${heading||(trial?tests:titles)[k]}</strong>
      <span class="push">${many?'全景で開く　↗':'四案へ　↖'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    document.querySelectorAll('nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===(many?view:'D')));
    document.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===scene));
    $('#question').textContent=(trial?'期限の読み方を比較。補足の一行と時間軸だけを替えます。':'表紙は「まだ、山霞。」。手帳の計測面右上で、表紙・甘み・十代・時計を切り替えます。')+
      ' 上の場面ボタンで別の見本に切り替わり、入力と記録はリセットされます。';
    history.replaceState(null,'','#'+view+'-'+scene);
    sync();
    seasonal?.paint(board,stage);
    fit();
    if(focus&&origin){
      const el=$('[data-case="'+origin+'"] '+focus);
      if(el){el.focus({preventScroll:true});el.select?.();el.scrollIntoView({block:'nearest'})}
    }
  }
  board.addEventListener('input',e=>{
    if(stage==='edit')draft=e.target.value;
    if(stage==='letter')letter=e.target.value;
    sync();
  });
  board.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&stage==='edit'&&!e.isComposing&&e.keyCode!==229){
      e.preventDefault();
      e.target.closest('[data-case]').querySelector('[data-do=back]').click();
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled)return;
    const {scene:id,view:next,do:key}=b.dataset;
    if(b.dataset.format){
      view=b.dataset.format;
      draw();
      $('[data-format="'+view+'"]').focus({preventScroll:true});
      return;
    }
    if(id){if(id==='test')view='grid';return load(id)}
    if(next){view=next;draw();return}
    if(!key)return;
    origin=b.closest('[data-case]').dataset.case;
    if(['roots','norm','log','future'].includes(key))return detail(key);
    if(stage==='open'&&key==='wait'){stage='wait';return draw('[data-do=back]')}
    if(stage==='open'&&key==='edit'){stage='edit';return draw('input')}
    if(['edit','wait'].includes(stage)&&key==='back'){
      const prev=stage==='edit'?'edit':'wait';stage='open';return draw('[data-do='+prev+']');
    }
    if(stage==='wait'&&key==='advance')return load(crop===crops.now?'next':'last');
    if(stage==='wait'&&atEnd()&&key==='expire')return load('expired');
    if(stage==='edit'&&key==='brand'){
      draft=brand;sync();$('[data-case="'+origin+'"] input').select();return;
    }
    if(stage==='edit'&&key==='confirm'&&draft.trim()){
      variety=draft.trim();stage='letter';return draw('textarea');
    }
    if(stage==='letter'&&key==='finish'){
      letter=letter.trim();stage='record';return draw('[data-do=future]');
    }
  });
  $('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
  window.addEventListener('resize',fit);
  seasonal?.setup(()=>draw());
  load(example);
})();
