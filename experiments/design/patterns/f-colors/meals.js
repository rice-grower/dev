const samples=[
  ['spring','春の朝',8,'07:30','#ffab87','水を張った田に、朝日が一本。'],
  ['summer','夏の昼',21,'13:00','#fffcd8','青田の向こうに、雲の峰。'],
  ['autumn','秋の西日',33,'16:45','#ffbc69','茶碗のあいだまで、夕焼け。'],
  ['winter','星霜の夜',45,'22:20','#fff3c7','消えかけた湯気の向こうに、一軒の灯。']
];
const buttons=document.querySelectorAll('nav button');
function show(closeUp){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',!!i===closeUp));
  for(const [i,section] of document.querySelectorAll('section').entries()){
    section.innerHTML=samples.slice(2*i,2*i+2).map(([key,name,week,time,sun,note])=>{
      const file='images/meals'+(closeUp?'-view':'')+'-'+key+'84.jpg';
      return `<figure>
        <figcaption><div><i style="--sun:${sun}"></i><h2>${name}</h2>
          <time>${time}</time><small>光の見本　第${week}週</small></div>
          <span class="route">${note}</span>
          <a href="meal.html?light=${week}#D-pair" aria-label="${name}の二膳を比べる">二膳を比べる ↗</a>
        </figcaption>
        <a href="${file}"><img src="${file}" alt="${name}の山霞二膳　${note}" width="${closeUp?1692:1200}" height="${closeUp?888:800}" style="height:auto"></a>
      </figure>`;
    }).join('');
  }
}
buttons.forEach((b,i)=>b.onclick=()=>show(!!i));
show(false);
