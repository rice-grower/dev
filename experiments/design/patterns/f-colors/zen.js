'use strict';
// 第98回　六枚の札の向こうに、一続きの里を描く。
const zen98=(()=>{
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
 const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
 const at=(x,y,s,g,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${g}</g>`;
 const palette={
  8:['#89bfe2','#ffdfce','#fff2bf','#aa8da6','#665675','#485e5b','#88b5b1','#6a9046','#e5798e','#ffc0c8','#fff3dc'],
  21:['#0272be','#62d5f7','#e7ffef','#4d91b1','#225877','#064c49','#abd544','#308143','#0b6046','#57ae3b','#d2ee75'],
  33:['#542243','#dc4235','#ffbf4d','#a74243','#723049','#411e35','#f1a429','#ae471b','#922631','#ed4319','#ffbc22'],
  45:['#020925','#162d62','#946482','#516aa0','#1c3364','#101c44','#bfd8ff','#6281b6','#131937','#80a5d2','#fff4df']
 };
 function valley(w){
  let seed=983;
  const r=()=> (seed=seed*16807%2147483647)/2147483647;
  const night=w===45,spring=w===8;
  const [sky,mid,glow,far,near,wood,field,bank,a,b,c]=palette[w];
  const petal=path('M0 0Q-10-7-4-15L0-12 4-15Q11-8 0 0',b)+path('M0-1L-2-10 2-11Z',c,.7);
  const flower=many(5,i=>at(0,0,1,petal,72*i))+dot(0,0,3,'#f5bd54');
  const leaf=path('M0 0L-16-4-9-7-21-20-6-14 0-32 5-14 19-21 12-8 17-5Z',b)+path('M0 0L0-27 2-9 16-18Z',c,.8);
  const branch=path('M0 206Q30 100 67 76L128 48 72 65Q102 21 182 0H144L76 22 49 48 74 0H0Z',wood)+
   (night?path('M0 190Q24 102 69 79L126 49 75 65Q97 26 166 0H144Q86 17 61 68Q15 98 0 169',field):
    many(76,()=>{const t=r();return at(4+t*t*161,119*(1-t)**2+r()*54-42,.35+r()*.8,spring?flower:leaf,r()*360)}));
  const orbX=w===33?377:805,orbY=w===33?79:48;
  const peaks=many(16,i=>{const x=i*83,y=56+r()*86;return at(x,y,1,path('M-172 105L-22 16 0 0 42 24 190 110V192H-172Z',far)+
   path('M-56 37L0 0 42 24 78 46 16 21 29 34 0 12-11 23-12 16Z',night?'#e6f5ff':glow,.75))});
  const skyMarks=night?many(195,()=>dot(r()*1200,r()*150,.35+r()*1.25,c,r()))+
   many(12,()=>at(r()*1200,r()*100,.35+r()*.65,path('M0-8Q1-1 6 0Q1 1 0 8Q-1 1-6 0Q-1-1 0-8',c))):
   many(40,()=>at(r()*1250,r()*172,.2+r(),path('M-114 0Q0-4 110 0Q25 3-114 0',glow,.48)));
  const fields=path('M0 355Q435 327 1200 366V800H0Z',field)+many(18,i=>{
   const y=358+i*i*1.7;
   return path(`M0 ${y}q380 58 1200 -7v12Q356 ${y+88} 0 ${y+6}`,bank);
  });
  const fringe=many(225,()=>{const x=r()*1200,y=782+r()*64;return at(x,y,r()*.78+.22,
   path('M0 0Q-4-52-32-93Q-6-69 3-12Q13-43 26-54L4 1Z',r()>.48?bank:wood,.88)+
   (spring?at(-17,-65,.5,flower):w===33?many(7,i=>at(-32+i*3,-93+i*4,1,path('M0 0Q-8-1-6 8Q1 6 0 0',c))):''),r()*50-25)});
  return `<svg class="valley" viewBox="0 0 1200 800" aria-hidden="true"><defs>
   <linearGradient id="sky98" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".43" stop-color="${mid}"/><stop offset="1" stop-color="${glow}"/></linearGradient>
   <radialGradient id="halo98"><stop stop-color="#fff4bf"/><stop offset="1" stop-color="#ffdb90" stop-opacity="0"/></radialGradient></defs>
   <rect width="1200" height="400" fill="url(#sky98)"/>
   ${skyMarks+dot(orbX,orbY,93,'url(#halo98)',.65)+dot(orbX,orbY,28,'#fff9ce')+peaks+
   path('M0 98L221 196 345 139 584 231 876 101 1096 167 1200 104V394H0Z',near)+
   many(148,()=>at(r()*1200,237+r()*100,.6+r(),path('M0 0L-21 74H-12L-29 120H29L12 74H21Z',wood)))+
   fields+branch+'<g transform="translate(1200 0) scale(-1 1)">'+branch+'</g>'+
   (night?path('M0 692Q29 728 133 779Q589 799 1103 763L1200 693V800H0Z',bank)+path('M0 730Q292 825 829 773Q1154 776 1200 743V800H0Z',field):fringe)+
   many(105,()=>at(r()*1200,r()*800,r()*.8+.38,night?dot(0,0,2.7,field):spring?petal:leaf,r()*360))}</svg>`;
 }
 const steam=document.querySelector('#steam');
 steam.onclick=()=>steam.setAttribute('aria-pressed',steam.getAttribute('aria-pressed')!=='true');
 function mist(i){
  return `<svg class="mist" viewBox="0 0 100 66" aria-hidden="true">${many(3,j=>{
   // 紹介の長い風待は句点の下に余白を置く。
   const x=30+j*20,h=(i===3?20:30)+(i*7+j*11)%16,k=(i%2?1:-1)*(5+j);
   const d=`M${x} 64c${-k*1.7} ${-h*.4} ${k*2} ${-h*.56} ${k*.4} ${-h}
    c${k*2.8} ${h*.42} ${-k*1.25} ${h*.74} ${-k*.4} ${h}`;
   return path(d,'currentColor',j===1?.85:.54);
  })}</svg>`;
 }
 return (six,light)=>{
  document.querySelector('.edition small').textContent='稲星霜　 /　 MAC　98';
  document.title='稲星霜 ｜ '+(document.querySelector('h1').textContent='六つの景色、六つの一膳。');
  six.dataset.light=light;
  if(!six.classList.contains('list'))return;
  six.querySelector('.valley')?.remove();
  six.insertAdjacentHTML('afterbegin',valley(light));
  six.querySelectorAll('.choice').forEach((el,i)=>{
   if(!el.querySelector('.mist'))el.insertAdjacentHTML('beforeend',mist(i));
  });
 };
})();
