'use strict';
const scenes = {
  field:['山霞の初収穫','', '穂から畦へ。最初の稲に、育った場所を残す。'],
  bowl:['二膳の朝','&covers#D-pair','甘みはどちらも50。器を一つ外しても、もう一膳は動かない。'],
  kernels:['甘みの内訳','&export#list','甘みは同じ50。正負三粒ずつの米と、甘みの因子を持たない米。'],
  autumn:['七十五年後','#D-late','十二年目の窓に灯りがついたまま、八十七年目の手で名を書く。']
};
const $=query=>document.querySelector(query);
const frame=$('iframe');
let scene,pass='final';
Object.entries(scenes).forEach(([key,[label]],i)=>{
  const a=document.createElement('a');
  a.href='#'+key;
  a.innerHTML='<b>0'+(i+1)+'</b>'+label;
  $('nav').append(a);
});
function refresh(){
  scene=Object.hasOwn(scenes,location.hash.slice(1)) ? location.hash.slice(1) : 'field';
  const [label,suffix,caption]=scenes[scene];
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+scene) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const n=Object.keys(scenes).indexOf(scene)+1;
  $('#source').href='assets/0'+n+'-'+scene+'.svg';
  $('#shot').href='images/'+scene+'.png';
  $('footer p').textContent=caption;
  frame.title=label;
  frame.src=scene+'.html?pass='+pass+suffix;
}
function toggle(mode){
  pass=mode;
  for(const b of document.querySelectorAll('[data-pass]')) b.setAttribute('aria-pressed',String(b.dataset.pass===mode));
  // ローカルで開いたときも、版名だけをこのフレームに渡す。
  frame.contentWindow.postMessage({finish:mode},'*');
}
for(const button of document.querySelectorAll('[data-pass]'))button.onclick=()=>toggle(button.dataset.pass);
$('#reset').onclick=refresh;
frame.onload=()=>toggle(pass);
new ResizeObserver(([entry])=>{
  frame.style.transform='scale('+entry.contentRect.width/1200+')';
}).observe($('#paper'));
window.addEventListener('hashchange',refresh);
refresh();
