'use strict';
(()=>{
  const $=s=>document.querySelector(s);
  const labels={A:'今の一粒',B:'胴の張り',C:'殻の合わせ目',D:'張りと合わせ目'};
  const rows=['穂先の籾','拡大標本','採取の丸'];
  const dialog=$('dialog');
  let order=Object.keys(labels),blind=false,col=0,row=0;
  const title=c=>blind?'標本 '+(c+1):order[c]+'　'+labels[order[c]];
  function draw(){
    $('#grid').innerHTML='<div class="corner">比較案　10</div>'+
      order.map((key,c)=>`<div class="key"><b>${blind?c+1:key}</b><span>${blind?'標本':labels[key]}</span></div>`).join('')+
      rows.map((label,r)=>`<div class="legend"><small>FIG. 0${r+1}</small><i></i><h3>${label}</h3></div>`+
        order.map((key,c)=>`<button class="cell" data-row="${r}" data-col="${c}" data-title="${title(c)}" aria-label="${label}　${title(c)}を拡大">${plate71(key,r)}</button>`).join('')
      ).join('');
  }
  function show(c,r){
    col=(c+4)%4;
    row=(r+3)%3;
    $('#caption').textContent=title(col);
    $('#detail').innerHTML=plate71(order[col],row);
    $('#scenes').querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===row));
  }
  $('#scenes').innerHTML=rows.map(label=>`<button>${label}</button>`).join('');
  $('#scenes').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>show(col,i));
  $('#grid').onclick=e=>{
    const cell=e.target.closest('.cell');
    if(!cell)return;
    show(+cell.dataset.col,+cell.dataset.row);
    dialog.showModal();
  };
  $('#prev').onclick=()=>show(col-1,row);
  $('#next').onclick=()=>show(col+1,row);
  $('#close').onclick=()=>dialog.close();
  dialog.onkeydown=e=>{
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(delta){e.preventDefault();show(col+delta[0],row+delta[1])}
  };
  $('#ink71').onclick=e=>{
    const on=document.body.classList.toggle('line71');
    e.currentTarget.setAttribute('aria-pressed',on);
    e.currentTarget.textContent=on?'色を戻す':'線画で見る';
  };
  $('#blind71').onclick=e=>{
    if(blind){
      blind=false;
      e.currentTarget.textContent='元の順に戻す';
    }else if(order.join('')!=='ABCD'){
      order=Object.keys(labels);
      e.currentTarget.textContent='案名を伏せる';
    }else{
      blind=true;
      do{
        for(let i=3;i>0;i--){
          const j=Math.floor(Math.random()*(i+1));
          [order[i],order[j]]=[order[j],order[i]];
        }
      }while(order.join('')==='ABCD');
      e.currentTarget.textContent='案名を見る';
    }
    e.currentTarget.setAttribute('aria-pressed',blind);
    draw();
  };
  draw();
})();
