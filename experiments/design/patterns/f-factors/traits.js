// 表示を見比べるための固定例。育種のシミュレーションや品種の初期値とは別。
// 各年とも［＋の組, −の組］。各行は［由来品種, 発現度, 伝達率, 黄金なら true、三段階の試作では認定の格 1〜3］。
// 通常のみの基本例では、同じ方向で由来を重ねない。
const factorExamples = (() => {
  const data = [
    ['食味','甘み','SWEETNESS',50,
      [[['山霞',98,24],['風待',86,64],['笹舟',66,92]],[['月白',94,84],['玉響',84,38],['大地',72,56]]],
      [[],[]]],
    ['食味','旨み','UMAMI',65,
      [[['笹舟',80,82]],[['風待',20,68]]],
      [[['笹舟',60,46]],[]]],
    ['食味','香り','AROMA',75,
      [[['風待',96,42]],[['月白',36,76]]],
      [[['風待',60,48]],[]]],
    ['食味','粘り','STICKINESS',70,
      [[['山霞',96,78],['月白',64,44]],[['笹舟',80,32]]],
      [[['山霞',80,92]],[]]],
    ['食味','硬さ','FIRMNESS',45,
      [[],[['月白',60,80]]],
      [[['大地',32,78]],[['月白',92,64]]]],
    ['食味','ほぐれやすさ','SEPARATION',60,
      [[],[]],[[['笹舟',72,86]],[['山霞',72,38]]]],
    ['米粒特性','粒の大きさ','GRAIN SIZE',60,
      [[['玉響',90,72]],[]],[[],[['風待',40,54]]]],
    ['米粒特性','形状','SHAPE',50,
      [[['風待',80,30]],[['月白',40,88]]],[[],[]]],
    ['米粒特性','強度','STRENGTH',65,
      [[['大地',96,54]],[]],[[['大地',76,80]],[]]],
    ['米粒特性','艶','LUSTRE',80,
      [[],[['笹舟',66,64]]],[[['玉響',60,42]],[]]],
    ['生産性','収量','YIELD',30,
      [[['大地',96,80],['玉響',80,32]],[]],[[['大地',68,84]],[]]],
    ['生育特性','生育速度','GROWTH RATE',0,
      [[['笹舟',82,72]],[]],[[],[['大地',80,46]]]]
  ];
  // 黄金の将来例。山霞①②は「一縷の血脈」の同じ二本。逓減前の効果が大きい順に並べてある。
  const golden=!!document.querySelector('#dense, [data-harvest]')&&new URLSearchParams(location.search).has('gold');
  if(golden){
    data[0][4]=[
      [['山霞',16,84,true],['山霞',10,62],['風待',86,64],['笹舟',66,92],['大地',44,36,true]],
      [['月白',94,84,true],['玉響',84,38],['笹舟',25,56]]
    ];
    if(window.rankStudy){
      const [plus,minus]=data[0][4];
      [plus[0][3],plus[4][3],minus[0][3]]=[3,2,1];
    }
    for(const [i,year,k,grade] of [[2,4,1,2],[3,4,0,1],[8,4,0,3],[10,4,0,1],[1,5,0,3],[6,5,1,1],[10,5,0,2]]){
      data[i][year][k][0][3]=window.rankStudy?grade:true;
    }
  }
  // 第13回の三組目だけ、今年の甘みを因子なしにして去年の未発現と比べる。
  if(window.cycleStudy?.emptyCurrent) data[0][4]=[[],[]];
  const choices=data.map(([category,name])=>({category,name}));
  const signed=(n,digits=0)=>(n===0?'±':n<0?'−':'+')+Math.abs(n).toFixed(digits);

  // 一覧の負荷確認用。別の一作として、各方向に同一由来2個と別由来1個を置く。
  // 同一由来は発現度の高い順。第4.4節の仮係数だけを反映し、相性等は省く。
  function denseCrop(index){
    const origins=['山霞','風待','笹舟','月白','玉響','大地'];
    return [0,1].map(k=>{
      const n=index+3*k;
      const origin=origins[n%6];
      const group=[[origin,98-(n%4)*6,24+n*7%75],
        [origin,70-(n%5)*10,91-n*3%45],
        [origins[(n+1)%6],index===0&&k===0?0:50+n*9%50,index===0&&k===0?100:38+n*17%60]];
      if(golden) group.push([origins[(n+2)%6],64+n%4*8,46,window.rankStudy?1+n%3:true],[origins[(n+3)%6],40,88,window.rankStudy?1+(n+1)%3:true]);
      return group;
    });
  }

  function read(index,alternate,dense=false){
    const [category,name,code,standard,now,last]=data[index];
    const growth=name==='生育速度', yieldCount=name==='収量';
    const unit=growth?'週':yieldCount?'単位':'';
    const scale=growth?[-3,3]:yieldCount?[0,40]:[0,100];
    const multiplier=growth?1:yieldCount?3:5;
    const show=n=>growth?signed(n):String(n);
    const inputs=[dense?denseCrop(index):now,index===0&&alternate?[[['山霞',0,100,window.rankStudy?1:golden]],[]]:last];
    const crops=inputs.map(groups=>{
      // 同一由来は固定例で最大2個、必ず隣り合う。基準効果は仮値。
      const effects=groups.map(group=>group.map(([origin,expression,,gold],i)=>{
        const second=i>0&&origin===group[i-1][0];
        return expression*(gold?1.5:1)*(second?0.8:1);
      }));
      const sumBySign=onlyGold=>effects.map((values,k)=>values.reduce((sum,v,i)=>
        sum+(onlyGold&&!groups[k][i][3]?0:v),0)/100);
      const amounts=sumBySign(false),goldAmounts=sumBySign(true);
      const goldCount=groups.flat().filter(row=>row[3]).length;
      const net=Math.round((amounts[0]-amounts[1])*1000)/1000;
      const raw=net*multiplier;
      const delta=unit?Math.sign(raw)*Math.round(Math.abs(raw)):Math.round(raw*10)/10;
      const score=Math.round((standard+delta)*10)/10;
      const count=groups.flat().length;
      const state=!count?'因子なし':!amounts.some(Boolean)?'保有・未発現':
        !net?'正負が相殺':net>0?'＋方向に発現':'−方向に発現';
      return {groups,effects,amounts,goldAmounts,goldCount,score,display:show(score),state,count,
        total:signed(net,2),diff:signed(delta,Number.isInteger(delta)?0:1),
        countText:'＋ '+groups[0].length+'個　− '+groups[1].length+'個'+(golden?(window.rankStudy?'　昇格 ':'　◆ 黄金 ')+goldCount+'個':'')};
    });
    const difference=Math.round((crops[0].score-crops[1].score)*10)/10;
    const directions=growth?['生育が早まる','生育が遅れる']:yieldCount?['収量が増える','収量が減る']:
      name==='形状'?['細長くなる','丸くなる']:[name+'を強める',name+'を抑える'];
    const note=growth?'＋は生育が早まり、−は遅れる週数を表します。':
      yieldCount?'合成効果 × 3 を整数に丸め、品種標準の 30 単位に加えます。':
      `正負の合成効果 × 5 を、品種標準の ${standard} に加えます。`;
    return {index,name,code,category,standard:show(standard),scale,unit,crops,directions,note,
      diff:signed(difference,Number.isInteger(difference)?0:1),same:difference===0};
  }
  return {choices,read,golden};
})();
