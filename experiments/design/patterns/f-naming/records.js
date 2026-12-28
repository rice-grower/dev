'use strict';
// 場面ごとに別の手帳を使う。過去の記載は同じ週の何筆目かまで区別する。
function namingRecord(scene){
  const data={
    late:{id:'0012-09',v:'月白',g:9,year:12,week:26,now:87,today:33,units:0,sample:'礎',lineage:true},
    fresh:{id:'0087-04',v:'山霞',g:4,year:87,week:33,now:87,today:33,units:3,sample:'秋の雫'},
    rename:{id:'0012-09',v:'月白',g:9,year:12,week:26,now:103,today:13,units:0,sample:'初香',lineage:true},
    intro:{id:'0003-01',v:'笹舟',g:1,year:3,week:8,now:87,today:33,units:0,sample:'水鏡',intro:true},
    raw:{v:'山霞',g:4,year:87,week:33,now:87,today:33,raw:true}
  }[scene];
  const origin=data.intro?'導入':'収穫';
  const auto=data.v+'・第'+data.year+(data.intro?'年導入':'年産');
  const history=[{year:data.year,week:data.week,name:auto,action:'自動表示名',order:1}];
  if(scene==='rename')history.push(
    {year:18,week:9,name:'初香',action:'命名',order:1},
    {year:52,week:30,name:'初代初香',action:'改名',order:1}
  );
  const current=()=>history.at(-1).name;
  const named=()=>history.length>1;
  const sameName={name:'初香',v:'山霞',year:64,g:9,id:'0064-09'};
  const edit={draft:data.sample||'',open:!data.raw};
  const valid=()=>edit.open&&!!edit.draft.trim()&&edit.draft.trim()!==current();
  function begin(){if(!data.raw){edit.open=true;edit.draft=named()?current():''}}
  function cancel(){edit.open=false;edit.draft=''}
  function save(){
    if(!valid())return false;
    const late=!named()&&data.units===0;
    const order=1+history.filter(h=>h.year===data.now&&h.week===data.today).length;
    history.push({year:data.now,week:data.today,name:edit.draft.trim(),order,action:named()?'改名':'命名',late});
    cancel();
    return true;
  }
  return {...data,origin,auto,current,named,edit,valid,history,sameName,begin,cancel,save};
}
