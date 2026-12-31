'use strict';
// 文箱の表紙。農場の判定とは無関係な、同じ構図を再現するための描画用の種。
const craft49=(()=>{
  let seed=49;
  const r=()=>((seed=seed*16807%2147483647)/2147483647);
  const group=(t,a)=>`<g transform="${t}">${a}</g>`;
  const at=(x,y,a,z=1,ang=0)=>group(`translate(${x} ${y}) rotate(${ang}) scale(${z})`,a);
  const p=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w=1)=>p(d,'none',c,w);
  const box=(x,y,w,h,c,b=0,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
  const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  const label=(x,y,t,c,size)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-family="serif">${t}</text>`;
  const grad=(id,colors,vertical=true)=>`<linearGradient id="${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">`+colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+'</linearGradient>';
  const svg=a=>`<svg width="564" height="336" viewBox="0 0 564 336" aria-hidden="true">${a}</svg>`;
  const star=(x,y,z,c)=>at(x,y,p('M0-8Q1-1 6 0Q1 1 0 8Q-1 1-6 0Q-1-1 0-8',c),z);
  const stars=(w,h,n)=>series(n,()=>oval(r()*w,r()*h,.25+r(),.25+r(),'#fff6bfaa'));
  const rice=(x,y,z,angle,c)=>at(x,y,
    line('M0 0Q8-90-6-138Q-22-186-65-93',c,2)+
    p('M2-12Q-5-86-55-98Q-16-77 2-12M1-36Q10-98 38-132Q0-103 1-36',c)+
    series(13,i=>at(-8-i*4.8,-143-3.9*i+.62*i*i,
      oval(-4,-7,2.4,6.4,c)+oval(1,2,2.7,6,c)+line('M2 1L-6-16',c,.7),1,i*7-44)),z,angle);
  const metal=(x,y)=>oval(x,y,3.5,3.5,'#47321f')+oval(x,y-1,3,3,'#d3904b')+oval(x-1,y-2,1.3,1,'#ffecab');
  const sprinkles=series(900,()=>oval(r()*564,r()*336,r()*1.4,.45,r()<.5?'#ffefbd26':'#18212c27'));
  const desk=(y,c)=>box(0,y,564,336-y,c)+series(90,()=>line(`M${r()*700-140} ${y+r()*(336-y)}q50 2 ${20+r()*190} 0`,r()<.5?'#fcd58c29':'#1b171f30',1+r()));
  const fold=(d,c)=>p(d,c,'#134446',1);
  function wrapped(farms,finish){
    seed=490;
    const books=farms.map((farm,i)=>{
      const color=['#294758','#833f32','#8e7840'][i];
      const text=farm?farm.name:'空き枠';
      return at(i*145,0,box(3,6,137,218,'#16292b88',3)+box(0,0,136,216,color,3)+
        box(2,2,132,210,'#d8c2a1',2)+series(3,j=>line('M4 '+(206+j*2)+'h128','#fff5cb'))+
        box(0,-2,136,207,color,2)+line('M17 0V203M19 0V203','#091d2c55')+
        series(15,j=>line('M22 '+(j*13)+'l110 7','#fff0a50a',1))+
        series(6,j=>oval(11,12+j*36,3,3,'#0c191a')+line('M-2 '+(12+j*36)+'h13','#f4d9ab',2))+
        line('M11 12V192','#dfc59b',1.4)+
        rice(77,191,.66,8,'#f4d993ab')+rice(58,198,.45,9,'#fff5c984')+
        box(86,12,34,100,'#fae9c1')+box(89,15,28,94,'none',0,'#cdbc89')+
        [...text].map((t,j)=>label(103,42+j*24,t,'#402c21',18)).join('')+
        label(104,183,'一二三'[i],'#ffe9ae',17));
    }).join('');
    const knot='M-9 195H433M-9 202H433M215-6V221M221-6V221M218 198Q137 149 155 183Q171 210 218 198Q296 141 281 185Q266 204 218 198M218 198Q218 215 162 243M218 198Q228 205 270 236';
    if(finish)return finish({books,knot});
    return svg(desk(0,'#915433')+p('M-10 77L326-20H389L580 182V350H43L-20 280Z','#215d60')+
      fold('M0 90L259 0 54 209 0 241Z','#317578')+fold('M564 82L564 316 381 237Z','#307074')+
      p('M0 314L282 179 564 317V336H0Z','#194849')+
      series(8,i=>line('M-30 '+(89+i*6)+'L280 '+(-12+i*6),'#e8ddaa44',1.6))+
      at(63,56,box(-7,12,445,223,'#10221dd0',8)+books+
        line(knot,'#631d1c',6)+line(knot,'#b82f1f',4)+line(knot,'#ff9270',1.3)+
        oval(218,198,9,8,'#a6291c')+line('M212 195l10 6M216 192l10 6','#f9694f',2),1,-2)+sprinkles);
  }
  function travel(finish){
    const hills=(base,c)=>p('M0 '+base+series(16,i=>'L'+i*39+' '+(base-r()*22-10*Math.cos(i*.82)))+'V180H0Z',c);
    const train=box(-22,62,408,105,'#f7e7b5',6)+box(0,120,386,42,'#377771')+line('M0 115H386','#db6937',5)+
      series(7,i=>box(i*54-10,74,44,34,'#233753',4)+box(i*54-7,77,38,28,'#658b99',3)+line('M'+(i*54+12)+' 79v23','#24394d',3))+
      box(47,68,48,94,'#e4d7ae',1,'#625949',2)+box(54,77,34,35,'#283747',3)+line('M71 70V160','#283747',2);
    const strap=x=>at(x,0,box(-14,-3,28,153,'#533427',5,'#331c19',2)+
      line('M-10 3V144M10 3V144','#ca8b54',1.2)+box(-18,39,36,32,'#b57940',4)+box(-14,43,28,24,'#40231d',3,'#ffdc83',2)+
      line('M0 54V69','#ffe2a1',3)+metal(0,15)+metal(0,119));
    const handle=finish?p('M94 6V-19Q94-32 108-32H202Q216-32 216-19V6H202V-14Q202-19 197-19H113Q108-19 108-14V6Z','#50291e','#281d20',3):
      box(94,-32,122,40,'#50291e',12,'#281d20',4)+box(108,-19,94,23,'#ffe3a1',5);
    const bag=handle+line('M102-25H207','#bd8551',2)+
      box(0,0,310,147,'url(#hide49)',16,'#371e1f',5)+box(7,7,296,132,'none',12,'#d9975c',1.5)+
      line('M6 50H305','#6e301d',4)+line('M6 53H305','#f5b87b',1.4)+
      series(4,i=>at(i%2?310:0,i<2?0:147,group('scale('+(i%2?-1:1)+' '+(i<2?1:-1)+')',p('M0 32V13Q0 0 14 0H32Q30 27 0 32','#502a22')+metal(9,9))))+
      strap(57)+strap(252)+box(129,35,52,33,'#e9b558',5,'#5c311b',2)+box(143,42,24,18,'#996136',3)+oval(155,51,3,5,'#432825')+
      at(156,102,oval(0,0,46,25,'#f1deb3')+oval(0,0,42,22,'#15585c')+label(0,5,'田 園 線','#f5deb7',13),1,-6)+
      at(213,-17,line('M-14-4Q8 0 0 36','#39302b',2)+p('M0 20L22 35V98H-22V35Z','#ffedc4','#884526',1.5)+oval(0,30,3,3,'#a47842')+
        label(0,55,'三冊','#563924',14)+label(0,75,'一組','#563924',14),1,-20);
    if(finish)return finish({train,bag});
    return svg(grad('day49',['#538eaa','#ffe8bd','#fcd589'])+grad('hide49',['#c77c3b','#9f491e','#75311d'])+
      box(0,0,564,185,'url(#day49)')+oval(448,67,32,32,'#fffad2')+hills(133,'#7b9a89')+hills(158,'#3c6b63')+
      line('M386 15V168M371 37h42M371 48h42','#41444a',4)+line('M0 0Q182 38 387 37Q454 47 564 33M0 19Q170 56 387 48L564 61','#474956')+
      at(-42,26,train,.92)+p('M0 0H303L52 47H0Z','#3b3741')+rectBench()+
      box(488,0,17,228,'#3e3941')+box(456,47,80,46,'#fff7d3',2,'#514134',3)+label(496,69,'山 霞','#432930',17)+box(458,76,76,6,'#397c72')+
      oval(289,296,207,17,'#3e2422a8')+at(123,152,bag,1.02,-1)+sprinkles);
  }
  function rectBench(){
    return box(0,173,564,163,'#d4ad81')+line('M0 183H564','#ffe4a3',8)+
      series(4,i=>box(0,209+i*35,564,33,'#764529')+line('M0 '+(210+i*35)+'H564','#dd9959',3));
  }
  function lacquer(finish){
    if(finish)seed=4996;
    const gold='url(#gold49)', silk='M0 0Q-2 38 47 37T135 74';
    const hills=(y,h,c)=>p('M0 '+y+series(33,i=>'L'+i*18+' '+(y+h*Math.sin(i*.46)+r()*9))+'V145H0Z',c);
    const window=grad('sky49',['#0c1531','#365075','#f4b887'])+
      box(0,0,564,142,'url(#sky49)')+stars(564,95,138)+star(134,21,1,'#ffefc0')+star(420,15,.7,'#fff7db')+
      hills(67,21,'#303c58')+hills(99,16,'#122238')+
      series(32,()=>box(r()*564,115+8*r(),1+r()*4,2,'#ffcf70'))+
      line('M49 0V140M513 0V140M0 132H564','#181521',14)+line('M54 0V140M518 0V140M0 129H564','#bc8057',1.5);
    const lid=box(0,0,360,194,'url(#ink49)',18,gold,2)+box(8,8,344,178,'none',12,'#d6a250',1.2)+
      box(12,12,336,170,'none',10,'#f4cc813d')+
      oval(237,74,50,50,gold)+oval(237,74,54,54,'none')+
      series(46,()=>{const a=r()*6.28,d=r()*48;return oval(237+d*Math.cos(a),74+d*Math.sin(a),r()*1.9,.8,'#87502a50')})+
      series(5,i=>line(`M${172+r()*92} ${84+i*5}h${30+r()*46}`,'#242330',1+i%2))+
      series(14,i=>line(`M14 ${154+i*1.8}C135 ${180-i*4} 171 ${86+i*6} 346 ${137+i*3}`,'#d9a04c',.65))+
      series(620,()=>{let x=r()*316;return oval(21+x,135+Math.sin(x*.021+1)*24-r()**3*72,r()*1.5,.9,'#ffdc81be')})+
      rice(143,175,.97,-6,gold)+rice(121,174,.79,-12,'#bc8037')+rice(161,175,.72,6,'#f3bc5d')+
      star(160,42,.91,'#ffdc8f')+star(63,57,.56,'#fff5c5')+star(195,140,.83,'#fff5cb')+
      [...'星霜の文箱'].map((t,i)=>label(317,42+i*22,t,'#ffdd94',17)).join('')+
      series(4,i=>at(i%2?360:0,i<2?0:194,group(`scale(${i%2?-1:1} ${i<2?1:-1})`,p('M0 32V15Q0 0 16 0H33Q32 8 19 9L10 19Q9 31 0 32',gold)+metal(8,8))));
    const cord=at(177,213,line(silk,'#1d131d',8)+line(silk,'#be351d',6)+line(silk,'#fe8848',1.6)+
      series(23,()=>line(`M130 70Q164 ${77+r()*15} ${213+r()*17} ${61+r()*31}`,r()<.5?'#d23423':'#fd7947',1.4))+
      at(134,72,box(-6,-7,15,16,gold,3)+oval(-11,1,6,6,'#cb3421')+oval(-12,0,3,3,'#ff9d68'),1,18));
    if(finish)return finish({lid,cord});
    return svg(grad('gold49',['#9d5d2c','#f5bb52','#fff0a1','#da9440','#ffe7a1'],false)+
      grad('ink49',['#435371','#132039','#0a1022','#211928'])+window+desk(138,'#372636')+
      oval(292,272,218,29,'#0c0918a6')+at(92,57,box(0,24,360,204,'#100f19',18,'#a26332',2)+
        box(0,15,360,194,'#311b20',20,gold,1.5)+lid+box(152,189,50,32,gold,8,'#593619',2)+
        metal(158,200)+metal(196,200)+oval(177,207,10,9,'#341f1e')+oval(177,206,7,7,gold)+cord,1,-4)+sprinkles);
  }
  // 色見本にも同じ三冊、鞄、蒔絵を渡す。第49回の表紙は従来の描画を使う。
  const finish=(k,farms,draw)=>k==='B'?wrapped(farms,draw):k==='C'?travel(draw):lacquer(draw);
  return {wrapped,travel:travel(),lacquer:lacquer(),finish};
})();
