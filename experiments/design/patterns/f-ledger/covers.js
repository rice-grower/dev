'use strict';
// 第35回。選択・期限・在庫の正本は第22回の種籾帳。表紙は同じ記録を描き分ける。
const seedCovers=(()=>{
  if(!new URLSearchParams(location.search).has('covers')) return;
  const titles={A:'桐箱の小袋',B:'一粒の標本帖',C:'種籾の花暦',D:'春を待つ窓辺'};
  const labels={D:'窓辺',A:'桐箱',B:'標本帖',C:'花暦'};
  const symbols={
    D:'M3 4h18v16H3zM8 4v16M16 4v16M3 15l3-4 4 4 4-6 7 6',
    A:'M3 5h18v14H3zM3 10h18M10 10v4h4v-4',
    B:'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14M6 15q-2-5 3-6 1 5-3 6zM15 10h3m-3 4h3',
    C:'M12 7C8 0 2 7 7 11 0 15 8 22 12 16 16 22 24 15 17 11 22 7 16 0 12 7ZM10 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
  };
  function picker(active){
    return '<div class="formats" role="group" aria-label="種籾帳の表紙">'+Object.keys(labels).map(key=>
      `<button data-cover="${key}" aria-label="${titles[key]}" title="${titles[key]}" aria-pressed="${key===active}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${symbols[key]}"/></svg>
      </button>`).join('')+'</div>';
  }
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const svg=(w,h,body)=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
  function randomSource(){
    let seed=3512;
    return ()=>((seed=seed*16807%2147483647)/2147483647);
  }
  function bloom(x,y,r,angle,color,center){
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${r/10})">
      ${repeat(5,i=>`<path transform="rotate(${i*72})" d="M0 0C-4-2-6-9-1-10L0-8L1-10C6-9 4-2 0 0" fill="${color}" stroke="#9a5d51" stroke-opacity=".2" stroke-width=".6"/>`)}
      <circle r="2.5" fill="${center}"/>${repeat(8,i=>`<path transform="rotate(${i*45})" d="M0 0V-4" stroke="${center}" stroke-width=".7"/>`)}</g>`;
  }
  function leaf(x,y,s,a,c){
    return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q-8-18 10-35Q18-14 0 0" fill="${c}"/><path d="M0 0L9-31" stroke="#fcf9d9" opacity=".44"/></g>`;
  }
  // 各月の花は頁の目印。実際の作付期間は［期限別］と作付画面で確認する。
  function flowers(i){
    const rand=randomSource();
    const bg=['#dfb6aa','#eac680','#91b6af'][i];
    let art=`<rect width="180" height="76" fill="${bg}"/><circle cx="123" cy="23" r="33" fill="#fff9db" opacity=".62"/>`;
    if(i===0){
      art+='<path d="M-8 69Q44 20 152 26M59 32L47 4M96 26L123 8M34 45L78 59" fill="none" stroke="#614239" stroke-width="4"/>';
      art+=repeat(23,()=>bloom(rand()*155,rand()*50+4,5+rand()*10,rand()*50,rand()>.5?'#fce8de':'#fffaf1','#b95848'));
    }else if(i===1){
      art+=repeat(35,()=>{const x=rand()*185,y=rand()*52+4;
        return `<path d="M${x-12} 80L${x} ${y}" stroke="#6b773e" stroke-width="2"/>`+
          leaf(x-8,y+24,.6,-52,'#6f8145')+repeat(4,()=>bloom(x+rand()*16-8,y+rand()*12-6,5,rand()*90,'#fff1a3','#df902c'));
      });
    }else{
      art+=repeat(9,i=>leaf(i*17+5,0,1.2,144,['#425d48','#7f924f'][i%2]));
      art+=repeat(7,i=>repeat(i%2?6:9,j=>`<ellipse cx="${i*24+8+Math.sin(j*2)*4}" cy="${j*7}" rx="${8-j*.5}" ry="6" fill="${['#7772a2','#aba4cc','#e0d7e7'][j%3]}" transform="rotate(${j%2?24:-24} ${i*24+8} ${j*7})"/>`));
    }
    return svg(180,76,art);
  }
  const months=[flowers(0),flowers(1),flowers(2)];
  function rice(x,y,angle,size){
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
      <path d="M0 -36Q-18 -18-11 6Q-6 23 0 27Q25 6 0-36" fill="#dab474" stroke="#694f34" stroke-width="1.3"/>
      <path d="M0-47V-33Q-13 0 0 26Q-4-14 0-33Q11 0 0 26M-3 22L0 30L4 22" fill="none" stroke="#805727"/>
      <path d="M-4-22Q-13-6-8 8" stroke="#fff3ca" stroke-width="3" fill="none"/></g>`;
  }
  // 標本帖の片頁。籾殻は見本で、粒数や大きさは能力を示さない。
  const study=svg(248,216,`
    <path d="M18 110H230M124 8V208" stroke="#a99579" stroke-dasharray="2 4"/>
    <circle cx="124" cy="110" r="92" stroke="#9a8667" stroke-width=".8" fill="none"/>
    <circle cx="124" cy="110" r="86" stroke="#9a8667" stroke-dasharray="1 5" fill="none"/>
    <g transform="translate(116 122) rotate(32) scale(2.4)">
      <path d="M-7-32Q-29 6-6 29L3 35Q28 11 4-38Z" fill="#a38964" opacity=".18"/>
      ${rice(0,0,0,1)}
    </g>
    ${rice(165,152,55,.8)}
    <path d="M40 40H77L102 78M167 125L186 98H219" stroke="#554b3b" fill="none"/>
    <g fill="#554b3b"><circle cx="102" cy="78" r="3"/><circle cx="167" cy="125" r="3"/>
    <text x="40" y="33" font-size="12">籾殻</text><text x="185" y="90" font-size="12">種籾</text></g>`);

  function windowView(){
    const rand=randomSource();
    const scenery=`<defs>
      <linearGradient id="sky35" x2="0" y2="1"><stop stop-color="#8eb4ba"/><stop offset="1" stop-color="#f8e3bb"/></linearGradient>
      <linearGradient id="pool35" x2="0" y2="1"><stop stop-color="#f8dec0"/><stop offset="1" stop-color="#89b0ad"/></linearGradient>
      </defs>
      <g class="landscape35">
      <rect width="564" height="142" fill="url(#sky35)"/>
      <circle cx="346" cy="62" r="30" fill="#fff6dd"/>
      ${repeat(24,()=>`<ellipse cx="${rand()*562}" cy="${rand()*100}" fill="#fff9dc" rx="${14+rand()*85}" ry="${rand()*2}" opacity=".36"/>`)}
      ${['#9eafa4','#718f83','#456861'].map((color,k)=>`<path d="M0 130${repeat(145,j=>`L${j*4} ${Math.round(83+k*18+Math.sin(j/14+k*3)*17+Math.cos(j/7)*7+rand()*5)}`)}V160H0" fill="${color}"/>`).join('')}
      <path d="M0 125Q138 140 564 128V220H0" fill="url(#pool35)"/>
      ${repeat(80,()=>`<path d="M${290+rand()*52} ${138+rand()*76}h${15+rand()*44}" stroke="#fff8d7" opacity=".68"/>`)}
      <path d="M0 140Q220 147 564 139M0 157Q244 166 564 151M0 195Q274 184 564 173M355 130L93 220M428 130L531 220" stroke="#64724d" stroke-width="4" fill="none"/>
      ${repeat(4,i=>`<g transform="translate(${238+37*i} ${131+Math.cos(i)*2}) scale(.65)"><path d="M0 0V-18H36V0" fill="#fff2ce"/><path d="M-5-18L4-30H32L42-18ZM8 0V-12H16V0M21 -4V-13H30V-4" fill="#384740"/></g>`)}
      ${repeat(34,()=>`<circle cx="${400+rand()*144}" cy="${122+rand()*9}" r="${rand()*9+2}" fill="${rand()>.5?'#d59f95':'#efcab6'}"/>`)}
      <path d="M0 0H564V8H0ZM0 0H24V224H0ZM540 0H564V224H540ZM156 0H167V220H156ZM429 0H439V220H429Z" fill="#664835"/>
      <path d="M4 0V224M20 0V224M548 0V224M160 0V224M434 0V224" stroke="#ab8060" stroke-width="3"/>
      <path d="M0 140Q99 57 212 13L240 -10M92 74L123 4M140 46L213 52" fill="none" stroke-width="6" stroke="#4b3d37"/>
      ${repeat(65,()=>{const x=rand()*228;return bloom(x,100-.45*x+rand()*64-42,5+rand()*10,rand()*64,rand()>.5?'#ffeae0':'#f2bbae','#a95149')})}
      ${bloom(200,48,12,12,'#f6b1aa','#b56838')+bloom(215,54,14,36,'#ffeae2','#ad6144')+bloom(228,48,8,12,'#ffc9bd','#9e5135')}
      ${repeat(25,()=>`<ellipse cx="${rand()*520}" cy="${rand()*190}" rx="4" ry="1.6" fill="#fff5eb" transform="rotate(-18 260 100)"/>`)}
      </g>
      <rect y="210" width="564" height="72" fill="#855738"/>
      ${repeat(90,()=>`<path d="M${rand()*565-140} ${212+rand()*66}q98 -4 240 -1" stroke="${rand()>.4?'#eaca88':'#38231f'}" fill="none" opacity=".32"/>`)}
      <path d="M0 215H564" stroke="#f5ce8b" stroke-width="5"/>
      <ellipse cx="148" cy="244" rx="122" ry="10" fill="#402919" opacity=".42"/>
      ${rice(235,237,62,.46)+rice(261,248,80,.36)+rice(279,231,41,.4)}
      <rect x="462" y="16" width="48" height="164" fill="#fff8e9" opacity=".95"/>
      <path d="M466 20H506V176H466Z" stroke="#997555" stroke-width=".8" fill="none"/>
      <text x="486" y="29" writing-mode="tb" font-size="19" letter-spacing="2" fill="#35443d" font-weight="600">春の種支度。</text>`;
    return svg(564,270,scenery);
  }
  const spring=windowView();

  function body(view,{list,selected,favorites,choice,quantity,stamp,week,deadline,varieties}){
    // 帳面で束から選んだ一件を取り出す。束の件数と数量にも二重に含めない。
    const bundle=list.filter(s=>s.batch&&!favorites.has(s.id)&&s!==selected);
    const grouped=bundle.length>1;
    const bags=list.filter(s=>!grouped||!bundle.includes(s)||s===bundle[0]);
    function button(s,style){
      const tied=grouped&&s===bundle[0];
      const active=s===selected;
      const title=tied?'導入 '+bundle.length+'件':s.name;
      const q=tied?quantity(bundle):s.units;
      const action=tied?'data-unwrap':choice(s);
      const label=s.v+' '+title+'　'+q+'単位　'+deadline(s)+(tied?'　導入の束を開く':'');
      const mark=favorites.has(s.id)?'<span class="ribbon" aria-label="御贔屓">'+stamp(true)+'</span>':'';
      const unit=`<b>${q}<small> 単位</small></b>`;
      const date=`<small class="${s.end===week?'urgent':''}">${deadline(s)}</small>`;
      return `<button ${action} class="bag ${style}${active?' current':''}${s.batch?' numbered':''}" title="${label}" aria-label="${label}${mark?'　御贔屓':''}">
        ${mark}<span class="kind">${s.v}</span><strong>${title}${tied?' ›':''}</strong>${unit}${date}</button>`;
    }
    const out=list.includes(selected)?'':'（絞り込み外）';
    const bookmark=favorites.has(selected.id)?'<span class="ribbon">'+stamp(true)+'</span>':'';
    const group=(key,value)=>bags.filter(s=>s[key]===value);
    if(view==='A'){
      return `<div class="woodbox">${varieties.flatMap(v=>group('v',v)).map(s=>button(s,'packet')).join('')}
        ${bags.length<8?'<div class="box-etch">'+icon('grain',32)+'<span>種籾箱</span></div>':''}</div>`;
    }
    if(view==='B'){
      return `<div class="folio">
        <div class="drawing">${bookmark}<small>種籾標本　／　第${selected.g}世代</small>
          ${study}<strong>${selected.name}</strong><span>${selected.v}　${selected.units}単位</span>
          <small>${deadline(selected)}まで${out}</small></div>
        <div class="ruled">${bags.map(s=>button(s,'ink-row')).join('')}</div>
      </div>`;
    }
    if(view==='C'){
      return `<div class="almanac">${[12,16,20].map((end,i)=>{
        const items=group('end',end), actual=list.filter(s=>s.end===end);
        return `<div class="month"><div class="date35">${months[i]}
          <strong>${end/4}月</strong><span>${deadline({end})}まで</span>
          <small>${actual.length}件　${quantity(actual)}単位</small></div>
          <div class="tickets">${items.map(s=>button(s,'ticket')).join('')||'<span>該当なし</span>'}</div></div>`;
      }).join('')}</div>`;
    }
    return `<div class="sill">${spring}
      <div class="hero-bag${selected.batch?' numbered':''}">${bookmark}<span>${selected.v}</span><strong>${selected.name}</strong>
        <small>${selected.units}単位 ・ ${deadline(selected)}</small></div>
      <div class="window-note">第${selected.g}世代　${out||'選択中'}</div></div>
      <div class="drawers">${bags.map(s=>button(s,'drawer')).join('')}</div>`;
  }
  return {titles,labels,picker,body};
})();
