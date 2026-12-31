'use strict';
// 第82回。第40回の切符を使い、開いた週の光を第一圃場と山霞駅に通す。
const station82=(()=>{
  const starts={
    spring:{now:48+8,harvest:33,units:1,pick:'sow'},
    summer:{now:21,pick:'year'},
    autumn:{now:33,pick:'reap'},
    winter:{now:45,harvest:33,units:1,pick:'sow'}
  };
  const {mix}=day74;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const random=seed=>()=> (seed=seed*16807%2147483647)/2147483647;
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const line=(d,c,width=1)=>`<path d="${d}" stroke="${c}" stroke-width="${width}" fill="none" stroke-linecap="round"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const grad=(id,...colors)=>`<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const glow=(id,c)=>`<radialGradient id="${id}"><stop stop-color="${c}"/><stop offset="1" stop-opacity="0" stop-color="${c}"/></radialGradient>`;
  const seasons=w=>({spring:w<=12,summer:w>12&&w<=24,fall:w>24&&w<=36,night:w>=40,snow:w>=43});
  // 一枚の空。遠山の頂、集落と田の境界は四季共通。
  function scenery(f){
    const {w,top,sky,haze,far,near,field,shade}=f;
    const {spring,summer,fall,night,snow}=seasons(w);
    const light=night?'#fff4cd':summer?'#fffdd8':spring?'#ff996c':'#ffed96';
    const x=night?378:fall?379:summer?315:391,y=night?26:fall?40:summer?17:31;
    const r=random(126);
    const stars=night?repeat(140,()=>{
      const a=r()*564,b=r()*64;
      return dot(a,b,r()*.65+.12,'#fff7dcbb')+(r()>.94?line(`M${a-1.7} ${b}h3.4M${a} ${b-1.7}v3.4`,'#fff7dc',.46):'');
    }):'';
    const skyArt=grad('sky82',mix(top,night?'#02071a':summer?'#137ac4':'#9f6076',.35),sky,haze)+
      glow('halo82',night?'#9dceff77':'#ffecbcd9')+glow('lamp82','#ffd376c9')+
      path('M0 0H564V87H0Z','url(#sky82)')+stars+dot(x,y,night?64:95,'url(#halo82)')+
      dot(x,y,night?20:fall?16:12,light)+
      repeat(38,()=>oval(r()*580,5+r()*52,7+r()*52,.14+r()*.67,night?'#b7d1fb1d':'#fff8df45'));
    const cumulus=summer?[[-5,49,1.3],[276,58,.87],[475,50,1.25],[550,64,.75]].map(([a,b,k])=>{
      return repeat(48,i=>{
        const dx=r()*120-60,dy=(28-Math.abs(dx)*.39)*r();
        return oval(a+dx*k,b-dy*k,k*(4+r()*14),k*(1+r()*9),i<36?'#fffdf0':'#fffce9b0');
      })+repeat(25,()=>oval(a+(r()-.5)*120,b+r()*9,5+r()*28,1+r()*5,'#d3e6e6ba'));
    }).join(''):'';
    const hills=[[42,44,30,55,42,55,41,61,50,58,39,54,38],[49,53,40,63,52,64,55,70,62,69,48,60,56],[70,64,60,69,62,71,65,77,73,68,58,65,57]].map((heights,j)=>{
      const color=mix(far,near,[.02,.38,.77][j]);
      let d='M0 88',n=0;
      for(let a=0;a<=564;a++){
        const i=Math.min(11,Math.floor(a/47));
        n=.88*n+(r()-.5)*1.46;
        d+='L'+a+' '+(heights[i]+(heights[i+1]-heights[i])*(a/47-i)+n).toFixed(1);
      }
      return grad('mount82'+j,color,mix(color,haze,.28))+path(d+'V88Z','url(#mount82'+j+')')+
        (snow&&j===0?line(d,'#c4ddfb99',1.2):'');
    }).join('');
    const village=repeat(290,i=>{
      const a=i*2,b=78+Math.sin(a/14)*1.6;
      return path(`M${a-3} 82l3 -${4+r()*8}L${a+3} 82Z`,mix(near,shade,r()*.45))+dot(a,b,r()*3,near);
    })+[12,75,149,221,380,426,440,458,510,525,553].map(a=>
      path(`M${a} 81v-5h11v5Z`,night?near:'#ffe4b7')+path(`M${a-2} 76l3 -3h9l3 3Z`,snow?'#c2d9fc':near)+
      line(`M${a+2} 79h2m2 0h3`,night?'#ffdb87':shade,1.7)+(night?dot(a+5,79,8,'url(#lamp82)'):'')).join('');
    const land=snow?'#cbd9ec':spring?mix(sky,haze,.54):field;
    return skyArt+cumulus+hills+(fall?dot(x,y,42,'url(#halo82)'):'')+
      path('M0 80H564V152H0Z',land)+village+
      repeat(145,()=>line(`M${r()*562} ${82+r()*34}h${4+r()*31}`,r()>.5?'#fffad967':shade+'55',.65))+
      line('M348 85L564 89M396 96L564 100M463 85L562 100',shade,1.7)+
      (spring?oval(399,89,39,11,'url(#lamp82)'):'')+
      (fall||summer?repeat(100,i=>line(`M${374+i*2} ${91+i*.31}l${r()*3} -${r()*6+2}`,i%2?shade:field,.9)):'');
  }
  function flowers(w){
    const r=random(824),{spring,summer,fall,snow}=seasons(w);
    const colors=spring?['#ffe7eb','#ea98ac','#fffbef']:fall?['#c44424','#f5ae35','#fc7828']:['#f9faee','#fff5ba','#9fc765'];
    const tree=line('M574 12Q505 28 445 18M535 21Q515 12 505 -3M503 21Q494 27 460 33','#362735',3)+
      line('M491 21l-22 -17M460 33l-16 9M540 19l-13 14M523 13l-40 -8','#44313a',1.3);
    return (spring||fall||snow?tree:'')+
      (snow?line('M564 11Q505 26 445 17M535 19Q515 10 505 -4M503 19Q494 26 460 32','#dceaff',2):'')+
      (spring||fall?repeat(29,i=>{
        const a=448+r()*121,b=r()*32;
        return repeat(21,j=>dot(a+r()*20-10,b+r()*10-5,r()*3+.8,colors[(i+j)%3]+(j%2?'bf':'ef')));
      }):'')+
      (spring||fall?repeat(32,i=>`<ellipse transform="translate(${r()*564} ${r()*150}) rotate(${r()*165})" rx="2.6" ry="1" fill="${colors[i%3]}"/>`):'')+
      (snow?repeat(95,()=>dot(r()*564,r()*146,r()*.85+.2,'#fffefaaf')):'');
  }
  function platform(railway,w){
    const f=passage74(w),{spring,fall,night,snow}=seasons(w);
    const r=random(108);
    const seat='<image href="../f-album/assets/16-bench.svg" x="52" y="74" width="128" height="64"/>';
    return railway(seat,parts=>{
      const layer=(name,art)=>`<g class="${name}82">${art}</g>`;
      const lamp=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})">`+
        line('M0 -14V0','#1d2c37',1.5)+dot(0,3,4,night?'#fff2ac':'#b2bdb4')+
        path('M-8 2L-3 -2H3L8 2Z','#293744')+(night?dot(0,5,23,'url(#lamp82)')+dot(0,4,2.75,'#fffed0'):'')+'</g>';
      const snowLine=snow?line('M0 1H167L290 52M41 138L70 136M375 94L561 123','#ecf2ff',2.8)+
        path('M0 120Q21 119 46 133T127 150H0Z','#d5e3f5')+line('M392 116L541 149M492 124L564 138','#b5cde5',2):'';
      const lights=night?oval(114,117,137,32,'url(#lamp82)')+oval(228,93,46,14,'url(#lamp82)')+
        [328,360].map(a=>dot(a,86,14,'url(#lamp82)')+dot(a,86,2,'#ffffdd')+
          path(`M${a} 88l${a-315} 62h42Z`,'#ffe2a42b')).join(''):'';
      const grasses=repeat(34,i=>{
        const a=r()*62,b=152-r()*12;
        return line(`M${a} ${b}q-3 -12 ${r()*12-6} -${r()*12+5}`,fall?'#994a2d':'#28503f',1.7)+
          dot(a,b-r()*12-4,1+r()*3,fall?['#ffad41','#cf4720'][i%2]:spring?'#ffccde':'#fff9d8');
      });
      return '<svg class="rail82" width="564" height="150" viewBox="0 0 564 150" overflow="hidden">'+
        scenery(f)+layer('poles',parts.poles)+layer('track',parts.track)+layer('train',parts.train)+
        layer('floor',parts.platform)+
        (fall?path('M44 115L119 115 40 150H0V137ZM196 94L216 94 90 150H57Z','#45233755'):'')+
        layer('roof',parts.shelter)+lights+layer('seat',parts.seat)+lamp(47,28,1)+lamp(236,58,.69)+
        (snow?snowLine:grasses)+flowers(w)+'</svg>';
    });
  }
  function paint(board,w,busy){
    const f=passage74(w),t=f.tone,{spring,summer,fall,night,snow}=seasons(w);
    const dark=colorRoles73.contrast(t.paper,'#ffffff')>colorRoles73.contrast(t.paper,'#000000');
    const deep=f.ink>=.5;
    const a=colors66[dark?'C':'A'],c=colors66[deep?'C':'A'];
    const base=deep?'#151731':'#fff9e8';
    const body=mix(t.body,base,deep ? .75 : .55),face=mix(t.face,base,deep ? .54 : .42);
    const palette={
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,onNav:a.navInk,body,face,ink:c.ink,unit:c.muted,grid:mix(body,c.ink,.52),
      active:deep?'#ffdfa0':c.nav,over:deep?'#334b71':'#344e63',
      ticket:night?'#e6dabb':fall?'#ffe1ae':spring?'#ffefd6':'#f6f0d3',
      hill:f.far,near:f.near,field:f.field,shade:f.shade,sun:night?'#fff3ce':f.sun,
      water:snow?'#acc3e3':mix(f.sky,f.haze,.5)
    };
    for(const [k,v] of Object.entries(palette))board.style.setProperty('--'+k,v);
    board.dataset.season=night?'night':fall?'fall':spring?'spring':summer?'summer':'dusk';
    if(busy)return;
    const svg=board.querySelector('.motif>svg');
    if(!svg)return;
    const r=random(124);
    const sky=grad('air82',t.paper,f.sky,f.haze);
    const stars=night?repeat(90,()=>dot(r()*364,r()*107,.3+r()*.95,'#fffde599')):'';
    const sunY=summer?43:spring?68:night?60:88;
    svg.querySelector('circle').setAttribute('cy',sunY);
    const clouds=summer?repeat(45,()=>{
      const x=28+r()*109,y=104-r()*(42-Math.abs(x-82)*.53);
      return oval(x,y,7+r()*25,2+r()*13,'#fffdeb99');
    }):'';
    const air=night?'#ffdd92':'#ffffff';
    svg.insertAdjacentHTML('afterbegin',sky+glow('glint82',air+'b0')+path('M0 0H364V195H0Z','url(#air82)')+stars+
      dot(248,sunY,85,'url(#glint82)')+clouds);
    if(snow)svg.querySelectorAll('path[fill="#f5f5f5"]').forEach(sheaf=>sheaf.parentElement.remove());
    const detail=snow?line('M226 177l15-13h46l18 13M55 110h15M136 158h14','#daeaff',3)+
      repeat(70,()=>dot(r()*364,85+r()*416,.3+r()*1.3,'#f9fcffbd')):'';
    svg.insertAdjacentHTML('beforeend',detail);
    if(spring){
      const petals=repeat(40,i=>{
        const a=r()*364,b=235+r()*202;
        return oval(a,b,1+r()*3,.5+r(),i%2?'#f9b0b2':'#fff9f6');
      });
      svg.insertAdjacentHTML('beforeend',oval(240,315,62,108,'url(#glint82)')+
        repeat(45,()=>line(`M${224+r()*42} ${254+r()*117}h${4+r()*22}`,'#fff7c9',1.4))+petals);
    }
    const house=svg.querySelector('g[stroke="#333"]');
    if(night)house.insertAdjacentHTML('beforeend',line('M262 184v7m8 -7v7m8 -7v7m8 -7v7','#ffda94',4));
    const mid=board.querySelector('.cover40 text[fill="#af3929"]');
    if(mid&&['途中の作業','同じ週'].includes(mid.textContent))mid.setAttribute('fill','#234840');
    const land=board.querySelector('.land');
    if(snow&&svg.querySelector('#rice-done'))land.querySelector('p').textContent='刈り株の間に、雪が積もる。';
    land.querySelector('div').textContent='＋ FIG. 01　/　PADDY FIELD';
    const now=board.querySelector('.macbar b');
    now.textContent+='　'+f.time;
  }
  return {starts,platform,paint};
})();
