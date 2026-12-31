'use strict';
// 第37回。親の決定・消費・予想は第24回に任せる。画面はその時点の二親だけを受け取る。
const parentCovers=(()=>{
  const titles={A:'二穂の名札',B:'月白の標本帖',C:'二つの升、残る種籾',D:'同じ月の下で'};
  const symbols={
    D:'M18 3a7 7 0 1 0 3 11A10 10 0 1 1 18 3ZM16 6v5m-2.5-2.5h5',
    A:'M3 5l8-2 3 4-1 13-9 1zM14 5l6 1 1 13-5 1M7 8h2M7 12l1 5',
    B:'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14M6 15q-2-5 3-6 1 5-3 6zM15 10h3m-3 4h3',
    C:'M2 8l10-5 10 5-10 5zM2 8v8l10 5 10-5V8M12 13v8M6 8l6-3 6 3'
  };
  function picker(active){
    return '<div class="formats" role="group" aria-label="親選びの表紙">'+Object.entries(symbols).map(([k,d])=>
      `<button data-cover="${k}" title="${titles[k]}" aria-label="${titles[k]}" aria-pressed="${active===k}">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>
      </button>`).join('')+'</div>';
  }
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line=(d,c,w=1)=>path(d,'none',c,w);
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const group=(t,s)=>`<g transform="${t}">${s}</g>`;
  const txt=(x,y,word,size,c,attr='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" ${attr}>${word}</text>`;
  const grad=(id,...colors)=>`<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  function random(seed){
    return ()=>((seed=seed*16807%2147483647)/2147483647);
  }
  const paper=(seed,c)=>{
    const r=random(seed);
    return repeat(330,()=>line(`M${Math.floor(r()*564)} ${Math.floor(r()*228)}l${r()*7} -1`,c,.7));
  };
  // 同じ親は入れ替えても同じ穂。絵の粒数で能力や残り単位を表さない。
  function ear(s,light=false){
    const r=random(133+s.order*17),ink=light?'#77441e':'#694520',gold=light?'#ffe89a':'#efb849';
    let art=path('M40 252Q62 122 133 66Q66 137 47 256','#646937',ink,1.1)+
      path('M41 248Q39 115 -10 57Q26 128 41 248','#325b43')+
      path('M46 247Q73 156 209 173Q110 144 46 247','#637736')+
      line('M44 250Q26 24 156 53Q194 65 209 126',ink,5)+
      line('M44 250Q26 24 156 53Q194 65 209 126','#e5c276',2.6);
    for(let i=0;i<8;i++){
      const x=87+16*i,y=51+(x-132)**2*.0085,dx=17+r()*25,len=56+r()*44-i*2;
      art+=line(`M${x} ${y}q${dx} 10 ${dx-4} ${len}`,ink,1.4);
      for(let j=0;j<9;j++){
        const t=(j+.7)/10,dir=j%2?1:-1;
        const a=x+dx*(2*t-t*t)-4*t*t,b=y+20*t*(1-t)+len*t*t;
        art+=group(`translate(${a} ${b}) rotate(${dir*(24+r()*32)-36*(1-t)})`,
          path('M0 0Q-8 8 0 17Q8 8 0 0',r()>.45?gold:light?'#efbc61':'#ce8730',ink,.8)+
          line('M-1 3Q-4 8 0 14','#ffefb2',1.4)+line('M0 16v5',ink,.6));
      }
    }
    return art;
  }
  const name=s=>s.batch?s.name.replace('導入 ','導入'):s.name;
  function tag(s,i){
    const red=i?'#934529':'#235448';
    return group(`translate(${i?491:73} 54) rotate(${i?5:-5})`,
      rect(-22,4,52,145,'#31220d40')+rect(-26,0,52,144,'#fff6d9')+
      path('M-22 4h44v136h-44Z','none',red)+dot(0,13,4,'#513620')+
      line('M0 13Q-6 -24 10 -70M1 13Q12 -18 14 -72',red,2.5)+
      txt(0,36,i?'提供親':'基幹親',12,red)+line('M-15 44h30',red)+
      repeat(name(s).length,j=>txt(0,69+20*j,name(s)[j],18,'#392719','font-weight="600"')));
  }
  function hanging(pair){
    const r=random(431);
    return '<defs>'+grad('leaf37','#f4d28a','#ffefb3','#c69248')+'</defs>'+
      rect(0,0,564,228,'url(#leaf37)')+
      repeat(54,i=>rect(i%9*64,Math.floor(i/9)*42,63,41,r()>.5?'#fffcdf2a':'#a96b1712'))+
      dot(282,98,67,'#ac482e')+paper(77,'#fffad694')+
      repeat(15,i=>line(`M0 ${158+i*6}q80 -41 165 0t180 0t230 0`,'#fcf5bd',1.7))+
      pair.map((s,i)=>s?group(i?'translate(564 0) scale(-1 1)':'translate(0 0)',ear(s))+tag(s,i):'').join('');
  }
  function specimen(pair){
    return '<defs><linearGradient id="book37"><stop stop-color="#e8d3ab"/><stop offset=".05" stop-color="#fff6de"/><stop offset=".45" stop-color="#f8ecd0"/><stop offset=".5" stop-color="#b59973"/><stop offset=".56" stop-color="#f4e6c6"/><stop offset=".96" stop-color="#fff5db"/><stop offset="1" stop-color="#d9bb8c"/></linearGradient></defs>'+
      rect(0,0,564,228,'#435950')+rect(8,7,548,216,'url(#book37)')+paper(884,'#9f865e44')+
      pair.map((s,i)=>{
        const ink='#524128',accent=i?'#83432e':'#315a51';
        let a=txt(52,33,i?'提供親':'基幹親',14,accent)+line('M26 44h228M26 184h228','#a99a80')+
          txt(213,33,s?'第'+s.g+'世代':'未選択',13,ink);
        if(!s)return group('translate('+i*282+' 0)',a);
        const id='lens37'+i;
        const origins=[...new Set(parentForecast.factors(s).map(f=>f[0]))].join('・');
        a+=`<defs><clipPath id="${id}"><circle cx="86" cy="113" r="58"/></clipPath></defs>`+
          `<circle cx="86" cy="113" r="60" stroke="${accent}" fill="#fdf6dd"/>`+
          `<g clip-path="url(#${id})">${group('translate(5 28) scale(.79)',ear(s))}</g>`+
          group('translate(197 115) rotate(32)',path('M0 -50Q-37 -20 -19 22Q-11 39 0 47Q40 14 22 -23Q14 -39 0 -50','#edc477',ink,1.5)+
          repeat(7,j=>line(`M0 -50Q${(j-3)*17} -3 0 47`,'#896339',.8))+
          line('M0 -60v11M-5 41l5 11 5-11',ink,1.5)+line('M-6 -35Q-26 -6-9 27','#ffedb1',3))+
          line('M116 95l29 -31h38M116 137l25 29h26',accent)+dot(116,95,2,accent)+dot(116,137,2,accent)+
          txt(139,208,'公開因子の由来　'+origins,15,ink,'font-weight="600"');
        return group('translate('+i*282+' 0)',a);
      }).join('')+repeat(5,i=>line('M276 '+(28+i*42)+'q6 6 12 0','#7a5135',2));
  }
  function measure(pair){
    const r=random(2501),dark='#462714';
    const grain=(x,y,angle)=>group(`translate(${x} ${y}) rotate(${angle})`,
      path('M-8 0Q-4-7 8 0Q1 7-8 0',r()>.5?'#fff3c8':'#f4d397','#996632',.7)+line('M-4 -1h7','#fffceb'));
    return rect(0,0,564,228,'#214942')+
      repeat(120,i=>line(`M${r()*560-80} ${i*2}q60 -3 166 0`,'#aec59928'))+
      pair.map((s,i)=>{
        const n=s?.units||0;
        return group('translate('+i*282+' 0)',
          path('M53 68L172 18L255 66L257 132L120 209L39 142Z','#102825')+
          path('M36 74L131 16L245 57L144 124Z','#ffdc9a',dark,2)+
          path('M54 73L132 28L225 59L143 111Z','#854524',dark)+
          (s?repeat(134,()=>{
            const a=r(),b=r();
            return grain(63+a*68+b*76,72-a*39+b*26,r()*180);
          }):'')+
          path('M36 74L144 124V196L36 143Z','#db994c',dark,2)+
          path('M144 124L245 57V129L144 196Z','#a96232',dark,2)+
          repeat(11,j=>line(`M38 ${78+6*j}l104 48m5 -2l96 -64`,'#65351c38'))+
          repeat(3,j=>path(`M132 ${128+22*j}l12 5 13-9v10l-13 9-12-5Z`,'#f8c57b',dark,.7))+
          group('translate(86 134) skewY(25)',txt(0,0,i?'提供親':'基幹親',16,dark,'font-weight="700"'))+
          group('translate(196 128) skewY(-34)',txt(0,0,s?s.name:'空き',16,'#fff2cf','font-weight="600"'))+
          (s?repeat(n,j=>group(`translate(${140-10*(n-1)+20*j} 212)`,j===n-1?
            path('M-7 0Q-3-6 7 0Q3 6-7 0','none','#f6d187')+line('M-5 6L5 -6','#f6d187'):grain(0,0,-18))):''));
      }).join('');
  }
  function twilight(pair){
    const r=random(711);
    const sky='<defs>'+grad('dusk37','#172342','#474774','#cd8380','#ffd795')+
      grad('pond37','#efb581','#b76b70','#4d4969','#15233a')+'</defs>';
    let a=sky+rect(0,0,564,150,'url(#dusk37)')+
      repeat(138,()=>dot(r()*564,r()*102,r()*.95,'#fff8df'))+
      dot(282,70,64,'#ffdb9130')+dot(282,70,53,'#ffdb912b')+dot(282,70,44,'#fff2c6')+
      repeat(26,()=>line(`M${r()*560-80} ${45+r()*75}h${r()*133+24}`,'#ffd29370',1.2));
    for(let k=0;k<3;k++){
      const ridge=repeat(190,j=>'L'+3*j+' '+(88+16*k+14*Math.sin(j/16+k*2)+5*Math.sin(j/5)+r()*5));
      a+=path('M0 148'+ridge+'V148Z',['#98616a','#594663','#293451'][k]);
    }
    a+=rect(0,145,564,83,'url(#pond37)')+
      repeat(6,i=>group(`translate(${212+i*26} ${143-r()*3})`,
        rect(0,-10,19,12,'#232638')+path('M-4-8L1-15H15L23-8Z','#141d32')+rect(4,-6,5,5,'#ffd276')+rect(13,-6,3,5,'#fff0aa')))+
      repeat(130,()=>line(`M${267+(r()-.5)*r()*94} ${145+r()*82}h${r()*35}`,'#ffda90aa',r()*2))+
      repeat(9,i=>line(`M${-130+i*104} 230L${171+i*28} 146`,'#22283b',2.1))+
      repeat(4,i=>line('M0 '+(150+5*i*i)+'h564','#303047',1.6));
    pair.forEach((s,i)=>{
      if(!s)return;
      const flip=i?'translate(564 0) scale(-1 1)':'translate(0 0)';
      a+=group(flip,repeat(60,()=>{const x=r()*207;return line(`M${x} 230q5 -15 ${r()*33} -${r()*54}`,'#111e33',2)})+
        group('translate(-12 -9) scale(1.02)',ear(s,true)));
    });
    return a+repeat(28,()=>dot(r()*564,126+r()*95,r()*1.6,'#ffed99'))+paper(8,'#ffe3a924');
  }
  const paints={A:hanging,B:specimen,C:measure,D:twilight};
  function render(k,pair,active,role,methods,stamp,swap,cost,moon){
    const card=(s,i)=>`<button data-do="side${i}" class="parent-card" aria-pressed="${i===active}">
      <span class="ticket37"><span><b>${role[i]}</b>　${i?'由来を一つ抽選':'品種と作期を決める'}</span>
      ${s?`<span>${s.fav?stamp:''}<strong>${s.name}</strong>　${s.v} ・ 第${s.g}世代</span>
        <span>${methods[i]}<span class="push">${s.units===1?'最後の ':''}${cost(s)}</span></span>`:
        '<strong>＋　親を選ぶ</strong><span>未選択</span>'}</span></button>`;
    return `<div class="art37 art-${k}"><svg aria-hidden="true" viewBox="0 0 564 228">${k==='D'&&moon?moon(pair,ear):paints[k](pair)}</svg>
      ${pair.map(card).join('')}${swap}</div>`;
  }
  return {titles,render,picker};
})();
