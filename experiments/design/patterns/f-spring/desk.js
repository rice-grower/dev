'use strict';
const scenes = {
  dew:['朝露','title.html#F','［はじめから］で三冊の手帳へ。朝の小さな光を、最後の一枚まで覚えていて。'],
  binding:['三冊','title.html?scene=binding#F','同じ農場名でも、綴じ糸の擦れ方が違う。空いている三冊目を開く。'],
  pencil:['鉛筆','first.html#E','名前を考えている手のすぐ右に、削ったばかりの鉛筆を一本。'],
  bowls:['六つの碗','first.html#six-E','一粒を迎えたら、どんなご飯になるだろう。笹舟を選ぶと、このまま田んぼまで歩けます。'],
  ruler:['物差し','first.html?scene=ruler#six-E','品種標準を読むための目盛り。実際の収穫は、まだ先。'],
  paddy:['水田','paddy.html?start=welcome#A','一年目の第1週。第9週まで進めても、まだ苗は立たない。'],
  hollow:['一粒','paddy.html?start=one#A','植える前の一粒を、計器のくぼみに預ける。［戻る］なら、まだここに。'],
  slips:['五候補','paddy.html?start=five#A','二十三年目の別の見本。札を選ぶだけでは、種籾は減らない。'],
  shoot:['初苗','paddy.html?start=one&scene=shoot#A','今日から、ここで育つ。朝の光が、今度は根元の水に。']
};
const $=s=>document.querySelector(s);
const frame=$('iframe');
let current,pass='final';
const has=k=>Object.hasOwn(scenes,k);
const number=k=>String(Object.keys(scenes).indexOf(k)+5).padStart(2,'0');
for(const [key,[label]] of Object.entries(scenes)){
  const a=document.createElement('a');
  a.href='#'+key;
  a.innerHTML='<b>'+number(key)+'</b>'+label;
  $('nav').append(a);
}
function send(data){frame.contentWindow.postMessage(data,'*')}
function controls(key){
  const tools=$('#tools');
  tools.replaceChildren();
  if(key==='dew'){
    tools.innerHTML='<label>朝<select>'+Array.from('ABCDEFGH',k=>'<option>'+k+'</option>').join('')+'</select></label><button id="pause">動きを止める</button>';
    $('select').value='F';
    $('select').onchange=e=>send({morning:e.target.value});
    $('#pause').onclick=()=>send({pause:true});
  }
  if(key==='bowls'||key==='slips'){
    const bowls=key==='bowls';
    for(const n of bowls?[6,8,10]:[2,5]){
      const b=document.createElement('button');
      b.textContent=n+(bowls?'品種':'候補');
      b.onclick=()=>send(bowls?{count:n}:{rows:n});
      tools.append(b);
    }
  }
}
function label(key){
  current=key;
  const [name,,caption]=scenes[key];
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+key)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  $('#source').href='assets/'+number(key)+'-'+key+'.svg';
  $('#shot').href='images/'+key+'.png';
  $('footer p').textContent=caption;
  frame.title=name;
  controls(key);
}
function openScene(){
  const key=location.hash.slice(1);
  label(has(key)?key:'dew');
  const path=scenes[current][1];
  frame.src=path.replace('#',(path.includes('?')?'&':'?')+'pass='+pass+'#');
}
function toggle(mode){
  pass=mode;
  for(const b of document.querySelectorAll('[data-pass]'))b.setAttribute('aria-pressed',String(b.dataset.pass===mode));
  send({finish:mode});
}
window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||!has(e.data?.scene))return;
  const {scene,morning,paused,count}=e.data;
  if(current!==scene){
    label(scene);
    history.replaceState(null,'','#'+scene);
  }
  if(scene==='dew'){
    $('select').value=morning;
    $('#pause').textContent=paused?'動きを再開':'動きを止める';
  }
  for(const b of document.querySelectorAll('#tools button:not(#pause)'))b.setAttribute('aria-pressed',String(parseInt(b.textContent)===count));
});
for(const button of document.querySelectorAll('[data-pass]'))button.onclick=()=>toggle(button.dataset.pass);
$('#reset').onclick=openScene;
frame.onload=()=>toggle(pass);
new ResizeObserver(([entry])=>{frame.style.transform='scale('+entry.contentRect.width/1200+')'}).observe($('#paper'));
window.addEventListener('hashchange',openScene);
openScene();
