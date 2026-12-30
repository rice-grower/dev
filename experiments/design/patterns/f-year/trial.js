'use strict';
(()=>{
  const Y=year65, B=book65;
  const $=q=>document.querySelector(q);
  const book=$('#book'), dialog=$('dialog');
  const key='rice-grower.trial65.v1';
  const blank=(page='field')=>({page,trail:[],draft:'',q:1,source:'first',compare:false,chart:'radar',to:0});
  let s=Y.first('名もない農場'),u=blank('title'),bookmark=null,busy=false,memory=false;
  let active='',timer;
  function notice(message){
    clearTimeout(timer);
    $('#notice').textContent=message;
    timer=setTimeout(()=>$('#notice').textContent='',4000);
  }
  function fit(){
    const scale=Math.min(innerWidth/1200,innerHeight/800);
    document.documentElement.style.setProperty('--zoom',scale);
  }
  fit();
  window.addEventListener('resize',fit);
  try{
    const data=localStorage.getItem(key);
    if(data){
      const saved=JSON.parse(data);
      if(saved?.s?.t>=1&&saved.s.t<=65&&typeof saved.s.farm==='string'&&Array.isArray(saved.u?.trail)){
        bookmark=saved;
        s=saved.s;
      }
    }
  }catch{memory=true}
  const trialNote=()=>memory?'この環境では開いている間だけ記録します。再読み込みで消えます。':
    'このブラウザの三冊目に自動記録します。同じ場所から開いて［つづきから］で再開できます。';
  const beforeStart=()=>['title','intro','varieties'].includes(u.page);
  function persist(){
    if(beforeStart())return;
    const snapshot=JSON.stringify({s,u});
    bookmark=JSON.parse(snapshot);
    if(!memory)try{localStorage.setItem(key,snapshot)}
    catch{memory=true;notice(trialNote())}
  }
  function show(kind){
    active=kind;
    const [title,body,foot]=B.modal(s,u,kind,!!bookmark,trialNote());
    dialog.innerHTML='<small>稲星霜　／　農業手帳</small><h2 id="question">'+title+'</h2><div>'+body+'</div><div class="actions">'+foot+'</div>';
    if(!dialog.open)dialog.showModal();
    if(kind==='memo')$('#memo').focus();
  }
  dialog.addEventListener('cancel',e=>{
    if(active==='fork'){e.preventDefault();action('wait')}
  });
  function redraw(focus){
    clearTimeout(timer);
    $('#notice').textContent='';
    if(!beforeStart()&&!Y.sources(s).includes(u.source))u.source=Y.sources(s)[0]||'';
    book.innerHTML=B.draw(s,u,!!bookmark);
    book.dataset.page=u.page;
    persist();
    const target=focus&&Array.from(book.querySelectorAll('button:enabled')).find(el=>el.dataset.go===focus);
    (target||book).focus({preventScroll:true});
    if(u.page==='field'&&Y.ready(s)&&!s.choice)show('fork');
  }
  function go(page,reset=false){
    if(reset)u.trail=[];
    else if(page!==u.page){
      const prev=u.trail.findIndex(entry=>entry.page===page);
      if(prev>=0)u.trail.length=prev;
      else u.trail.push({page:u.page,focus:active});
    }
    u.page=page;
    if(page==='train')u.to=s.target;
    if(page==='pick')u.q=1;
    redraw();
  }
  function back(){
    const prev=u.trail.pop();
    u.page=prev?.page||'field';
    redraw(prev?.focus);
  }
  function travel(target,confirmed=false){
    if(Y.due(s)&&!confirmed)return show('due');
    const dest=Y.advance(s,target,confirmed);
    if(dest===s)return;
    const automatic=!s.harvest&&dest.harvest;
    const finish=()=>{
      busy=false;
      book.inert=false;
      s=dest;
      if(automatic){go('harvest',true);notice('第38週末に自動で収穫しました。')}
      else go('field',true);
    };
    if(s.instant||matchMedia('(prefers-reduced-motion: reduce)').matches)return finish();
    busy=true;
    book.inert=true;
    const motion=document.createElement('div');
    motion.className='travel';
    motion.innerHTML='<span>田 園 線　　山 霞 発</span><b></b><progress></progress>';
    const line=motion.querySelector('b'),progress=motion.querySelector('progress');
    book.append(motion);
    const start=performance.now(), duration=Math.min(3000,450+85*(dest.t-s.t));
    function tick(now){
      const ratio=Math.min(1,(now-start)/duration);
      progress.value=ratio;
      line.textContent=Y.date(Math.floor(s.t+(dest.t-s.t)*ratio));
      if(ratio<1)requestAnimationFrame(tick);
      else finish();
    }
    requestAnimationFrame(tick);
  }
  function action(id){
    if(busy)return;
    const [cmd,arg]=id.split(':');
    const wasDialog=dialog.open;
    if(wasDialog)dialog.close();
    active=id;
    switch(cmd){
      case 'close':return;
      case 'about':case 'new':case 'pause':case 'sow':case 'shop':case 'variety':case 'standard':case 'memo':return show(id);
      case 'home':return show('pause');
      case 'title':u=blank('title');return redraw();
      case 'continue':
        if(!bookmark)return;
        ({s,u}=JSON.parse(JSON.stringify(bookmark)));
        return redraw();
      case 'start':
        if(bookmark)return show('replace');
        return go('intro');
      case 'intro':return go('intro');
      case 'welcome':
        s=Y.first(u.draft||'名もない農場');
        u=blank();redraw();if(memory)notice(trialNote());return;
      case 'back':return back();
      case 'field':return go('field',true);
      case 'spring':s=Y.advance(s,13);return go('field',true);
      case 'source':u.source=arg;break;
      case 'plant':
        if(!wasDialog)return;
        s=Y.plant(s,u.source);
        go('field',true);return notice('山霞を植えました。種籾を1単位使いました。');
      case 'cancelPlan':s=Y.cancelPlan(s);u.to=0;break;
      case 'to':u.to=Number(arg);break;
      case 'normal':case 'instant':s.instant=cmd==='instant';break;
      case 'travel':return travel(Number(arg));
      case 'wait':case 'last':
        s=Y.decide(s,cmd);redraw();
        return notice(cmd==='last'?'第38週末を越すとき、自動で収穫します。':'収穫を保留しました。今週のままです。');
      case 'reap':s=Y.reap(s);return go('harvest',true);
      case 'expire':return travel(65,true);
      case 'compare':u.compare=true;return go('measure');
      case 'baseline':u.compare=!u.compare;break;
      case 'chart':u.chart=u.chart==='dots'?'radar':'dots';break;
      case 'favorite':s.favorite=!s.favorite;break;
      case 'write':s.memo=$('#memo').value.trim();redraw('memo');return notice('心控を更新しました。');
      case 'plus':case 'minus':case 'max':
        u.q=cmd==='max'?4:Math.min(4,Math.max(1,u.q+(cmd==='plus'?1:-1)));break;
      case 'collect':
        if(u.page!=='pick'||!Y.available(s))return;
        s=Y.collect(s,u.q);
        go('result',true);return notice('山霞を'+s.quantity+'単位、種籾帳に残しました。'+(memory?'この頁を開いている間だけ有効です。':''));
      case 'buy':
        s=Y.welcomeAgain(s);u.source='fresh';return go('field',true);
      case 'train':case 'ledger':case 'history':case 'log':case 'harvest':case 'measure':
      case 'parent':case 'factors':case 'pick':case 'result':return go(cmd);
      default:return;
    }
    redraw(id);
  }
  document.addEventListener('click',event=>{
    const target=event.target.closest('[data-go]');
    if(target&&!target.disabled)action(target.dataset.go);
  });
  book.addEventListener('submit',event=>{
    event.preventDefault();u.draft=event.target.elements.farm.value.trim();go('varieties');
  });
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||document.querySelector('dialog[open]')||busy||event.repeat)return;
    if(u.trail.length)back();
    else if(!beforeStart()&&u.page!=='field')go('field',true);
    else if(u.page==='field')show('pause');
  });
  redraw();
})();
