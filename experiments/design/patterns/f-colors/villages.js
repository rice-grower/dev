const samples=[
  ['spring','春の朝',8,'07:30','#ffab87','朝靄を抜けると、有明の月。'],
  ['summer','夏の昼',21,'13:00','#fffcd8','雲の峰のあいだに、白い月。'],
  ['autumn','秋の西日',33,'16:45','#ffbc69','稲波の向こう、月が昇る。'],
  ['winter','星霜の夜',45,'22:20','#fff3c7','雪の里。七十五年前の一粒。']
];
const buttons=document.querySelectorAll('nav button');
function show(closeUp){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',!!i===closeUp));
  for(const [i,section] of document.querySelectorAll('section').entries()){
    section.innerHTML=samples.slice(2*i,2*i+2).map(([key,name,week,time,sun,note])=>{
      const file='images/villages'+(closeUp?'-view':'')+'-'+key+'86.jpg';
      return `<figure>
        <figcaption><div><i style="--sun:${sun}"></i><h2>${name}</h2>
          <time>${time}</time><small>光の見本　第${week}週</small></div>
          <span class="route">${note}</span>
          <a href="village.html?light=${week}#D-late" aria-label="${name}の里を訪ねる">里を訪ねる ↗</a>
        </figcaption>
        <a href="${file}"><img src="${file}" alt="${name}の月の出る里　山霞から月白へ　${note}" width="${closeUp?1692:1200}" height="${closeUp?924:800}" style="height:auto"></a>
      </figure>`;
    }).join('');
  }
}
buttons.forEach((b,i)=>b.onclick=()=>show(!!i));
show(false);
