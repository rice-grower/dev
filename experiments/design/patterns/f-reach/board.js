'use strict';
const cases={
  A:['現行','二つのメニュー'],
  B:['パネルに直行','結果・保有・効果を一押し'],
  C:['直前の因子に戻る','直前の項目へ一押し'],
  D:['両方を適用','パネルに直行 ＋ 直前の因子']
};
const path='../f-factors/switch.html?export&cycle=B&pair=basic&reach=';
const board=document.querySelector('#board'), viewport=document.querySelector('#viewport');
const exporting=new URLSearchParams(location.search).has('export');
const hint=document.querySelector('#hint'), reset=document.querySelector('#reset');
let layout,phase,hits,records;
const live=()=>Object.hasOwn(cases,layout);
function fit(){
  const w=board.offsetWidth,h=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=exporting?1:Math.min(1,space/w);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function lengthOf(points){
  return Math.round(points.slice(1).reduce((sum,[x,y],i)=>sum+Math.hypot(x-points[i][0],y-points[i][1]),0));
}
function counter(){
  board.querySelector('h2 span').textContent=hits.length+' 回　'+lengthOf(hits)+' px';
}
function route(key,points){
  const distance=lengthOf(points);
  const summary='<div class="numbers">'+(key==='upper'?'上部だけで操作':'右下だけで操作')+
    '<strong>'+points.length+' <small>回</small></strong><span>'+distance+'</span>px</div>';
  const max=Math.max(...Object.values(records).map(lengthOf));
  const bar='<div class="track '+key+'"><i style="width:'+100*distance/max+'%"></i></div>';
  if(layout!=='paths') return summary+bar;
  const dots=points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+(i?'#147163':'#ae6134')+'" stroke="white" stroke-width="2"/>').join('');
  const sketch='<svg viewBox="0 0 1200 800" aria-label="1200 × 800 の手帳内の押下位置">'+
    '<rect width="1200" height="800" fill="#eef1eb"/><rect x="364" y="48" width="612" height="668" fill="#dce3df"/>'+
    '<path d="M0 48H1200M0 716H1200M364 48V716M976 48V716" stroke="#bfccc4" stroke-width="2"/>'+
    '<g fill="#64776b" font-size="28" text-anchor="middle"><text x="182" y="384">稲と所感</text><text x="670" y="384">計測面</text><text x="1088" y="384">索引</text></g>'+
    '<polyline points="'+points.join(' ')+'" stroke="#147163" stroke-width="5" stroke-linejoin="round" fill="none"/>'+dots+'</svg>';
  return sketch+summary+bar;
}
function measure(key){
  const upper=key==='upper';
  const div=document.createElement('div');
  div.className='measure';
  div.inert=true;
  div.innerHTML='<iframe title="経路を計測" data-record="'+key+'" src="'+path+(upper?'A':key)+'&measure'+(upper?'&upper':'')+'#result"></iframe>';
  board.append(div);
}
window.addEventListener('message',e=>{
  const d=e.data;
  if(d?.study!=='reach') return;
  if(live()&&e.source===board.querySelector('iframe')?.contentWindow&&d.hit){
    hits.push(d.hit);
    counter();
    return;
  }
  const frame=[...board.querySelectorAll('[data-record]')].find(f=>f.contentWindow===e.source);
  if(!frame||!d.points||records[frame.dataset.record]) return;
  records[frame.dataset.record]=d.points;
  if(Object.keys(records).length!==5) return;
  for(const key of Object.keys(cases)) board.querySelector('[data-route="'+key+'"]').innerHTML=route(key,records[key]);
  const upper=records.upper;
  const routes=['A','B','C','D','upper'];
  const totals=routes.map(k=>{
    const path=records[k];
    return '<tr><th>'+(k==='upper'?'上部のみ':k+'　'+cases[k][0])+'</th><td>'+path.length+' 回</td>'+
      [upper[0],records.A[0]].map(p=>'<td>'+lengthOf([p,...path])+' px</td>').join('')+'</tr>';
  });
  board.insertAdjacentHTML('beforeend','<table class="comparison"><caption>手を置く位置をそろえた場合　／　最初のボタンまでの移動も含む</caption>'+
    '<thead><tr><th>操作経路</th><th>押した回数</th><th>上の因子名から</th><th>右下の因子ボタン中央から</th></tr></thead><tbody>'+totals.join('')+'</tbody></table>');
  board.querySelector('.baseline').innerHTML='<b>上部の因子名とタブだけを使う場合</b>　全案共通　'+upper.length+' 回　'+lengthOf(upper)+' px'+
    '<span>最初の押下から最後まで、ボタンの中心を直線で結んだ合計</span>';
  fit();
});
function clip(src,title,part=''){
  return '<div class="clip '+part+'"><iframe title="'+title+'" src="'+src+'" '+(live()?'':'inert tabindex="-1"')+'></iframe></div>';
}
function card(key){
  const [name,note]=cases[key];
  const section=document.createElement('section');
  const names=layout==='names',grain=key==='B'||key==='D';
  let src=path+key+(phase==='long'?'&long':phase==='back'?'&back':'')+'#result';
  let title=name,tag=key,caption=note;
  if(names){
    title=grain?'継承元':'保有因子';
    tag=grain?'08':'06';
    const rename=key==='D';
    caption=rename?'一粒を選ぶ':'因子を選ぶ';
    src=grain?'../f-lineage/index.html?export&badges&gold&trail=D&copy=2'+(rename?'':'&legacyFactorLabel')+'#D':
      '../f-factors/switch.html?export&gold&cycle=B&trail=D&phase=back&copy=2#held';
  }
  let body='<h2><b>'+tag+'</b><strong>'+title+'</strong><span>'+caption+'</span></h2>';
  if(layout==='controls'||names) body+=clip(src,title,'top')+'<div class="cut"></div>'+clip(src,title);
  if(layout==='full'||live()) body+=clip(src,title);
  if(['controls','paths'].includes(layout)) body+='<div class="route" data-route="'+key+'">計測中…</div>';
  if(!live()) body+='<a aria-label="'+title+'を操作" href="'+(names?src:'#'+key+'-'+phase)+'"></a>';
  section.innerHTML=body;
  board.append(section);
}
function render(){
  const [mode,stage]=location.hash.slice(1).split('-');
  layout=Object.hasOwn(cases,mode)||['full','paths','names'].includes(mode)?mode:'controls';
  phase=['start','long','back'].includes(stage)?stage:'long';
  hits=[];records={};
  document.body.className=(live()?'live':layout)+(exporting?' export':'');
  document.querySelectorAll('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===layout));
  document.querySelectorAll('[data-phase]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.phase===phase));
  document.querySelector('#state').hidden=['names','paths'].includes(layout);
  reset.hidden=!live();
  hint.textContent=live()?'手帳のボタンを押した回数と押下点間の直線距離を表示します。計測のやり直しで最初の甘みに戻ります。':
    layout==='names'?'左は共通の06。右は08だけ呼び名を替えた比較。各画面を押して選べる中身を確認できます。':
    '甘み → ほぐれやすさで発現結果・保有因子・発現効果・発現結果 → 甘み。各案を押すと操作できます。';
  board.replaceChildren();
  if(live()){card(layout);counter();}
  else{
    for(const key of Object.keys(cases)) card(key);
    if(layout==='controls'||layout==='paths'){
      board.insertAdjacentHTML('beforeend','<div class="baseline"></div>');
      for(const key of [...Object.keys(cases),'upper']) measure(key);
    }
  }
  fit();
}
function go(mode,stage){
  const hash='#'+mode+'-'+stage;
  if(hash===location.hash) render();else location.hash=hash;
}
document.querySelectorAll('[data-layout]').forEach(b=>b.onclick=()=>go(b.dataset.layout,phase));
document.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>go(layout,b.dataset.phase));
reset.onclick=()=>go(layout,'start');
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
render();
