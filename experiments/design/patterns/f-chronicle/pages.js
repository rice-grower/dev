'use strict';
const bookPages=(()=>{
  const path=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const line=(d,c,w=1)=>path(d,'none',c,w);
  const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const group=(t,s)=>`<g transform="${t}">${s}</g>`;
  const txt=(x,y,s,c='#ceeaec',size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}">${s}</text>`;
  // 同じ田を、同じ位置から見返す。配置は表示形式や選択に依存させない。
  function valley(){
    let n=43;
    const rnd=()=>((n=n*16807%2147483647)/2147483647);
    const sky=`<defs>
      <linearGradient id="day43" x2="0" y2="1"><stop stop-color="#495d87"/><stop offset=".27" stop-color="#c9a1ab"/><stop offset=".49" stop-color="#ffda94"/><stop offset="1" stop-color="#384c59"/></linearGradient>
      <radialGradient id="glare43"><stop stop-color="#ffefa3"/><stop offset="1" stop-color="#ffd691" stop-opacity="0"/></radialGradient>
      <linearGradient id="pool43"><stop stop-color="#44717b"/><stop offset=".41" stop-color="#bb9a8e"/><stop offset=".61" stop-color="#ffcd81"/><stop offset=".82" stop-color="#b98d78"/><stop offset="1" stop-color="#385c71"/></linearGradient>
      <linearGradient id="shade43" x2="0" y2="1"><stop stop-color="#0e2636" stop-opacity="0"/><stop offset="1" stop-color="#0b202f"/></linearGradient>
    </defs>`+path('M0 0H564V312H0Z','url(#day43)')+circle(349,78,142,'url(#glare43)')+
      circle(349,78,35,'#fffce0')+series(29,()=>line(`M${rnd()*535} ${25+rnd()*82}h${18+rnd()*80}`,'#ffe6c080',.4+rnd()*2))+
      path('M0 94L53 77 95 84 168 42 204 57 221 55 249 75 274 76 321 108 399 85 451 63 500 70 564 32V160H0Z','#91798a')+
      path('M105 79L168 42 204 57 221 55 248 75 214 62 199 68 177 56 186 68 160 53 130 77 146 57Z','#f9d9c6')+
      path('M0 92L57 107 137 80 152 79 210 106 240 94 302 120 385 117 472 89 564 62V156H0Z','#68647a')+
      path('M0 84Q117 114 208 111L284 135 392 123 479 107 564 67V160H0Z','#3c5261');
    const trees=series(142,i=>{
      const x=i*4,y=139-52*((x-284)/283)**2-rnd()*13;
      return path(`M${x} ${y}l-8 24h16Z`,'#2a4852');
    });
    const cottages=series(7,i=>{
      const x=46+31*i,y=138+rnd()*8;
      return group(`translate(${x} ${y}) scale(${.45+rnd()*.48})`,
        path('M-14 0v-15h33V0Z','#ecd3a4')+path('M-14 0v-16l10-9 10 9V0Z','#a66547')+
        path('M-20-13l14-16h23l13 16H6L-6-25l-10 12Z','#162f40')+
        path('M-9 0v-12h9V0M9-5v-7h7v7','#473b36')+path('M10-6v-5h5v5','#ffc46c'));
    });
    const terraces=path('M0 145L564 140V312H0Z','#203f41')+series(6,i=>{
      const y=147+i*9+i*i*2.6,b=5+i*2.4;
      return path(`M0 ${y}Q125 ${y+b} 202 ${y}T390 ${y-3}L564 ${y-b}v${b}Q374 ${y+b*.4} 269 ${y+b}T0 ${y+b*1.6}Z`,'url(#pool43)')+
        line(`M0 ${y}Q125 ${y+b} 202 ${y}T390 ${y-3}L564 ${y-b}`,'#a4985c',1.7)+
        series(22,()=>line(`M${332+(rnd()-.46)*(30+i*16)} ${y-2+rnd()*b}h${rnd()*17+2}`,'#fff4abbd',1))+
        series(24,j=>path(`M${j*24} ${y+4+Math.sin(j/3)*3}l-2 -${2+i} 3 ${2+i} 2 -${2+i}`,'#324f40'));
    })+path('M524 140Q257 166 220 177T350 204Q459 217 209 255L150 254Q433 213 344 208T203 174Q236 164 524 140','#384738','#89784e',2);
    const cherry=path('M0 0H83Q135 24 219 9Q151 31 98 21L146 47 89 27 53 22 23 49 0 50Z','#3b3442')+
      series(22,i=>{
        const x=i*10,y=14+Math.sin(i*.53)*12+rnd()*13-i*.56;
        return line(`M${x-52} 5Q${x-12} 6 ${x} ${y+16}`,'#513541',1.8)+
          series(11,j=>{
            const u=x+rnd()*38-19,v=y+rnd()*23-6;
            return circle(u,v,3+rnd()*5,['#c57d86','#ea9a9a','#fac1ac','#ffdbbe'][j%4])+circle(u,v,1,'#fff1cf');
          });
      })+series(38,()=>group(`translate(${rnd()*300} ${20+rnd()*151}) rotate(${rnd()*150})`,path('M0 0Q-5-2-2-6Q2-4 0 0','#ffceb9')));
    return `<svg viewBox="0 0 564 312" aria-hidden="true">${sky+trees+cottages+terraces+cherry}
      ${path('M0 180H564V312H0Z','url(#shade43)')}</svg>`;
  }
  const dawn=valley();
  function print(i){
    const colors=[['#f3db9e','#dc7849','#ad5337'],['#9ccdc6','#f8f3ca','#437274'],['#f4b597','#ffe6a5','#855474'],['#abc6da','#f3f4df','#465578']][i];
    const [bg,sun,far]=colors;
    const artwork=circle(60,50,47,bg)+circle(41+13*i,36,19,sun)+
      path(`M14 59L${40+i*8} ${46-i*5}l25 23L102 47 110 110H0Z`,far)+
      path('M0 66Q33 41 59 65T120 48V111H0Z','#30454b')+
      series(6,j=>line(`M4 ${70+4*j}q33 -4 52 0t62 1`,j%2?bg:sun,1.7))+
      series(3,j=>group(`translate(${46+11*j} ${65-j*3}) rotate(${j*13-27})`,
        line('M0 42Q0 0-15-19','#2a3539',1.7)+series(6,n=>circle(-15+n*2,-19+n*2.5,2.2,'#f6ca74'))));
    return `<svg viewBox="0 0 120 100" aria-hidden="true"><clipPath id="print43-${i}"><circle cx="60" cy="50" r="46"/></clipPath><g clip-path="url(#print43-${i})">${artwork}</g></svg>`;
  }
  return (k,entries,selected,axis)=>{
    const tag=r=>r.values.some(v=>v!=null)?'<i>◆</i> ':'';
    const item=(r,body,attr='')=>`<button data-entry="${r.year}" ${attr} aria-pressed="${r===selected}" aria-label="${r.year}年目　${r.name}　${tag(r)?'目標あり':'目標なし'}">${body}</button>`;
    const val=(r)=>r.values[axis];
    const num=n=>n==null?'—':n.toFixed(1);
    if(k==='A')return `<div class="line"><span>作付年</span><span>配合</span><span>当時の目標</span><span>収穫</span></div>`+
      entries.map(r=>{
        const list=r.values.flatMap((v,i)=>v==null?[]:[taste[i][0]]);
        return item(r,`<span>${r.year}年目</span><b>${r.name}</b><span>${tag(r)}${list.length===1?list[0]+' '+num(r.values.find(v=>v!=null)):list.length?list.length+'項目':'—'}</span><span>${r.actual?'第'+r.harvest+'週':'作付済み'}</span>`,'class="line"');
      }).join('');
    if(k==='B')return entries.map((r,i)=>item(r,`<span class="binding"></span><b>${r.year}年目</b>${window.books91?.print(i)??print(i)}<span class="name">${r.name.replaceAll(' ','')}</span><small>${tag(r)}第${r.week}週</small>`)).join('');
    if(k==='C')return `<svg viewBox="0 0 564 312" aria-hidden="true">${txt(87,28,'◆ 目標　● 実績')}${series(5,i=>txt(180+i*70,28,i*25))}${txt(521,28,'差')}</svg>`+
      entries.map(r=>{
        const target=val(r),a=r.actual?.[axis],x=n=>10+2.8*n;
        const graph=line('M10 26H290','#71919b')+series(5,i=>line(`M${x(i*25)} 16v20`,'#64808a'))+
          (target!=null&&a!=null?line(`M${x(target)} 26H${x(a)}`,'#fff0b9',3):'')+
          (target!=null?path(`M${x(target)} 16l10 10-10 10-10-10Z`,'#ffd17d'):'')+
          (a!=null?circle(x(a),26,5,'#85e1ec')+circle(x(a),26,2,'#1e434b'):'');
        return item(r,`<span><small>${r.year}年目　${tag(r)}</small><br>${r.name}</span><svg viewBox="0 0 300 52" aria-hidden="true">${graph}</svg><i>${a!=null&&target!=null?delta(a,target):'—'}</i>`);
      }).join('');
    return (window.books91?.cover()??dawn)+entries.map((r,i)=>item(r,`<b>${tag(r)}${r.year}年目</b><span>${r.name}</span>`,`class="tab" style="left:${16+(4-entries.length)*68+i*136}px"`)).join('');
  };
})();
