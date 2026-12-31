const growth=document.querySelector('[data-growth]')!==null;
const grass=document.querySelector('[data-grass]')!==null;
const stages={spring:'水面に、ふた株の若苗。',summer:'風を受けて、青々と。',winter:'刈り株に、ひとひらの雪。'};
if(grass)stages.winter='枯れ草の向こうに、灯りがひとつ。';
const samples=[
  ['spring','春の朝',8,'07:30','#e9845f','花の向こうに、朝の月。'],
  ['summer','夏の昼',21,'13:00','#fffcd8','雲よりも白い、昼の月。'],
  ['autumn','秋の西日',33,'16:45','#ffbc69','西日が残るうちに、月が昇る。'],
  ['winter','星霜の夜',45,'22:20','#fff3c7','二枚の田に、ひとつの月。']
];
const buttons=document.querySelectorAll('nav button');
function show(closeUp){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',!!i===closeUp));
  for(const [i,section] of document.querySelectorAll('section').entries()){
    section.innerHTML=samples.slice(2*i,2*i+2).map(([key,name,week,time,sun,note])=>{
      if(growth&&stages[key])note=stages[key];
      const file='images/parents'+(grass?'-grass':growth?'-growth':'')+(closeUp?'-view':'')+'-'+key+'83.jpg';
      return `<figure>
        <figcaption><div><i style="--sun:${sun}"></i><h2>${name}</h2>
          <time>${time}</time><small>${growth?'季節':'光'}の見本　第${week}週</small></div>
          <span class="route">${note}</span>
          <a href="pair.html?${grass?'growth=grass&':growth?'growth=1&':''}light=${week}#D-manual" aria-label="${name}の親を選ぶ">親を選ぶ ↗</a>
        </figcaption>
        <a href="${file}"><img src="${file}" alt="${name}の忘れ香と夕凪　${note}" width="${closeUp?1692:1200}" height="${closeUp?684:800}" style="height:auto"></a>
      </figure>`;
    }).join('');
  }
}
buttons.forEach((b,i)=>b.onclick=()=>show(!!i));
show(false);
