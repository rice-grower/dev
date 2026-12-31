'use strict';
// 第38回。二つの器の位置と大きさは収量や食味に依存させない。
const harvestCovers=(()=>{
  const titles={A:'朱塗りの食べ比べ膳',B:'二年分の試食帖',C:'甘みの標本室',D:'ふたつの秋、ひとつの朝'};
  const symbols={
    D:'M2 15h20M6 15a6 6 0 0 1 12 0M12 2v3M3 6l2 2M21 6l-2 2M6 18h12M9 21h6',
    A:'M2 11h20q-1 8-10 8T2 11ZM9 21h6M4 11q1-5 5-4 3-5 6 0 4-1 5 4',
    B:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1',
    C:'M9 3h6M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10M10 18h1'
  };
  function tabs(active,view){
    const tab=(id,name)=>`<button data-sheet="${id}" aria-pressed="${id===active}">${name}</button>`;
    const covers=view.length===1?Object.entries(symbols).map(([k,d])=>
      `<button data-cover="${k}" aria-label="${titles[k]}" title="${titles[k]}" aria-pressed="${active==='cover'&&view===k}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>
      </button>`).join(''):tab('cover','表紙');
    return `<div class="tabs38" role="group" aria-label="比較の見方">${covers}${tab('taste','食味六項目')}${tab('factor','公開因子')}</div>`;
  }
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,c,stroke='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line=(d,c,w)=>path(d,'none',c,w);
  const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const group=(t,body)=>`<g transform="${t}">${body}</g>`;
  const place=(x,y,z,body)=>group(`translate(${x} ${y}) scale(${z})`,body);
  function gradient(id,colors,vert=false){
    return `<linearGradient id="${id}" x2="${vert?0:1}" y2="${vert?1:0}">${colors.map((c,i)=>
      `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  // 固定した粒の並びで、相手を替えても盛りの良さが変わらないようにする。
  function rice(top=false,paint){
    let seed=275;
    const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
    const kernels=Array.from({length:top?268:206},(_,i)=>{
      const r=Math.sqrt(rnd()),angle=6.283*rnd();
      const x=r*Math.cos(angle),y=r*Math.sin(angle);
      const px=+(x*(top?64:98)).toFixed(1);
      const py=+(top?y*64:y*33-9*(1-x*x)).toFixed(1);
      const color=['#efe2c5','#fff8e8','#fffdf5','#f9f1db','#fffbed'][Math.floor(rnd()*5)];
      const angleDeg=Math.round(rnd()*150-75);
      return [py,group(`translate(${px} ${py}) rotate(${angleDeg})`,
        paint ? paint({i,px,py,angleDeg,color}) :
        oval(0,1,8,4.8,'#ad875b66')+oval(0,0,8,4.6,color)+line('M-5 0Q-3 -3 3 -2','#ffffffcf',1.6))];
    });
    return oval(0,top?0:-5,top?67:99,top?67:33,'#e9dbbf')+kernels.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
  }
  // 俯瞰の試食帖は268粒のまま、前後の距離だけを一膳に合わせる。
  const paint=cookedRice72.paint();
  const mound=rice(false,paint),topRice=rice(true,g=>paint({...g,py:g.py*.5-10}));
  function flower(x,y,z,c){
    return place(x,y,z,repeat(5,i=>group('rotate('+72*i+')',oval(0,-6,4,6,c)))+oval(0,0,2,2,'#edbc76'));
  }
  function bowl(k,grains=mound,steam=true){
    const outline='M-112 0Q-92 28 0 28Q92 28 112 0Q99 78 0 82Q-99 78 -112 0';
    const glaze='url(#glaze'+k+')';
    const design=k==='A'?repeat(13,i=>{
      const x=i*14-84;
      return group('translate('+x+' '+(36-x*x*.0018)+') rotate('+(x*.35)+')',
        path('M-6 0L0 24 6 0 0 7Z','#285678')+oval(0,0,2,2,'#385777'));
    }):k==='C'?repeat(23,i=>{
      const x=i*9-99;
      return line(`M${x} ${34-x*x*.0017}l${-x*.3} ${42-x*x*.002}`,'#437d81',1.5);
    }):repeat(4,i=>flower(-65+43*i,44+(i%2)*12,.78,'#efdbac')+
      line(`M${-60+43*i} 52q20 -20 25 -10t-8 9`,'#e0c999',1.5));
    return `<g>${oval(0,89,106,13,'#1815294d')}${oval(0,89,58,9,'#19142780')}
      ${path('M-40 69v17Q0 102 40 86V69',glaze,'#474740')}
      ${line('M-39 84Q0 98 39 84','#bd995d',3)}
      ${oval(0,0,112,29,'#fff2de')}${grains}
      ${path(outline,glaze,'#433926',1.5)}${design}
      ${line('M-111 2C-87 38 87 38 111 2','#fff7df',4)}
      ${line('M-110 7C-86 43 86 43 110 7',k==='A'?'#2c5577':'#d4b478',2.5)}
      ${line('M-84 48Q-4 102 84 48',k==='A'?'#265073':'#d8b475',2)}
      ${!steam?'':repeat(3,i=>group('translate('+(i-1)*34+' '+(i===1?-46:-40)+')',
        path('M0 0C28 -23 -20 -32 5 -57C-32 -32 17 -19 0 0','#fffaf16b')))}</g>`;
  }
  function lacquer(){
    return gradient('tray38',['#341923','#9e3828','#792622','#461d22'],true)+
      rect(0,0,564,380,'#281c20')+
      '<rect x="12" y="12" width="540" height="356" rx="24" stroke="#c49a65" stroke-width="2" fill="url(#tray38)"/>'+
      '<rect x="19" y="19" width="526" height="342" rx="19" fill="none" stroke="#c67d50"/>'+
      repeat(32,i=>line('M22 '+(38+i*9)+'q260 -5 520 0','#efbb9720'))+
      line('M282 30v212','#ffc78e66')+
      [0,1].map(i=>group('translate('+(i?564:0)+' 0) scale('+(i?-1:1)+' 1)',
        line('M13 98Q29 54 119 24M58 51L62 26M34 69L88 63','#d49e62',1.5)+
        flower(42,65,.95,'#f8debe')+flower(61,37,.7,'#ed996f')+flower(90,64,.5,'#f5cd88'))).join('')+
      oval(165,343,14,19,'#e2c59d')+oval(165,343,9,17,'#f4e4c6')+
      repeat(2,i=>place(100,334+i*12,1,path('M0 0L350 -2V6L0 3Z','#241725','#dea467')+rect(300,-1,4,7,'#cf9e54')+rect(308,-1,2,7,'#cf9e54')));
  }
  function notebook(){
    return rect(0,0,564,380,'#655439')+rect(6,5,552,370,'#b59c74')+rect(9,4,546,367,'#fbf4df')+
      gradient('fold38',['#efd9af00','#72553666','#fff7df00'])+rect(246,4,72,367,'url(#fold38)')+
      repeat(11,i=>line('M20 '+(34+31*i)+'h244m36 0h244','#96795d38'))+
      repeat(9,i=>line('M273 '+(34+39*i)+'h18','#735230',3))+
      [0,1].map(i=>place(i?422:142,125,1,
        repeat(3,j=>group('rotate('+(j*96+i*21)+')',path('M-57 32Q-140 43 -95 -43Q-70 -36 -57 32','#749068')+
          line('M-61 32L-95 -43M-79 -6l-24 -6M-84 -17l6 -10','#eeead0'))))).join('');
  }
  function topView(){
    return oval(4,6,91,91,'#382b1e45')+oval(0,0,91,91,'#435d69')+oval(0,0,89,89,'#f6f5e6')+
      repeat(32,i=>group('rotate('+11.25*i+')',path('M-6 -86Q-4 -74 0 -76Q4 -74 6 -86L0 -81Z','#417084')))+
      oval(0,0,74,74,'#3b5b6d')+topRice;
  }
  function lab(){
    return rect(0,0,564,380,'#103337')+repeat(35,i=>line('M'+(10+i*16)+' 0v380','#94cabe16'))+
      repeat(24,i=>line('M0 '+(6+i*16)+'h564','#94cabe16'))+
      line('M282 20v340M24 228H540','#b1d7cd88')+
      [146,418].map(x=>place(x,116,1,repeat(60,i=>group('rotate('+i*6+')',line('M0 70v'+(i%5?3:7),'#89b9ad',1.5)))+
        '<circle r="67" fill="none" stroke="#79aba4"/>')).join('');
  }
  function morning(){
    const ridge=(d,c)=>path(d+'V204H0Z',c);
    const pine=(x,y,h,c)=>place(x,y,h/50,path('M0 -50L-9 -25 -5 -27 -13 -12 -7 -15 -16 0 16 0 7 -15 13 -12 5 -27 9 -25Z',c));
    const clouds=repeat(19,i=>oval(i*97%560,20+i*31%74,10+i*9%62,i%3+1,'#fff9df73'));
    const village=[64,207,335,368,479].map((x,i)=>place(x,151+4*(i%3),.7+i*.08,
      rect(-13,-12,26,13,'#f4d499')+path('M-19 -11L-10 -21H11L19 -11Z','#534552')+
      rect(-7,-8,6,8,'#594957')+rect(3,-8,7,5,'#fff8b9'))).join('');
    return gradient('sky38',['#66689b','#f1a289','#ffe6ac','#f5cf82'],true)+
      rect(0,0,564,213,'url(#sky38)')+clouds+
      oval(282,92,62,62,'#ffdc8833')+oval(282,92,47,47,'#ffe29257')+oval(282,92,37,37,'#fff9d4')+
      ridge('M0 77L59 56 94 84 153 68 231 106 268 97 309 112 377 72 401 76 435 57 514 70 564 60','#ae8085')+
      ridge('M0 58L44 72 55 69 107 106 173 85 244 121 287 133 352 115 408 87 438 95 496 64 564 75','#7e657a')+
      path('M0 83Q152 105 245 136L381 142 564 98V162H0Z','#eab49a')+
      ridge('M0 96L84 106 142 127 223 145 352 142 413 121 451 116 501 97 564 103','#59566b')+
      repeat(74,i=>pine((i*47)%564,155,10+Math.abs(282-i*47%564)*.09+(i*31)%14,'#48495c'))+
      gradient('haze38',['#ffdaa000','#ffe0a8'],true)+rect(0,104,564,51,'url(#haze38)')+
      rect(0,155,564,52,'#e4ac54')+village+
      repeat(6,i=>path(`M0 ${154+i*7} Q${320-i*8} ${160+i*10} 564 ${149+i*9}v4Q280 ${164+i*10} 0 ${155+i*7}`,i%2?'#846443':'#835446'))+
      path('M279 155L265 162H305L275 168 245 173H272L230 202H319L292 195 322 181H294L313 170Z','#ffdc8e')+
      repeat(8,i=>line('M'+(273-i*5)+' '+(159+i*6)+'h'+(18+i*9),'#fff0be',2))+
      line('M199 49q9 -4 14 3q3 -8 12 -8M223 34q5 -1 9 4q3 -7 8 -5M337 63q5 -2 9 3q4 -7 10 -6','#584255',1.7)+
      [0,1].map(i=>group('translate('+(i?564:0)+' 0) scale('+(i?-1:1)+' 1)',
        repeat(6,j=>pine(24+j*10,194,120-j*16+(j*7)%21,'#313342'))+
        path('M40 0Q60 27 133 33Q73 32 30 14ZM60 17L70 69 52 12','#3c2d37')+
        repeat(68,j=>group('translate('+(36+j*43%100)+' '+(j*71%46)+' ) rotate('+(j*71%180)+')',
          path('M-12 0Q0 -8 12 0Q0 7 -12 0',['#9e4032','#702a30','#d76d37','#d5933e'][j%4])))+
        rect(0,0,31,206,'#ffe5bc')+repeat(4,j=>rect(0,22+j*48,32,4,'#513439'))+rect(28,0,10,206,'#442d31')+rect(0,0,6,206,'#483033'))).join('')+
      rect(0,198,564,9,'#352530')+rect(0,207,564,173,'#8d4d32')+
      gradient('table38',['#472837','#9e5939','#ffc37e','#9e5939','#472837'])+rect(0,207,564,173,'url(#table38)')+
      repeat(52,i=>line(`M${i*113%430} ${208+i*19%170}q78 -3 240 0`,'#55222059',i%4===0?2:1))+
      gradient('shade38',['#351c2200','#301b23','#241623'],true)+rect(0,242,564,138,'url(#shade38)');
  }
  // 描き直すのは比較相手の有無が変わるときだけ。グラデーションの識別子は四案で分ける。
  const art={};
  function illustration(k,paired){
    const id=k+paired;
    if(!art[id]){
      const colors={A:['#8c999e','#faf7eb','#fffff6','#eaded4','#91959c'],C:['#173e48','#426c73','#518083','#27454b','#112433'],D:['#17172d','#29334c','#365279','#202d4c','#130f23']};
      const [x,y,z]=({A:[150,149,.9],B:[142,125,1],C:[146,118,.61],D:[145,194,1]})[k];
      // 仕上げ帖の「原案」だけは比較用の旧い楕円を残す。仕上げ時はヨリの器が重なる。
      const original=k==='D'&&document.body.dataset.scene==='bowl';
      const serving=k==='B'?topView():bowl(k,original?rice():mound);
      const dish=serving.replaceAll('url(#pearl','url(#pearl'+k);
      art[id]=`<svg viewBox="0 0 564 380" width="564" height="380" aria-hidden="true">
        <defs>${cookedRice72.pearl.replaceAll('id="pearl','id="pearl'+k)}</defs>
        ${colors[k]?gradient('glaze'+k,colors[k]):''}${({A:lacquer,B:notebook,C:lab,D:morning})[k]()}
        ${place(x,y,z,dish)}${paired?place(564-x,y,z,dish):''}</svg>`;
    }
    return art[id];
  }
  function render(k,study,seasonArt){
    function ticket(r,other){
      const mark=other?'○':'●';
      if(!r)return '<div class="empty38">＋ 比較相手を探す</div>';
      const heading=`<span class="year38">${mark} ${r.year}年目　${r.name}</span>`;
      const sweet=`<span class="sweet38">甘み <strong>${r.values[0]}</strong></span>`;
      const status=`<span class="status38">${study.status(r)}</span>`;
      const note=`<span class="note38">${r.note.replace(/([。、])(?=.)/,'$1<br>')}</span>`;
      const stats=`<span class="stats38"><span>粘り <b>${r.values[3]}</b></span><span>香り <b>${r.values[2]}</b></span></span>`;
      const fact=`<span class="fact38"><small>甘みの公開因子</small>${r.factor.replace(/。(?=.)/,'。<br>').replace('公開因子は','<br>公開因子は')}</span>`;
      const label=`<span class="label38">${heading}${status}</span>`;
      return ({A:label+sweet+stats,B:label+sweet+note,C:label+sweet+fact,D:label+sweet})[k];
    }
    const {origin,other}=study.s;
    return `<div class="cover38 art${k}">${k==='D'&&seasonArt?seasonArt(!!other):illustration(k,!!other)}
      <div class="dish38">${ticket(origin,false)}</div>
      <button class="dish38" data-do="search" title="比較相手を探す" aria-description="比較相手を探す">${ticket(other,true)}</button></div>`;
  }
  // 第72回の試し炊き。表紙と同じ206粒、同じ器を使って米の描き方だけを替える。
  function breakfast(paint,steam=true){
    return {back:morning()+gradient('glazeD',['#17172d','#29334c','#365279','#202d4c','#130f23']),
      dish:bowl('D',rice(false,paint),steam)};
  }
  return {render,tabs,titles,breakfast};
})();
