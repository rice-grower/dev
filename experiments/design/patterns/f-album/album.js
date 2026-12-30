'use strict';
const $=q=>document.querySelector(q);
const frame=$('iframe');
const groups=['週を送る、刈る、残す','手元の種と二親','名前と由来','願いと寄り道'];
const starts=[14,24,37,48];
let plate,pass='final';
const group=n=>starts.filter(v=>v<=n).length-1;
groups.forEach((name,i)=>{
  const list=document.createElement('optgroup');
  list.label='第'+(i+3)+'便　'+name;
  for(const item of plates.filter(t=>group(t.n)===i))list.append(new Option(item.n+'　'+item.title,item.n));
  $('select').append(list);
});
function step(amount){
  const i=plates.indexOf(plate);
  location.hash=plates[(i+amount+plates.length)%plates.length].n;
}
function sample(fragment){
  const [path,hash]=plate.route.split('#');
  frame.src=path.replace('/','-')+(path.includes('?')?'&':'?')+'plate='+plate.n+'&pass='+pass+
    ((fragment||hash)?'#'+(fragment||hash):'');
  for(const b of document.querySelectorAll('#options button'))b.setAttribute('aria-pressed',String(b.dataset.hash===(fragment||hash)));
}
function selectPlate(){
  plate=plates.find(p=>p.n===Number(location.hash.slice(1)))||plates[0];
  const {n,key,title,note}=plate;
  const i=group(n);
  $('select').value=n;
  frame.title=title;
  document.title='稲星霜 ｜ '+n+'　'+title;
  $('footer p').textContent=note;
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash==='#'+starts[i])link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  $('#source').href='assets/'+n+'-'+key+'.svg';
  $('#spread').href='images/batch-'+(i+3)+'.jpg';
  $('#notes').href='../../runs/'+(61+i)+'-mac/README.md';
  $('#options').replaceChildren();
  const choices={
    36:[['今年限り','C-hill-13-solo'],['翌春も','C-moon-13-solo']],
    58:['B','C','D'].map(k=>[k,k+'-cover'])
  };
  for(const [label,hash] of choices[n]||[]){
    const b=document.createElement('button');
    b.textContent=label;b.dataset.hash=hash;b.onclick=()=>sample(hash);
    $('#options').append(b);
  }
  sample();
  toggle(pass);
}
function toggle(value){
  pass=value;
  for(const b of document.querySelectorAll('[data-pass]'))b.setAttribute('aria-pressed',String(b.dataset.pass===pass));
  $('#shot').href='images/'+plate.n+(pass==='final'?'':'-'+pass)+'.jpg';
  frame.contentWindow.postMessage({finish:pass},'*');
}
$('select').onchange=e=>location.hash=e.target.value;
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
$('#reset').onclick=selectPlate;
frame.onload=()=>toggle(pass);
for(const b of document.querySelectorAll('[data-pass]'))b.onclick=()=>toggle(b.dataset.pass);
new ResizeObserver(([entry])=>{
  frame.style.transform='scale('+entry.contentRect.width/1200+')';
}).observe($('#paper'));
addEventListener('hashchange',selectPlate);
selectPlate();
