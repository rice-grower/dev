'use strict';
const starArt=(()=>{
  const path=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w=1)=>path(d,'none',c,w);
  const dot=(x,y,r,c,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const group=(t,g)=>`<g transform="${t}">${g}</g>`;
  const label=(x,y,t,c='#e6f4fa',size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}">${t}</text>`;
  const svg=(body,w=564,h=332)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
  const stars=n=>`<span class="stars44" role="img" aria-label="星${n}つ">`+series(5,i=>svg(path('M10 1.4L12.5 7 18.8 7.6 14.1 11.8 15.5 18 10 14.7 4.5 18 5.9 11.8 1.2 7.6 7.5 7Z',i<n?'currentColor':'none','currentColor',1.45),20,20))+'</span>';
  function evening(){
    let s=144;
    const rand=()=>((s=s*16807%2147483647)/2147483647);
    const sky=`<defs>
      <linearGradient id="night44" x2="0" y2="1"><stop stop-color="#111e3d"/><stop offset=".27" stop-color="#24507a"/><stop offset=".45" stop-color="#7386a7"/><stop offset=".53" stop-color="#e6a493"/><stop offset=".66" stop-color="#355978"/><stop offset="1" stop-color="#101b31"/></linearGradient>
      <radialGradient id="moon44"><stop stop-color="#fffbd6" stop-opacity=".64"/><stop offset="1" stop-color="#fffbd6" stop-opacity="0"/></radialGradient>
      <radialGradient id="haze44"><stop stop-color="#bdadff" stop-opacity=".085"/><stop offset="1" stop-color="#ac92dd" stop-opacity="0"/></radialGradient>
      <linearGradient id="air44"><stop stop-color="#e0fcf9" stop-opacity=".6"/><stop offset=".38" stop-color="#94e2e6" stop-opacity=".14"/><stop offset=".84" stop-color="#62c7e5" stop-opacity=".35"/><stop offset="1" stop-color="#dcf9ff" stop-opacity=".65"/></linearGradient>
      <linearGradient id="tag44" x2=".3" y2="1"><stop stop-color="#f8ecbc"/><stop offset=".72" stop-color="#e6ccb4"/><stop offset="1" stop-color="#a4ccd2"/></linearGradient></defs>`+
      path('M0 0H564V332H0Z','url(#night44)')+
      series(32,()=>dot(120+rand()*270,rand()*72,18+rand()*58,'url(#haze44)'))+
      series(940,()=>{
        const x=rand()*564,y=rand()<.47?rand()*135:155-x*.43+(rand()+rand()-1)*64;
        return dot(x,y,.14+rand()**4*1.03,rand()<.4?'#b3e1ffb8':'#fffbeabf');
      })+
      dot(152,78,90,'url(#moon44)')+dot(152,78,32,'#fff4c6')+dot(146,71,25,'#fff8d5')+
      series(21,()=>line(`M${rand()*406} ${95+rand()*48}h${10+rand()*126}`,'#ffddbf57',.3+rand()*1.7));
    const land=path('M0 108L72 126 113 115 184 137 257 109 285 118 339 87 358 93 375 88 488 141 564 112V181H0Z','#414974')+
      path('M0 114Q124 162 170 146L263 129 304 136 358 121 423 115 503 88 564 113V174H0Z','#293b60')+
      path('M0 127L107 152 201 157 249 148 306 151 426 130 564 91V179H0Z','#142b46')+
      series(144,i=>{
        const x=i*4,y=160-34*((x-214)/300)**2-rand()*9;
        return path(`M${x} ${y}l-6 20h12Z`,'#0e2338');
      })+
      series(11,i=>{
        const x=199+i*18,y=169-rand()*5;
        return group(`translate(${x} ${y}) scale(${.45+rand()*.55})`,path('M-11 0v-10h22V0Z','#202c43')+path('M-15-9l7-8h16l8 8Z','#091f32')+
          dot(-2,-4,9,'#ffd36e20')+path('M-6-6h3v4h-3ZM-2-6h3v4h-3ZM5-4h2v2H5Z','#ffdd90'));
      })+
      path('M0 173H564V332H0Z','#123352')+series(170,()=>{
        const x=rand()*560,y=rand()*84;
        return line(`M${x} ${174+y}h${rand()*53}`,rand()<.5?'#46799d86':'#91b1c34c',rand()*1.5);
      })+series(54,i=>line(`M${143+(rand()-.5)*(15+i)} ${174+i*.82}h${2+rand()*22}`,'#ffdf9ba0',1.3))+
      series(43,i=>group(`translate(${i<27?rand()*114:485+rand()*81} 237) rotate(${rand()*40-21})`,
        path(`M0 0Q-3-62 -23 -${58+rand()*70}Q2 -66 5 0Z`,'#0b2336')));
    const chime=path('M273 0L564 28V0Z','#081427')+
      line('M323 0L564 23','#715d4d',2)+line('M471 6L471 45','#edd194',1.2)+
      group('translate(471 74) rotate(8)',
        path('M-33 14C-45-6-29-36 0-36S45-6 33 14L29 20Q0 31-29 20Z','url(#air44)','#c5f3fb',1.6)+
        line('M-27-6Q-21-24 -7-27 M23-17Q30-9 29-3','#ffffffd8',3)+dot(-26,1,2,'white')+
        series(3,i=>group(`translate(${14-i*16} ${6-i*3}) scale(${.76-i*.13})`,path('M-9 0Q0-13 10 0Q2 10-9 0L-19 7L-17-7Z','#e46446')+dot(5,-1,1.4,'#3c3640')))+
        `<ellipse cy="19" rx="29" ry="6" fill="#15374e94" stroke="#b8e0e6" stroke-width="1.5"/>`+
        line('M0-32V30L-3 44','#ffe0af',1.1)+dot(0,26,4,'#d29a55')+
        path('M-13 42Q-15 70-70 102L-54 119Q-1 81 9 44Z','url(#tag44)','#ffedc2',1)+
        line('M-8 49Q-12 74-57 102','#49657e',1.4)+line('M-12 61l-2-9 M-27 80l15-8 M-39 91l12-4','#49657e',2));
    return svg(sky+land+chime);
  }
  const night=evening();
  function seal(wind){
    const bg=wind?'#80b7ba':'#e7b56d';
    const art=dot(60,48,43,bg)+dot(76,32,16,'#fff4ce')+
      path('M5 69L31 43 52 54 69 44 115 66V98H0Z',wind?'#4c8d86':'#bc6446')+
      path('M0 69Q52 57 125 72V96H0Z',wind?'#275865':'#674447')+
      series(5,i=>line(`M13 ${69+i*5}h94`,'#fff1ce76'))+
      (wind?series(3,i=>group(`translate(${13+i*9} ${39+i*8})`,line('M0 0Q18-4 39 0T79-6M4 4Q21 1 34 4','#fffddd',1.6)))+
        path('M31 31Q48 9 57 13Q53 26 31 31 M67 58Q72 48 94 44Q85 56 67 58','#276c55'):
        series(4,i=>group(`translate(${29+i*14} ${47-i*4}) rotate(${-16+i*11})`,line('M10 65Q18 6 1-18Q-11-29-19 2','#473429',1.5)+
          series(6,j=>group(`translate(${-14+j*2} ${-2-j*3}) rotate(26)`,path('M0 0Q-7 2-4 10Q1 9 0 0Z','#fff2b7','#84582d',.6))))));
    const id=wind?'breeze44':'ears44';
    return svg(`<clipPath id="${id}"><circle cx="60" cy="48" r="43"/></clipPath><g clip-path="url(#${id})">${art}</g>`,120,96);
  }
  function dial(records,index){
    const center=records[index].week;
    const point=(w,r)=>[154+r*Math.sin((w-1)*Math.PI/24),166-r*Math.cos((w-1)*Math.PI/24)];
    return svg([81,105,111].map(r=>dot(154,166,r,'none','#497884')).join('')+
      series(48,i=>line(`M${point(i+1,i%4?96:86)}L${point(i+1,105)}`,i%4?'#699699':'#cfe5e7',i%4?1:2))+
      series(12,i=>label(...point(i*4+2.5,127).map((v,j)=>v+(j?5:0)),i+1+'月','#b5d4dc',12))+
      records.map((r,i)=>dot(...point(r.week,105),i===index?8:5,i===index?'#f8d494':'#152c3c','#f0f5db',1.6)).join('')+
      label(154,137,records[index].year+'年目')+label(154,177,'第'+center+'週','#fff2bb',26)+label(154,206,Math.ceil(center/4)+'月 第'+((center-1)%4+1)+'週','#c5d6df')+
      label(154,324,'一年　／　48週','#97c1cb',12));
  }
  return {stars,night,seal,dial};
})();
