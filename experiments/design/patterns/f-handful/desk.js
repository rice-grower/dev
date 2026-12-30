'use strict';
const {grades,counts,W,H,sample}=handful;
const $=s=>document.querySelector(s);
const dialog=$('dialog');
let order=[0,1,2,3],blind=false,revealed=false,marked=location.hash==='#marks',pos=0;
const hidden=()=>blind&&!revealed;
const percent=i=>counts[i]*100/40;
const label=(i,j)=>hidden()?'標本 '+(j+1):grades[i]+'　'+percent(i)+'%';
function plate(i){
  const marks=marked&&!hidden()?sample(i).filter(g=>g.off).map(({x,y,length,width,angle})=>{
    const a=length*.5+6,b=width*.5+6;
    return '<g transform="translate('+x+' '+y+') rotate('+angle*180/Math.PI+')">'+
      '<ellipse rx="'+a+'" ry="'+b+'"/><path d="M-'+a+' 0a'+a+' '+b+' 0 1 0 '+2*a+' 0a'+a+' '+b+' 0 1 0 -'+2*a+' 0"/></g>';
  }).join(''):'';
  return '<img alt="" src="images/'+i+'.jpg">'+(marks?'<svg aria-hidden="true" viewBox="0 0 '+W+' '+H+'">'+marks+'</svg>':'');
}
function render(){
  $('#blind').textContent=blind?'通常の順に戻す':'名前を伏せる';
  $('#blind').setAttribute('aria-pressed',blind);
  $('#answer').hidden=!hidden();
  for(const btn of [$('#marks'),$('#detail')]){
    btn.hidden=hidden();btn.setAttribute('aria-pressed',marked);
    btn.textContent=marked?'印を消す':'違いに印をつける';
  }
  $('#note').textContent=hidden()?'どの標本が一番揃って見える？　順番は入れ替えてあります。':
    marked?'輪の中は、山霞の標準的な形から大きさや幅をずらした粒。':'向きはばらばら。長さとふくらみは、どのくらい揃って見えるだろう。';
  order.forEach((i,j)=>{
    const b=$('#board').children[j];
    b.setAttribute('aria-label',label(i,j)+'を拡大');
    b.innerHTML='<span class="caption"><span class="serial">0'+(j+1)+'</span><span class="name">'+
      (hidden()?'標本':grades[i])+'</span>'+(hidden()?'':'<span class="label">粒ぞろい</span><span class="figures">'+
      percent(i)+'<small>%</small></span><span class="count">'+counts[i]+' / 40</span>')+'</span><span class="plate">'+plate(i)+'</span>';
  });
  if(dialog.open)focusPlate(pos);
}
function focusPlate(j){
  pos=(j+4)%4;
  const i=order[pos];
  $('#heading').textContent=label(i,pos);
  $('#large').innerHTML=plate(i);
  $('#original').hidden=hidden();
  $('#original').href='images/'+i+'.jpg';
}
for(let j=0;j<4;j++){
  const b=document.createElement('button');b.className='card';
  b.onclick=()=>{focusPlate(j);dialog.showModal()};
  $('#board').append(b);
}
$('#blind').onclick=()=>{
  blind=!blind;revealed=marked=false;order=[0,1,2,3];
  if(blind){
    for(let j=3;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));
      [order[j],order[k]]=[order[k],order[j]];
    }
    if(order.every((n,i)=>i===n))order.reverse();
  }
  render();
};
$('#answer').onclick=()=>{revealed=true;render();$('#marks').focus()};
$('#detail').onclick=$('#marks').onclick=()=>{marked=!marked;render()};
$('#next').onclick=()=>focusPlate(pos+1);
$('#prev').onclick=()=>focusPlate(pos-1);
$('#close').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();focusPlate(pos+(e.key==='ArrowRight'?1:-1));
  }
};
if(location.hash==="#blind")$('#blind').click();else render();
