'use strict';
// 第87回。第31回の記録を使い、第86回の光を受け取る。
window.inscription87=(()=>{
  const seasons=villageSeason;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const random=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>';
  const line=(d,c,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>';
  const oval=(x,y,w,h,c,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" opacity="'+o+'"/>';
  const g=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
  const grad=(id,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return '<'+tag+' id="'+id+'" '+(radial?'':'x2="0" y2="1"')+'>'+colors.map((c,i)=>
      '<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>';
  };
  const art={
    8:{sky:['#7f91bd','#f2c8c9','#ffdeae','#fff2cb'],water:['#ffd9ab','#f6b9a0','#aa899a','#564871'],
      far:['#a17992','#f9c5b0'],near:['#635071','#df9993'],tree:'#664e68',mist:'#ffefdb',leaf:['#344f41','#81a35d','#d5df7e'],paper:'#fff2d8',rim:'#ae784e'},
    21:{sky:['#0568a4','#47b8e4','#94e0f0','#fffbdb'],water:['#b9d657','#72af48','#327f53','#174947'],
      far:['#447fa4','#a7dbd8'],near:['#236789','#78b0ab'],tree:'#155264',mist:'#e7fffd',leaf:['#074637','#139559','#b7df56'],paper:'#fffde8',rim:'#729276'},
    33:{paper:'#ffebc6',rim:'#a85a3c'},
    45:{sky:['#030923','#0a204c','#30477e','#897997'],water:['#c1d8f9','#809cd1','#47659e','#283753'],
      far:['#294274','#7e93be'],near:['#142646','#46568c'],tree:'#0c1d39',mist:'#bed4ff',leaf:['#1a2541','#837073','#d8c5a3'],paper:'#fff1cb',rim:'#ab8851'}
  };
  // ヨリの「十二年目の秋」の月、山のくぼみ、畦、家の座標を四季で共有。
  const original='<image href="../f-finish/assets/04-autumn.svg" width="564" height="264"/>';
  const far='M0 104L25 101 51 110 65 107 92 112 126 97 139 95 147 100 160 108 170 110 182 105 201 90 213 97 228 118 245 124 270 126 311 130 342 121 350 121 383 104 395 103 408 111 426 117 452 124 484 110 495 111 521 94 544 91 564 87';
  const ridge='M0 93Q37 107 57 123L72 126 83 129 102 125 131 132 152 140 178 142 206 133 222 134 258 151 304 155 334 144 370 141 410 127 422 127 456 136 482 124 502 121 526 109 564 100';
  const roof='M362 183Q370 180 384 164L426 163Q433 174 451 182L442 183V198L373 198V183Z';
  const pathInField='M60 264C181 219 263 203 144 181C284 202 196 227 90 264Z';
  function sky(week,s){
    const r=random(87),night=week===45,summer=week===21;
    let sky=path('M0 0H564V186H0Z','url(#sky87)');
    if(night)sky+=repeat(204,i=>{
      const x=564*r(),y=118*r();
      if(Math.hypot(x-435,y-66)<46)return '';
      return i%28?oval(x,y,.28+r()*.56,.28+r()*.53,'#fffaea',.3+r()*.7):
        g('translate('+x+' '+y+')',path('M-3 0L-.5 -.6L0 -4L.6 -.5L3 0L.55 .5L0 4L-.6 .5Z','#fff7dd',.8));
    });
    if(summer){
      for(const [x,y,z] of [[56,107,.96],[142,104,.43],[530,99,.53],[337,119,.48]]){
        sky+=g('translate('+x+' '+y+')scale('+z+')',
          path('M-94 6Q-96 -19 -67 -24Q-72 -57 -42 -62Q-33 -95 -4 -88Q18 -84 21 -65Q51 -68 56 -36Q81 -36 94 -13L122 -3L84 10Z','url(#cloud87)')+
          path('M-61 -3Q-65 -31 -31 -36Q-29 -63 0 -58Q-17 -51 -12 -26Q11 -29 19 -14Q49 -22 54 1Z','url(#cloud87)'));
      }
    }
    sky+=oval(435,66,117,110,'url(#halo87)',night?1:.48)+
      oval(435,66,29,29,'url(#moon87)',night?.99:summer?.57:.82)+
      path('M418 44q9-8 19-6l-6 4 5 3-8 1-5 6-2 9-7-2 3-8zM455 52q9 12 4 19l-3-4-5 1-1-6 4-1zM415 75q12 3 14 15l-7-2z','#bda58e',night?.17:.1)+
      path('M564 43Q517 40 475 46L511 47 483 49Q521 47 564 49ZM344 81Q378 75 420 77L463 79 428 80 472 82Z',s.mist,night?.26:.61);
    if(!night)sky+=repeat(12,()=>oval(r()*564,40+r()*69,r()*63+11,.3+r()*1.6,s.mist,.2+r()*.32));
    return sky;
  }
  function valley(week,s){
    const r=random(1209),night=week===45,spring=week===8;
    let a=path(far+'V191H0Z','url(#far87)')+path('M128 96L120 103 102 110 125 97ZM201 90L151 127 179 111ZM388 104L378 113 348 124ZM528 94L521 99 490 116Z',s.mist,night?.71:.32)+
      path(ridge+'V192H0Z','url(#ridge87)')+(night?line(far,s.mist,1.7,.93)+line(ridge,s.mist,1.1,.75):'')+
      path('M0 122Q64 129 109 153T211 163L253 170 315 175Q380 149 437 160Q495 164 564 129V200H0Z',s.tree,.76)+
      path('M0 147Q71 150 99 163Q190 181 268 180L370 175 436 179Q527 157 564 154V198H0Z',s.tree)+
      repeat(135,i=>{
        const x=4.3*i,y=185-22*((x-282)/282)**2;
        return g('translate('+x+' '+y+')scale('+(.25+.61*r())+')',path('M0 2l-10 -1 6 -9h-4l6 -11h-2l4 -11 5 13h-2l5 10h-3l5 9Z',s.tree));
      })+path('M0 109H564V190H0Z','url(#veil87)',night?.19:.64);
    if(spring)a+=repeat(21,()=>oval(r()*564,110+r()*70,30+r()*115,.6+r()*2.6,s.mist,.26));
    a+=path('M0 176Q94 173 192 182T381 185L516 174 564 174V264H0Z','url(#field87)');
    if(spring)a+=repeat(244,()=>oval(r()*564,184+r()*81,r()*16+.6,r()*.48+.22,'#ffebbc',r()*.58));
    for(let i=0;i<5;i++){
      const y=181+6*i+2*i*i;
      const d='M-3 '+y+'Q105 '+(y-4*i)+' 263 '+(y+13)+'T566 '+(y-7);
      a+=line(d,s.tree,1+i*.8,night?.61:.78)+line(d,s.mist,.72,night?.9:.63);
    }
    if(!night)a+=repeat(spring?92:1250,i=>{
      const x=spring?(i%19)*31+r()*4:r()*565,y=spring?184+Math.floor(i/19)*15+Math.sin(x/86)*5:181+r()*86;
      return g('translate('+x+' '+y+')scale('+(.28+(y-179)/90)+')',path('M-1 0Q-2 -5 -5 -8L0 -3L2 -10L2 -3L6 -6L1 0Z',s.leaf[i%(spring?2:3)],spring?.87:.63));
    });
    a+=path(pathInField,night?'#496497':spring?'#89565b':'#4e722e')+line(pathInField,s.mist,1,.74);
    a+=path('M339 198L382 196 416 198 482 193 441 199 407 200Z',s.tree)+
      '<g clip-path="url(#roof87)" style="filter:brightness('+(night?1:spring?1.25:1.63)+')">'+original+'</g>'+
      oval(393,191,24,18,'url(#window87)',night?.9:.32);
    if(night)a+=path('M362 182Q372 178 384 163L426 162Q435 174 451 181L439 178L425 168L415 178Z','#e0ebff')+
      line('M380 163L429 162','#fff',1.9);
    if(spring||night)a+=repeat(9,i=>oval(393+r()*8-4,201+i*1.5,3+r()*9,.64,'#ffe7b0',.8-i*.08));
    return a;
  }
  function reeds(week,s){
    const r=random(750),spring=week===8;
    let ink='';
    if(week===45){
      ink+=path('M0 211Q57 225 117 264H0ZM564 194Q510 215 479 264H564Z','#192644')+
        path('M0 206Q52 218 120 264Q40 231 0 226ZM564 191Q504 211 472 264Q522 219 564 218Z','#c4d7f2');
      for(const [x,y,z,t] of [[32,104,1,-8],[68,153,.85,16],[2,148,.62,8],[509,125,.77,15],[95,190,.66,22]]){
        ink+=g('translate('+x+' '+y+')rotate('+t+')scale('+z+')',
          path('M-6 277Q-38 -76 82 41Q-37 -69 0 277Z','#372b3a')+
          line('M-3 261Q-38 -76 82 41','#d6ad76',1.75)+
          line('M-6 51Q8 -25 66 25','#e0edfc',2.7)+
          path('M-18 169Q-11 103 69 69Q-6 97 -18 169M-19 190Q-17 101 -74 84Q-27 95 -19 190','#8d7769')+
          repeat(9,i=>{
            // 折れ残った枝を、垂れた茎の二次曲線に結ぶ。
            const t=.65+i*.043,u=1-t;
            const x=-3*u*u-76*u*t+82*t*t,y=261*u*u-152*u*t+41*t*t;
            return line('M'+x+' '+y+'q0 6 6 13l-1 11','#dab777',.9)+
              g('translate('+(x+5)+' '+(y+11)+')rotate(-23)',oval(0,0,1.9,5.4,i%3?'#937458':'#c7a37e'));
          }));
      }
      return ink+repeat(51,()=>{const z=.32+r()*1.35;return oval(r()*564,87+r()*174,z,z,s.mist,.25+r()*.68)});
    }
    for(const [x,y,z,t] of [[52,283,1.14,-8],[1,290,.78,10],[125,289,.63,-3],[554,305,.9,-22],[496,320,.62,10]]){
      ink+=g('translate('+x+' '+y+')rotate('+t+')scale('+(z*(spring?.89:1.16))+')',
        repeat(9,i=>{
          const u=(i%2?1:-1)*(r()*87+14),v=-53-r()*81,j=i%2?-1:1;
          const lineD='M0 0Q'+(u*.21)+' '+(v*.67)+' '+u+' '+v;
          return path(lineD+'Q'+(u*.39+j*18)+' '+(v*.83)+' '+(j*4)+' 0Z',s.leaf[i%2],.94)+
            line(lineD,s.leaf[2],1.05,.95);
        }));
    }
    if(spring){
      ink+=path('M22 270Q44 149 163 124Q54 161 29 270','#488752')+line('M22 270Q44 149 163 124','#e6ed86',1.4);
      for(const [x,y,z] of [[160,129,4.35],[104,150,2.83],[57,196,2.34]]){
        ink+=oval(x,y,z,z*1.19,'url(#dew87)')+oval(x-z*.29,y-z*.41,z*.36,z*.3,'#fff');
      }
      ink+=repeat(13,()=>g('translate('+r()*540+' '+(r()*147+85)+')rotate('+180*r()+')',path('M0 -3Q4 0 0 4Q-4 0 -1 -3L0 -2Z','#ffebf0',.78)));
    }else{
      ink+=g('translate(154 104)rotate(-13)',
        repeat(4,i=>g('rotate('+[18,158,-31,206][i]+')',oval(11,0,11,2.24,'#e6faff',.89)+line('M1 0H20','#176477',.62)))+
        line('M0 -4L0 17','#103552',1.8)+oval(0,-3,3,2,'#0e3443')+oval(0,0,1.4,3.25,'#57c8ef'));
    }
    return ink;
  }
  const cache=new Map();
  function landscape(){
    const week=seasons.week,s=art[week];
    if(cache.has(week))return cache.get(week);
    const body=week===33?
      '<defs>'+grad('sunset87',['#f25b3910','#ff95055c','#f8920a12'])+'</defs>'+
      '<g style="filter:saturate(1.46) brightness(1.13)">'+original+'</g>'+
      path('M0 0H564V264H0Z','url(#sunset87)') :
      '<defs>'+grad('sky87',s.sky)+grad('far87',s.far)+grad('ridge87',s.near)+grad('field87',s.water)+
        grad('halo87',['#fff2ae9c','#ffeaaa37','#fff5b400'],true)+grad('moon87',['#ffffef',week===45?'#ffe6ae':'#fffde9'])+
        grad('veil87',[s.mist+'00',s.mist+'d7',s.mist+'00'])+grad('cloud87',['#fffffb','#f4fbff','#90d5f9'])+
        grad('window87',['#ffce63c0','#ffb65956','#ff8f2200'],true)+grad('dew87',['#f2fffe','#8dceb2','#efffff'])+
        '<clipPath id="roof87">'+path(roof,'white')+'</clipPath></defs>'+sky(week,s)+valley(week,s)+reeds(week,s);
    const drawing='<svg viewBox="0 0 564 264" preserveAspectRatio="none" aria-hidden="true">'+body+'</svg>';
    cache.set(week,drawing);
    return drawing;
  }
  function paint(board,r){
    seasons.paint(board);
    const week=seasons.week;
    document.body.style.setProperty('--slip-paper',art[week].paper);
    document.body.style.setProperty('--rim',art[week].rim);
    board.dataset.state=r.edit.open?'draft':r.named()?'named':'empty';
    document.querySelector('#example').disabled=!r.edit.open;
    document.querySelector('#village-link').href='village.html?light='+week+'#D-late';
  }
  function setup(draw){
    seasons.setup(draw);
    document.querySelector('#example').onclick=()=>{
      const input=document.querySelector('#name-D');
      input.value='礎';
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.focus();input.select();
    };
  }
  return {setup,paint,landscape};
})();
