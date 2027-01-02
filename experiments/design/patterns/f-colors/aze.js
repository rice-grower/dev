'use strict';
// 第97回　写真には最初の朝を、畦には今の光を。
(()=>{
 const colors={
  8:['#668fc5','#ffbcb0','#fff4ca','#ab8da4','#655e81','#354e5b','#516343','#b1bb56','#ffea91','#aa5969','#ffaebb','#fff0e7','#533444','#ffe891'],
  21:['#0756a9','#33c6f1','#defbea','#5398bc','#276381','#153f54','#0e5a46','#5dac37','#cdf15d','#074d47','#27924b','#b6db45','#243743','#ffefa2'],
  33:['#472451','#f25739','#ffdd69','#bb5350','#7b3451','#3a233c','#823231','#db661e','#ffd04a','#832033','#de361a','#ffae15','#36172e','#ffcc4d'],
  45:['#020622','#102e6e','#aa89ac','#475d94','#23396c','#101b42','#314776','#87addb','#f0f8ff','#172a55','#638ac3','#dfedff','#10132e','#ffb350']
 };
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
 const line=(d,c,w=1,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
 const oval=(x,y,w,h,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${o}"/>`;
 const at=(x,y,s,g,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${g}</g>`;
 const grad=(id,cs,rad=false)=>{
  const tag=rad?'radialGradient':'linearGradient';
  return `<${tag} id="${id}" ${rad?'':'x2="0" y2="1"'}>`+cs.map((c,i)=>`<stop offset="${i/(cs.length-1)}" stop-color="${c}" stop-opacity="${rad?1-i/(cs.length-1):1}"/>`).join('')+`</${tag}>`;
 };
 function scenery(w){
  let seed=9701;
  const r=()=> (seed=seed*16807%2147483647)/2147483647;
  const [sky,mid,haze,far,hill,pine,base,grass,tip,low,leaf,lit,bark,lamp]=colors[w];
  const night=w===45,summer=w===21,autumn=w===33;
  const x=night?444:summer?510:autumn?101:143,y=night?105:summer?84:autumn?177:144;
  const stars=night?many(220,()=>oval(r()*680,r()*235,1,1,'white',r()))+
   many(11,()=>at(r()*615,r()*180,r()*.85+.32,path('M0-8Q1-1 6 0Q1 1 0 8Q-1 1-6 0Q-1-1 0-8','#ffefc9'))):'';
  const clouds=summer?many(52,()=>{const a=r()*330;return oval(240+a,245-Math.sin(a/330*Math.PI)*r()*119,32,38,'#fffef0',.92)}):'';
  const skyArt=path('M0 0H1200V380H0Z','url(#sky)')+stars+clouds+
   many(42,()=>oval(r()*700,10+r()*245,r()*94,r()*2.4,haze,r()*.32))+
   oval(x,y,180,180,'url(#glow)',.87)+oval(x,y,night?46:39,night?46:39,'#fff9cd')+
   path('M0 200L159 254 242 210 369 264 516 167 534 175 551 161 684 257H1200V380H0Z',far)+
   path('M417 232L516 167 534 175 551 161 640 226 570 190 579 205 535 182 516 200 512 188Z',night?'#d4e8ff':haze,summer?.33:.86)+
   path('M0 130Q138 179 271 303L399 277 468 296 632 228 732 365V380H0Z',hill)+
   many(110,()=>{const a=r()*680,b=324-Math.max(0,140-a*.7,a*.48-260)-r()*36;return path(`M${a} ${b}l-18 53h9l-17 45V375h52V${b+98}l-17-45h9Z`,pine,.84)})+
   path('M0 344Q300 358 750 337V380H0Z',base)+path('M0 352Q325 360 720 347L720 378H0Z',grass);
  const house=path('M30 278H224V352H30Z',bark)+path('M45 297H204V343H45Z',night||autumn?lamp:'#dfb383')+
   many(19,i=>line('M'+(45+i*9)+' 295v49',bark,i%3?1:4))+
   line('M45 311H205M45 327H205M45 334H205',bark,2)+
   path('M8 297Q61 283 104 237L183 244Q194 268 249 291L125 299Z',bark)+
   path('M12 287Q62 279 103 230L186 238Q205 268 250 282L128 291Z',night?lit:hill)+
   many(16,i=>line(`M${105+5*i} ${232+i*.4}Q${80+i*7} 267 ${20+i*15} ${286+Math.sin(i*.25)*4}`,night?leaf:far,2))+
   path('M64 291L105 249 155 291Z',bark)+line('M48 294L105 243 165 294M19 288L48 289M166 289L245 283',night?'white':haze,3)+
   line('M22 349H222M16 355H230',bark,5)+
   (night||autumn?oval(118,320,117,51,'url(#glow)',.41):'');
  // 同じ枝ぶりを水にも映す。冬は枝の上側だけに雪を置く。
  let limbs='',crown='';
  function branch(a,b,angle,len,width){
   const u=a+Math.cos(angle)*len,v=b+Math.sin(angle)*len;
   const d=`M${a} ${b}Q${(a+u)/2-5} ${(b+v)/2+4} ${u} ${v}`;
   limbs+=line(d,bark,width);
   if(night&&Math.abs(u-a)>10) limbs+=at(0,-width*.4,1,line(d,lit,width*.34));
   if(width>2){
    branch(u,v,angle-.41-r()*.48,len*.77,width*.65);
    branch(u,v,angle+.2+r()*.5,len*.84,width*.69);
   }else{
    crown+=many(14,i=>{
     const dx=r()*58-29,dy=r()*42-21,size=r()*8+3;
     if(night)return '';
     const tone=i<5?low:dy<-7?lit:leaf;
     if(w===8)return oval(u+dx,v+dy,size*1.28,size,tone,.96);
     return at(u+dx,v+dy,size/8,path('M-11 1Q-3-11 13-3Q4 9-11 1',tone),dx*4+dy);
    });
   }
  }
  branch(283,356,-1.36,82,19);
  branch(295,290,-2.22,58,12);
  branch(295,282,-.56,83,13);
  const tree=at(86,92,.74,limbs+crown+(night?'':many(180,()=>oval(188+r()*300,120+r()*177,2.4,1.7,lit,.82))));
  const bank=skyArt+house+tree+
   many(290,()=>{let a=r()*680;return oval(a,362+r()*11,4+r()*10,r()*6+1,[base,grass,tip][Math.floor(r()*3)])})+
   line('M0 375H700',tip,4);
  const bird=line('M-6-14L-3 0M2-14L4-1',bark,2)+
   path('M-20-8Q-18-28 1-33C10-38-6-61 14-63Q21-63 21-57C4-56 17-42 11-30Q8-14-20-8Z','#fff9e7')+
   path('M-19-9Q-9-29 5-30Q3-16-19-9Z','#bdcedd')+
   line('M-15-12Q-4-19 1-25','#fffce4',1.6)+path('M20-60L39-55 19-57Z','#ee9832')+oval(16,-60,1.4,1.4,bark);
  const water=path('M0 376H1200V800H0Z','url(#water)')+
   '<g transform="translate(0 752) scale(1 -1)" opacity=".36"><use href="#bank"/></g>'+
   many(265,()=>oval(r()*700,377+r()*422,4+r()*60,.3+r()*2.3,r()<.6?haze:sky,.13+r()*.28))+
   many(85,()=>oval(x+(r()-.5)*92,392+r()*320,r()*18,r()*1.3+.4,'#fff5c3',r()*.85))+
   many(5,i=>`<ellipse cx="363" cy="502" rx="${16+i*21}" ry="${3+i*3}" stroke="${lit}" stroke-width="1.5" opacity=".75"/>`)+
   '<g transform="translate(363 504) scale(1 -.94)" opacity=".44">'+bird+'</g>'+at(363,501,1,bird);
  const edge=path('M0 527Q57 379 367 375Q-19 416 123 703L420 800H0Z',base)+
   path('M0 546Q51 376 367 375Q-7 414 90 693L389 800H0Z',grass)+
   path('M0 572Q36 383 348 377Q-14 429 71 678L310 800H0Z',night?lit:tip,.8);
  const herb=(a,b,s)=>at(a,b,s,many(6,i=>at(0,0,.4+r(),path('M0 0Q-2-23 6-44Q4-19 4 0Z',[base,grass,tip][i%3]),r()*110-55)));
  const weeds=many(195,()=>{const t=r();return herb(360*(1-t)**3+105*t*t+30*r(),378+310*t*t*t,.09+t*.85)})+
   many(155,()=>{const a=r()*610;return herb(a,717+a*.22+r()*84,1+r()*1.8)});
  const flowers=many(37,()=>{
   const a=r()*452;
   const c=summer?'#a5d1ff':autumn?'#ffcca3':r()<.5?'#ffe363':'#fff6ef';
   return at(a,697+.22*a+r()*58,r()*.8+.54,line('M0 0q3 24 15 56',base,2)+
    many(6,i=>at(0,0,1,oval(0,-6,3.4,6,c),60*i))+oval(0,0,3,3,'#ec9128'));
  });
  const snow=night?path('M0 646Q95 661 210 760L394 800H0Z',leaf)+path('M0 639Q91 672 196 765L248 800H0Z',tip):'';
  const air=night?many(112,()=>oval(r()*655,r()*800,1.6,1.6,lit,r()*.8)):
   many(33,()=>at(190+r()*370,218+r()*512,1,oval(0,0,4,1.8,lit),r()*165))+
   at(442,81,1,line('M-15-8Q-6-7 0 0Q5-7 16-7',bark,2))+at(498,109,.59,line('M-15-8Q-6-7 0 0Q5-7 16-7',bark,2));
  return `<svg viewBox="0 0 1200 800" role="img" aria-label="畦と一羽の白鷺。苗のない田に空が映る。"><defs>${grad('sky',[sky,mid,haze])+grad('water',[haze,mid,sky])+grad('glow',['#fff9d1',lamp],true)}</defs><g id="bank">${bank}</g>${water+edge+weeds+snow+(night?'':flowers)+air}</svg>`;
 }
 document.querySelector('#mono').onclick=e=>{
  const b=e.currentTarget;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 };
 const $=s=>document.querySelector(s);
 const params=new URLSearchParams(location.search);
 let light=Number(params.get('light'));
 if(!Object.hasOwn(colors,light)) light=8;
 function paint(){
  const page=$('.page.E');
  const six=$('#board:not(.grid) .six.layoutE');
  if(!page&&!six)return;
  document.querySelectorAll('button[data-light]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.light)===light));
  if(six)return zen98(six,light);
  $('.edition small').textContent='稲星霜　 /　 MAC　97';
  document.title='稲星霜 ｜ '+($('h1').textContent='畦に立って、最初の一行。');
  page.dataset.light=light;
  page.querySelector('.view').innerHTML=scenery(light);
 }
 $('#lightbar').addEventListener('click',e=>{
  if(!e.target.dataset.light)return;
  light=Number(e.target.dataset.light);
  const url=new URL(location.href);
  url.searchParams.set('light',light);
  history.replaceState(history.state,'',url);
  paint();
 });
 new MutationObserver(paint).observe($('#board'),{childList:true});
 paint();
})();
