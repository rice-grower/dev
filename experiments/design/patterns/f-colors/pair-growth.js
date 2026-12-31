// 第83回の別案。手帳の保存状態は参照せず、表紙の左右に選んだ親の姿を描く。
function seasonalRice83({many,dice,shape,line,group,grad}){
  const ellipse=(x,y,rx,ry,fill,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${o}"/>`;
  function seedling(r){
    // 苗の足もとだけ、影を水に沈める。切っ先を揃えない。
    let plant='';
    for(const [x,y,bend] of [[-68,-38,-22],[54,-59,-8],[-24,-88,-18],[79,-33,19],[15,-94,7],[-51,-63,9],[31,-45,10]]){
      const dx=x*(.84+r()*.28),dy=y*(.81+r()*.29),base=r()*10-5;
      const axis=dx*.4+bend*.33,mid=dy*.85,w=2.6+r()*2;
      plant+=shape(`M${base-1.6} 1 Q${axis-w} ${mid} ${dx} ${dy} Q${axis+w} ${mid+3} ${base+1.6} 1Z`,'url(#sprout83)')+
        line(`M${base} 0Q${axis} ${mid} ${dx} ${dy}`,'#e8f69b',.68,.83);
    }
    return ellipse(0,1,43,3,'#493e30',.22)+group('scale(.89 -.22)',`<g opacity=".24">${plant}</g>`)+
      ellipse(1,0,36,1.2,'#fff6d7',.72)+plant+
      line('M-43 -2C-87 5 56 9 52 0M-18 0Q-12 3 19 1','#fffbea',1.3,.94)+line('M-49 6Q-16 10 15 8','#856b52',.7);
  }
  function green(r){
    // 長葉の表裏を一本の葉脈で分け、手前の短葉で株元を包む。
    const shapes=[
      [-89,-95,-34,-104],[-30,-177,-16,-116],[82,-171,11,-141],
      [126,-106,53,-140],[-22,-147,-23,-121],[14,-200,0,-132],
      [-99,-119,-19,-149],[47,-163,5,-140],[158,-76,78,-121],
      [72,-109,29,-98],[-54,-86,-26,-110],[109,-52,55,-91],
      [21,-104,4,-69],[-76,-55,-29,-78],[65,-48,27,-67]
    ];
    return many(shapes.length,i=>{
      const [x,y,a,b]=shapes[i],base=(r()-.5)*25,s=.85+r()*.2;
      const dx=x*s,dy=y*s,px=a*s,py=b*s,width=(8+r()*7)*(i<5 ? .74:1);
      const ridge=`M${base} 4Q${px} ${py} ${dx} ${dy}`;
      return shape(ridge+`Q${px-width} ${py+4} ${base-3} 4Z`,i%3?'url(#jade83)':'url(#grass83)')+
        shape(ridge+`Q${px+width} ${py+6} ${base+3} 4Z`,i%3?'url(#lime83)':'url(#jade83)')+
        line(ridge,'#dcf581',i<5 ? .48:.8,.88);
    });
  }
  function stubble(r){
    // 光の側にごく薄い雪。刈り口の高さと茎の折れ方で二株を見分ける。
    let art=ellipse(-12,0,41,3.1,'#2c416b',.62)+shape('M-63 3Q-44 -4 -13 -4L12 0Z','#203960',.47);
    for(let i=0;i<17;i++){
      const x=r()*28-14,dx=x*1.34+13*r()-6,h=11+24*r(),w=1.3+1.4*r();
      art+=shape(`M${x-w} 1L${dx-w*.7} -${h}l${w*1.5} -.3L${x+w} 2Z`,i%2?'#645346':'#403e45')+
        line(`M${x+w*.52} 0L${dx+w*.6} -${h}`,'#e9bd78',.94)+
        ellipse(dx,-h,w*.81,.83,'#cedeed');
      if(i%5===1)art+=shape(`M${x} -4q${x*.6} -9 ${x*1.3} -12q${x*.6} 4 ${x*.85} 9l${-x*.85} -7Z`,'#9e815f');
    }
    return art+many(5,()=>ellipse(r()*23-13,-r()*12-4,r()*2+.4,.95,'#dbe6f2',.94))+
      shape('M-24 3Q-13 -4 -5 -2Q1 -2 5 -5Q12 -9 20 -5L34 1Q18 4 10 4Z','#c7d9ed')+
      shape('M-4 -2Q4 -3 8 -7Q13 -10 21 -5L31 0Q14 -4 -4 -2','#edf3fa');
  }
  function margin(week){
    const r=dice(47);
    if(week===8)return '<defs>'+grad('sprout83',['#c5e155','#639837','#20553e'])+'</defs>'+
      many(3,i=>many(20,k=>{
        const x=14+k*28+r()*5,y=151+7*i+i*i*3;
        if(Math.abs(x-282)<90+i*25)return '';
        return group(`translate(${x} ${y}) scale(${.52+i*.34})`,shape('M0 0Q-1 -6 -5 -8Q-1 -6 0 -2L1 -12L1 -3Q3 -7 7 -7Q2 -6 1 0Z','#4d7446',.88));
      }));
    if(week===21)return '<defs>'+grad('lime83',['#c7e346','#6bad2d','#215921'])+
      grad('jade83',['#54a838','#257438','#073a35'])+grad('grass83',['#378136','#155137','#0d3631'])+'</defs>'+
      many(2,i=>group(i?'translate(564) scale(-1 1)':'',many(320,()=>{
        const x=r()*212,h=(.45+r()*.55)*(79-.34*x),d=(r()*.48+.14)*h;
        return shape(`M${x} 230q${d*.26} -${h*.76} ${d} -${h}q${-d*.6} ${h*.27} ${3-d} ${h}Z`,['#206242','#367d3a','#6da536','#175b43'][Math.floor(r()*4)]);
      })));
    // 雪明かりは畦の上と、近くの田の縁にだけ。中央の二枚の水面を残す。
    return '<defs>'+grad('drift83',['#c2d4eb','#879ec3','#426296'])+'</defs>'+
      shape('M0 168Q61 160 128 168T246 209L319 224Q396 180 450 171T564 163V228H0Z','#97add2',.33)+
      shape('M0 183Q38 175 119 183T240 209L306 224Q375 194 404 184T564 176V228H0Z','url(#drift83)')+
      shape('M0 200Q47 183 145 198T292 227H0Z','#c8d9ed',.71)+
      shape('M564 192Q506 180 453 191T329 227H564Z','#b2c9e5',.74)+
      line('M0 182Q68 171 158 190M374 197Q480 162 564 176M428 187Q458 183 482 184','#e1eaf6',1.1,.88)+
      many(48,()=>line(`M${r()*564} ${214+r()*13}h${r()*15}`,'#e7f5ff',.55,.44));
  }
  function plant(week,s,lower=false){
    const r=dice(311+s.order*71);
    const art=week===8?group(lower?'translate(55 221)':'translate(85 204)',seedling(r)):
      week===21?group('translate(66 228)',green(r)):
      group('translate(79 209)',stubble(r));
    return `<g class="plant83" data-stage="${week===8?'seedling':week===21?'green':'stubble'}">${art}</g>`;
  }
  return {margin,plant};
}
