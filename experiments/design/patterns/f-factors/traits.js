// 表示を見比べるための固定例。育種のシミュレーションや品種の初期値とは別。
// 各年とも［＋の組, −の組］。各行は［由来品種, 発現度, 伝達率］。
// 同じ方向では由来を重ねず、通常因子で補正なしの例だけを使う。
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
  const choices=data.map(([category,name])=>({category,name}));
  const signed=(n,digits=0)=>(n===0?'±':n<0?'−':'+')+Math.abs(n).toFixed(digits);

  function read(index,alternate){
    const [category,name,code,standard,now,last]=data[index];
    const growth=name==='生育速度', yieldCount=name==='収量';
    const unit=growth?'週':yieldCount?'単位':'';
    const scale=growth?[-3,3]:yieldCount?[0,40]:[0,100];
    const multiplier=growth?1:yieldCount?3:5;
    const show=n=>growth?signed(n):String(n);
    const inputs=[now,index===0&&alternate?[[['山霞',0,100]],[]]:last];
    const crops=inputs.map(groups=>{
      const amounts=groups.map(group=>group.reduce((sum,row)=>sum+row[1],0));
      const net=(amounts[0]-amounts[1])/100;
      const raw=net*multiplier;
      const delta=unit?Math.sign(raw)*Math.round(Math.abs(raw)):Math.round(raw*10)/10;
      const score=Math.round((standard+delta)*10)/10;
      const count=groups.flat().length;
      const state=!count?'因子なし':!amounts.some(Boolean)?'保有・未発現':
        !net?'正負が相殺':net>0?'＋方向に発現':'−方向に発現';
      return {groups,amounts:amounts.map(n=>n/100),score,display:show(score),state,count,
        total:signed(net,2),diff:signed(delta,Number.isInteger(delta)?0:1),
        countText:'＋ '+groups[0].length+'個　− '+groups[1].length+'個'};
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
  return {choices,read};
})();
