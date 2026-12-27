'use strict';
const variants={A:'現行',B:'読む場所から',C:'次の操作から',D:'開き方に合わせる'};
const routes={
  parent:{name:'02　親の記録',from:'01　収穫結果',read:'導入時の因子',action:'この米と比べる',entry:'親の記録'},
  line:{name:'08　継承元',from:'06　保有因子',read:'今回の収穫の行',action:'親を辿る',entry:'山霞②'}
};
const board=document.querySelector('#board'), viewport=document.querySelector('#viewport');
const exporting=new URLSearchParams(location.search).has('export');
const restart=document.querySelector('#restart');
let view,input,variant;
function fit(){
  const w=board.offsetWidth,h=board.offsetHeight;
  const space=document.documentElement.clientWidth-2*parseFloat(getComputedStyle(document.body).paddingLeft);
  const scale=exporting?1:Math.min(1,space/w);
  board.style.transform='scale('+scale+')';
  viewport.style.width=w*scale+'px';
  viewport.style.height=h*scale+'px';
}
function describe(key,route,method){
  if(key==='A') return '枠なし';
  const reading=key==='B'||(key==='D'&&method==='mouse');
  if(!route) return reading?'読む場所に枠':'次の操作に枠';
  return routes[route][reading?'read':'action'];
}
function sample(route,key,live,scene){
  const params='&focusStudy='+key+'&scene='+scene+'&input='+input+(live?'':'&still');
  const url=route==='parent'?'../f-harvest/sample.html?collect=D'+params:
    scene==='open'?'../f-lineage/index.html?export&badges&gold&trail=D&phase=line&copy=2'+params+'#D':
    '../f-factors/switch.html?export&gold&cycle=B&trail=D&phase=start&copy=2'+params+'#held';
  const title=key+' 案　'+routes[route].name;
  const clip=part=>'<div class="clip '+part+'"><iframe title="'+title+'" src="'+url+'" '+
    (live?'':'inert tabindex="-1"')+'></iframe></div>';
  const section=document.createElement('section');
  section.className=route;
  section.innerHTML=(view==='both'?clip('upper')+'<div class="cut"></div>'+clip('lower'):
    heading(key,route)+clip('whole'))+
    (live?'':'<a href="#'+route+'-'+input+'-'+key+'-start" aria-label="'+title+'の入口から操作"></a>');
  board.append(section);
}
function heading(key,route){
  return '<h2 class="rowname"><b>'+key+'</b><strong>'+variants[key]+'</strong><span>'+
    describe(key,route,input)+'</span></h2>';
}
function liveStatus(scene,method){
  const r=routes[view];
  const name=scene==='open'?r.name:r.from;
  const message=scene==='open'?(method==='key'?'Enter':'クリック')+' で開いた直後　／　'+describe(variant,view,method):
    (scene==='back'?'復帰先':'入口')+'　／　'+r.entry;
  board.querySelector('h2 span').textContent=name+'　　'+message;
}
function render(){
  const [route,method,key,phase]=location.hash.slice(1).split('-');
  view=Object.hasOwn(routes,route)?route:'both';
  input=method==='mouse'?'mouse':'key';
  variant=view!=='both'&&Object.hasOwn(variants,key)?key:'';
  const scene=phase==='open'?'open':'start';
  document.body.className=(variant?'live':view==='both'?'both':'panels')+(exporting?' export':'');
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',!variant&&b.dataset.view===view));
  document.querySelectorAll('[data-input]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.input===input));
  document.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.variant===variant));
  restart.hidden=!variant;
  document.querySelector('#hint').textContent=variant?
    '入口の［'+routes[view].entry+'］を Enter かクリックで開き、Tab・Enter・Esc を試せます。上の開き方ボタンは開いた直後を再現します。':
    '枠が次のキーの行き先です。'+(view==='both'?'灰色の帯は中略。':'')+'各案を押すと手帳の入口から操作できます。';
  board.replaceChildren();
  if(variant){
    sample(view,variant,true,scene);
    liveStatus(scene,input);
  }else{
    if(view==='both'){
      for(const r of Object.values(routes)){
        board.insertAdjacentHTML('beforeend','<div class="column"><b>'+r.from.slice(0,2)+' → '+r.name.slice(0,2)+'</b>'+
          r.name.slice(3)+'<span>'+(input==='key'?'Enter':'クリック')+' で開いた直後</span></div>');
      }
    }
    for(const k of Object.keys(variants)){
      if(view==='both'){
        board.insertAdjacentHTML('beforeend',heading(k));
        for(const r of Object.keys(routes)) sample(r,k,false,'open');
      }else sample(view,k,false,'open');
    }
  }
  fit();
}
function go(route,method,key='',scene='start'){
  const hash='#'+route+'-'+method+(key?'-'+key+'-'+scene:'');
  if(hash===location.hash) render();
  else location.hash=hash;
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view,input));
document.querySelectorAll('[data-input]').forEach(b=>b.onclick=()=>go(view,b.dataset.input,variant,'open'));
document.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>go(view==='both'?'parent':view,input,b.dataset.variant));
restart.onclick=()=>go(view,input,variant);
window.addEventListener('message',e=>{
  if(!variant||e.source!==board.querySelector('iframe')?.contentWindow||e.data?.study!=='focus') return;
  const {scene,input:method}=e.data;
  if(!['open','start','back'].includes(scene)||!['key','mouse'].includes(method)) return;
  liveStatus(scene,method);
  input=method;
  document.querySelectorAll('[data-input]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.input===method));
});
window.addEventListener('resize',fit);
window.addEventListener('hashchange',render);
render();
