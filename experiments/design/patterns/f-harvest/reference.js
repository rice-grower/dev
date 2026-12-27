'use strict';
const variants={
  A:['現行','右ナビ　／　差のみ'],
  B:['比較相手の位置を固定','計測面の上端　／　差のみ'],
  C:['差に基準を添える','右ナビ　／　基準と差'],
  D:['両方を適用','計測面の上端　／　基準と差']
};
const scenes={start:'品種標準と比較',parent:'親の記録',back:'親と比較',last:'去年と比較'};
const next={start:'parent',parent:'back',back:'start',last:'start'};
const board=document.querySelector('#board');
const viewport=document.querySelector('#viewport');
const exporting=new URLSearchParams(location.search).has('export');
let mode,step,chosen='B';
function fit(){
  const w=board.offsetWidth,h=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=exporting?1:Math.min(1,space/w,mode==='panel'||mode==='rail'?Math.max(.52,(innerHeight-viewport.offsetTop-12)/h):1);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function mark(){
  document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',mode!=='strip'&&step===b.dataset.step));
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',mode===b.dataset.mode));
  const strip=document.querySelector('#strip');
  strip.textContent=chosen+' の三場面';
  strip.setAttribute('aria-pressed',mode==='strip');
  document.querySelector('#next').textContent='→ '+scenes[next[step]];
  document.querySelector('#hint').textContent=Object.hasOwn(variants,mode)?
    '右ナビの［親の記録］から［秋の雫と比べる］へ。閉じるだけなら比較相手は変わりません。':
    mode==='strip'?'同じ案の往復を左から順に。押した場面を全景で操作できます。':
    '横に比較相手の置き場所、縦に差の表記を見比べます。各案を押すと全景で操作できます。';
}
function sample(key,phase,live){
  const strip=mode==='strip';
  const section=document.createElement('section');
  const [title,note]=variants[key];
  const src='sample.html?gold&special=4&reference='+key+'&phase='+phase;
  section.innerHTML='<h2><b>'+(strip?(phase==='parent'?'02':'01'):key)+'</b><strong>'+
    (strip?scenes[phase]:title)+'</strong><span>'+(strip?key+' 案':note)+'</span></h2>'+
    '<div class="clip"><iframe title="'+key+' 案　'+scenes[phase]+'" src="'+src+'" '+(live?'':'inert tabindex="-1"')+'></iframe></div>'+
    (live?'':'<a href="#'+key+'-'+phase+'" aria-label="'+key+' 案の'+scenes[phase]+'を操作"></a>');
  board.append(section);
}
function render(){
  const [layout,phase,choice]=location.hash.slice(1).split('-');
  const live=Object.hasOwn(variants,layout);
  mode=live||['panel','rail','full','strip'].includes(layout)?layout:'rail';
  step=Object.hasOwn(scenes,phase)?phase:'back';
  if(live) chosen=mode;
  else if(Object.hasOwn(variants,choice)) chosen=choice;
  document.body.className=(live?'live':mode)+(exporting?' export':'');
  board.replaceChildren();
  mark();
  if(mode==='strip') ['start','parent','back'].forEach(s=>sample(chosen,s,false));
  else if(live) sample(mode,step,true);
  else Object.keys(variants).forEach(key=>sample(key,step,false));
  fit();
}
function go(layout,phase){
  const hash='#'+layout+'-'+phase+(layout==='strip'?'-'+chosen:'');
  if(hash===location.hash) render();
  else location.hash=hash;
}
function jump(phase){go(mode==='strip'?'rail':mode,phase)}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>jump(b.dataset.step));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>go(b.dataset.mode,step));
document.querySelector('#next').onclick=()=>jump(next[step]);
document.querySelector('#strip').onclick=()=>go('strip','start');
window.addEventListener('message',e=>{
  if(!Object.hasOwn(variants,mode)||e.source!==board.querySelector('iframe')?.contentWindow) return;
  if(e.data?.study!=='reference'||!Object.hasOwn(scenes,e.data.step)) return;
  step=e.data.step;
  history.replaceState(null,'','#'+mode+'-'+step);
  mark();
});
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
render();
