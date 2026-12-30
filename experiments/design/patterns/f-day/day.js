'use strict';
const show74=(()=>{
  const {frame,pad,mix}=day74;
  const $=s=>document.querySelector(s);
  const flow=new URLSearchParams(location.search).has('flow');
  const skins=flow?['AC']:['A','C'];
  const scene=(key,w)=>flow?passage74(w):frame(key,w);
  if(flow){
    document.body.classList.add('flow');
    document.title='和紙から、星の夜へ。｜稲星霜 074';
    $('#help').textContent='空の色をなぞって週を選ぶ。左右キーでも一週ずつ。';
    $('#swap').textContent='二冊を並べる　A×A ／ C×C';
  }
  const slider=$('input');
  const panels=skins.map(key=>{
    const el=$('template').content.firstElementChild.cloneNode(true);
    $('#pair').append(el);
    const q=s=>el.querySelector(s);
    if(flow){
      q('.caption').innerHTML='<b>A × A</b><i></i><b>C × C</b>';
      q('.rail').insertAdjacentHTML('afterend','<div class="light"><span>和紙と墨</span><span>星霜の夜</span></div>');
    }else{
      q('.caption b').textContent=key+' × '+key;
      q('.caption span').textContent=colors66[key].title;
    }
    // 第68回のEの葉と第71回のDの籾を同じ株に。絵ごとにグラデーションを独立させる。
    const id='grain74'+key,blade='blade74'+key;
    const grad=(name,n)=>'<linearGradient id="'+name+'" x2=".94" y2=".32">'+
      series(n,i=>'<stop offset="'+i/(n-1)+'"/>')+'</linearGradient>';
    const ear=q('.ear');
    ear.innerHTML='<svg viewBox="0 0 464 668" aria-hidden="true"><defs>'+grad(id,5)+grad(blade,3)+
      hull.replace('id="hull"','id="tip74'+key+'"').replace('fill="#fff"','fill="url(#'+id+')"').replace('#222','var(--rim)').replace('#666','var(--line)').replace('white','var(--glint)')+
      '</defs>'+panicle({layered:true,nextHull:()=>'tip74'+key})+'</svg>';
    ear.style.setProperty('--blade','url(#'+blade+')');
    return f=>{
      const {w,tone}=f;
      const ink=f.ink??Number(key==='C');
      if(flow){
        el.style.setProperty('--inkPosition',(ink*100)+'%');
        for(const name of ['desk','outside','button'])document.body.style.setProperty('--'+name,f[name]);
        q('.caption i').title='Cの割合　'+Math.round(ink*100)+'%';
      }
      for(const [name,hex] of Object.entries(tone))el.style.setProperty('--'+name,hex);
      q('.device span').textContent='WEEK　'+pad(w);
      q('.device strong').textContent=f.state;
      q('.dial').style.setProperty('--fraction',(w-.5)/48*100+'%');
      q('p').textContent=verses.find(([end])=>w<=end)[1];
      q('canvas').setAttribute('aria-label',f.season+'の田、'+f.time+'の光');
      // 自動再生中だけ直前の田を短く重ねる。文字と手動の週送りは常に即時。
      const canvas=q('canvas');
      q('.previous')?.remove();
      if(flow&&timer&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const last=canvas.cloneNode();
        last.className='previous';
        last.setAttribute('aria-hidden','true');
        last.getContext('2d').drawImage(canvas,0,0);
        canvas.after(last);
        const fade=last.animate([{opacity:1},{opacity:0}],{
          duration:Math.min(800,Number($('select').value)*.42),easing:'ease-in-out',fill:'forwards'
        });
        fade.onfinish=()=>last.remove();
      }
      valley74(canvas,f);
      ear.hidden=w<27||w>38;
      if(!ear.hidden){
        const gain=Math.min(1,(w-26)/6);
        const rim=mix('#71421e','#422c49',ink);
        const lit=mix('#fff8d7',f.sun,.28);
        const mid=mix(f.field,mix('#f9d87c','#f5cc8f',ink),.5);
        const grain=[mix(rim,mid,.38),mid,lit,mid,rim];
        const leaf=[mix(f.field,'#e1df8a',.35),mix(f.shade,'#66743a',.56),mix(f.near,'#1a422f',.32)];
        const leafStops=el.querySelectorAll('#'+blade+' stop');
        const seedStops=el.querySelectorAll('#'+id+' stop');
        grain.forEach((v,i)=>seedStops[i].setAttribute('stop-color',mix(leaf[i%3],v,gain)));
        leaf.forEach((v,i)=>leafStops[i].setAttribute('stop-color',v));
        const vars={rim,line:mix(rim,mid,.42),glint:lit,leafLight:leaf[0],leafEdge:leaf[2],stem:mix(f.shade,rim,.5)};
        for(const [k,v] of Object.entries(vars))ear.style.setProperty('--'+k,v);
        ear.style.transform='scale('+(.49+gain*.51)+')';
      }
    };
  });
  const verses=[[3,'星の残る、水の朝。'],[7,'ひと足先に、山桜。'],[12,'田に、空を一枚。'],[13,'山霞を、ひと粒。'],
    [17,'風が、列を覚える。'],[21,'雲の背が伸びる。'],[26,'青田を渡る、ひと両。'],[28,'穂先に、秋の気配。'],
    [32,'重みを知って、穂が垂れる。'],[33,'今日から、穫れる。'],[36,'西日が、籾を透かす。'],[38,'山の端に、最後の光。'],
    [41,'刈り跡に、灯がともる。'],[46,'田は眠る。星は巡る。'],[48,'まもなく、春。']];
  const chips=$('#chips');
  for(let w=1;w<=48;w++){
    const opts=skins.map(k=>scene(k,w)),chip=document.createElement('i');
    chip.style.background='linear-gradient('+opts.flatMap((f,i)=>[f.top+' '+(i*50)+'%',f.sky+' '+(i*50+25)+'%',f.haze+' '+(i*50+50)+'%']).join(',')+')';
    if(flow)chip.style.background='linear-gradient('+[opts[0].top,opts[0].sky,opts[0].haze].join(',')+')';
    chips.append(chip);
  }
  $('.months').innerHTML=series(12,i=>'<span>'+(i+1)+'月</span>');
  new ResizeObserver(()=>slider.style.setProperty('--thumbWidth',slider.clientWidth/48+'px')).observe(slider);
  let week=1,timer;
  function show(v){
    week=1+((v-1)%48+48)%48;
    const pair=skins.map(k=>scene(k,week)),f=pair[0];
    $('#swap').href=(flow?'index.html#':'index.html?flow#')+week;
    panels.forEach((draw,i)=>draw(pair[i]));
    $('output').textContent=pad(week)+' / 48';
    $('#season').textContent=f.season+'　'+f.title;
    $('#date').textContent=Math.ceil(week/4)+'月 第'+((week-1)%4+1)+'週';
    $('time').textContent=f.time;
    slider.value=week;
    slider.setAttribute('aria-valuetext','第'+week+'週、'+f.season+'、'+f.time);
    for(const b of document.querySelectorAll('[data-w]')){
      if(+b.dataset.w===week)b.setAttribute('aria-current','true');
      else b.removeAttribute('aria-current');
    }
  }
  function stop(){
    document.querySelectorAll('.previous').forEach(el=>el.remove());
    clearInterval(timer);timer=null;$('#play').textContent='▶　再生';
  }
  function play(){
    stop();$('#play').textContent='Ⅱ　一時停止';
    timer=setInterval(()=>show(week+1),Number($('select').value));
  }
  const go=n=>{stop();show(n)};
  $('#prev').onclick=()=>go(week-1);
  $('#next').onclick=()=>go(week+1);
  slider.oninput=()=>go(+slider.value);
  $('#play').onclick=()=>timer?stop():play();
  $('select').onchange=()=>{if(timer)play()};
  document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>go(+b.dataset.w));
  document.addEventListener('keydown',e=>{
    if(e.target.matches('select,input')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();go(week+(e.key==='ArrowLeft'?-1:1));
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  const initial=()=>go(Number.isInteger(+location.hash.slice(1))&&+location.hash.slice(1)>0?+location.hash.slice(1):1);
  window.addEventListener('hashchange',initial);initial();
  return show;
})();
