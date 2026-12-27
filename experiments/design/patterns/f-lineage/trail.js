'use strict';
const variants={
  A:['現行','名前と番号　／　継承線と両親'],
  B:['一粒にしおりを挟む','しおり　／　継承線と両親'],
  C:['渡した先を示す','名前と番号　／　矢印と伝達の記録'],
  D:['両方を適用','しおり　／　矢印と伝達の記録']
};
const scenes={start:'保有因子',line:'継承元',clue:'名族の矜持',back:'戻った直後'};
const board=document.querySelector('#board'), viewport=document.querySelector('#viewport');
const exporting=new URLSearchParams(location.search).has('export');
let mode,step,grain,chosen='D';
const live=()=>Object.hasOwn(variants,mode);
function fit(){
  const w=board.offsetWidth,h=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=exporting?1:Math.min(1,space/w,mode==='panel'?Math.max(.52,(innerHeight-viewport.offsetTop-12)/h):1);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function mark(){
  const strip=mode==='strip';
  for(const [dim,value] of [['mode',mode],['step',strip?'':step],['grain',grain]]){
    document.querySelectorAll('[data-'+dim+']').forEach(b=>b.setAttribute('aria-pressed',b.dataset[dim]===value));
  }
  document.querySelector('[data-mode="strip"]').textContent=chosen+' の三場面';
  document.querySelector('#hint').textContent=live()?
    '山霞①・②から継承元へ。↑ ↓ で一代ずつ、バッジを押すと強調を固定。Esc で固定を解除し、保有因子へ戻れます。':
    strip?'保有因子から継承元を辿り、元の画面へ。各場面を押すと操作できます。':
    '横にしおりの有無、縦に渡した先の示し方を比較。各案を押して操作できます。';
}
function sample(key,phase){
  const strip=mode==='strip',held=phase==='start'||phase==='back';
  const section=document.createElement('section');
  const [title,note]=variants[key];
  const params='&trail='+key+'&phase='+phase+'&copy='+grain;
  const src=held?'../f-factors/switch.html?export&gold&cycle=B'+params+'#held':
    'index.html?export&badges&gold'+params+'#D';
  section.innerHTML='<h2><b>'+(strip?(held?'06':'08'):key)+'</b><strong>'+
    (strip?scenes[phase]:title)+'</strong><span>'+(strip?key+' 案':note)+'</span></h2>'+
    '<div class="clip"><iframe title="'+key+' 案　'+scenes[phase]+'" src="'+src+'" '+(live()?'':'inert tabindex="-1"')+'></iframe></div>'+
    (live()?'':'<a href="#'+key+'-'+phase+'-'+grain+'" aria-label="'+key+' 案の'+scenes[phase]+'を操作"></a>');
  board.append(section);
}
function render(){
  const [layout,phase,copy,key]=location.hash.slice(1).split('-');
  mode=Object.hasOwn(variants,layout)||['panel','full','strip'].includes(layout)?layout:'panel';
  step=Object.hasOwn(scenes,phase)?phase:'clue';
  grain=copy==='2'?'2':'1';
  if(live()) chosen=mode;
  else if(Object.hasOwn(variants,key)) chosen=key;
  document.body.className=(live()?'live':mode)+(exporting?' export':'');
  board.replaceChildren();
  mark();
  if(mode==='strip') ['start','clue','back'].forEach(s=>sample(chosen,s));
  else if(live()) sample(mode,step);
  else Object.keys(variants).forEach(key=>sample(key,step));
  fit();
}
function go(layout,phase,copy){
  const hash='#'+layout+'-'+phase+'-'+copy+(layout==='strip'?'-'+chosen:'');
  if(hash===location.hash) render();
  else location.hash=hash;
}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(mode==='strip'?'panel':mode,b.dataset.step,grain));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>go(b.dataset.mode,step,grain));
document.querySelectorAll('[data-grain]').forEach(b=>b.onclick=()=>go(mode,step,b.dataset.grain));
window.addEventListener('message',e=>{
  if(!live()||e.source!==board.querySelector('iframe')?.contentWindow||e.data?.study!=='trail') return;
  if(!Object.hasOwn(scenes,e.data.phase)||!['1','2'].includes(e.data.copy)) return;
  step=e.data.phase;
  grain=e.data.copy;
  history.replaceState(null,'','#'+mode+'-'+step+'-'+grain);
  mark();
});
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
render();
