'use strict';
const $=s=>document.querySelector(s);
const themes=Object.keys(colors66),pages=Object.keys(scenes66);
const imageURL=(p,k)=>'images/'+p+'-'+k+'.jpg';
function tone(k,desc=false){
  const c=colors66[k];
  return `<a class="tone" href="#${desc?'all':k}"><b>${k}</b><span>${c.title}</span>${desc?'<em>'+c.motif+'</em>':''}<span aria-hidden="true" class="swatches">${[c.paper,c.hill[2],c.body,c.fresh,c.metal,c.cta].map(v=>'<i style="background:'+v+'"></i>').join('')}</span></a>`;
}
function tile(p,k){
  const label=k+'　'+colors66[k].title+'　／　'+scenes66[p][0];
  return `<div class="tile" data-key="${k}　${colors66[k].title}"><button class="photo" data-page="${p}" data-theme="${k}"><img src="${imageURL(p,k)}" alt="${label}"></button></div>`;
}
function heading(p){
  return '<h2><small>0'+(1+pages.indexOf(p))+'</small><a href="#'+p+'">'+scenes66[p][0]+'</a></h2>';
}
function grid(){
  const k=location.hash.slice(1),main=$('main');
  const mode=pages.includes(k)?'one':themes.includes(k)?'column':'all';
  main.className=mode;
  for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',a.hash===(mode==='all'?'#all':'#'+k));
  if(mode==='one'){
    main.innerHTML=heading(k)+'<div class="grid">'+themes.map(t=>'<div>'+tone(t)+tile(k,t)+'</div>').join('')+'</div>';
  }else if(mode==='column'){
    main.innerHTML=tone(k,true)+'<div class="grid">'+pages.map(p=>'<div>'+heading(p)+tile(p,k)+'</div>').join('')+'</div>';
  }else{
    main.innerHTML='<div class="grid columns">'+themes.map(t=>tone(t)).join('')+'</div>'+
      pages.map(p=>'<section class="row">'+heading(p)+'<div class="grid">'+themes.map(t=>tile(p,t)).join('')+'</div></section>').join('');
  }
}
const dialog=$('dialog');
let page,theme;
function focusOn(p,k){
  page=p;theme=k;
  const name=k+'　'+colors66[k].title+'　／　'+scenes66[p][0];
  $('#detail').textContent=name;
  $('#focus').alt=name;
  $('#source').href=$('#focus').src=imageURL(p,k);
  for(const b of dialog.querySelectorAll('button[data-view]'))b.setAttribute('aria-pressed',[page,theme].includes(b.dataset.view));
  if(!dialog.open)dialog.showModal();
}
function move(d,axis=false){
  if(axis)focusOn(pages[(pages.indexOf(page)+d+3)%3],theme);
  else focusOn(page,themes[(themes.indexOf(theme)+d+4)%4]);
}
function ribbon(keys,element){
  $(element).innerHTML=keys.map(k=>'<button data-view="'+k+'">'+(scenes66[k]?.[0]??k)+'</button>').join('');
}
ribbon(themes,'#themes');ribbon(pages,'#pages');
$('main').onclick=e=>{
  const b=e.target.closest('.photo');
  if(b)focusOn(b.dataset.page,b.dataset.theme);
};
$('#themes').onclick=e=>{if(e.target.dataset.view)focusOn(page,e.target.dataset.view)};
$('#pages').onclick=e=>{if(e.target.dataset.view)focusOn(e.target.dataset.view,theme)};
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  move(['ArrowRight','ArrowDown'].includes(e.key)?1:-1,['ArrowUp','ArrowDown'].includes(e.key));
};
$('#gray').onchange=e=>document.body.classList.toggle('gray',e.target.checked);
window.addEventListener('hashchange',grid);
grid();
