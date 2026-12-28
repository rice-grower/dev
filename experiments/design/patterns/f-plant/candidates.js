'use strict';
// 23年目の独立した操作見本。参考値と成長週数は表現比較用。共有の在庫は書き換えない。
function plantingStudy(start,seedId){
  const stock=springStock(notebookSamples.rich);
  const find=id=>stock.find(r=>r.id===id);
  const linked=start==='stock';
  const fromBook=linked||start==='book'||start==='late';
  const initial=find(linked?seedId:start==='late'?'night':'sky')||find('sky');
  const week=fromBook?12:start==='last'?16:13;
  const pair={id:'pair',v:'山霞',name:'山霞 × 月白',end:16,pair:true};
  const seeds=[find('sky'),find('rain'),find('mist')];
  if(!linked)seeds.push({id:'wind',name:'風鈴',v:'風待',g:3,units:2,end:16});
  seeds.push(find('night'));
  if(linked)seeds.unshift(...stock.filter(r=>r.end===12));
  const rows=start==='solo'?seeds:[...seeds,pair];
  const traits={sky:[50,78,20],rain:[50,80,22],mist:[65,87,19],wind:[54,92,18],
    pair:[72,68,20],night:[61,76,23],scent:[80,83,16],dusk:[88,61,17]};
  for(const r of rows){
    [r.sweet,r.aroma,r.duration]=traits[r.id]||[90,65,16];
    r.open=r.end-3;
    r.final={12:30,16:38,20:46}[r.end]+r.duration-({12:16,16:20,20:23}[r.end]);
  }
  const state={week,origin:initial,pick:initial,other:null,planted:false};
  const current=()=>rows.filter(r=>r.open<=state.week&&state.week<=r.end);
  const due=()=>rows.filter(r=>r.end===state.week);
  const range=r=>'第'+(state.week+r.duration)+'〜'+r.final+'週';
  // 第12週に早生を植えた場合も、翌週からの配合の最後の機会を失う。
  const loss=()=>!state.pick.pair&&rows.includes(pair)&&state.week<=pair.end;
  const choose=r=>{
    if(state.planted||!current().includes(r))return;
    state.pick=r;
    if(r!==state.origin)state.other=r;
  };
  function arrive(origin){
    if(state.planted||!current().includes(origin))return;
    state.origin=state.pick=origin;
    state.other=current().find(r=>r!==origin&&r.pair)||current().find(r=>r!==origin);
  }
  // 指定した作期の手前で期限の週に止まる。週末を越すには別の操作が要る。
  function advance(target,accepted=false){
    if(state.planted||!seeds.includes(target)||state.week>target.end)return;
    while(state.week<target.open){
      if(due().length&&!accepted)return 'due';
      accepted=false;
      state.week++;
    }
    arrive(target);
    return 'ready';
  }
  function plant(){
    const r=state.pick;
    if(state.planted||!current().includes(r)||(!r.pair&&r.units<1))return;
    if(!r.pair)r.units--;
    state.planted=true;
  }
  if(!fromBook)arrive(initial);
  return {state,initial,rows,seeds,current,due,range,loss,choose,advance,plant,fromBook,linked};
}
