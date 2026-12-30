'use strict';
// 第70回の標本。ひと握りは標本写真。袋の単位数や星から格を推測しない。
const seedPage70=(()=>{
  const art=new URL('images/',document.currentScript.src);
  const rankIndex=rank=>Math.max(0,handful.grades.indexOf(rank));
  const image=i=>new URL(i+'.jpg',art).href;
  function mount(title,level){
    return `<div class="mount70"><span class="rank70">${handful.grades[level]}</span>
      <button type="button" class="print70" aria-label="${title}の種籾を拡大" data-zoom70="${title}">
        <img src="${image(level)}" alt="筵に広げた${title}の種籾">
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8M10 6v8"/></svg>
      </button></div>`;
  }
  function page({title,caption,note,rank,stars,foot,extra=''}) {
    return `<div class="sample70">
      <div class="bookline">${icon('seed')}<div>${caption}<strong>${title}</strong><p>${note}</p></div></div>
      ${mount(title,rankIndex(rank))}
      <div class="study">＋ FIG. 03　/　SEED
        <svg viewBox="-180 -180 360 360" aria-label="一粒の線画" role="img">
          <circle r="148" fill="white" stroke-dasharray="3 5"/><path d="M-165 0H165M0 -165V165" stroke="#ccc"/>
          ${seed(1.05)}
        </svg>
        <b>${stars==null?foot:'種籾の秘めたる力　'+'★'.repeat(stars)+'☆'.repeat(5-stars)}</b>
      </div>${extra}</div>`;
  }
  // 手帳の再描画や詳細ダイアログと分離し、閉じると押した挿絵に戻す。
  document.addEventListener('click',event=>{
    const print=event.target.closest('[data-zoom70]');
    if(!print)return;
    print.focus({preventScroll:true});
    const modal=document.createElement('dialog');
    modal.id='loupe70';
    modal.setAttribute('aria-labelledby','caption70');
    modal.innerHTML='<form method="dialog"><strong id="caption70"></strong><button autofocus>閉じる　×</button></form>';
    modal.querySelector('strong').textContent=print.dataset.zoom70+'　／　'+print.parentElement.querySelector('.rank70').textContent;
    modal.append(print.querySelector('img').cloneNode());
    modal.addEventListener('close',()=>modal.remove(),{once:true});
    document.body.append(modal);
    modal.showModal();
  });
  return {page,mount};
})();
