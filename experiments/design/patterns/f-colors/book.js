'use strict';
// 第91回。表紙の風景は開くたびに今の光。一冊ずつの丸窓は、同じ版木を使い続ける。
window.books91=(()=>{
  const seasons={
    8:{sky:['#788fbb','#ffc2b1','#fff4d1'],sun:'#fffbdc',far:'#b090a0',snow:'#ffebd3',hill:'#847794',pine:'#3e5663',field:'#859658',rim:'#d2ca85',water:['#fff1cc','#eaadb3','#648499'],leaf:['#c5758d','#efa4ab','#ffdbcf','#fff0de']},
    21:{sky:['#04558e','#25a7de','#d7f7ef'],sun:'#fffff1',far:'#6196ac',snow:'#cee6dd',hill:'#397c89',pine:'#164f53',field:'#558441',rim:'#c6de64',water:['#d4f5f4','#56bdca','#208497'],leaf:['#134b46','#347134','#86b946','#d2e97f']},
    33:{sky:['#563250','#ed7147','#ffdf7b'],sun:'#fff7ba',far:'#af534d',snow:'#ffa462',hill:'#804052',pine:'#432c44',field:'#bb6729',rim:'#ffd367',water:['#ffeb92','#ff8d37','#853851'],leaf:['#772037','#bf3624','#ec6521','#ffb938']},
    45:{sky:['#040c29','#153169','#718eb9'],sun:'#fff5cc',far:'#3a5385',snow:'#b7d1f2',hill:'#243967',pine:'#0d1c40',field:'#485e84',rim:'#c3d9f9',water:['#c4d8f4','#5e84bc','#243a6c'],leaf:['#142648','#54719c','#c8dcf2','#edf5ff']}
  };
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=seed=>()=>((seed=seed*16807%2147483647)/2147483647);
  const path=(d,c,a=1)=>`<path d="${d}" fill="${c}" opacity="${a}"/>`;
  const line=(d,c,w=1,a=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${a}" fill="none" stroke-linecap="round"/>`;
  const dot=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
  const at=(x,y,k,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${art}</g>`;
  function grad(id,colors,halo=false){
    const type=halo?'radialGradient':'linearGradient';
    return `<${type} id="${id}" ${halo?'':'x2="0" y2="1"'}>`+
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+`</${type}>`;
  }
  function valley(w,s){
    const rnd=random(9143);
    const night=w===45,summer=w===21;
    let art=path('M0 0H564V155H0Z','url(#sky91)');
    if(night)art+=repeat(238,i=>at(rnd()*564,rnd()*119,.4+rnd()*.75,i%21?
      dot(0,0,.84,s.sun,.32+.68*rnd()):path('M-3 0L-.6-.6 0-4 .6-.6 3 0 .6.6 0 4-.6.6Z',s.sun)));
    art+=dot(349,78,135,'url(#halo91)')+dot(349,78,36,s.sun);
    if(night)art+=repeat(18,()=>dot(328+rnd()*39,59+rnd()*37,1+rnd()*6,'#e0b67c',.09));
    if(summer){
      for(const [x,y,k] of [[215,87,.61],[484,90,1],[562,48,.73]]){
        art+=at(x,y,k,path('M-81 8Q-79-8-62-7Q-56-32-31-24C-41-56-15-69 6-61C20-92 58-72 56-53Q90-57 89-14L142 14Z','url(#cloud91)')+
        path('M-44 0Q-44-12-25-9Q-28-24-8-20Q-5-44 15-39Q32-39 37-21Q65-36 81 0Z','url(#cloud91)'));
      }
    }
    art+=repeat(28,()=>line(`M${rnd()*548} ${18+rnd()*82}h${11+100*rnd()}`,s.sun,.35+1.8*rnd(),night?.085:.31));
    art+=path('M0 94L53 77 95 84 143 60 168 42 204 57 221 55 249 75 274 76 321 108 399 85 451 63 500 70 564 32V160H0Z',s.far)+
      path('M102 81L143 60 168 42 204 57 221 55 249 75 213 62 199 68 177 56 186 68 160 53 130 77 146 59Z',s.snow,summer?.34:.92)+
      path('M168 43L209 86 264 99 223 77 201 67 179 57 192 74Z',s.snow,.24)+
      path('M0 92L57 107 137 80 152 79 210 106 240 94 302 120 376 109 472 89 564 62V156H0Z',s.hill)+
      path('M0 84Q117 114 208 111L284 135 392 123 479 107 564 67V160H0Z',s.pine,.79);
    art+=repeat(212,i=>{
      const x=i*2.7,y=135-53*((x-284)/284)**2-rnd()*12;
      return at(x,y,.57+rnd()*.68,path('M0 0L-3 8 -1 7 -5 13 -3 12 -8 25H8L4 13 6 14 2 6 3 7Z',s.pine));
    })+path('M0 110Q250 171 564 91V156H0Z',s.pine);
    for(const [i,x] of [46,78,119,152,188,221].entries()){
      const wall=night?'#43537a':s.snow;
      art+=at(x,144-rnd()*4,.48+rnd()*.42,
        path('M-14 0v-15h33V0Z',wall)+path('M-14 0v-16l10-9 10 9V0Z',s.hill)+
        path('M-20-13l14-16h23l13 16H6L-6-25l-10 12Z',night?s.rim:'#1c2c40')+
        path('M-9 0v-12h9V0M9-5v-7h7v7',s.pine)+
        (i===2&&(night||w===33)?dot(13,-9,18,'url(#halo91)')+path('M10-6v-5h5v5','#ffce65'):''));
    }
    return art;
  }
  function paddies(w,s){
    const rnd=random(431);
    let art=path('M0 142Q105 147 240 141T564 122V312H0Z',s.pine);
    for(let i=0;i<7;i++){
      const y=146+i*8+i*i*2.95,b=5+i*2.9;
      const edge=`M0 ${y}Q125 ${y+b} 202 ${y}T390 ${y-3}L564 ${y-b}`;
      art+=path(edge+`v${b}Q374 ${y+b*.4} 269 ${y+b}T0 ${y+b*1.6}Z`,'url(#pool91)')+
        line(edge,s.rim,1.4+i*.34)+line(edge,s.field,.75+i*.16);
      art+=repeat(22,()=>line(`M${344+(rnd()-.53)*(37+i*14)} ${y-3.4+rnd()*b}h${2+rnd()*15}`,s.sun,.65+rnd()*.7,.72));
      // 同じ畦に、早苗、葉の波、穂、雪の縁。水口だけ光を通す。
      const count=w===8?27:w===45?18:138;
      art+=repeat(count,j=>{
        const x=j*564/count+rnd()*3,h=y+b*.79+Math.sin(x*.018)*b*.28-5*x/564;
        if(Math.abs(x-349)<32+i*3)return '';
        const size=(.5+i*.23)*(.63+rnd()*.58);
        if(w===45)return at(x,h,size,path('M0 1L-2-4 0-1 2-5 1 1Z',s.pine,.63));
        return at(x,h,size,path('M0 1L-4-5 0-1 1-8 1-2 4-6 2 1Z',j%3?s.field:s.rim,w===8?.86:1)+
          (w===33?line('M1-5Q3-10 6-6',s.rim,1.6):''));
      });
    }
    return art+path('M524 140Q257 166 220 177T350 204Q459 217 209 255L150 254Q433 213 344 208T203 174Q236 164 524 140',s.pine)+
      line('M524 140Q257 166 220 177T350 204Q459 217 209 255',s.rim,1.5);
  }
  function foliage(w,s){
    const rnd=random(309);
    if(w===45){
      const limb='M-4 45Q34 11 77 14T147 17Q178 10 213 5';
      let b=path('M0 0H59L94 17L29 24L0 61Z','#10152c')+line(limb,'#141a33',10)+line(limb,s.snow,5);
      for(const [d,m] of [
        ['M37 22Q73 29 100 43L135 45','M45 23Q71 27 100 41L118 43'],
        ['M95 41L110 34L134 36','M110 33L123 34'],
        ['M23 30L32 46L47 53M32 46L29 60','M35 45L43 50'],
        ['M87 15Q111 6 122 -4M109 6L139 4','M92 12L115 2'],
        ['M142 17Q166 30 192 28L216 34M179 28L203 22L226 23','M153 20Q176 28 194 27'],
        ['M195 8L222 13L244 9M220 12L235 1','M199 7L218 11'],
        ['M16 29L37 8L57 -2M67 15L83 -2','M17 26L39 6']]){
        b+=line(d,'#101934',3.1)+line(m,'#dbe7f5',2.6);
      }
      return b+path('M0 34Q20 17 32 19Q46 7 66 11Q81 8 101 15Q115 11 132 18Q57 8 0 41Z','#e7f1fc');
    }
    const bud=(c)=>w===8?repeat(5,i=>at(0,0,1,path('M0 0Q-6-4-2-7L0-6 1-8Q5-6 0 0',c),72*i))+dot(0,0,1.3,'#ad644a'):
      w===33?path('M0 0Q-8-5-5-10L-4-9 -2-14 -1-13 1-17 4-12 5-13Q8-4 0 0Z',c):
      path('M0 0Q-6-11 2-18Q8-8 0 0',c);
    let a=path('M0 0H78Q112 15 219 8Q157 27 98 21L146 47 89 27 53 22 23 49 0 50Z','#392b3e')+
      line('M0 44Q39 6 83 15T222 7',s.leaf[2],1.4);
    for(let i=0;i<24;i++){
      const x=18+i*9,y=14+Math.sin(i*.53)*12+rnd()*13-i*.56;
      a+=line(`M${x-40} 9Q${x-12} 6 ${x} ${y+16}l11 -5m-11 5l-2 9`,'#38283c',1.6);
      a+=repeat(7,j=>at(x+rnd()*36-17,y+rnd()*23-5,.56+rnd()*.7,bud(s.leaf[Math.floor(rnd()*4)]),j*53));
    }
    if(w===8||w===33)a+=repeat(w===8?23:7,()=>at(27+rnd()*265,40+rnd()*149,.42+rnd()*.55,
      w===8?path('M0 0Q-5-2-2-7Q3-4 0 0','#ffdfd9'):bud('#f7983f'),rnd()*245));
    return a;
  }
  const covers=new Map();
  function cover(){
    const w=villageSeason.week,s=seasons[w];
    if(!covers.has(w)){
      const defs=grad('sky91',s.sky)+grad('halo91',[s.sun+'cd',s.sun+'38',s.sun+'00'],true)+
        grad('cloud91',['#fffdf2','#f9ffff','#b5e3fa','#b5e3fa00'])+
        grad('pool91',s.water)+grad('hem91',[s.pine+'00',s.pine+'bc',s.pine]);
      covers.set(w,`<svg viewBox="0 0 564 312" aria-hidden="true"><defs>${defs}</defs>
        ${valley(w,s)+paddies(w,s)+foliage(w,s)+path('M0 175H564V312H0Z','url(#hem91)')}
        <image href="../f-album/assets/50-thread.svg" x="-4" y="0" width="30" height="312"/>
      </svg>`);
    }
    return covers.get(w);
  }
  // 第43回の四つの丸窓。日輪の位置と山の高さで、色を落としても巻を見分ける。
  function print(i){
    const [sky,sun,far]=[['#f6d28b','#d85f39','#a44934'],['#86c9c0','#fff6c6','#357070'],
      ['#ffb199','#ffeaac','#804869'],['#95b8db','#fff9de','#465079']][i];
    const ink='#203949',id='wood91-'+i;
    const peak=40+i*8,high=46-i*5;
    const art=dot(60,50,47,sky)+dot(41+13*i,36,18,sun)+
      path('M0 46Q39 39 63 46T120 39V88H0Z','#fff5cf',.47)+
      line('M16 26H49M76 36H109M53 23H69M85 18H107','#fff5cf',.9,.72)+
      path(`M10 62L${peak} ${high}l25 23L102 47 110 110H0Z`,far)+
      path(`M${peak-17} ${high+10}l17-10 13 12 -12-6 -4 4 1-6Z`,'#fff6db')+
      path('M0 66Q33 41 59 65T120 48V111H0Z',ink)+
      repeat(6,j=>line(`M4 ${70+4*j}q33 -4 52 0t62 1`,j%2?sky:sun,1.55))+
      path('M42 98L78 98Q61 89 32 89Z',ink)+
      repeat(3,j=>at(48+10*j,66-j*2,.97,line('M0 40Q0-13-19-6',ink,1.6)+
        repeat(6,n=>at(-18+n*2.55,-5+Math.pow(n-3,2)*.48,.98,path('M0-2Q-4 0-1 4Q2 2 0-2','#ffda8c'),n*12-41)),j*10-27));
    return `<svg viewBox="0 0 120 100" aria-hidden="true"><clipPath id="${id}"><circle cx="60" cy="50" r="45"/></clipPath>
      <circle cx="60" cy="50" r="47.5" stroke="${far}" stroke-width=".8" fill="none"/>
      <g clip-path="url(#${id})">${art}</g></svg>`;
  }
  function setup(draw){
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind',e.target.checked);
    brand88.setup(draw);
  }
  function paint(board){
    brand88.paint(board,'books');
    const w=villageSeason.week;
    board.dataset.light=w;
    const bound=board.querySelector('.records.B');
    if(!bound)return;
    // 針穴は紙幅に追従。綴じ糸と表紙の影は、文字や判の上に置かない。
    const stitch=line('M0 9H129M13 0V9M47 0V9M82 0V9M116 0V9','#412933',2.3)+
      line('M0 8H129M12.5 0V9M46.5 0V9M81.5 0V9M115.5 0V9','#ffe0a7',.84);
    const holes=repeat(4,j=>dot([13,47,82,116][j],9,2.7,'#533332'));
    for(const b of bound.querySelectorAll('.binding'))
      b.innerHTML=`<svg viewBox="0 0 129 14" preserveAspectRatio="none" aria-hidden="true">${holes+stitch}</svg>`;
    // 紙の上にひとつだけ、外の季節の痕跡を置く。
    const twig=path('M-1 0Q39 10 44 52L41 51Q37 20-1 13Z',seasons[w].pine);
    const fleck=path('M0 0Q-8-9-2-14L1-12 4-14Q8-7 0 0','#e78f9e')+line('M0 0L1-9','#ffd4c5',1);
    const leaf=path('M0 0Q-12-15 0-28Q14-14 0 0','#143b36');
    const light={
      8:at(34,204,1.2,fleck,38)+at(44,209,.67,fleck,116),
      21:'<g opacity=".16">'+twig+repeat(7,i=>at(3+i*6,7+i*i*1.1,1.2,leaf,119+i*29))+
        at(564,312,1,twig+repeat(6,i=>at(i*6,11+i*i,1,leaf,100+i*39)),180)+'</g>',
      33:path('M0 0H243L43 312H0ZM282 0H300L100 312H82ZM511 0H564V312H311Z','#6d261d',.18),
      45:path('M0 0H564V98L0 301Z','#cce9ff',.19)+path('M535 133L564 123V130L535 140Z','#fdfbe7',.36)
    };
    bound.insertAdjacentHTML('beforeend',`<svg class="outside" viewBox="0 0 564 312" aria-hidden="true">${light[w]}</svg>`);
  }
  return {paint,setup,cover,print};
})();
