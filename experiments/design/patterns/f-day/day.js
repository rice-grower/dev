'use strict';
const show74=(()=>{
  const {frame,pad}=day74;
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
    const drawLandscape=landscape74.mount(el,key);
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
      q('p').textContent=landscape74.verse(w);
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
      drawLandscape(f);
    };
  });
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
