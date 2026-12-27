'use strict';
const cases={A:'現行の濃淡 × 項目順',B:'塗り・枠・下線 × 項目順',C:'現行の濃淡 × 配置順',D:'塗り・枠・下線 × 配置順'};
const scenes={
  cross:['06　保有因子','甘みを表示中　／　↓ を１回。香りにマウスを重ねる。'],
  edge:['06　保有因子','先頭の甘みで ↑ を１回。香りにマウスを重ねる。'],
  panel:['06　パネル','保有因子から ↓ を２回。発現効果にマウスを重ねる。'],
  grain:['08　一粒を選ぶ','山霞②から ↓ を１回。山霞①にマウスを重ねる。']
};
const q=s=>document.querySelector(s);
const board=q('#board'),viewport=q('#viewport');
let mode,scene;
const live=()=>Object.hasOwn(cases,mode);
function fit(){
  const width=board.offsetWidth,height=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=Math.min(1,space/width);
  board.style.transform='scale('+scale+')';
  viewport.style.width=width*scale+'px';
  viewport.style.height=height*scale+'px';
}
function render(){
  const [layout,phase]=location.hash.slice(1).split('-');
  mode=['grid','full',...Object.keys(cases)].includes(layout)?layout:'grid';
  scene=Object.hasOwn(scenes,phase)?phase:'cross';
  document.body.className=(live()?'live':mode)+' '+scene;
  document.querySelectorAll('button[data-scene],button[data-mode]').forEach(b=>{
    b.ariaPressed=String(b.dataset.scene===scene||b.dataset.mode===mode);
  });
  q('#reset').hidden=!live();
  [q('#screen').textContent,q('#action').textContent]=scenes[scene];
  if(live()) q('#action').textContent='開始時の操作　'+scenes[scene][1].split('。')[0];
  q('#note').textContent=live()?'矢印で移動　／　Enter で決定　／　Esc で閉じる':'各案を押して操作';
  board.replaceChildren();
  for(const key of live()?[mode]:Object.keys(cases)){
    const section=document.createElement('section');
    const grain=scene==='grain';
    const src=grain?'../f-lineage/index.html?export&badges&gold&trail=D&copy=2':
      '../f-factors/switch.html?export&cycle=B&reach=D';
    const url=src+'&inputStudy='+key+'&scene='+scene+(live()?'':'&preview')+(grain?'#D':'#held');
    const name=scene==='cross'||scene==='edge'?cases[key]:cases[key].split(' × ')[0]+' × 循環';
    section.innerHTML='<h2><b>'+key+'</b><strong>'+name+'</strong><span></span></h2>'+
      '<div class="clip"><iframe title="'+key+'案の手帳" src="'+url+'"></iframe></div>';
    if(!live()){
      section.querySelector('iframe').inert=true;
      section.insertAdjacentHTML('beforeend','<a href="#'+key+'-'+scene+'" aria-label="'+key+'案を操作"></a>');
    }else{
      section.querySelector('h2 span').textContent='操作中　／　マウスは実際の位置';
    }
    board.append(section);
  }
  fit();
}
window.addEventListener('message',e=>{
  if(e.data?.study!=='input'||live()) return;
  const frame=Array.from(board.querySelectorAll('iframe')).find(f=>f.contentWindow===e.source);
  if(!frame) return;
  const name=e.data.name;
  frame.closest('section').querySelector('h2 span').textContent='Enter → '+name;
});
document.querySelectorAll('button[data-mode],button[data-scene]').forEach(b=>{
  b.onclick=()=>location.hash=(b.dataset.mode||mode)+'-'+(b.dataset.scene||scene);
});
q('#reset').onclick=render;
window.addEventListener('hashchange',render);
window.addEventListener('resize',fit);
document.fonts.ready.then(fit);
render();
