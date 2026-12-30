'use strict';
// 第65回専用。週は通算し、1年目の収穫と同じ一作を翌春にも参照する。
const year65 = (() => {
  const week=t=>(t-1)%48+1;
  const year=t=>Math.ceil(t/48);
  const date=t=>year(t)+'年目 第'+week(t)+'週';
  const month=t=>Math.ceil(week(t)/4)+'月 第'+((t-1)%4+1)+'週';
  const spring=61, last=64;
  const inherited=factors=>factors.filter(f=>f.trait!=='shape');
  const first=farm=>({farm,t:1,planted:false,choice:'',harvest:0,taken:0,quantity:0,second:'',
    origin:0,target:0,imported:false,instant:false,memo:'',favorite:false});
  const remaining=s=>s.t>last?0:s.quantity-Number(s.second==='child');
  const fresh=s=>Number(s.t<=last&&s.imported&&s.second!=='fresh');
  const stock=s=>s.planted?remaining(s)+fresh(s):1;
  const available=s=>Boolean(s.harvest&&!s.taken&&s.t<=last);
  const ready=s=>s.planted&&!s.harvest&&s.t>=33;
  const due=s=>s.t===last&&(available(s)||stock(s)>0);
  const sources=s=>!s.planted?['first']:[...(remaining(s)?['child']:[]),...(fresh(s)?['fresh']:[])];
  function plant(s,source){
    if(s.second||!sources(s).includes(source))return s;
    if(!s.planted)return s.t===13?{...s,planted:true}:s;
    return s.harvest&&s.t>=spring&&s.t<=last?{...s,second:source,origin:0,target:0}:s;
  }
  function reap(s){
    return ready(s)&&s.t<=38?{...s,harvest:s.t}:s;
  }
  function collect(s,q){
    return available(s)&&Number.isInteger(q)&&q>=1&&q<=4?{...s,taken:s.t,quantity:q}:s;
  }
  // 見送りで週を消費しない。収穫可能な最終週を越すときだけ自動収穫する。
  function decide(s,choice){
    return ready(s)&&!s.choice&&['wait','last'].includes(choice)?{...s,choice}:s;
  }
  function advance(s,destination,confirmed=false){
    if(s.second||!Number.isInteger(destination)||destination<=s.t||s.t>last)return s;
    if(!s.planted)return {...s,t:Math.min(13,destination)};
    if((ready(s)&&!s.choice)||(due(s)&&!confirmed))return s;
    const target=Math.min(last+1,destination);
    let t=target,harvest=s.harvest;
    if(!harvest&&s.t<33)t=Math.min(target,33);
    else if(!harvest&&target>38){t=39;harvest=38}
    else if(s.t<spring)t=Math.min(target,spring);
    else if(s.t<last)t=Math.min(target,last);
    const origin=s.target===target?s.origin:s.t;
    return {...s,t,harvest,origin:t===target?0:origin,target:t===target?0:target};
  }
  function cancelPlan(s){
    return {...s,origin:0,target:0};
  }
  function welcomeAgain(s){
    return s.t>=spring&&s.t<=last&&!s.second&&!s.imported?{...s,imported:true}:s;
  }
  return {first,inherited,week,year,date,month,spring,last,remaining,fresh,stock,ready,available,due,sources,
    plant,reap,collect,decide,advance,cancelPlan,welcomeAgain};
})();
if(typeof module!=='undefined')module.exports=year65;
