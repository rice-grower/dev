'use strict';
// 第36回。気象モデルの現在値を取得するのは［今日の空］を開いたときだけ。
(()=>{
  const query=new URLSearchParams(location.search);
  if(!query.has('sky')||!query.has('covers')) return;
  if(!location.hash)location.hash='A';
  const towns=[
    ['北海道 岩見沢市',43.20,141.76],['秋田県 大仙市',39.45,140.48],
    ['宮城県 大崎市',38.58,140.96],['山形県 鶴岡市',38.73,139.83],
    ['新潟県 南魚沼市',37.07,138.88],['富山県 砺波市',36.65,136.96],
    ['福井県 坂井市',36.17,136.23],['佐賀県 佐賀市',33.26,130.30]
  ];
  // 日本時間で8日ごとに順序を混ぜる。隣り合う組の境界でも連続しないよう先頭を偶数、末尾を奇数にする。
  function destination(now){
    const day=Math.floor((now+9*3600000)/86400000);
    let seed=Math.floor(day/towns.length)+5082;
    for(let i=0;i<5;i++)seed=(seed*1664525+1013904223)>>>0;
    const ids=towns.map((_,i)=>i);
    for(let i=ids.length-1;i>0;i--){
      seed=(seed*1664525+1013904223)>>>0;
      const j=Math.floor((seed/4294967296)*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
    const even=ids.findIndex(i=>i%2===0);
    [ids[0],ids[even]]=[ids[even],ids[0]];
    const last=ids.length-1;
    if(ids[last]%2===0){
      const odd=ids.findIndex(i=>i%2===1);
      [ids[last],ids[odd]]=[ids[odd],ids[last]];
    }
    return {day,town:towns[ids[day%towns.length]]};
  }
  const samples={
    plain:['背景なし'],day:['春晴れ','day','clear',.25,.4],dusk:['夕映え','dusk','clear',.32,.2],
    rain:['雨','day','rain',.96,-1.3],snow:['雪','day','snow',.88,1],night:['星夜','night','clear',.06,0],
    live:['今日の空']
  };
  const row=document.createElement('div');
  row.id='skies';
  row.innerHTML='<div role="group" aria-label="背景の試作">'+Object.entries(samples).map(([k,[name]])=>
    `<button data-sky="${k}">${name}</button>`).join('')+'</div><span role="status"></span><a href="https://open-meteo.com/" target="_blank" rel="noreferrer">気象データ　Open-Meteo ↗</a>';
  document.querySelector('#controls').append(row);
  document.querySelector('.title h1').textContent='一株の向こうの空';
  document.querySelector('.title span').textContent='稲星霜　 /　 MAC　36';
  document.querySelector('#question').textContent='A〜Dの「初霜」で空を見比べます。作期や収穫には影響しません。［今日の空］のみ外部通信します。';
  const status=row.querySelector('[role=status]');
  let choice,request,cache,shownDay;
  function show(scene,message){
    document.body.classList.toggle('painted',!!scene);
    document.body.classList.toggle('dark-sky',scene?.light==='night');
    if(scene) document.body.style.setProperty('--field-art','url('+paintPaddy(scene)+')');
    else document.body.style.removeProperty('--field-art');
    status.textContent=message;
  }
  function model(data){
    const {current:w,daily}=data;
    const code=w.weather_code;
    const clock=Date.parse(w.time+'+09:00');
    const dawn=Date.parse(daily.sunrise[0]+'+09:00'),dusk=Date.parse(daily.sunset[0]+'+09:00');
    if(![clock,dawn,dusk,w.cloud_cover,w.wind_speed_10m,w.wind_direction_10m,code].every(Number.isFinite)||
      ![0,1].includes(w.is_day)||Math.abs(clock-Date.now())>3600000||destination(clock).day!==shownDay) throw Error('古い値または欠測');
    if(w.cloud_cover<0||w.cloud_cover>100||w.wind_speed_10m<0||w.wind_direction_10m<0||
      w.wind_direction_10m>360||![0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(code))throw Error('範囲外');
    const cloud=w.cloud_cover/100;
    const weather=[71,73,75,77,85,86].includes(code)?'snow':
      code>=51?'rain':[45,48].includes(code)?'fog':code===3||cloud>.78?'overcast':'clear';
    const light=!w.is_day?'night':Math.min(clock-dawn,dusk-clock)<3600000?'dusk':'day';
    return {weather,light,cloud,wind:-Math.sin(w.wind_direction_10m*Math.PI/180)*Math.min(w.wind_speed_10m/12,2)};
  }
  async function change(key){
    request?.abort();
    choice=key;
    row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sky===key));
    if(key!=='live'){
      const [name,light,weather,cloud,wind]=samples[key];
      show(light&&{light,weather,cloud,wind},'見本　／　'+name);
      return;
    }
    const {day,town:[place,lat,lon]}=destination(Date.now());
    shownDay=day;
    if(cache?.day===day&&Date.now()-cache.time<900000){
      show(cache.scene,cache.label);return;
    }
    cache=null;
    const controller=new AbortController();
    request=controller;
    const timer=setTimeout(()=>controller.abort(),8000);
    show(null,place+'　空模様を取得中…');
    try{
      const params=new URLSearchParams({latitude:lat,longitude:lon,timezone:'Asia/Tokyo',forecast_days:1,
        current:'weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,is_day',daily:'sunrise,sunset'});
      const res=await fetch('https://api.open-meteo.com/v1/forecast?'+params,
        {credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      if(!res.ok)throw Error('取得失敗');
      const data=await res.json();
      if(controller!==request||choice!=='live')return;
      const scene=model(data);
      const sky={clear:'晴れ',overcast:'曇り',rain:'雨',fog:'霧',snow:'雪'}[scene.weather];
      const label=place+'　'+data.current.time.slice(5).replace('T',' ')+' JST　'+sky+'の描写（推定）';
      cache={day,time:Date.now(),scene,label};
      show(scene,label);
    }catch{
      if(controller===request&&choice==='live'){
        show({light:'day',weather:'overcast',cloud:.78},place+'　取得できず、曇りの見本を表示。［今日の空］で再試行');
      }
    }finally{clearTimeout(timer)}
  }
  row.addEventListener('click',e=>{if(e.target.dataset.sky)change(e.target.dataset.sky)});
  function refresh(){
    if(choice==='live'&&!document.hidden&&(destination(Date.now()).day!==shownDay||
      (cache?.day===shownDay&&Date.now()-cache.time>=900000)))change('live');
  }
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,60000);
  const initial=query.get('sky');
  change(Object.hasOwn(samples,initial)?initial:'day');
})();
