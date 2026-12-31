'use strict';
// 第40回。進行と農作業は第28回のまま。絵には選択中の行き先と最初の節目を渡す。
const timeCovers=(()=>{
  const titles={A:'三枚の季節札',B:'四十八週の星時計',C:'田園線の切符',D:'畦道の向こうへ'};
  function tabs(cover,view){
    const icons={
      A:'M7 4H17V20H7ZM4 6L1 18 4 19M20 6L23 18 20 19M10 9H14M10 13H14',
      B:'M12 3a9 9 0 1 0 .01 0M12 6V12L16 15',
      C:'M5 3H19V17H5ZM5 11H19M12 3V11M8 14H9M15 14H16M8 17L4 22M16 17L20 22M7 20H17',
      D:'M12 3V22M4 5H18L21 8 18 11H4ZM19 14H6L3 17 6 20H19Z'
    };
    const buttons=view.length===1?['C','A','B','D'].map(k=>
      `<button data-cover="${k}" aria-label="${titles[k]}" title="${titles[k]}" aria-pressed="${cover&&view===k}">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">${line(icons[k],'currentColor',1.7)}</svg></button>`).join(''):
      `<button data-sheet="cover" aria-pressed="${cover}">表紙</button>`;
    return `<div class="tabs40" role="group" aria-label="時の見方">${buttons}
      <button data-sheet="route" aria-pressed="${!cover}">進行予定</button></div>`;
  }
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w)=>path(d,'none',c,w);
  const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>oval(x,y,r,r,c);
  const ring=(x,y,r,c,w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const box=(x,y,w,h,c,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const group=(t,a)=>`<g transform="${t}">${a}</g>`;
  const place=(x,y,z,a)=>group(`translate(${x} ${y}) scale(${z})`,a);
  const text=(x,y,t,c,size=15,cls='',anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" class="${cls}">${t}</text>`;
  const wash=(id,colors,vertical=true)=>`<linearGradient id="${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((c,i)=>
    `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const ribbon=(x,y)=>place(x,y,1,path('M-10 0H10V33L0 26 -10 33Z','#b33826','#ffe7b3')+line('M0 4V20M-5 7l5 5 5-5M-5 13l5 5 5-5','#ffe7b3',1.6));
  const bird=(x,y,z,c)=>place(x,y,z,line('M-12 -3Q-4 -4 0 2Q3 -5 12 -7',c,2));
  const sprig=(x,y,z,c)=>place(x,y,z,path('M0 0Q-4 -16 -14 -18Q-4 -17 0 -7Q-3 -18 3 -26Q1 -18 2 -6Q7 -17 14 -15Q6 -12 2 0Z',c));
  const grain=(x,y,z,c)=>place(x,y,z,
    line('M0 0Q-2 -95 26 -96Q46 -98 48 -58',c,1.8)+
    path('M0 0Q-18 -67 -40 -69Q-15 -68 3 -12Q12 -55 35 -64Q16 -48 3 0',c)+
    repeat(12,i=>group(`translate(${22+i*2.5} ${-96+i*i*.32}) rotate(${i*5-36})`,oval(-3,4,2.5,6,c)+oval(3,1,2.6,6,c))));
  const flower=(x,y,z,c)=>place(x,y,z,repeat(5,i=>group('rotate('+i*72+')',path('M0 0Q-9 -6 -2 -12L0 -9 2 -12Q9 -6 0 0',c)))+dot(0,0,2,'#ffcd7b'));
  function rng(seed){
    return ()=>{seed=seed*16807%2147483647;return seed/2147483647};
  }
  // 期限や収穫と到着が重なっても、同じ週を二度進めない。
  function route({s,o,stop,short,season}){
    const span=o.to-s.now,continuing=o.id==='resume';
    const point=(label,w,detail='')=>({label,w,date:short(w),season:season(w),detail});
    const current={...point(s.plan?'中断した週':'出発',s.now),current:true};
    const goal=point(span?'到着予定':'今週の作業',o.to,span?'':o.now);
    if(continuing&&!stop){
      current.detail='残り '+span+'週';
      return [point('元の出発',s.plan.from),current,goal];
    }
    const mid=stop?point(stop.label,stop.at,stop.at===o.to?'到着週に選ぶ':stop.at===38?'週末に処理':'残り '+(o.to-stop.at)+'週'):
      {label:span?'途中の作業':'同じ週',date:span?'なし':'進行なし',detail:span?'＋'+span+'週':'±0週'};
    return [current,mid,goal];
  }
  // 札の背景は暦を表す。同じ夏でも一枚目は苗、三枚目は水面で描く。
  function print(season,i){
    const colors={春:['#ffe5c2','#df8373','#978b99','#695a67'],夏:['#8dcfc2','#fff6cd','#4b8378','#22585a'],
      秋:['#ffcf7c','#fff2bd','#b55839','#773e30'],冬:['#9cb6cf','#fff8ec','#647893','#293b57']};
    if(!season)return box(0,0,150,114,'#244743')+repeat(9,j=>line('M0 '+(8+j*12)+'q75 -8 150 0','#ebddaa33'))+
      ring(75,57,38,'#e5bf80')+path('M42 64L65 70 112 37 80 72 85 87 68 75Z','#f9eacb')+line('M68 75L112 37','#947748');
    const [sky,sun,ridge,near]=colors[season];
    let front='';
    switch(season){
      case '春':front=line('M1 107Q10 47 93 21M28 65L22 25M36 52L102 58',near,5)+
        repeat(15,j=>flower(19+j*47%91,17+j*31%52,.5+(j%3)*.33,['#fff0db','#c85550','#faab9d'][j%3]));break;
      case '夏':front=repeat(10,j=>line('M'+(j*37%100)+' '+(69+j*4)+'h46','#f5eda1',1.3))+
        (i===0?repeat(9,j=>sprig(17+j*43%118,84+j*13%30,.44+j%3*.18,near)):
          bird(36,32,.72,near)+bird(56,21,.45,near)+bird(78,35,.56,near));break;
      case '秋':front=repeat(8,j=>grain(14+j*15,122,.44+j%3*.21,j%2?near:'#f6c260'));break;
      case '冬':front=path('M0 102Q65 75 150 93V114H0Z','#f7f1df')+
        repeat(36,j=>dot(j*73%148,5+j*43%96,j%3+.6,'#fffeeede'));break;
    }
    return box(0,0,150,114,sky)+dot(105,34,25,sun)+
      path('M0 48L36 31 80 62 114 45 150 58V85H0Z',ridge)+
      path('M0 50Q38 73 85 66T150 58V80H0Z',near)+
      path('M0 75Q83 65 150 71V114H0Z',season==='秋'?'#d67f37':sky)+front;
  }
  function cards(nodes,{s}){
    const red='#973820',ink='#303733';
    return wash('grain40',['#432d26','#79462b','#4c2821'])+box(0,0,564,300,'url(#grain40)')+
      repeat(92,i=>line(`M${i*97%364} ${i*61%300}q80 -5 255 2`,'#f5ab6129'))+
      line('M0 145Q120 163 282 145T564 144','#d9935b',4)+
      nodes.map((n,i)=>group(`translate(${20+i*180} ${s.plan?46:32}) rotate(${[-3,1,3][i]} 82 104) scale(1 ${s.plan ? .88 : 1})`,
        box(3,5,164,236,'#1a102680','none',4)+box(0,0,164,236,'#fcf2d7','#b4966c',4)+
        `<clipPath id="print40-${i}">${box(7,8,150,114,'white')}</clipPath><g clip-path="url(#print40-${i})">${place(7,8,1,print(n.season,i))}</g>`+
        (n.season?box(15,16,25,28,red,'#fff2c6')+text(27.5,36,n.season,'#fff7ce',16,'serif40'):'')+
        (n.current?ribbon(134,-1):'')+
        text(82,151,n.label,i===1?red:ink,16,'serif40')+
        line('M16 162H148','#c0af89')+text(82,188,n.date,ink,17,'bold40')+
        text(82,215,n.detail||(n.current?'現在地':i===0?'出発の札':'行き先の札'),i===1?red:'#73644f',13))).join('');
  }
  function stars(nodes,{s,o,stop,week}){
    const span=o.to-s.now,gold='#f8d693',mint='#84e2de';
    const turn=(w,body)=>group('rotate('+((week(w)-1)*7.5)+')',body);
    const dotAt=(x,y)=>dot(x,y,6,mint);
    const points=nodes.map((n,i)=>place(292,54+i*78,1,
      (n.current?dotAt(8,6):i===2?path('M8 -2L16 6 8 14 0 6Z','#fff7d5'):i===1&&stop?ring(8,6,6,gold,2):line('M2 6H14','#a3b6c2',2))+
      text(28,10,n.label,n.current?mint:gold,15,'bold40','start')+
      text(28,38,n.date,'#fff8dd',20,'serif40','start')+
      (i<2?line('M0 55H244','#ebd19e47'):'')+
      (n.detail?text(240,10,n.detail,'#e8d9b9',13,'','end'):''))).join('');
    const orbit=dot(0,0,122,'#172a45bb')+ring(0,0,122,gold)+ring(0,0,118,'#c7ae8180')+ring(0,0,83,gold)+
      repeat(48,i=>turn(i+1,line('M0 -116v'+(i%4===0?9:5),gold,i%4===0?2.5:1)))+
      repeat(12,i=>place(Math.sin(i*Math.PI/6)*98,-Math.cos(i*Math.PI/6)*98,1,text(0,5,1+i*4,'#e1d0b0',13)))+
      ring(0,0,68,'#597289',8)+
      turn(s.now,`<circle r="68" transform="rotate(-90)" fill="none" stroke="${mint}" stroke-width="5" pathLength="48" stroke-dasharray="${span} 48"/>`)+
      turn(s.now,dotAt(0,-68))+turn(o.to,path('M0 -88L7 -81 0 -74 -7 -81Z','#fffbef'))+
      (stop?turn(stop.at,ring(0,-68,9,'#202d47',5)+ring(0,-68,8,gold,3)):'')+
      dot(0,-29,12,gold)+dot(5,-33,10,'#1c2d47')+
      text(0,13,span?'＋'+span:'0','#fff3cb',34,'serif40')+text(0,39,'週  ／  48',gold,14);
    return wash('blue40',['#0e1831','#27385a','#112738'])+box(0,0,564,300,'url(#blue40)')+
      repeat(205,i=>dot(i*79%564,i*1171%300,.5+i%3*.29,'#d7edff73'))+
      repeat(16,i=>place(i*113%564,i*173%296,.6+i%2*.4,path('M0 -6L1 -1 5 0 1 1 0 6 -1 1 -5 0 -1 -1Z',gold)))+
      place(143,150,s.plan ? .91 : 1,orbit)+line('M276 36V264','#edd89f59')+points;
  }
  const roof=(x,y,z,wall,shade)=>place(x,y,z,box(-17,-16,34,16,wall)+path('M-23 -15L-11 -28H11L23 -15Z',shade)+
    line('M-22 -15L-11 -28H12','#ffdbc3',2)+box(-10,-10,7,10,shade)+box(4,-11,9,6,'#ffde8c'));
  function cloud(x,y,z,c){
    return place(x,y,z,path('M-64 0Q-58 -10 -38 -9Q-37 -22 -20 -19C-15 -47 22 -52 27 -23Q43 -27 48 -12Q71 -16 89 0Z',c));
  }
  // 田園線の車両。第45回では手帳の窓からも見える。
  function localTrain(x,y,scale){
    return place(x,y,scale,
      path('M-33 14L3 0V43L-33 30Z','#453f3c')+path('M-32 15L3 2V38L-32 28Z','#e4ce9b')+
      path('M-32 23L2 24V38L-32 28Z','#ab3e2c')+
      repeat(5,i=>path(`M${-30+i*6} ${16-i*2}l4 -1v${6+i*2}h-4Z`,'#284756'))+
      box(10,-3,29,5,'#41575d','none',1)+box(4,35,44,7,'#23353a','none',2)+
      box(0,0,52,39,'#fff4cb','#383a37',4)+box(0,24,52,14,'#cd4226')+
      box(1,32,50,2,'#ffa947')+box(12,2,28,5,'#303e3f','none',1)+
      [3,35].map(x=>box(x,9,14,13,'#21434f','none',1)+line('M'+(x+2)+' 18l7 -7','#69949b',2)+
        dot(x+6,28,3,'#8c3729')+dot(x+6,28,2,'#fff6b2')).join('')+
      box(20,8,12,29,'none','#5b4637',1)+box(22,10,8,12,'#2a4b56')+box(22,37,8,7,'#213337'));
  }
  // 山霞駅。ホームの縁、レール、枕木の間隔は同じ消失点から取る。
  function railway(seat,paint){
    const rand=rng(40);
    const summer=wash('summer40',['#267ab4','#75c6de','#e3edd4'])+box(0,0,564,110,'url(#summer40)')+
      cloud(267,63,.92,'#fffae7')+cloud(484,59,1.28,'#fffcef')+cloud(408,62,.62,'#fffbea')+
      cloud(551,53,.77,'#fffdf1')+cloud(454,66,.94,'#d8e5df')+cloud(507,68,.88,'#c2d9de')+
      path('M0 45L158 55 198 37 215 44 226 43 280 65 314 55 352 65 407 41 426 48 445 47 479 59 525 44 534 45 564 32V95H0','#75a5b4')+
      path('M0 42L189 50 272 74 299 65 333 77 422 61 464 71 515 59 564 49V93H0','#427c80')+
      repeat(94,i=>dot(i*6.2,79-rand()*6,3+rand()*4,i%2?'#366458':'#569063'))+
      box(0,80,564,80,'#c5cd4c')+
      repeat(48,i=>line(`M${rand()*560} ${82+rand()*31}h${rand()*58+6}`,i%2?'#769c3b':'#f1dc63',1.6))+
      roof(437,81,.45,'#ffe6ad','#274756')+roof(464,81,.28,'#fff4ca','#495c6a')+
      roof(213,81,.49,'#fbe6ad','#98493c')+bird(344,20,.45,'#264b5c')+bird(328,26,.31,'#264b5c')+
      path('M302 82L564 116V160H217Z','#627533')+
      repeat(37,i=>sprig(345+i*6,90+i*.85,.2+rand()*.32,i%2?'#769431':'#a5b32a'))+
      line('M376 89Q400 91 564 90M396 97L564 107','#fff5a2',1.5);
    const poles=[0,.16,.37,.65,1].map((z,i)=>{
      const x=339+195*z,y=85+28*z,h=24+78*z;
      return place(x,y,h/100,line('M0 0V-100M-12 -87H16M-8 -93V-87M12 -93V-87','#233e41',3)+
        line('M2 -2V-99','#cfba8a',1.4)+box(-4,-26,8,9,'#f4be58'));
    }).join('')+line('M332 64Q375 61 407 47Q431 45 458 35Q497 32 526 19Q556 16 584 -4M350 64Q384 61 422 47Q449 46 478 35Q509 31 546 19L580 9','#33484d',.95);
    const track=path('M302 82L596 127V155H266Z','#736968')+
      repeat(150,()=>oval(286+rand()*280,121+rand()*33,1+rand()*2,1,rand()>.5?'#a39882':'#494746'))+
      repeat(10,i=>{
        const z=1/(1+i*.24);
        return place(302,82,z,path('M44 68H256L233 62H40Z','#413637')+line('M40 62H233','#af9170',1.5));
      })+[70,234].map(x=>place(302,82,1,
        path(`M0 0L${x-8} 70h16Z`,'#392e31')+path(`M0 0L${x-4} 67h9Z`,'#fff5d5'))).join('');
    const train=localTrain(319,58,1);
    const platform=path('M0 83L302 82 285 155H0Z','#ebd8ac')+
      path('M302 82L286 155H265Z','#66554c')+path('M302 82L265 155H256Z','#fff7d7')+
      path('M302 82L247 155H228Z','#eead2d')+
      repeat(9,i=>line(`M${238+i*7.1} ${145-i*7}h${14-i*1.5}`,'#fce78d',1.5))+
      path('M0 90L240 82 138 122 101 123 19 156H0Z','#879294')+
      path('M0 146L189 96 224 96 57 150M156 150L257 88H268L183 150','#55677188')+
      line('M0 131L268 129M160 112H279M105 155L302 82','#695b4f88',.9);
    const timber='#213536',wood='#784d30';
    const shelter=path('M0 0H167L291 53 0 16Z',timber)+path('M0 0H126L283 51 0 9Z','#694b32')+
      repeat(6,i=>line(`M${i*28-40} 0L280 51`,timber,2.4))+
      line('M-5 15L287 53M157 -3L291 52',timber,6)+line('M-5 19L287 55M165 -2L291 52','#e1ae69',1.5)+
      [ [31,15,1.36],[210,41,.7],[261,50,.44] ].map(([x,y,z])=>place(x,y,z,
        box(-6,0,13,88,timber)+box(4,1,3,87,'#9a683f')+line('M-26 -3L0 22 28 4',timber,6)+
        box(-8,76,17,12,'#485251')+box(4,76,5,12,'#93886f'))).join('')+
      box(198,66,21,20,'#fff2cb',wood)+box(200,68,17,4,'#bd5036')+
      repeat(5,i=>line(`M201 ${74+i*2.3}h15`,'#607078',.8))+
      line('M75 24V45M164 33V45',timber,2)+box(57,42,125,40,timber,timber,2)+
      box(58,41,122,38,'#fff7db',timber,2)+box(59,66,120,12,'#246257')+
      text(119,61,'山　霞',timber,19,'bold40')+text(119,76,'田 園 線','#fffbe4',10,'bold40')+
      line('M65 72H90M148 72H172l-5 -3M172 72l-5 3','#fff5d9',1.6);
    const bench=path('M43 133L149 110 201 114 89 150H20Z','#31424966')+
      [59,153].map((x,i)=>place(x,117-10*i,1-i*.23,line('M-3 -22L2 3V21M2 3H25V21',timber,5))).join('')+
      repeat(3,i=>path(`M47 ${94+i*8}L164 ${87+i*6}v5L47 ${101+i*8}Z`,wood,'#d28542',1))+
      path('M47 118L164 105 196 108 81 126 47 124Z','#75432a')+
      repeat(3,i=>line(`M${50+i*12} ${119+i*2}L${165+i*12} ${105+i*1.5}`,'#e39648',2.5));
    if(paint)return paint({poles,track,train,platform,shelter,seat});
    return summer+poles+track+train+platform+shelter+(seat??bench)+
      repeat(21,i=>sprig(i*3,155,.5+rand(),i%2?'#286452':'#153e35'))+
      repeat(13,i=>flower(i*4.5,128+rand()*22,.36+rand()*.25,i%3?'#fff5ce':'#f28862'));
  }
  function ticket(nodes,{s,o,stop,station,week}){
    const ink='#234840',red='#af3929',paper='#f8edce';
    const gap=stop&&stop.at!==o.to?stop.at-s.now:0;
    const caption=gap?'最初の節目まで '+gap+'週':o.to===s.now?'今週の作業':o.id==='resume'?'元の予定を再開':'第一圃場';
    const view=station?station.platform(railway,week(s.now)):railway();
    return (s.plan?group('translate(0 34) scale(1 .774)',view):view)+box(0,150,564,150,paper)+
      repeat(47,i=>line(`M${i*14-70} 300l84 -150`,'#b19c5d22'))+
      line('M12 158H552M12 286H552','#ad915f')+
      text(24,178,'田 園 線　／　巡 り の 切 符',ink,14,'serif40','start')+
      text(540,178,caption,ink,14,'bold40','end')+
      line('M88 220H476',ink,3)+line('M185 215l8 5 -8 5M373 215l8 5 -8 5',ink,3)+
      nodes.map((n,i)=>place(88+194*i,220,1,
        text(0,-14,n.label,i===1?red:ink,16,'bold40')+
        dot(0,0,9,ink)+dot(0,0,6,i===1&&stop?red:paper)+
        (n.current?dot(0,0,4,ink):'')+
        text(0,32,n.date,ink,18,'serif40')+
        (n.current&&s.plan?ribbon(-77,-36):''))).join('')+
      dot(0,219,10,'#202020')+dot(564,219,10,'#202020')+
      repeat(39,i=>dot(9+i*14,296,4,'#202020'));
  }
  function tree(x,y,z,rand){
    return place(x,y,z,
      path('M-6 0L-1 -37 -22 -63 -1 -46 0 -82 6 -52 38 -78 9 -41 4 -26 7 0Z','#493a2b')+
      repeat(73,()=>{
        const a=rand()*6.283,r=Math.sqrt(rand());
        const cx=40*r*Math.cos(a),cy=-78+30*r*Math.sin(a);
        return dot(cx,cy,5+rand()*10,cy<-84&&cx<17?'#c27923':cy<-66?'#905431':'#69432e');
      })+repeat(125,()=>dot(rand()*81-47,-100+rand()*40,rand()*2.4,'#f5b839a0')));
  }
  function country(){
    const rand=rng(92);
    const ridge=(d,c)=>path(d+'V154H0Z',c);
    return wash('sun40',['#7773a7','#ee9a78','#ffe0a4','#fcbd6b'])+box(0,0,564,156,'url(#sun40)')+
      repeat(16,i=>dot(202,83,26+i*3,'#ffde8c14'))+dot(202,83,28,'#fff8d4')+
      repeat(42,()=>oval(rand()*564,rand()*98,10+rand()*80,rand()*2,'#ffdfab6b'))+
      ridge('M0 72L56 81 124 56 160 84 220 109 293 73 335 81 394 48 432 70 500 40 564 61','#b17878')+
      ridge('M0 93L62 64 158 117 212 123 238 114 267 120 352 80 391 96 483 76 564 101','#785a73')+
      path('M0 98Q121 134 258 128T564 104V153H0Z','#d69272')+
      ridge('M0 94Q92 114 154 131L286 138 399 107 450 118 564 87','#554855')+
      repeat(83,i=>place(i*7,146,.3+rand()*.6,path('M0 -32L-5 -18 -3 -19 -9 0H9L3 -19 5 -18Z','#45434a')))+
      box(0,144,564,156,'#d27a32')+
      repeat(370,i=>line(`M${rand()*564} ${145+rand()*152}h${2+rand()*22}`,['#723f34','#ffbe45','#f59026','#ffe35e'][i%4],rand()*3))+
      repeat(4,i=>line(`M0 ${146+i*14}Q157 ${143+i*6} 564 ${148+i*24}`,'#784733',2+i))+
      [308,345,380,515].map((x,i)=>roof(x,145+(i%2)*4,.45+rand()*.45,'#f1b264','#593e3e')).join('')+
      tree(76,163,1.28,rand)+tree(545,173,.95,rand)+
      wash('road40',['#ffe095','#e7a466','#915041'])+
      path('M409 145C487 155 409 167 318 164C135 159 117 189 215 211C320 235 253 256 91 300H242C409 242 325 218 224 202C107 178 249 166 338 170C462 174 479 153 409 145Z','url(#road40)','#81452b',2)+
      line('M412 146C489 157 385 170 304 166S93 181 229 208Q405 240 180 302','#ffdd9199',3)+
      repeat(5,i=>bird(130+rand()*204,38+rand()*40,.38+rand()*.5,'#623f43'))+
      [1,-1].map(dir=>group(dir===1?'':'translate(564 0) scale(-1 1)',repeat(14,i=>grain(rand()*94,330,.44+rand()*.97,['#743a29','#8a4522','#da7820','#ffb62e'][i%4])))).join('')+
      repeat(46,i=>sprig(rand()*564,315,.7+rand()*.6,i%2?'#523833':'#995523'));
  }
  function signposts(nodes,{s}){
    const cream='#fff0c9';
    return country()+nodes.map((n,i)=>{
      const [x,y]=[[100,186],[274,103],[462,43]][i];
      const dark=i===1&&n.w?'#802f20':'#422a2b';
      return place(x,y,1,
        box(-5,52,10,i===2?52:35,'#703823','#3a2427')+line('M-2 55v30','#d28e43',1.5)+
        path('M-77 0H69L82 29 69 58H-77Z',dark,'#edb572',1.6)+
        line('M-68 29H62','#e5b58580')+
        dot(-70,11,2,'#ffd280')+dot(-70,48,2,'#ffd280')+
        text(-2,21,n.label,'#fbd193',15,'bold40')+text(-2,50,n.date,cream,17,'serif40')+
        (s.plan&&n.current?ribbon(-71,-8):''));
    }).join('');
  }
  function layout(k,data){
    const {s,rows,choice}=data;
    const nodes=route(data);
    const h=s.plan?232:300;
    const art=({A:cards,B:stars,C:ticket,D:signposts})[k](nodes,data);
    const description=(k==='C'?'田園線、山霞駅のホームと切符。':'')+nodes.map(n=>n.label+' '+n.date+' '+n.detail).join('、');
    return `<div class="cover40"><svg viewBox="0 ${(300-h)/2} 564 ${h}" width="564" height="${h}" role="img" aria-label="${description}">${art}</svg>
      <div class="picks40">${rows.map(o=>choice(o,`<b>${o.label}</b>`)).join('')}</div></div>`;
  }
  return {titles,tabs,layout,railway,localTrain};
})();
