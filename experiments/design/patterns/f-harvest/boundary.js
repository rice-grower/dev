'use strict';
const variants={
  A:['現行のまま','同じ位置　／　採る数'],
  B:['結果を添える','同じ位置　／　採る数と見送る数'],
  C:['確定位置をずらす','左へ240px　／　採る数'],
  D:['両方を適用','左へ240px　／　採る数と見送る数']
};
const scenes={start:'収穫結果',pick:'仮選択',hold:'保留',saving:'保存中',failed:'保存失敗',saved:'採取済み',parent:'親の記録'};
const q=s=>document.querySelector(s),board=q('#board'),viewport=q('#viewport');
let mode,scene,n,chosen;
const live=()=>Object.hasOwn(variants,mode);
function fit(){
  const width=board.offsetWidth,height=board.offsetHeight;
  const room=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=Math.min(1,room/width);
  board.style.transform='scale('+scale+')';
  viewport.style.width=width*scale+'px';
  viewport.style.height=height*scale+'px';
}
function frame(key,phase,i){
  const strip=mode==='marks';
  const section=document.createElement('section');
  section.dataset.phase=phase;
  const picking=['pick','saving','failed'].includes(phase);
  const src='sample.html?collect=D&boundary='+key+'&scene='+phase+'&phase='+(picking?'pick':phase)+'&units='+n+
    (live()?'':'&still')+(q('#fail').checked?'&fail':'');
  function clip(name){
    return '<div class="clip '+name+'"><iframe title="'+key+'案 '+scenes[phase]+'" src="'+src+'" '+
      (live()?'':'inert tabindex="-1"')+'></iframe>'+
      (!live()&&!strip&&picking?'<span class="stamp">開いた位置</span>':'')+'</div>';
  }
  const [name,note]=variants[key];
  section.innerHTML=strip?
    '<h2><b>'+i+'</b><strong>'+scenes[phase]+'</strong></h2>'+clip('kernel')+clip('amount')+clip('actions'):
    '<h2><b>'+key+'</b><strong>'+name+'</strong><span>'+(live()?'':note)+'</span></h2>'+clip(picking?'picking':'');
  if(!live()) section.insertAdjacentHTML('beforeend','<a aria-label="'+key+'案 '+scenes[phase]+'を操作" href="#'+key+'-'+phase+'-'+n+'"></a>');
  board.append(section);
}
function render(){
  const [layout,phase,count,key]=location.hash.slice(1).split('-');
  mode=['grid','full','marks',...Object.keys(variants)].includes(layout)?layout:'grid';
  scene=Object.hasOwn(scenes,phase)&&phase!=='parent'?phase:'pick';
  n=[1,2,3,4].includes(Number(count))?Number(count):2;
  chosen=live()?mode:Object.hasOwn(variants,key)?key:'D';
  const strip=mode==='marks';
  document.body.className=live()?'live':mode;
  for(const [field,value] of [['mode',mode],['scene',strip?'':scene],['n',n]]){
    document.querySelectorAll('[data-'+field+']').forEach(b=>b.ariaPressed=String(b.dataset[field]===String(value)));
  }
  q('[data-mode=marks]').textContent=chosen+' の丸と記録';
  q('#fail').disabled=!['pick','start','hold'].includes(scene)||strip;
  q('#prompt').textContent=live()?'手帳の中で操作。Esc で保留。上の操作で見本を作り直します。':
    strip?'採った数と、まだ採れるかを見比べる。説明を隠すと順番が変わります。':
    ['pick','failed','saving'].includes(scene)?'◆ は［採る単位数を選ぶ］を押した位置。もう一度ここを押すと？':'各案を押すと、この場面から操作できます。';
  q('#note').textContent=live()?'保存は模擬動作です':strip?'一粒　／　採取欄　／　手帳の下部':'各案を押して操作';
  board.replaceChildren();
  if(strip){
    const phases=q('#blind').checked?['failed','saved','pick','hold','saving']:['pick','hold','saving','failed','saved'];
    phases.forEach((p,i)=>frame(chosen,p,i+1));
  }else if(live()) frame(mode,scene);
  else Object.keys(variants).forEach(k=>frame(k,scene));
  fit();
}
function go(layout,phase,count){
  const hash='#'+layout+'-'+phase+'-'+count+(layout==='marks'?'-'+chosen:'');
  if(location.hash===hash) render();
  else location.hash=hash;
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>go(b.dataset.mode,scene,n));
document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>go(mode==='marks'?chosen:mode,b.dataset.scene,n));
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(mode,'pick',b.dataset.n));
q('#fail').onchange=render;
q('#blind').onchange=()=>{if(mode==='marks') render();};
q('#reset').onclick=render;
window.addEventListener('message',e=>{
  if(!live()||e.source!==board.querySelector('iframe')?.contentWindow||e.data?.study!=='boundary') return;
  const d=e.data;
  if(d.phase==='pick') n=d.units;
  if(d.phase==='saved') n=d.saved;
  q('#fail').disabled=!['pick','start','hold'].includes(d.phase)||d.attempts>0;
  if(['pick','saved','failed','hold','start'].includes(d.phase)){
    // 数量変更後の比較には、いま選んだ数を持ち越す。
    if(!(scene==='hold'&&d.phase==='start')) scene=d.phase;
  }
  board.querySelector('h2 span').textContent=scenes[d.phase]+'　／　保存の試行 '+d.attempts+' 回　／　採取済み '+d.saved+' 単位';
  document.querySelectorAll('[data-scene]').forEach(b=>b.ariaPressed=String(b.dataset.scene===d.phase));
  document.querySelectorAll('[data-n]').forEach(b=>b.ariaPressed=String(b.dataset.n===String(d.saved||d.units)));
});
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
document.fonts.ready.then(fit);
render();
