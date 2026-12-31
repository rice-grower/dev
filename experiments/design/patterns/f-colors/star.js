'use strict';
// 第85回。星の位置・世代・伝達の向き・操作は第39回で共用。替えるのは観察する光。
window.lineageSeason=(()=>{
  const {mix}=day74;
  const lights={8:'春の朝',21:'夏の昼',33:'秋の西日',45:'星霜の夜'};
  let week=Number(new URLSearchParams(location.search).get('light'))||8;
  if(!lights[week])week=8;
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const dice=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const shape=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const line=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${o}"/>`;
  const group=(t,art)=>`<g transform="${t}">${art}</g>`;
  const grad=(id,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return `<${tag} id="${id}" ${radial?'':'x2="0" y2="1"'}>`+
      many(colors.length,i=>`<stop offset="${i/(colors.length-1)}" stop-color="${colors[i]}"/>`)+`</${tag}>`;
  };
  function paint(board){
    const f=passage74(week),t=f.tone,deep=f.ink>=.5;
    const dark=colorRoles73.contrast(t.paper,'#ffffff')>colorRoles73.contrast(t.paper,'#000000');
    const a=colors66[dark?'C':'A'],c=colors66[deep?'C':'A'];
    const base=deep?'#151731':'#fff9e8';
    const body=mix(t.body,base,deep ? .75:.55),face=mix(t.face,base,deep ? .54:.42);
    const palette={
      plus:deep?'#7debd7':'#016458',
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,onNav:a.navInk,body,face,ink:c.ink,unit:c.muted,grid:mix(body,c.ink,.52),
      accent:deep?'#ffdfa0':c.nav,stem:a.stem,leafEdge:a.leaf[2],leafShine:a.leaf[0],
      mid:a.leaf[1],grain:a.grain[2],gold:a.grain[1],husk:a.grain[0]
    };
    for(const [key,value] of Object.entries(palette))document.body.style.setProperty('--'+key,value);
    const bar=board.querySelector('header .push');
    bar?.insertAdjacentHTML('beforebegin',`<span class="hour85">光の見本　${lights[week]}　${f.time}</span>`);
    const current=board.querySelector('.scene39:has(.sky85)');
    if(current)current.setAttribute('aria-label',lights[week]+'　一粒の星座　'+current.closest('main').querySelector('.pin39').textContent);
    for(const b of document.querySelectorAll('[data-light]'))b.setAttribute('aria-pressed',Number(b.dataset.light)===week);
  }
  function setup(redraw){
    document.title='稲星霜 ｜ 昼にも、星はそこにある。';
    clear.checked=new URLSearchParams(location.search).has('clear');
    clear.onchange=()=>{
      const url=new URL(location.href);
      if(clear.checked)url.searchParams.set('clear','1');
      else url.searchParams.delete('clear');
      history.replaceState(null,'',url);
      redraw();
    };
    document.querySelector('#blind').onchange=e=>document.body.classList.toggle('blind85',e.target.checked);
    document.querySelector('#hull').parentNode.insertAdjacentHTML('beforeend',
      grad('rice85',['var(--husk)','var(--gold)','var(--grain)','var(--gold)'])+
      grad('blade85',['var(--leafShine)','var(--mid)','var(--leafEdge)'])+
      grad('stalk85',['var(--gold)','var(--stem)']));
    for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>{
      week=Number(b.dataset.light);
      const url=new URL(location.href);
      url.searchParams.set('light',week);
      history.replaceState(null,'',url);
      redraw();
    };
  }
  const colors={
    8:{sky:['#6076a2','#b8beda','#ffbba4','#fff1c0'],field:['#ffdbab','#e5a28e','#675577'],bank:'#463d59',edge:'#ffe4db',sun:'#fff3cc',light:'#ffbe79',y:275},
    21:{sky:['#03478f','#087dcc','#5ec5ef','#f8f6d2'],field:['#d2eb78','#81c257','#328064'],bank:'#123f41',edge:'#b7df72',sun:'#fffef4',light:'#c1f8ff',y:51},
    33:{sky:['#27254b','#674065','#d96456','#ffcd67'],field:['#ffdd73','#e99a32','#9c5736'],bank:'#401e33',edge:'#ffc55c',sun:'#fff2b3',light:'#ffac45',y:270},
    45:{sky:['#040921','#101e51','#354483','#b68fa9'],field:['#a7bfdf','#6c87bb','#283d71'],bank:'#0a1632',edge:'#a4bfe0',sun:'#fff4d3',light:'#ffe6a1',y:56}
  };
  const oval=(x,y,w,h,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${o}"/>`;
  const gleam=(x,y,k,c)=>group(`translate(${x} ${y})scale(${k})`,shape('M0 -8Q.6 -1 5 0Q.6 1 0 8Q-.6 1 -5 0Q-.6 -1 0 -8',c));
  function firmament(s,xy){
    const r=dice(391),winter=week===45,summer=week===21;
    let a=shape('M0 0H564V324H0Z','url(#sky85)');
    // 同じ星の帯を、昼は空へ溶かす。ここには継承の矢印を描かない。
    const dust=many(450,()=>{
      const x=r()*564,y=226-.43*x+(r()+r()-1)*83;
      return dot(x,y,1+r()*2.7,'#b4d6ff',.04+r()*.09);
    });
    a+='<g class="distant85"><g opacity="'+(winter?1:summer ? .08:.34)+'">'+dust+'</g>';
    a+=many(winter?595:summer?23:103,i=>{
      const x=r()*564,y=r()*279,z=r();
      if(Math.hypot(x-68,y-s.y)<48||xy.some(([cx,cy])=>
          Math.hypot(x-cx,y-cy)<33||(Math.abs(x-cx)<55&&y>cy+27&&y<cy+103)))return '';
      if(i%23===1&&!summer)return gleam(x,y,.3+z*.43,s.sun);
      return dot(x,y,.22+z*.95,z>.75?s.sun:'#daebff',(.15+z*.8)*(winter?1:.73));
    });
    a+='</g>';
    if(summer){
      // 山の後ろの雲。継承線の手前まで白を広げない。
      for(const [x,y,k] of [[7,276,.77],[136,271,.61],[536,289,.88],[270,255,.31]]){
        a+=group(`translate(${x} ${y}) scale(${k})`,
          shape('M-143 3Q-136 -22 -111 -22C-111 -48 -75 -63 -55 -55Q-52 -78 -38 -77C-41 -135 42 -124 33 -83Q56 -78 55 -54Q87 -62 96 -29Q134 -34 159 3Z','url(#cloud85)')+
          shape('M-81 -34Q-73 -55 -44 -50Q-40 -63 -27 -65Q-18 -99 14 -82Q-5 -79 -3 -48Q28 -49 32 -24Q60 -43 75 -15L-86 1Z','url(#cloud85)'));
      }
    }
    a+=many(21,i=>oval(r()*564,187+i*5,17+r()*94,.7+r()*2.5,s.sun,winter ? .065:.21));
    const x=winter||summer?68:week===8?157:417,y=s.y;
    a+=dot(x,y,winter?102:139,'url(#halo85)');
    if(winter||summer){
      // 冬と真昼は、同じ向きの月を目印にする。
      a+=group('translate(68 '+y+')',shape('M18 -32A36 36 0 1 0 29 21A39 39 0 0 1 18 -32',s.sun,winter?1:.65));
    }else{
      a+=dot(x,y,week===8?28:32,s.sun);
      a+=many(4,i=>oval(x-30+i*20,y-11+i*6,58-i*7,.9+i*.22,s.light,.44));
    }
    return a;
  }
  function landscape(f,s){
    const winter=week===45,summer=week===21,spring=week===8,r=dice(396);
    const ridge=(d,c)=>shape(d+'V325H0Z',c);
    const snow=winter?'#d0e1ff':mix(f.haze,s.sky[2],.4);
    let a=ridge('M0 243L44 258 107 251 133 269 182 294 225 274 288 245 311 254 337 249 408 289 458 262 495 236 564 255',mix(f.far,s.sky[2],.46));
    a+=shape('M236 269L288 245 311 254 337 249 371 268 335 258 314 268 316 261 301 258 289 265 295 256 274 263 278 258Z',snow,summer ? .3:.74);
    a+=ridge('M0 268L44 251 66 260 109 270 191 307 224 291 247 290 310 278 337 284 370 276 403 288 479 270 501 272 564 249',mix(f.near,f.far,.58));
    a+=ridge('M0 273Q74 294 178 313L243 300 320 304 380 292 423 304 498 286 564 261',mix(f.near,f.far,.2));
    a+=many(118,i=>{
      const x=i*4.9,z=8+r()*17+Math.abs(282-x)*.1;
      return group('translate('+x+' 320)scale('+(z/40)+')',shape('M0 -40L-6 -23H-3L-9 -14H-6L-13 0H12L6 -13H10L3 -24H6Z',mix(f.near,s.bank,r()*.57)));
    });
    a+=shape('M0 257H564V318H0Z','url(#mist85)')+shape('M0 317H564V432H0Z','url(#field85)');
    const hut=(x,y,k,lit)=>group('translate('+x+' '+y+')scale('+k+')',
      shape('M-15 0V-13H15V0Z',winter?s.bank:mix(f.haze,f.near,.34))+
      shape('M-23 -12L-12 -25H11L22 -12Z',s.bank)+line('M-23 -12L-12 -25H11L22 -12',snow,winter?3:1)+
      many(3,i=>shape('M'+(-11+i*8)+' -10h6v7h-6Z',lit?'#ffd98d':f.near))+
      (lit?dot(0,-6,15,'url(#halo85)'):''));
    a+=hut(184,316,.86,week===33)+hut(214,317,.6,false)+hut(383,316,.94,winter||week===33);
    if(summer||week===33)a+=many(820,()=>{
      const x=r()*564,y=318+r()*114;
      return line('M'+x+' '+y+'l'+(1+r()*5)+' -4',r()>.42?s.sun:f.shade,.75+r(),.48);
    });
    const glint=winter?383:spring?157:week===33?417:281;
    a+=many(103,i=>{
      const y=318+i*1.1,w=3+r()*22;
      return oval(glint+(r()-.5)*(15+i*1.36),y,w,.35+r()*.89,winter&&i<20?'#ffcd74':s.sun,.17+r()*.67);
    });
    for(let i=0;i<5;i++){
      const d=`M0 ${319+12*i}Q${264-i*17} ${326+35*i} 564 ${318+i*18}`;
      a+=line(d,s.bank,2.5+i)+line(d,winter?s.edge:f.shade,1+i*.66,.74);
    }
    if(spring)a+=many(35,i=>group(`translate(${22+i%12*46} ${[341,367,399][Math.floor(i/12)]})`,shape('M0 0L-3 -7L0 -2L2 -9L2 -3L5 -6L2 0Z','#486354')));
    // ヨリの星座は第63回の仕上げ位置。操作できる名前・星はこの上に置く。
    a+='<image href="../f-album/assets/40-stars.svg" x="178" y="202" width="170" height="90" opacity=".86"/>';
    return a;
  }
  function verge(s){
    const winter=week===45,spring=week===8,summer=week===21,r=dice(42);
    let art=shape('M0 335Q154 383 252 432H0ZM564 321Q507 336 410 432H564Z',s.bank);
    if(winter)art+=shape('M0 323Q101 350 252 432Q107 381 0 368ZM564 316Q505 336 410 432Q475 382 564 361Z',s.edge);
    for(const flip of [false,true]){
      const shoots=many(winter?10:19,i=>{
        const x=12+r()*161,y=(winter?304:293)+r()*(winter?40:56)+x*.38,z=.5+r()*.65;
        const stalk=winter?'#314261':spring||summer?s.bank:i%3?s.bank:'#d69644';
        let stem=line(`M${x-56} 445Q${x-23} ${y-14} ${x} ${y}`,stalk,winter?1.4:2);
        if(spring){
          stem+=group('translate('+x+' '+y+')scale('+z+')',many(5,j=>group('rotate('+j*72+')',oval(0,-5,3.2,5,i%3?s.edge:'#f4a9ae')))+dot(0,0,2,'#ee9661'));
        }else if(summer){
          stem+=group('translate('+x+' '+y+')scale('+z+')',shape('M-18 42Q-13 5 20 -12Q-6 14 -18 42M-14 29Q-10 7 -20 -10Q-5 3 -14 29',i%3?s.bank:'#4e9560'));
        }else{
          stem+=line(`M${x} ${y}q17 3 24 31`,stalk,1.2);
          stem+=many(winter?5:11,j=>group(`translate(${x+j*3-j*j*.065} ${y+.35*j+j*j*.24})rotate(${j*7-56})`,
            oval(0,0,1.7,4.4,winter?'#506384':i%3?s.bank:s.edge)));
          if(winter)stem+=line(`M${x-8} ${y+2}q12 -6 21 2`,'#dae7fb',1.6,.85);
        }
        return stem;
      });
      art+=group(flip?'translate(564 -6)scale(-.86 1.02)':'translate(0 0)',shoots);
    }
    return art+many(winter?15:26,i=>{
      const x=r()*564,y=340+r()*92;
      return winter?dot(x,y,.5+r()*1.6,s.sun,.7):dot(x,y,5,s.light,.19)+dot(x,y,1.45,s.sun);
    });
  }
  // 空に星を返す。薄い光がなくても世代名と未発現の文字は残る。
  const clear=document.querySelector('#clear');
  const faint=()=>!clear.checked&&week!==45;
  function mark(active,silent){
    const c=week===33?'#ffe39d':'#fffef3';
    const opacity={8:.53,21:.28,33:.76}[week];
    const ring=(r,w,a)=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`;
    return (active?ring(22,1.2,.77):'')+
      (silent?ring(9.5,1.3,opacity+.15):
        dot(0,0,21,'url(#halo85)',opacity*.48)+shape('M0 -15Q1 -2 10 0Q1 2 0 15Q-1 2 -10 0Q-1 -2 0 -15Z',c,opacity));
  }
  const scenes=new Map();
  function sky(thread,xy,copy){
    const key=week+"-"+copy;
    if(!scenes.has(key)){
      const f=passage74(week),s=colors[week];
      const defs=grad('sky85',s.sky)+grad('halo85',[s.light+'9c',s.light+'29',s.light+'00'],true)+
        grad('mist85',[f.haze+'00',f.haze+(week===8?'bd':'36')])+grad('field85',s.field)+
        grad('cloud85',['#ffffff','#f7ffff','#b5e9fb']);
      scenes.set(key,`<g class="sky85 w${week}" pointer-events="none"><defs>${defs}</defs>`+
        firmament(s,xy)+landscape(f,s)+verge(s)+'</g>');
    }
    if(faint()){
      // 星の中心を貫かないよう、両端を切った線を三本だけ置く。
      const links=xy.slice(1).map(([x,y],i)=>{
        const [a,b]=xy[i],k=11/Math.hypot(a-x,b-y);
        return line(`M${a+(x-a)*k} ${b+(y-b)*k}L${x+(a-x)*k} ${y+(b-y)*k}`,week===33?'#ffe6a8':'#fffef4',1.1,{8:.46,21:.25,33:.65}[week]);
      }).join('');
      return scenes.get(key)+'<g class="faint85">'+links+'</g>';
    }
    const day=week===8||week===21;
    return scenes.get(key)+line(thread,day?'#144275':'#ffe58f',day?4:9,day ? .74:.18)+
      line(thread,day?'#fffef5':'#ffe490',1.8);
  }
  return {setup,paint,sky,faint,mark};
})();
