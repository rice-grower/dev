// 第78回。作期と収穫の事実は手帳側に残し、ここでは当てる光だけを替える。
'use strict';
(()=>{
  const {mix}=day74;
  const $=s=>document.querySelector(s);
  const choices78=[...document.querySelectorAll('[data-light]')];
  const fixed=colors66.B;
  const canvas=document.createElement('canvas');
  canvas.width=1200;canvas.height=720;
  canvas.setAttribute('aria-hidden','true');
  let light;
  if(rich){
    document.title='初霜、二十二年目の秋。 ｜ 稲星霜 079';
    $('#lights small').textContent='稲星霜　／　色彩手帳　079';
    $('#lights h1').textContent='初霜、二十二年目の秋。';
    $('[data-light="33"]').textContent='収穫日';
    $('#legend78 span').textContent='稲華「初霜」　／　22年目の第33週。光だけを替えます。';
  }

  // 同じ紙に薄墨と濃い墨を置く。夕方の計器には差分の二色が残る深さまで藍を足す。
  function palette(key){
    if(key==='BB')return {ui:fixed,roles:colorRoles73.resolve('B','B').roles,art:fixed};
    const f=passage74(Number(key)),t=f.tone;
    const dark=colorRoles73.contrast(t.paper,'#fffafa')>colorRoles73.contrast(t.paper,'#181823');
    const paper=dark?colors66.C:colors66.A;
    const deep=f.ink>=.5;
    const instrument=deep?colors66.C:colors66.A;
    const roles=colorRoles73.resolve(dark?'C':'A',deep?'C':'A').roles;
    const base=deep?'#151731':'#fff9e8';
    const face=mix(t.face,base,deep ? .54 : .42),body=mix(t.body,base,deep ? .75 : .55);
    const ui={...paper,paper:t.paper,text:t.text,sub:t.sub,
      card:mix(t.paper,paper.card,.54),edge:mix(t.paper,t.text,.34),
      nav:paper.nav,navInk:paper.navInk,cta:paper.nav,ctaInk:paper.navInk,
      face,body,ink:instrument.ink,muted:instrument.muted,metal:roles.gold,
      fresh:deep?'#8ce5db':'#105254',high:mix(face,base,.20),
      grid:mix(face,instrument.ink,.33),lit:mix(body,roles.gold,.14),selected:roles.gold};
    const rim=mix('#69431d','#302545',f.ink);
    const art={...ui,sky:[f.top,f.sky,f.haze],hill:[f.far,mix(f.far,f.near,.35),mix(f.far,f.near,.7),f.near],
      field:[f.field,f.field,f.shade],sun:f.sun,stem:mix(rim,f.shade,.35),
      grain:[rim,mix(f.field,'#fbd48b',.64),mix(f.sun,'#fff8da',.62),mix(f.field,'#d39a42',.48),rim],
      leaf:[mix(f.field,'#dee07e',.5),mix(f.shade,'#61713c',.72),mix(f.near,'#163c36',.55)]};
    return {ui,roles,art,f};
  }

  function paintLight(key,artKey=key){
    light=key;
    stage.dataset.lightKey=key;
    const current=palette(key);
    const {ui,roles,f}=current;
    const {art,f:scene}=artKey===key?current:palette(artKey);
    const set=(k,v)=>{
      stage.style.setProperty('--'+k,v);
      if(rich && ['paper','card','text','edge','nav','navInk'].includes(k)){
        detail.style.setProperty('--'+k,v);
      }
    };
    for(const [k,v] of Object.entries(ui))if(typeof v==='string'&&v.startsWith('#'))set(k,v);
    set('ink-on',ui.ink);
    if(rich){
      // 特別な二葉は緑を残しながら、夜だけ月の色を少し返す。
      const ink=f?.ink ?? 0;
      const jade=['#103f39','#00755a','#1ca36e','#8bc74a','#e2e678'];
      document.querySelectorAll('#jade stop').forEach((stop,i)=>{
        stop.setAttribute('stop-color',mix(jade[i],i<2?'#12345b':'#8ddceb',ink*.26));
      });
    }
    for (const k of ['peer','plus','minus'])set(k,roles[k]);
    if(revisit80)set('stem',art.stem);
    set('leafEdge',art.leaf[2]);set('leafShine',art.leaf[0]);
    for(const [i,h] of art.hill.entries())set('hill'+i,h);
    set('zenith',art.sky[0]);set('haze',art.sky[2]);set('sun',art.sun);
    set('stubble',art.field[1]);
    if(scene)valley74(canvas,scene);
    document.body.style.background=f?.desk||'#dfe8e0';
    document.body.style.color=f?.outside||'#142f33';
    document.body.style.setProperty('--desk',f?.desk||'#dfe8e0');
    document.body.style.setProperty('--outside',document.body.style.color);
    const hull=$('#hull');
    const gradient=(id,colors,x,y)=>'<linearGradient id="'+id+'" x2="'+x+'" y2="'+y+'">'+
      colors.map((v,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
    for(const id of ['blade66','stalk66','rice66'])$('#'+id)?.remove();
    hull.parentNode.insertAdjacentHTML('beforeend',gradient('blade66',art.leaf,.35,1)+
      gradient('stalk66',[art.stem,...art.leaf],.65,.3)+gradient('rice66',art.grain,.95,.24));
    hull.children[0].setAttribute('fill','url(#rice66)');
    hull.children[0].setAttribute('stroke',art.grain[4]);
    hull.children[1].setAttribute('stroke',art.grain[0]);
    hull.children[2].setAttribute('stroke',art.grain[2]);
    for(const b of choices78)b.setAttribute('aria-pressed',b.dataset.light===key);
    if(!revisit80)$('#legend78 output').textContent=f?'光の見本　／　第'+f.w+'週　'+f.time:'固定色　／　田園と科学';
    dress();
  }

  function dress(){
    const motif=select('.motif');
    motif.querySelector('.valley')?.remove();
    canvas.remove();
    if(page!==1){
      if(light==='BB')motif.insertAdjacentHTML('afterbegin',landscape66('B',fixed));
      else motif.prepend(canvas);
    }
    // 数字の符号は手帳に任せる。同値を正にも負にも塗らない。
    for(const cell of stage.querySelectorAll('.entry[data-action] > span:last-child:not(.inspect), .strips .bench-row > span:last-child:not(.inspect)')){
      const sign=cell.textContent.trim()[0];
      cell.dataset.delta=sign==='＋'?'plus':sign==='−'?'minus':'equal';
    }
    for(const cell of stage.querySelectorAll('.factors tbody td:first-child')){
      cell.dataset.delta=cell.textContent.includes('＋')?'plus':'minus';
    }
  }
  const previous=render;
  render=()=>{previous();dress()};
  choices78.forEach(b=>b.onclick=()=>paintLight(b.dataset.light));
  $('#mono').onclick=e=>{
    const mono=stage.classList.toggle('mono78');
    e.currentTarget.setAttribute('aria-pressed',mono);
  };
  $('#reset78').onclick=()=>location.reload();
  const fit=()=>{
    const scale=Math.min(1,$('#mat').clientWidth/1200);
    stage.style.transform='scale('+scale+')';
    $('#mat').style.height=800*scale+'px';
  };
  new ResizeObserver(fit).observe($('#mat'));
  fit();
  if(revisit80)revisit80.start(paintLight);
  else paintLight('33');
})();
