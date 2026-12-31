const samples=[
  ['spring','春の朝',8,'07:30','#ffab87','朝霞の向こうに、星の名残。'],
  ['summer','夏の昼',21,'13:00','#fffcd8','青空を透かして、一筋の白。'],
  ['autumn','秋の西日',33,'16:45','#ffbc69','一番星から、夕映えの田へ。'],
  ['winter','星霜の夜',45,'22:20','#fff3c7','光らなかった一代も、ここに。']
];
const buttons=document.querySelectorAll('nav button');
function show(closeUp){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',!!i===closeUp));
  for(const [i,section] of document.querySelectorAll('section').entries()){
    section.innerHTML=samples.slice(2*i,2*i+2).map(([key,name,week,time,sun,note])=>{
      const file='images/stars'+(closeUp?'-view':'')+'-'+key+'85.jpg';
      return `<figure>
        <figcaption><div><i style="--sun:${sun}"></i><h2>${name}</h2>
          <time>${time}</time><small>光の見本　第${week}週</small></div>
          <span class="route">${note}</span>
          <a href="star.html?light=${week}&amp;step=2#D" aria-label="${name}の星を辿る">星を辿る ↗</a>
        </figcaption>
        <a href="${file}"><img src="${file}" alt="${name}の山霞由来の甘み＋①　月の宴から秋の雫へ　${note}" width="${closeUp?1692:1200}" height="${closeUp?1296:800}" style="height:auto"></a>
      </figure>`;
    }).join('');
  }
}
buttons.forEach((b,i)=>b.onclick=()=>show(!!i));
show(false);
