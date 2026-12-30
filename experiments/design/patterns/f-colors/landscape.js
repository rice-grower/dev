// 同じ畦、同じ稜線。乱数は層ごとに固定し、星を足しても地形は動かさない。
function landscape66(key,c){
  const night=key==='C',gold=key==='D',wash=key==='A';
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const sequence=init=>()=> (init=init*16807%2147483647)/2147483647;
  const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
  const line=(d,stroke,w=1,a=1)=>path(d,'none',`stroke="${stroke}" stroke-width="${w}" opacity="${a}"`);
  const grad=(id,stops)=>`<linearGradient id="${id}" x2="0" y2="1">${stops.map((v,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  let art=`<svg class="valley" viewBox="0 0 364 668" aria-hidden="true">
    <defs>${grad('sky66',c.sky)}${grad('field66',c.field)}
    <linearGradient id="mist66" x2="0" y2="1"><stop stop-color="${c.paper}"/><stop offset=".48" stop-color="${c.paper}" stop-opacity="0"/></linearGradient>
    <radialGradient id="glow66"><stop stop-color="${c.sun}" stop-opacity=".6"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient>
    </defs><rect width="364" height="668" fill="url(#sky66)"/>
    <rect width="364" height="490" fill="url(#mist66)"/>`;
  const sky=sequence(50),shine=night?'#e9faff':'#fffcdb';
  if(night)art+=repeat(178,i=>{
    const x=sky()*364,y=164+sky()*252;
    return i%19===0?line(`M${x-3} ${y}h6m-3 -3v6`,shine,.8,.84):
      `<circle cx="${x}" cy="${y}" r="${.27+sky()*.75}" opacity="${sky()*.9}" fill="${shine}"/>`;
  });
  const r=night?34:gold?32:26;
  art+=`<circle cx="270" cy="220" r="85" fill="url(#glow66)" opacity="${night?1:.42}"/>
  <circle cx="270" cy="220" r="${r}" fill="${c.sun}" opacity="${wash?.84:1}"/>`;
  const vapor=sequence(65);
  art+=repeat(20,i=>{
    const x=vapor()*440-60,y=230+vapor()*182,w=10+vapor()*83;
    return repeat(5,j=>line(`M${x+vapor()*w/2} ${y+j*1.5}h${w*vapor()}`,shine,vapor()*2,night?.06:.28));
  });
  if(!night)art+=repeat(3,i=>line(`M${259+i*12} ${276-i*6+(i%2)*10}q3 0 5 3q2 -4 6 -4`,c.hill[3],1.1,.8));
  const ridge=sequence(34);
  const hills=repeat(4,j=>{
    const points=[];
    const peaks=[[0,52,35,30,73,47,94,52,8],[22,36,14,50,56,86,57,30,52],[18,19,46,31,63,48,46,66,32],[21,41,35,44,54,64,78,43,28]][j];
    let noise=0;
    for(let i=0;i<=364;i+=2){
      const u=i/46,k=Math.floor(u),f=u-k;
      noise=noise*.83+(ridge()-.5)*(j===3?3:5);
      const y=350+j*36+peaks[k]*(1-f)+peaks[k+1]*f+noise;
      points.push([i,y.toFixed(1)]);
    }
    const d='M'+points.join('L');
    const trees=j<2?'':repeat(194,i=>{
      const [x,y]=points[Math.floor(ridge()*points.length)],h=2+ridge()*(j===2?7:13);
      return path(`M${x} ${+y+2}l-2 0 2 -${h} 2 ${h}Z`,c.hill[j]);
    });
    return path(d+'V587H0Z',c.hill[j])+trees+
      (gold?line(d,'#f3cc75',1.4,.86):'')+repeat(12,i=>{
        const x=ridge()*400-100,y=409+36*j+ridge()*35;
        return line(`M${x} ${y}h${20+ridge()*130}`,c.sky[2],.6+ridge()*3,.17);
      });
  });
  art+=hills;
  const farm=sequence(22);
  art+=path('M0 537Q160 548 364 534V668H0Z','url(#field66)');
  const village=sequence(51);
  art+=repeat(72,i=>{
    const x=village()*364,y=530+village()*12,h=2+village()*14;
    return path(`M${x} ${y}l-3 0 3 -${h} 3 ${h}Z`,c.hill[3]);
  });
  art+=line('M0 538Q170 547 364 535',c.sky[2],2,.8);
  art+=[99,120,150,168,232,297,321].map((x,i)=>{
    const y=538+village()*5,w=7+village()*11,h=3+village()*4;
    const wall=night?'#273d5f':'#f1e6ce',roof=night?'#0a1736':'#263c42';
    return `<g transform="translate(${x} ${y})">
      ${path(`M0 0v-${h}l4 -4h${w}v${4+h}Z`,wall)}
      ${path(`M-2 -${h}l5 -5h${w}l4 5Z`,roof)}
      ${line(`M2 -${h+5}h${w}`,c.sky[1],.85,.8)}
      ${line('M3 -3v3m3 -3v3m4 -3v3',night?'#ffdc81':c.hill[3],1.6)}
    </g>`;
  }).join('');
  art+=path('M82 668Q266 607 161 584T190 541Q92 568 202 580T149 668Z',night?'#829bc0':c.sky[1]);
  art+=repeat(88,i=>{
    const y=farm()*122+546;
    return line(`M${farm()*364} ${y}h${farm()*54}`,i%3?c.field[2]:shine,.3+farm()*1.1,.42);
  });
  art+=repeat(7,i=>line(`M${-155+i*110} 671Q${i*48} 592 ${62+i*49} 541`,c.field[2],1.6,.7));
  art+=repeat(430,i=>{
    const x=farm()*364,y=594+farm()*102,h=(.3+farm())*20;
    return line(`M${x} ${y}q-1 -${h*.7} -7 -${h}q-3 -2 -4 1`,i%4===0?c.field[0]:c.field[2],.9,.72);
  });
  const dust=sequence(66);
  art+=repeat(gold?1570:610,i=>{
    const x=dust()*364,y=154+dust()*514;
    return `<rect x="${x}" y="${y}" width="${dust()*(gold?2.5:1.3)}" height="${dust()*1.6}" fill="${gold?'#ffdf8a':shine}" opacity="${dust()*.7}"/>`;
  });
  return art+'</svg>';
}
if(typeof module!=='undefined')module.exports=landscape66;
