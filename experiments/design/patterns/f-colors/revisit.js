// 第80回。手帳の日付と、記録の収穫日は別。甲乙で替えるのは挿絵に渡す週だけ。
'use strict';
const revisit80=(()=>{
  const query=new URLSearchParams(location.search);
  const visit=query.get('visit');
  if(rich||!['spring','archive'].includes(visit))return;
  const spring=visit==='spring',split=query.get('plan')==='B';
  const week=spring?13:45,harvestWeek=33;
  const now=spring?'2年目　4月 第1週　／　第13週':'87年目　12月 第1週　／　第45週';
  const year=spring?1:64;
  const book=spring?'種籾帳':'系譜';
  const title=spring?'山霞':'初香';
  const when=year+'年目　9月 第1週　／　第33週';
  const source=spring?'まだ採れる収穫':'検索結果　初香';
  const jump='<button data-shelf class="outline">'+icon('left')+book+'へ戻る</button>';
  const status=()=>state.saved?'種籾 '+state.saved+'単位を採取済み':'採取期限　2年目 第16週の終了まで';
  const clock=icon('calendar',16)+'現在　'+now;

  let expanded=false;
  function record(){
    const win=select('.window');
    win.setAttribute('aria-label',page===2?'採取確認':'収穫の記録');
    select('header strong').textContent=page===2?'採取確認':'収穫の記録';
    select('.date').textContent='現在　'+now;
    select('.bookmark>div').innerHTML='収穫　'+when+'<strong>'+title+
      (spring?'　／　第2世代':'　／　山霞　第9世代')+'</strong><p class="crop-note">'+summary.replace('、','、<br>')+'</p>';
    if(state.tab===3 && page===0){
      const note=select('.panel-note');
      if(note)note.innerHTML=icon('info')+'発現度はこの作での作用の強さ、伝達率は種籾に残る確率です。';
    }
    if(!spring){
      select('.identity h1').textContent=title;
      select('.generation').textContent='山霞　／　第9世代';
      select('.tag').textContent='管理番号　0064-09';
      select('.instrument').innerHTML=icon('grain',16)+' YAMAGASUMI　 /　 09　 /　 CROP<i></i>'+select('.ref-anchor').outerHTML;
      const stats=stage.querySelectorAll('.stat');
      stats[2].innerHTML='<dt>現在の在庫</dt><dd>種籾　<b>0</b> 単位</dd>';
      stats[3].innerHTML='<dt>採取期限</dt><dd>65年目 第16週で終了</dd>';
      select('.field').textContent='第一圃場　／　山霞';
    }
    // 表紙は光の違いを先取りするため両案とも計測面から入る。
    stage.querySelectorAll('button[data-cover]').forEach(b=>b.remove());
    const key=select('[data-only=crop]');
    if(key)key.innerHTML='<span>●</span>'+year+'年目の収穫';
    for(const el of stage.querySelectorAll('[aria-label*="今回の収穫"]')){
      el.setAttribute('aria-label',el.getAttribute('aria-label').replace('今回の収穫',year+'年目の収穫'));
    }
    const links=stage.querySelectorAll('.waypoint');
    if(page===2){
      links[0].remove();
    }else{
      links[0].removeAttribute('data-action');
      links[0].dataset.shelf='';
      links[0].innerHTML=icon(spring?'book':'branch')+'<span>'+book+'へ戻る<small>'+(state.saved?'採取した種籾':source)+'</small></span>'+icon('left',16);
    }
    links[1].querySelector('span').firstChild.data='収穫の記録';
    links[1].querySelector('small').textContent=year+'年目　第'+harvestWeek+'週';
    if(!spring){
      links[2].removeAttribute('data-action');
      links[2].disabled=true;
      links[2].innerHTML=icon('seed')+'<span>在庫なし<small>採取期限を経過</small></span>';
    }
    stage.querySelectorAll('.rail .memory').forEach(m=>m.remove());
    select('.rail').insertAdjacentHTML('beforeend','<div class="memory">'+icon('calendar')+
      '<p>収穫時<strong>'+year+'年目　第33週</strong></p></div><div class="memory">'+icon('book')+
      '<p>現在<strong>'+(spring?'2年目　第13週':'87年目　第45週')+'</strong></p></div>');
    if(page===2)return;
    const footer=select('footer'),picker=select('.panel-picker');
    const action=select('footer [data-action=quantity]');
    footer.innerHTML=jump+'<span class="foot80 push" role="status">'+
      (spring?status():'管理番号　0064-09　／　種籾の在庫なし')+'</span>';
    if(spring && action)footer.append(action);
    footer.append(picker);
  }

  // 元の作業を一画面に絞る。記録を閉じても、検索語と一覧の位置は保つ。
  function shelf(returned){
    const list=document.createElement('section');
    list.className='shelf80';
    list.innerHTML='<header class="row">'+icon('book')+'農業手帳　／　'+book+'<span class="push row">'+clock+'</span></header>'+
      '<div class="field80"><canvas width="1200" height="720" aria-hidden="true"></canvas><p>第一農場<br><strong>'+
      (spring?'春の田支度':'冬の手帳')+'</strong></p></div>'+
      '<div class="list80"><div class="row">'+icon(spring?'seed':'branch',24)+book+'</div><h1>'+
      (spring && state.saved?'採取した種籾':source)+'</h1><p>'+
      (spring?'第一圃場　／　1件':'名前　初香　／　全記録から 2件')+'</p>'+
      (spring?'':'<details><summary>初香　／　月白　<small>36年目　　0036-21</small></summary><p>月白　第21世代　／　種籾の在庫なし</p></details>')+
      '<button data-open80><span><b>'+title+(spring?'　／　第2世代':'　／　山霞')+'</b><small>'+
      (spring?'1年目　第33週　　'+status():'64年目　　0064-09　　種籾の在庫なし')+'</small></span><span class="push">収穫の記録へ</span>'+icon('right')+'</button></div>';
    valley74(list.querySelector('canvas'),passage74(week));
    select('.window').hidden=true;
    stage.append(list);
    const open=list.querySelector('button');
    const twin=list.querySelector('details');
    if(twin)twin.open=expanded;
    if(returned)open.focus({preventScroll:true});
    open.onclick=()=>{
      expanded=!!twin?.open;
      list.remove();
      select('.window').hidden=false;
      select('.tabs .selected')?.focus({preventScroll:true});
    };
  }

  function start(paint){
    document.title='収穫の記録 ｜ 稲星霜 080';
    document.body.dataset.visit=visit;
    document.querySelector('#lights').innerHTML='<div><small>稲星霜　／　色彩手帳　080</small><h1>'+book+'</h1></div>';
    const legend=document.querySelector('#legend78');
    legend.innerHTML='<span>操作見本　／　'+(spring?'採取結果は再読み込みで元に戻ります。':'この頁は系譜の検索結果と一作の記録の見本です。')+'</span>'+
      '<a href="revisit.html">四枚を並べる</a><button>最初から</button>';
    legend.querySelector('button').onclick=()=>location.reload();
    const original=render;
    render=()=>{original();record()};
    select('.tabs [data-action=tab0]').click();
    paint(String(week),String(split?harvestWeek:week));
    stage.addEventListener('click',e=>{
      if(e.target.closest('[data-shelf]'))shelf(true);
    });
    if(query.has('start'))shelf(false);
  }
  return {start};
})();
