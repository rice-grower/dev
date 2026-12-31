'use strict';
(()=>{
  const variants={
    A:['三冊の目録','三冊のいまを、一つの記録に。'],
    B:['藍の風呂敷','三冊まとめて、ひと結び。'],
    C:['旅立ちの鞄','次の町にも、この田んぼを。'],
    D:['月夜の蒔絵','百年の秋も、昨日の一粒も。']
  };
  const keys=Object.keys(variants), $=s=>document.querySelector(s), board=$('#board');
  const farm=(name,when)=>({name,when});
  const current=[farm('我稲庵','125年目　9月 第3週'),farm('我稲庵','2年目　4月 第1週'),farm('夕凪','1年目　5月 第2週')];
  const archive={date:'2026年12月23日 18:40',farms:[farm('我稲庵','124年目　8月 第2週'),current[1],null]};
  const now='2026年12月29日 07:12';
  const btn=(act,text,cl='')=>`<button data-act="${act}" class="${cl}">${text}</button>`;
  const back=(act,text='戻る')=>btn(act,icon('left',16)+text);
  const slot=i=>'一二三'[i]+'冊目';
  const cell=f=>f?`<div>${f.name}<small>${f.when}</small></div>`:'<div>空き枠<small>記録なし</small></div>';
  const list=farms=>`<div class="inventory"><div class="row">${icon('book')} 手帳の目録<span class="push">全 03 枠</span></div>
    ${farms.map((f,i)=>`<div class="ledger"><b>0${i+1}</b><span>${slot(i)}</span><strong>${f?.name||'空き枠'}</strong><span class="push">${f?.when||'記録なし'}</span></div>`).join('')}</div>`;
  function art(k,farms){
    if(k==='A')return list(farms);
    if(window.case96)return case96.art(k,farms);
    return k==='B'?craft49.wrapped(farms):k==='C'?craft49.travel:craft49.lacquer;
  }
  const titles={cover:'星霜の文箱',save:'手帳を書き出す',read:'復元する文箱を選ぶ',compare:'三冊を復元しますか',saved:'文箱に収めました',restored:'三冊を復元しました',error:'手帳は変わっていません'};
  const covers=['B','C','D'];
  const pickCover=()=>covers[Math.floor(Math.random()*covers.length)];
  let view,start,states,cover;
  // 採用版の三冊は、表紙が替わっても同じ。比較用の四案はそれぞれ独立。
  // 第96回はB・C・Dを指定しても同じ三冊を引き継ぐ。
  const stateFor=k=>states[(window.case96||view==='random')?'random':k];
  function panel(k){
    const {page,farms,file,saved,error}=stateFor(k);
    const head=`<div class="instrument-name">${icon('fold',18)} 農業手帳　 /　 星霜の文箱 <span class="push">ARCHIVE　 01 — 03</span></div>
      <div class="title49 row"><h2>${titles[page]}</h2><span class="push">${page==='cover'?'三冊一組':page==='compare'?'最終確認':'全三冊'}</span></div>`;
    const frame=(content,foot)=>`<section class="case49">${head}<div class="body49">${content}</div><div class="foot49 row">${foot}</div></section>`;
    const option=(act,title,sub)=>btn(act,`<span>${title}<small>${sub}</small></span><span class="push">${icon('right')}</span>`,'option');
    const home=back('cover','表紙へ');
    if(page==='cover')return frame(`<div class="art49">${art(k,farms)}</div><h3>${variants[k][1]}</h3>
      <p>空き枠も含め、一つのファイルにまとめます。<br>復元すると、三冊とも書き出した時点に戻ります。</p>`,
      btn('save',icon('book')+'手帳を書き出す','bright')+btn('read',icon('fold')+'復元する文箱を選ぶ'));
    if(page==='save')return frame(`<p>保存を終えた三冊をまとめます。　${now}</p>${list(farms)}
      <p>保存先を選んでください。紛失や故障に備え、端末の外にも保管を。</p>`,
      btn('cover','取り消す')+btn('local','このMacへ')+btn('drive','外付けドライブへ','bright'));
    if(page==='read')return frame(`<p>文箱を選ぶと、復元前に三冊の中身を見比べられます。</p>
      ${saved?option('recent',saved.date,saved.place+'　／　今回の書き出し'):''}
      ${option('old',archive.date,'持ち出した文箱　／　旧版')}
      ${option('broken','12月の予備','記録の欠落を試す')}
      ${option('newer','別の端末から','未対応の新版を試す')}`,home);
    if(page==='compare'){
      const losses=farms.flatMap((f,i)=>f&&!file.farms[i]?[slot(i)+'「'+f.name+'」']:[]);
      return frame(`<div class="date49">書き出し日時<strong>${file.date}</strong></div>
        <div class="heads"><span>手帳</span><span>いまの記録</span><span></span><span>復元後</span></div>
        ${farms.map((f,i)=>`<div class="diff ${f&&!file.farms[i]?'loss':''}"><b>${slot(i)}</b>${cell(f)}${icon('right')}${cell(file.farms[i])}</div>`).join('')}
        <p class="caution49">三冊すべてが、この日時の記録に置き換わります。<br>${losses.length?losses.join('、')+'は空き枠になり、今の記録は残りません。':'書き出した後の変更は残りません。'}</p>`,
        btn('cancel','取り消す')+btn('restore','三冊すべてを置き換える','restore'));
    }
    if(page==='error')return frame(`<div class="error49">${icon('info',32)}<h3>${error[0]}</h3><p>${error[1]}</p></div>${list(farms)}`,home+btn('read','文箱を選び直す'));
    const done=page==='saved';
    return frame(`<div class="date49">${done?'書き出し日時':'復元した時点'}<strong>${done?saved.date:file.date}</strong></div>${list(farms)}
      <p>${done?saved.place+' に一つのファイルとして書き出しました。':'三冊の切り替えが終わりました。'}</p>`,home+(done?btn('read','復元する文箱を選ぶ'):''));
  }
  function book(k){
    const {farms,page}=stateFor(k);
    return `<article class="notebook">
      <div class="macbar"><span>● ● ●</span>${icon('book')} 農業手帳 <em></em>星霜の文箱<b class="push">全三冊</b></div>
      <div class="motif"><div class="bookline">＋　FIG. 49　 /　 ARCHIVE<h2>月白</h2><p>一冊目　我稲庵<br>${farms[0].when}</p></div>
        <svg class="plate" viewBox="0 0 464 668" aria-hidden="true"><rect x="24" y="36" width="408" height="588" fill="url(#dots)"/>${earDrawing}</svg></div>
      ${panel(k)}
      <aside><h2>${icon('book')} 手帳の索引</h2><p>この端末の三冊</p>
        ${farms.map((f,i)=>`<div class="side49">${slot(i)}<strong>${f?.name||'空き枠'}</strong>${f?.when||'記録なし'}</div>`).join('')}
        <p>紛失や故障に備え、<br>文箱は端末の外にも<br>保管しましょう。</p></aside>
      <div class="bottom">${['save','compare'].includes(page)?back('cover','文箱の表紙へ'):''}<span class="push">操作の見本　／　実際の手帳は変更しません</span>
      <button data-menu disabled>パネルを選ぶ　⌃</button></div>
    </article>`;
  }
  function fit(){
    const z=Math.min(1,(innerWidth-24)/board.offsetWidth);
    board.style.transform='scale('+z+')';
    $('#viewport').style.width=board.offsetWidth*z+'px';
    $('#viewport').style.height=board.offsetHeight*z+'px';
  }
  function draw(){
    const selected=view==='random'?cover:view;
    const one=keys.includes(selected);
    board.className=one?'one':view;
    board.innerHTML=(one?[selected]:keys).map(k=>`<div data-format="${k}">
      <button class="caption" data-view="${one?'grid':k}"><b>${k}</b><strong>${variants[k][0]}</strong><span class="push">${one?'比較へ　↖':'全景で開く　↗'}</span></button>
      ${view==='grid'?panel(k):book(k)}</div>`).join('');
    for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.view===view||b.dataset.start===start);
    window.case96?.paint(board);
    fit();
  }
  function open(){
    const [k,s]=location.hash.slice(1).split('-');
    view=(window.case96?covers:[...keys,'grid','full']).includes(k)?k:'random';
    if(view==='random')cover=pickCover();
    start=['compare','fail'].includes(s)?s:'cover';
    states=Object.fromEntries([...keys,'random'].map(t=>[t,{page:start==='cover'?'cover':'compare',farms:current,file:archive}]));
    draw();
  }
  function move(k,act){
    const s=stateFor(k),prev=s.page;
    const fail=(why,how)=>{s.error=[why,how];s.page='error'};
    switch(act){
      case 'local':case 'drive':
        s.saved={date:now,farms:s.farms,place:act==='drive'?'外付けドライブ':'このMac'};
        s.page='saved';break;
      case 'old':case 'recent':
        s.file=act==='old'?archive:s.saved;
        s.page='compare';break;
      case 'broken':fail('一冊分の記録が欠けています','三冊が揃った別の文箱を選んでください。');break;
      case 'newer':fail('新しい版で書き出された文箱です','アプリを更新してから、もう一度お試しください。');break;
      case 'restore':
        if(start==='fail'){fail('いまの記録を退避できません','端末の空き容量を確かめてから、もう一度お試しください。');break}
        s.farms=s.file.farms;
        s.page='restored';break;
      case 'cancel':s.page='read';break;
      default:s.page=act;
    }
    draw();
    const region=$('[data-format="'+k+'"] .case49');
    const focus=s.page==='cover'?(prev==='save'||prev==='saved'?'save':'read'):
      act==='cancel'?(s.file===archive?'old':'recent'):null;
    const el=region.querySelector(focus?'[data-act="'+focus+'"]':'button');
    el.focus({preventScroll:true});
    $('#notice').textContent=titles[s.page]+(s.page==='error'?s.error[0]:'');
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const {view:target,start:src,act}=b.dataset;
    if(src){history.replaceState(null,'','#'+view+'-'+src);open();return}
    if(target){
      view=target;
      if(view==='random'){
        cover=pickCover();
        states.random.page='cover';
        start='cover';
      }
      history.replaceState(null,'','#'+view+'-'+start);
      draw();
      return;
    }
    if(act)move(b.closest('[data-format]').dataset.format,act);
  });
  document.addEventListener('keydown',e=>{
    const k=e.target.closest('[data-format]')?.dataset.format;
    if(e.key!=='Escape'||!k||e.repeat)return;
    const {page}=stateFor(k);
    if(page!=='cover')move(k,page==='compare'?'cancel':'cover');
  });
  window.addEventListener('resize',fit);
  window.addEventListener('hashchange',open);
  window.case96?.setup(draw);
  open();
})();
