'use strict';
// 第22〜25回で同じ春の在庫を読み出す。画面の操作ごとに元の記録は変えない。
function springStock(crop){
  // 表示検証用の在庫。導入十件だけが、同じ版・導入週・作期・公開記録・使用条件の一束。
  return [
    {id:'mist',name:crop.name,v:crop.variety,g:crop.generation,units:2,stars:3,end:crop.collection.deadline.week,order:5},
    {id:'scent',name:'忘れ香',v:'月白',g:37,units:5,stars:2,end:12,order:2},
    {id:'dusk',name:'夕凪',v:'月白',g:12,units:10,stars:4,end:12,order:1},
    {id:'rain',name:'小雨',v:'山霞',g:6,units:3,stars:2,end:16,order:4},
    {id:'sky',name:'空色',v:'山霞',g:4,units:1,stars:1,end:16,order:3},
    {id:'night',name:'夜の露',v:'玉響',g:9,units:3,stars:3,end:20,order:6},
    ...Array.from({length:10},(_,i)=>({
      id:'moon'+(i+1),name:'導入 '+String(i+1).padStart(2,'0'),v:'月白',g:1,units:1,
      stars:3,end:12,order:7+i,batch:'moon'
    }))
  ];
}
