'use strict';
const book65=(()=>{
  const {date,week,year,month,spring,last,available,ready,stock,remaining,fresh,sources}=year65;
  const {first,traits}=notebookSamples;
  const labels=traits.slice(0,6).map(t=>t.name);
  const readings=traits.slice(0,6).map(t=>first.readings[t.id]);
  const variety=varieties52[2];
  const parentFactors=first.primary.factors;
  // 採取後の一袋を試すための固定例。数量によらず同じ袋で、形状−だけが残らない。
  const inherited=year65.inherited(parentFactors);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const btn=(id,label,cls='',off=false)=>`<button type="button" data-go="${id}" class="${cls}" ${off?'disabled':''}>${label}</button>`;
  const next=(id,label,off)=>btn(id,label+'　'+icon('right',19),'next',off);
  const back=(label='戻る')=>btn('back',icon('left',18)+label,'bare');
  const tag=(en,jp)=>`<div class="heading"><div><small>${en}</small><h2>${jp}</h2></div></div>`;
  const item=(id,label,info='',symbol='book',off=false)=>btn(id,icon(symbol)+`<span>${label}<small>${info}</small></span>`+icon('right',16),'row',off);
  const side=(id,label,info,symbol)=>btn(id,icon(symbol)+`<span>${label}<small>${info}</small></span>`,'side');
  const scene=(i,cls='')=>`<i class="portrait ${cls}" style="--x:${i%3*50}%;--y:${i>2?100:0}%"></i>`;

  const units=n=>n+' 単位';
  const status=s=>s.taken?'採取済み　'+units(s.quantity):available(s)?'未採取　上限 4 単位':'未採取　期限経過';
  const art=rankStudy.specimen(0).art;
  const station=timeCovers.railway('<image href="../f-album/assets/16-bench.svg" x="52" y="74" width="128" height="64"/>');
  const cover=t=>harvestIllustration('D',false,t>36?'十月':'九月');
  function opening(s,u,canResume){
    if(u.page==='title')return `<section class="title">
      <p>朝になっても、<br>星は、またたいている。</p>
      <div class="logo">ライグロ<h1>稲星霜</h1><i>Legacy of the Grain</i></div>
      <img class="dew" src="../f-spring/assets/05-dew.svg" alt="">
      <div class="start">${btn('new','はじめから')}${btn('continue','つづきから','',!canResume)}${btn('about','この手帳について')}</div>
      <small>© Wingee Lab</small><small>第六十五回　／　山霞で一年、そして翌春へ。</small>
    </section>`;
    if(u.page==='intro')return `<section class="intro">
      <div><small>農 業 手 帳　／　三 冊 目</small><h1>最初の一粒</h1><p>春です。<br>あなたの田んぼに、まだ稲はありません。</p></div>
      <form id="new-farm"><small>一年目　春　　一月第一週</small><h2>表紙に、農場の名を。</h2>
      <label>農場名　<small>省略可・12文字まで</small><input name="farm" maxlength="12" autocomplete="off" placeholder="名もない農場" value="${esc(u.draft)}"></label>
      <div>${btn('title','タイトルへ','bare')}<button class="next">種籾を迎える　→</button></div></form></section>`;
    const colors=['#344a78','#28715f','#93633f','#236989','#15605e','#a34f29'];
    return `<section class="varieties"><div>${btn('intro','←　手帳に戻る','bare')}<h1>はじまりの品種</h1><span>品種を選ぶと、特徴が読めます。</span></div>
      <div class="slips">${varieties52.map((v,i)=>btn('variety:'+i,scene(i)+
      `<div><b><ruby>${v.name}<rt>${v.reading}</rt></ruby></b><p>${v.intro.replace('<br>','')}</p></div>`+
      scene(i,'bowl')+`<span>${['早生　3月作付','中生　4月作付','晩生　5月作付'][i>>1]}</span>`,'slip')
      .replace('<button','<button style="--slip:'+colors[i]+'"')).join('')}</div></section>`;
  }
  function shell(s,u,title,mid,foot,caption='第一圃場',description='',nav='',type=''){
    const late=s.t>=spring, growing=s.planted&&!s.harvest;
    const crop=type==='crop';
    const isParent=u.page==='parent';
    const mainTitle=crop?'山霞':growing?'山霞　／　自殖':s.second?'今年の一作':'第一圃場';
    const cultivar=crop?(isParent?'導入種籾　／　第1世代':'第2世代　／　自殖'):s.second?'山霞　／　自殖':'畑　／　'+year(s.t)+'年目';
    const motif=crop?(isParent?figure(1,false):art):`<div class="paddy">${growing||s.second?`<img src="../f-${ready(s)?'album/assets/15-ripe':growing&&s.t>18?'album/assets/14-leaves':'spring/assets/13-shoot'}.svg" alt="">`:''}</div>`;
    const stocked=u.page==='ledger'&&stock(s)>0;
    const ring=crop&&!isParent&&(s.taken||u.page==='pick');
    const history=s.harvest?side('history','収穫履歴','1年目　山霞','fold'):'';
    const navBody=nav||[
      side('field','第一圃場',s.second?'作付済み':ready(s)?'山霞　収穫期':growing?'山霞　生育中':s.harvest&&!late?'収穫済み':'作付前','grain'),
      side('ledger','種籾帳','手元　'+units(stock(s)),'book'),history,
      s.planted?side('log','配合台帳',s.second?'二作の記録':'一作の記録','branch'):'',
      !s.second&&s.t<=last?side('train','時を進める',s.target?'予定まで '+(s.target-s.t)+' 週':'田園線','calendar'):''
    ].join('');
    return `<header>${btn('home',icon('book')+esc(s.farm),'bare')}<em>／</em>${title}
      <span class="push"></span>${year(s.t)}年目　${month(s.t)}<em>／</em>第${week(s.t)}週${btn('pause',icon('fold')+'中断','bare')}</header>
      <div class="spread">
      ${stocked?seedPage70.page({title:'山霞',caption:'第一圃場　／　種籾帳',note:'手元　'+units(stock(s)),
        foot:sources(s).length>1?'採取と再導入　／　二つの袋':sourceName(sources(s)[0])}):`<aside class="left ${crop?'crop':''}">${motif}
        <div class="identity"><small>${cultivar}</small><h2>${mainTitle}</h2>
        <p>${description||(crop?first.note:'この一枚の田で、今年も。')}</p></div>
        ${ring?`<div class="mark ${s.taken?'red':''}"><svg viewBox="-48 -48 96 96">${seed(.25)}</svg><small>${s.taken?'採取済み':'採取する一粒'}</small></div>`:''}
      </aside>`}
      <section class="panel">${mid}</section>
      <aside class="rail"><h3>${icon('pencil',17)}${caption}</h3>${navBody}
        <div class="railfoot">${crop?'収穫日<br>'+date(s.harvest)+'<br><br>':'前の作付<br>'+(s.second?date(s.t):s.planted?'1年目 第13週':'記録なし')+'<br><br>'}
        ${s.harvest?'採取・使用期限<br>2年目 第16週末':'山霞の作期<br>第13〜16週'}</div></aside>
      </div><footer>${foot}</footer>`;
  }
  const sourceName=id=>({first:'導入種籾',child:'収穫から残した山霞',fresh:'迎え直した山霞'})[id];
  const fromSeed=(s,id)=>id==='child'?date(s.taken)+' 採取　／　第2世代':'導入'+(id==='fresh'?' 02':' 01')+'　／　第1世代';
  const note=s=>s.second?'今日から、ここで育つ。':s.t>last?'今年の作期が過ぎました。':s.t>=spring?'水を張った田に、また春が来た。':s.harvest?'今年の刈り跡を、来年まで。':ready(s)?'稲穂が重たくなりました。':s.planted?'山の端まで、風が通ります。':s.t===13?'この一粒にも、春が来た。':'この一粒の春は、少し先。';
  function field(s,u){
    const end=s.second||s.t>last;
    const headline=end?(s.second?'二度目の春':'作期を終えて'):s.t>=spring?'今年、何を植えよう。':s.harvest?'刈り入れのあと':ready(s)?'山霞の収穫期':s.planted?'今年の一作':'はじめての作付';
    const id=s.second||(s.t>=spring?u.source:'first');
    const candidates=sources(s),selected=candidates.includes(id);
    let detail='',foot='',sub='';
    if(end){
      detail=`<p class="closing">${s.second?fromSeed(s,id)+'の山霞を植えました。':'今年は山霞を植えずに、春を見送りました。'}</p>`+
        item('history','最初の秋を開く',date(s.harvest)+'　収量 35　／　'+status(s),'fold');
      foot=btn('title','タイトルへ','bare')+'<span class="push">第65回の通し見本はここまで。</span>'+btn('new','もう一度、春から');
    }else if(!s.planted||s.t>=spring){
      detail=candidates.map(k=>btn('source:'+k,`<span>${sourceName(k)}<small>${fromSeed(s,k)}</small></span><b>${units(k==='child'?remaining(s):1)}</b>`,'source '+(id===k?'chosen':''))).join('');
      if(!candidates.length)detail='<p>作付候補はありません。</p>';
      if(s.t===spring)detail+=item('log','去年の今週','第一圃場に山霞を植えました。','branch');
      if(s.t>=spring&&!s.imported)detail+=item('shop','米屋へ','山霞をもう一度迎える','grain');
      if(s.t<13)foot=next('spring','第13週まで進める');
      else foot=(s.t>=spring?btn('train','時を進める'):'')+next('sow','作付を確認する',!selected);
    }else if(!s.harvest){
      sub='作付　1年目 第13週';
      detail=`<div class="weekline"><small>収穫できる週　／　第33〜38週</small><div>${series(6,i=>`<b class="${s.t===i+33?'now':s.t>i+33?'past':''}">${i+33}</b>`)}</div></div>`;
      if(s.choice==='wait')detail+='<p>第38週までは畑で収穫できます。第38週末を過ぎると、自動で収穫します。</p>';
      if(s.choice==='last')detail+='<p>第38週末に収穫する予定です。今週の収穫にも変更できます。</p>';
      if(ready(s))foot=btn('reap','今週収穫する');
      foot+=next('train','時を進める');
    }else{
      detail=item('harvest','山霞　／　第2世代',date(s.harvest)+'　収量 35　／　'+status(s),'fold');
      foot=next('train','時を進める');
    }
    const empty=s.t>=spring&&!s.second&&!candidates.length;
    const seedSlot=empty?'<i class="vacant"></i>作付なし<small>種籾　0 単位</small>':
      scene(2)+'山霞<small>'+(sub||'中生　／　第13〜16週')+'</small>';
    const illustration=`<div class="plot"><div><svg viewBox="0 0 170 105">${series(5,i=>`<path d="M${5+i*20} ${51-i*12}l80 48 M${5+i*20} ${51+i*12}l80 -48"/>`)}</svg>第一圃場</div>
      <i></i><div>${seedSlot}</div></div>`;
    return shell(s,u,'第一圃場',tag('FIELD　01　／　'+(s.second?'PLANTED':s.harvest?'SPRING & AUTUMN':'YAMAGASUMI'),headline)+illustration+detail,
      `<span>${icon('grain')} 手元の種籾　${units(stock(s))}</span><span class="push"></span>`+foot,'畑の手帳',note(s));
  }
  function train(s,u){
    // 初作の固定見本は第13週に植えるまで暦が止まる。翌春にはこの制約を持ち込まない。
    if(!s.planted&&s.t===13){
      return shell(s,u,'時を進める',tag('TIME　／　48 WEEKS','時を進める')+
        '<svg class="station" viewBox="0 0 564 150" aria-label="田園線、山霞駅">'+station+'</svg>'+
        '<p class="closing">山霞を植えると、時を進められます。</p>',
        back()+'<span class="push"></span>'+next('sow','作付を確認する'),'暦と記録',note(s));
    }
    const destinations=s.t<13?[[13,'第13週へ']]:s.t<spring?[[spring,'翌春へ'],[s.t+1,'1週間'],[s.t+4,'1か月'],[s.t+12,'1季節']]:[[s.t+1,'1週間'],[last,'第16週へ'],[last+1,'作期のあとへ']];
    if(s.t<33&&s.planted)destinations.push([33,'収穫期まで']);
    if(ready(s))destinations.push([39,'最終週を終える']);
    const unique=new Map(destinations.filter(([t])=>t>s.t&&t<=(s.t<spring?spring:last+1)));
    if(s.target)unique.set(s.target,'予定を再開');
    const target=unique.has(u.to)?u.to:unique.keys().next().value;
    const stop=year65.advance(s,target,true).t;
    const reason=stop===33?'収穫するか決める':stop===39&&!s.harvest?'自動収穫':stop===last?'作期の最終週':stop===spring?'翌春の作付':'到着';
    const journey=`<svg class="station" viewBox="0 0 564 150" aria-label="田園線、山霞駅">${station}</svg>
      <div class="ticket"><b>田 園 線　 ／　 ${s.target===target?'第'+week(s.origin)+'週発の続き':'山霞発'}</b><strong>＋ ${target-s.t} 週</strong>
        <div class="railway"><span>いま<b>${date(s.t)}</b></span>
        <span>${reason}<b>${date(stop)}</b></span><span>行き先<b>${date(target)}</b></span></div></div>`;
    const options=[...unique].map(([t,v])=>btn('to:'+t,v,t===target?'chosen':'')).join('');
    return shell(s,u,'時を進める',tag('TIME　／　48 WEEKS','時を進める')+journey+'<div class="choices">'+options+'</div>'+
      '<p class="hint">'+(stop<target?'途中で止まります。到着の予定は切符に残ります。':s.t===last?'この週を終えると、山霞の作期が終わります。':'到着予定　'+date(target)+'　／　'+month(target))+'</p>',
      back()+(s.target?btn('cancelPlan','予定を取り消す','bare'):'')+'<span class="push"></span>'+btn('normal','通常',s.instant?'':'chosen')+btn('instant','瞬時',s.instant?'chosen':'')+next('travel:'+target,'時を進める'),'暦と記録',note(s));
  }
  function stats(s){
    return `<div class="stats"><span>収量<b>35</b></span><span>収穫物の星<b>★☆☆☆☆</b></span><span>${s.taken?'採取済み':'採取上限'}<b>${units(s.quantity||4)}</b></span><span>収穫した週<b>${date(s.harvest)}</b></span></div>`;
  }
  function plot(u){
    const baseline=(r,i)=>u.compare?first.primary.values[traits[i].id]:r.base;
    const angle=i=>i*Math.PI/3-Math.PI/2;
    const point=(i,v)=>[160+Math.cos(angle(i))*v,153+Math.sin(angle(i))*v];
    const polygon=f=>readings.map((r,i)=>point(i,f(r,i))).join(' ');
    const radar=`<svg class="radar" viewBox="0 0 320 310">
      ${series(5,j=>`<polygon points="${polygon(()=>22*(j+1))}"/>`)}
      ${labels.map((v,i)=>`<path d="M160 153L${point(i,110)}"/><text x="${point(i,134)[0]}" y="${point(i,134)[1]+6}" text-anchor="middle">${v}</text>`).join('')}
      <polygon class="base" points="${polygon((r,i)=>baseline(r,i)*1.1)}"/>
      <polygon class="real" points="${polygon(r=>r.score*1.1)}"/>
      ${readings.map((r,i)=>`<circle cx="${point(i,r.score*1.1)[0]}" cy="${point(i,r.score*1.1)[1]}" r="4"/>`).join('')}</svg>`;
    const list=readings.map((row,i)=>{
      const base=baseline(row,i),score=row.score;
      return `<div class="number"><span>${labels[i]}</span>
      ${u.chart==='dots'?`<div class="dots"><i style="left:${base}%"></i><b style="left:${score}%"></b></div>`:''}
      <span>${base.toFixed(1)}</span><b>${score.toFixed(1)}</b><span>${delta(score,base)}</span></div>`;
    }).join('');
    return `<div class="plotbar"><span>食味　／　○ ${u.compare?'導入時の親':'品種標準'}　● 収穫</span>${btn('chart','表示切替　'+(u.chart==='dots'?'六角形':'横軸'))}</div>
      <div class="results ${u.chart==='dots'?'dots':''}">${u.chart==='dots'?'':radar}<section><div class="number"><span>項目</span>${u.chart==='dots'?'<span>0　　　 50　　　100</span>':''}<span>基準</span><span>収穫</span><span>差</span></div>${list}</section></div>`;
  }
  function factors(after=false){
    return `<div class="factors"><div><small>公開因子</small><small>発現度</small><small>伝達率</small><small>${after?'継承結果':'由来'}</small></div>
      ${parentFactors.map((f,i)=>`<div><b>${variety.factors[i][0]}</b><span>${f.expression}%</span><span>${f.transmission}%</span><span>${after?(inherited.includes(f)?'継承':'継承せず'):f.origin}</span></div>`).join('')}</div>`;
  }
  function rice(s,u){
    let mid='',foot='',description='';
    const page=u.page;
    const pick=available(s)?next('pick','採る単位数を選ぶ'):s.taken?next('result','継承結果'):btn('none','採取期限を経過','',true);
    const tabs='<div class="choices">'+[['harvest','表紙'],['measure','食味'],['factors','保有因子']].map(([id,label])=>btn(id,label,id===page?'chosen':'')).join('')+'</div>';
    const title={harvest:'収穫結果',parent:'親の記録',measure:'選抜・比較',factors:'保有因子',pick:'種籾採取',result:'継承結果'}[page];
    const rail=side('parent','親の記録','導入時の山霞','branch')+side('measure','選抜・比較','品種標準と食味','compare')+
      side('memo','心控に記す',s.memo?'記入済み':'この一作にひと言','pencil')+
      side('field','第一圃場','畑に戻る','grain')+(!s.second&&s.t<=last?side('train','時を進める','田園線','calendar'):'');
    if(page==='parent'){
      description='いつもの食卓に、いつもの一膳。';
      mid=tag('ORIGIN　／　01','春に迎えた山霞')+'<p>第1世代　／　1年目 第1週　導入 01</p>'+
        '<div class="pair">基幹親と提供親は同じ一粒。<br>第13週に第一圃場で自殖しました。</div>'+factors()+
        '<p>甘み 75.0　旨み 75.0　香り 65.0　粘り 75.0</p><button type="button" class="corner" data-go="back" aria-label="開いていた頁へ戻る"></button>';
      foot=back('開いていた頁へ')+'<span class="push"></span>'+next('compare','この親と比べる');
    }else if(page==='pick'){
      mid=tag('SEED　／　SELECTION','種籾をいくつ採りますか')+stats(s)+
        `<div class="counter">${btn('minus','−','',u.q===1)}<strong>${u.q}</strong> 単位 ${btn('plus','＋','',u.q===4)}${btn('max','最大','',u.q===4)}</div>
        <div class="pair">採取は一作につき一度です。<br>${u.q<4?'残り '+(4-u.q)+' 単位は、あとから採れません。':'採れるだけすべて残します。'}<br>使用期限　2年目 第16週末まで</div>
        <p class="hint">同じ袋の種籾は、いくつ採っても同じ因子を持ちます。</p>`;
      foot=btn('back','もう少し考える<small>未採取で戻る</small>')+'<span class="push"></span>'+btn('collect',u.q+'単位を採取する<small>'+(4-u.q)+'単位を見送る</small>','next')+'<span class="origin">山霞　／　第2世代</span>';
    }else if(page==='result'){
      mid=tag('SEED　／　INHERITANCE','山霞　採取の記録')+
        `<p>${date(s.taken)}　${units(s.quantity)}　／　第2世代</p><div class="pair">一袋に残った因子　${inherited.length} 個　<img class="section" src="../f-album/assets/23-section.svg" alt=""></div>`+factors(true)+
        '<p class="hint">採取した種籾は、同じ因子を持ちます。　使用期限　2年目 第16週末</p>';
      foot=btn('harvest','収穫結果へ')+'<span class="push"></span>'+next('ledger','種籾帳を開く');
    }else{
      mid='<div class="tagline"><h2>山霞</h2> 第2世代　／　自殖 <span class="push">'+status(s)+'</span></div>'+stats(s)+tabs;
      if(page==='harvest')mid+=`<div class="autumn">${cover(s.harvest)}<img src="../f-album/assets/19-sheaf.svg" alt=""></div>`;
      if(page==='measure')mid+=plot(u)+btn('baseline',u.compare?'品種標準に戻す':'導入時の親と比べる','subtle')+'<small>　前年の収穫はまだありません。</small>';
      if(page==='factors')mid+=factors()+'<p class="hint">この一作が持っている因子です。種籾に残る因子は採取のときに決まります。</p>';
      foot=btn('field','畑に戻る','bare')+btn('favorite',s.favorite?'★ 御贔屓':'☆ 御贔屓に','bare')+
        '<span class="push"></span>'+btn('history','収穫履歴')+pick;
    }
    return shell(s,u,title,mid,foot,'この一作',description,rail,'crop');
  }
  function records(s,u){
    const ledger=u.page==='ledger', log=u.page==='log';
    const title=ledger?'種籾帳':log?'配合台帳':'収穫履歴';
    const history=item('harvest',(s.favorite?'★ ':'')+'山霞　／　第2世代',date(s.harvest)+'　収量 35　／　'+status(s),'fold');
    let mid=tag('RECORDS　／　'+(ledger?'SEEDS':log?'CROSSES':'HARVEST'),title);
    if(ledger){
      mid+='<h3>手元の種籾　 '+units(stock(s))+'</h3>';
      if(!stock(s))mid+='<p>手元の種籾はありません。</p>';
      for(const id of sources(s)){
        mid+=item(id==='child'?'result':'standard','山霞　'+units(id==='child'?remaining(s):1),fromSeed(s,id),'seed');
      }
      if(available(s))mid+='<h3>まだ採れる収穫　1件</h3>'+history+'<small>採取期限　2年目 第16週末</small>';
      if(s.t>=spring&&s.t<=last&&!s.imported&&!s.second)mid+=item('shop','米屋へ','山霞をもう一度迎える','grain');
    }else if(log){
      if(s.second)mid+=item('field','2年目　山霞〈自殖〉',fromSeed(s,s.second)+' → 第'+week(s.t)+'週に作付','branch');
      mid+=item(s.harvest?'harvest':'field','1年目　山霞〈自殖〉','第13週 作付　／　'+(s.harvest?'第'+s.harvest+'週 収穫':'生育中'),'branch');
    }else{
      mid+='<p>第一圃場　／　1 件</p>'+history;
      if(s.taken)mid+=item('result','採取の記録',date(s.taken)+'　'+units(s.quantity),'seed');
      if(s.memo)mid+='<div class="pair">心控　'+esc(s.memo)+'</div>';
    }
    return shell(s,u,title,mid,back()+'<span class="push"></span>'+next('field','第一圃場へ'),'記録を辿る',note(s));
  }
  function modal(s,u,kind,canResume,local){
    const cancel=btn('close','戻る');
    const [key,n]=kind.split(':');
    if(key==='variety'||key==='standard'){
      const i=key==='standard'?2:Number(n),v=varieties52[i];
      return [v.name+'　'+v.reading,scene(i)+'<p>'+v.intro+'</p><p>'+v.note+'</p><div class="mini">'+labels.map((label,j)=>'<span>'+label+'<b>'+v.taste[j]+'</b></span>').join('')+'</div><small>品種標準　／　'+['早生','中生','晩生'][i>>1]+'</small>',
        cancel+(key==='standard'?'':i===2?next('welcome',canResume?'三冊目を置き換えて迎える':'一粒を迎える'):'<small>第65回の作付は山霞で試せます。</small>')];
    }
    switch(key){
      case 'new':return ['農業手帳を選ぶ',`<div class="books"><p>一冊目　我稲庵 <small>125年目　見本</small></p><p>二冊目　我稲庵 <small>2年目　見本</small></p>
        ${item('start','三冊目　'+(canResume?esc(s.farm):'空き枠'),canResume?'新しく書き直す':'最初の頁を開く','pencil')}</div>`,cancel];
      case 'replace':return ['三冊目を新しくしますか','山霞を迎えると、三冊目の今の記録が置き換わります。',cancel+next('intro','新しい手帳へ')];
      case 'about':return ['山霞で一年、そして翌春へ。','第65回　／　Mac版の通し見本<br>はじまりの六品種を眺め、山霞を一粒迎えられます。数値と継承結果は固定例です。<br><br>'+local,cancel];
      case 'pause':return ['手帳に栞を挟む',date(s.t)+'　／　'+esc(s.farm)+'<p>'+local+'</p>',cancel+next('title','タイトルへ')];
      case 'sow':return ['第一圃場に山霞を植えますか',sourceName(u.source)+'　／　自殖　1 単位を使用<p>手元の種籾　'+stock(s)+' → '+(stock(s)-1)+' 単位</p>この年に植えられるのは一度だけです。',cancel+next('plant','山霞を植える')];
      case 'fork':return ['山霞を収穫できます',date(s.t)+'　／　収穫期は第33〜38週。<p>今週を含め、あと6週あります。</p>',btn('wait','もう少し待つ')+btn('last','最終週まで待つ')+btn('reap','今週収穫する')];
      case 'due':return ['この週を終えますか',(available(s)?'昨年の山霞は、今週末を過ぎると採取できません。<br>':'')+(stock(s)?'手元の山霞 '+units(stock(s))+' は今週末が使用期限です。<br>':'')+'収穫の記録は残ります。',cancel+(available(s)?btn('harvest','収穫結果へ戻る'):btn('field','畑へ戻る'))+btn('expire','このまま時を進める')];
      case 'shop':return ['もう一度、山霞を迎える',scene(2)+'<p>導入 02　／　第1世代　1単位</p>最初の山霞と、その収穫記録は手帳に残ります。',cancel+next('buy','新たに山霞を迎える')];
      case 'memo':return ['心控　／　1年目の山霞','<label>この一作に残すひと言<input id="memo" maxlength="64" value="'+esc(s.memo)+'"></label>',cancel+next('write','記す')];
    }
  }
  function draw(s,u,canResume){
    switch(u.page){
      case 'title':case 'intro':case 'varieties':return opening(s,u,canResume);
      case 'field':return field(s,u);
      case 'train':return train(s,u);
      case 'history':case 'log':case 'ledger':return records(s,u);
      default:return rice(s,u);
    }
  }
  return {draw,modal,btn};
})();
