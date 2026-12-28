'use strict';
// 第一圃場は年一作。この見本では収穫年が記録の識別子になる。
// 表示用の固定値。食味の数値と因子の内訳はそれぞれ収穫時の公開記録。
function selectionStudy(start){
  const labels=['甘み','旨み','香り','粘り','硬さ','ほぐれやすさ'];
  const harvests=[
    [12,'山霞',5,33,35,[50,72,78,80,48,53],'甘みは穏やか。噛むと、粘りが残る。','甘み＋ 1個、甘み− 1個。正負の効果が釣り合っています。',10],
    [11,'山霞',4,35,29,[50,74,80,65,56,61],'さらりとほどけて、香りが長く続く。','甘みに関わる公開因子はありません。'],
    [10,'山霞',4,33,37,[55,71,73,69,58,60],'ひと粒ずつ、しっかりした歯応え。','甘み＋ 1個。甘みを強める向きに発現しています。'],
    [9,'笹舟',2,25,32,[57,65,68,35,60,85],'すっとほどけて、後味は軽い。','甘み＋ 1個。甘みを強める向きに発現しています。'],
    [8,'風待',3,34,27,[50,62,95,47,54,72],'湯気の中に、華やかな香りが立つ。','甘み＋ 1個。収穫時の発現度は0％です。'],
    [7,'月白',2,26,23,[86,76,65,92,30,28],'やわらかく、ひと口目から甘い。','甘み− 1個。甘みを抑える向きに発現しています。']
  ].map(([year,name,gen,week,yieldCount,values,note,factor,parent])=>({
    year,name,gen,week,yieldCount,values,note,factor,parent,limit:Math.ceil(yieldCount/10),
    deadline:year+1+'年目 第'+(['笹舟','月白'].includes(name)?12:16)+'週末'
  }));
  const now=start==='last'?11:12;
  const rows=harvests.filter(r=>r.year<=now);
  const find=y=>rows.find(r=>r.year===y);
  const past=start==='expired'?9:start==='past'?11:0;
  const s={origin:find(past||now),other:find(past?now:now-1),saved:0,quantity:0,filter:'',sort:'new',scroll:0};
  const status=r=>r.year===now?s.saved?'採取済み':'未採取':r.year===9?'期限切れ':'採取済み';
  const available=r=>status(r)==='未採取';
  const why=r=>available(r)?'最大 '+r.limit+' 単位':status(r)==='期限切れ'?'採取期限を過ぎました':'追加の採取はできません';
  function choose(year){
    const r=find(year);
    if(!s.quantity&&r&&r!==s.origin)s.other=r;
  }
  function swap(){
    if(!s.quantity&&s.other)[s.origin,s.other]=[s.other,s.origin];
  }
  function take(){
    if(!available(s.origin)||!Number.isInteger(s.quantity)||s.quantity<1||s.quantity>s.origin.limit)return false;
    s.saved=s.quantity;
    s.quantity=0;
    return true;
  }
  const num=v=>v.toFixed(1);
  function diff(i){
    if(!s.other)return '―';
    const tenths=Math.round(s.origin.values[i]*10)-Math.round(s.other.values[i]*10);
    return (tenths===0?'±':tenths>0?'＋':'−')+num(Math.abs(tenths)/10);
  }
  function matches(){
    const result=rows.filter(r=>r!==s.origin&&[r.name,r.year+'年目','第'+r.gen+'世代',status(r)].join(' ').includes(s.filter.trim()));
    const [key,dir]=s.sort.split('-');
    const value=r=>key==='new'||key==='old'?r.year:r.values[Number(key)];
    return result.sort((a,b)=>(value(a)-value(b))*(dir==='asc'||key==='old'?1:-1)||b.year-a.year);
  }
  return {s,rows,labels,now,find,choose,swap,take,diff,num,status,available,why,matches};
}
