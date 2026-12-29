const $ = id=>document.getElementById(id);
const svg = (id,html)=>$(id).insertAdjacentHTML('beforeend',html);
let current;
const green='#267363', brown='#b07330';
const xs=[112,344,576,808,1040];
const stations = {};
function station(id,x,y,color,sub){
  const s=stops[id],b=document.createElement('button');
  b.style.cssText='left:'+x/11.6+'%;top:'+y/7.84+'%;--color:'+color;
  b.className='station'+(sub?'':' branch');
  b.innerHTML='<b>'+s.title+'</b><em></em>'+(sub?'<small>'+sub+'</small>':'');
  b.onclick=()=>openAt(id);
  $('stations').append(b);
  stations[id]=b;
}
function rail(d,color,dashed,arrow){
  svg('lines','<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="5" '+(dashed?'stroke-dasharray="10 8"':'')+'/>'
    +'<path d="M-10-8 8 0-10 8Z" stroke="'+color+'" stroke-width="2" fill="'+color+'" transform="translate('+arrow[0]+' '+arrow[1]+') rotate('+arrow[2]+')"/>');
}
const captions=['八つの朝','三冊の手帳','農場をひらく','山霞を迎える','手元に1単位','仮選択は消費なし','第13週に自殖','田園線の切符','第33週に停車','山霞・収量35','最大4単位／保留','残った因子を読む','一袋を選ぶ','翌年の田へ'];
const xy=[...xs.slice(0,4).map(x=>[x,76]),...xs.slice().reverse().map(x=>[x,200]),...xs.map(x=>[x,388])];
const circular={
  six:['M808 76H1000Q1040 76 1040 116V200',[1040,133,90]],
  ripe:['M112 200V388',[112,293,90]],
  spring:['M1040 388V200',[1040,293,-90]]
};
main.forEach((id,i)=>{
  const next=main[i+1]||'field';
  const [x,y]=xy[i], [nx]=xy[i+1]||xy[4];
  const color=i<4?brown:green;
  const [d,arrow]=circular[id]||['M'+x+' '+y+'H'+nx,[(x+nx)/2,y,nx>x?0:180]];
  rail(d,color,!stops[id].exits.some(([k])=>k==='+'+next),arrow);
  station(id,x,y,color,captions[i]);
});
svg('lines','<text x="970" y="56" text-anchor="middle" font-size="17" letter-spacing="3" fill="'+brown+'">最初の春</text>');
for(let i=0;i<44;i++){
  const x=222+17*i;
  if(i%9>4)continue;
  svg('trees','<use href="#cedar" transform="translate('+x+' 310) scale('+(0.45+(i*17%13)*0.05)+')"/>');
}
branches.forEach(([label,keys,c],row)=>{
  const y=524+row*72,ids=keys.split(' ');
  svg('lines','<rect x="36" y="'+(y-12)+'" width="158" height="40" rx="3" fill="'+c+'"/><text x="115" y="'+(y+15)+'" text-anchor="middle" fill="#fffdf5" font-size="19" font-weight="600" letter-spacing="2">'+label+'</text>');
  const start=270,end=1068;
  svg('lines','<path d="M194 '+y+'H'+end+'" stroke="'+c+'" opacity=".53" stroke-width="2"/>');
  ids.forEach((id,i)=>station(id,start+(end-start)*i/(ids.length-1),y,c));
});
const related={effect:'list',result:'list',held:'list',compare:'pick',grow:'plant',expired:'history',cancelled:'waiting',abandoned:'paired',last:'choice',kept:'choice'};
for(const button of document.querySelectorAll('.detours button')){
  stations[button.id]=button;
  button.onclick=()=>openAt(button.id);
}
const statusLabel = path=>path.startsWith('+')?'見本内':path.startsWith('*')?'採用':'統合案';
// 元の絵が別の米や別の状態を示す地点は、地図用の札に置き換える。
const tickets={
  calendar:['山霞　収穫の翌年','第13週','手元 0単位　／　作付候補なし'],
  empty:['手元の種籾　0単位','まだ採れる収穫　1件','昨年の山霞　最大4単位　第16週末まで'],
  history:['1年目　第33週　自殖','山霞　収量35','第2世代　／　未採取'],
  expired:['2年目　第17週','山霞　未採取','採取期限経過　／　記録のみ'],
  waiting:['配合待機　期限なし','待機を取り消す？','使用済み 1単位　／　作付待ちは残る'],
  cancelled:['同じ週　返却なし','配合待機　空き','作付待ち　1件'],
  paired:['成立済み　作付期限あり','配合を放棄する？','使用済み 計2単位　／　片親は残る'],
  abandoned:['同じ週　返却なし','作付待ち　空き','配合待機　1件'],
  choice:['第13週　もう一つの作付候補','空色　残り1単位','仮選択　／　まだ田は空いている']
};
const firstCrop={
  field:['1年目　第一圃場','山霞　1単位','導入種籾　／　第1世代'],
  pick:['第13週　仮選択','山霞　自殖','手元 1単位　／　田は空いている'],
  plant:['第13週　作付確定','山霞　自殖','手元 0単位　／　今年の一面を使用'],
  collect:['第33週　収量35','山霞　最大4単位','採る数は自分で決める。保留もできる。'],
  seed:['採取の保存に成功した場合','山霞　第2世代','継承した因子をここで初めて読む'],
  ledger:['種籾帳　山霞','採取した分だけ','保存期限は収穫した週から数える']
};
const extra={
  held:['因子の往復を試す','lineage/trail.html#strip-start-1-D'],
  line:['同じ一粒へ戻る','lineage/trail.html#strip-start-1-D'],
  pick:['五候補を比べる','paddy/index.html?start=five#A'],
  ledger:['米屋まで往復する','visit/index.html#ledger'],
  harvest:['初霜を読む','harvest/covers.html#D-rich'],
  parents:['選び方へ','parents/index.html#D-manual'],
  spring:['予定の再開','time/index.html#D-resume'],
  title:['八景から始める','title/index.html']
};
const index=$('index');
index.add(new Option('全画面から探す',''));
for(const [key,s] of Object.entries(stops).sort((a,b)=>a[1].area-b[1].area)){
  index.add(new Option(String(s.area).padStart(2,'0')+'　'+s.title,key));
}
const nav=document.querySelector('nav');
walks.forEach(([label],i)=>{
  const b=document.createElement('button');
  b.textContent=label;b.onclick=()=>openAt(i+'-0');nav.append(b);
});
$('all').onclick=()=>openAt('harvest');
index.onchange=()=>{if(index.value)openAt(index.value)};
$('undo').onclick=()=>history.back();
$('return').onclick=e=>{
  e.preventDefault();
  stations[related[current]||current].focus();
  document.querySelector('.atlas').scrollIntoView();
};
function openAt(key){
  if(location.hash!=='#'+key)history.pushState({depth:(history.state?.depth||0)+1},'','#'+key);
  display(true);
}
function display(move){
  const key=location.hash.slice(1);
  const [route,n]=key.split('-').map(Number);
  const walk=walks[route]?.[1]?.[n] ? walks[route][1] : null;
  const id=walk?walk[n]:Object.hasOwn(stops,key)?key:'harvest', s=stops[id];
  current=id;
  const marker=related[id]||id;
  for(const [k,b] of Object.entries(stations)){
    b.setAttribute('aria-current',String(marker===k));
    b.classList.toggle('on',marker!==k&&!!walk?.some(v=>(related[v]||v)===k));
  }
  [...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(walk?i===route+1:i===0)));
  $('pager').hidden=!walk;
  if(walk){
    $('step').textContent=walks[route][0]+'　'+(n+1)+' / '+walk.length;
    $('prev').disabled=n===0;
    const dest=walk[n+1];
    $('guide').hidden=!dest;
    if(dest){
      const [path,label]=s.exits.find(([k])=>destination(k)===dest);
      $('guide').textContent=statusLabel(path)+'　'+label+' → '+stops[dest].title;
    }
    $('prev').onclick=()=>openAt(route+'-'+(n-1));
    $('next').textContent=n===walk.length-1?'全体へ':'次へ →';
    $('next').onclick=()=>openAt(n===walk.length-1?id:route+'-'+(n+1));
  }
  if(!walk)$('guide').hidden=true;
  $('undo').disabled=!history.state?.depth;
  const run=String(s.run).padStart(2,'0');
  $('meta').textContent='領域 '+String(s.area).padStart(2,'0')+'　／　第'+run+'回'+(related[id]?'　・　'+stops[marker].title+'から':'');
  $('heading').textContent=s.title;
  const card=tickets[id]||(walk&&route===0&&firstCrop[id]);
  $('ticket').hidden=!card;
  $('preview').hidden=!!card;
  if(card)$('ticket').innerHTML=card[0]+'<strong>'+card[1]+'</strong>'+card[2];
  $('demo').textContent=card?'参考見本を開く　↗':'操作見本を開く　↗';
  $('preview').href=$('screen').src=s.img;
  $('screen').alt=s.title+'の見本を原寸で開く';
  $('demo').href=s.url;
  $('run').href='../runs/'+run+'-mac/README.md';
  $('desc').textContent=s.note;
  if(walk&&route===4&&n===walk.length-1){
    $('desc').textContent='翌年第13週。戻ったのは昨秋の山霞、収量35の同じ一作。まだ手元は0単位。第16週末までは、採ることも、また保留することもできる。';
  }
  const reference={field:'笹舟',pick:'笹舟',plant:'笹舟',seed:'初霜',parent:'二作の比較'};
  if(reference[id])$('demo').textContent='参考例・'+reference[id]+'　↗';
  index.value='';
  $('exits').replaceChildren();
  for(const [dest,label] of s.exits){
    const k=destination(dest);
    const b=document.createElement('button');
    const style=dest.startsWith('+')?'':dest.startsWith('*')?'adopted':'plan';
    b.innerHTML='<small class="'+style+'">'+statusLabel(dest)+'</small>'+label;
    b.title=stops[k].title;
    b.onclick=()=>{openAt(k);$('heading').focus({preventScroll:true})};
    $('exits').append(b);
  }
  if(extra[id]){
    const a=document.createElement('a'),[label,path]=extra[id];
    a.href='../patterns/f-'+path;a.target='_blank';a.rel='noopener';
    a.textContent=label+'　↗';a.style='display:inline-block;font-size:13px;margin-top:12px';
    $('exits').append(a);
  }
  if(move&&matchMedia('(max-width:1190px)').matches)$('detail').scrollIntoView({block:'start'});
}
window.addEventListener('popstate',()=>display(false));
display(false);
