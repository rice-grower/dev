'use strict';
// 同じ三つの行き先を、折り本の挿絵、俯瞰図、夕暮れの一本道で読む。
const scenery46=(()=>{
  let n=46;
  const r=()=>((n=n*16807%2147483647)/2147483647);
  const path=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w)=>path(d,'none',c,w);
  const dot=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
  const g=(t,a)=>`<g transform="${t}">${a}</g>`;
  const at=(x,y,z,a)=>g(`translate(${x} ${y}) scale(${z})`,a);
  const svg=(a,w=564,h=296)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${a}</svg>`;
  const glow='<radialGradient id="light46"><stop stop-color="#fffac4" stop-opacity=".82"/><stop offset="1" stop-color="#ffb624" stop-opacity="0"/></radialGradient>';
  const house=(x,y,z)=>at(x,y,z,
    path('M-34 0V-25H31V0Z','#783e2e')+path('M-34 0V-24H-6V0Z','#ac6241')+
    path('M-36-34H-15L-19-52H-29Z','#453348')+
    path('M-44-22L-21-47H18L42-20H-9L-22-37-33-22Z','#372e40')+
    line('M-44-22L-21-47H18M-20-45L-6-23H38','#ffbc76',1.7)+
    path('M-26 0V-17H-15V0M1-5V-16H23V-5Z','#ffdc77')+
    line('M12-16V-5M1-10H23M-20-17V0','#854033',1.5)+
    dot(13,-10,25,21,'url(#light46)')+dot(-20,-9,14,16,'url(#light46)'));
  const tree=(x,y,z,c)=>at(x,y,z,line('M0 0V-24','#433743',3)+path('M-12-8L-6-20H-10L-4-29H-7L0-44L7-29H4L10-20H6L12-8Z',c));
  const rice=(x,y,z,c,a)=>g(`translate(${x} ${y}) rotate(${a}) scale(${z})`,
    line('M0 0Q-5-49 5-72Q22-100 36-62',c,1.6)+path('M0-9Q-3-40-16-49Q-3-44 0-22Q12-52 20-54Q6-36 0-9',c)+
    series(9,i=>g(`translate(${8+3.35*i} ${-76-2.5*i+i*i*.51}) rotate(${-28+i*10})`,dot(-1,3,2,5,c)+dot(3,-2,1.7,4,c))));
  const bird=(x,y,z)=>at(x,y,z,path('M-13-4Q-6-6 0 0Q4-8 14-9Q4-4 0 5Q-7-3-13-4','#432d43'));
  function evening(){
    const hill=(y,c)=>path('M0 '+y+series(18,i=>'L'+(34*i)+' '+(y-17*Math.sin(i*.85)-r()*19))+'V188H0Z',c);
    const pole=(x,y,z)=>at(x,y,z,line('M0 0V-135M-17-124H17M-12-123V-130M12-123V-130','#392738',4)+line('M2-134V-1','#f9a85e',1.2));
    const sky='<linearGradient id="sunset46" x2="0" y2="1"><stop stop-color="#574772"/><stop offset=".35" stop-color="#e67c66"/><stop offset=".55" stop-color="#ffca72"/><stop offset="1" stop-color="#c26b36"/></linearGradient>'+
      path('M0 0H564V296H0Z','url(#sunset46)')+
      dot(344,89,136,136,'url(#light46)')+dot(344,89,45,45,'#fff5bd')+
      series(36,()=>dot(560*r(),18+r()*92,4+r()*65,.3+r()*1.2,'#ffdda475'))+
      hill(128,'#ac5b5f')+hill(144,'#774456')+hill(167,'#44324c')+
      series(74,i=>tree(i*8,163+r()*6,.28+r()*.6,'#453246'))+
      bird(201,53,.74)+bird(235,44,.43)+bird(254,63,.5);
    return svg(sky+path('M0 165Q130 147 275 162T564 157V296H0Z','#d39435')+
      series(370,()=>dot(r()*564,163+r()*121,2+r()*8,.5+r()*1.1,r()<.42?'#ffcb57':'#984a2e'))+
      path('M137 166Q392 171 322 202Q311 209 466 296H245Q272 212 297 196Q340 172 137 166','#723b38')+
      path('M137 166Q389 173 315 201Q307 210 437 296H292Q278 221 303 198Q353 169 137 166','#f3aa59')+
      line('M144 166Q327 174 316 195M310 213Q318 244 366 284','#ffd578',2)+
      house(106,168,1.35)+
      line('M72 103Q63 82 86 65Q104 53 83 35','#ffe2b06e',4)+
      pole(493,220,1.44)+pole(408,186,.77)+pole(367,178,.48)+pole(344,172,.32)+
      line('M317 140Q330 145 344 132Q355 134 367 119Q387 119 408 91Q442 86 493 41L578 2M326 140L351 132Q357 132 373 119Q394 118 416 91Q462 79 510 41L578 12','#37283e',1.2)+
      series(35,i=>rice(i*8-20,318+r()*16,.6+r()*.74,i%2?'#89432a':'#b7632d',r()*26-10))+
      series(18,i=>rice(454+i*8,318+r()*19,.72+r()*.85,i%2?'#603133':'#8f4228',-35+r()*22))+
      series(12,i=>rice(i*20-50,353,1.56,'#502835',-12+r()*23)));
  }
  function map(){
    const road='M90 149C205 213 160 84 276 72S341 216 473 145';
    const stream='M-8 38Q181 9 216 80C252 161 380 98 335 229Q318 284 412 315';
    return svg(path('M0 0H564V296H0Z','#a9b985')+
      series(7,i=>series(6,j=>g(`translate(${i*94-40} ${j*58-30}) skewX(-17)`,
        path('M2 2H90V54H2Z',['#dfb854','#e8d57c','#9ba964','#cb904d','#bdc66e'][Math.floor(5*r())],'#768b61',1.5)+
        series(7,k=>line('M'+(9+k*12)+' 6v44','#fff1b749',2)))))+
      line(stream,'#648c7a',42)+line(stream,'#d7deb1',33)+line(stream,'#75b6b3',26)+line(stream,'#b4ddcf',3)+
      series(60,i=>tree(552*r(),i%2?310-r()*18:r()*39,.55+r()*.67,i%3?'#436353':'#708152'))+
      line(road,'#8e754d',19)+line(road,'#ffebbc',14)+line(road,'#b57546',2)+
      g('translate(218 93) rotate(-33)',path('M-25-8H25V8H-25Z','#925b3b')+series(10,i=>line('M'+(i*5-22)+' -7v14','#e3a872',3)))+
      house(91,150,.97)+house(125,158,.48)+tree(58,156,1.7,'#3d6250')+
      tree(268,80,1.07,'#456846')+tree(290,82,1.26,'#285553')+tree(308,83,.73,'#3c705b')+
      series(4,i=>rice(447+i*10,150,.6,'#805520',i*9-18))+
      path('M520 24L529 54 520 48 511 54Z','#284439','#fff2d4',2));
  }
  const bookplate=i=>{
    const base=dot(68,62,56,56,['#d78947','#568d80','#496686'][i])+dot(87,40,20,20,'#fff0c1');
    const picture=[rice(58,110,.98,'#542f2a',-12)+rice(85,103,.74,'#fcdf95',3),
      tree(48,96,1.6,'#2d514a')+tree(77,100,2,'#24493f')+tree(100,93,1.2,'#ece3b1'),
      at(66,67,.28,seed(1))][i];
    return svg(base+series(5,j=>line('M34 '+(80+j*4)+'h68','#fff1ca80',1.6))+picture,136,124);
  };
  return {map:map(),sunset:evening(),plates:[0,1,2].map(bookplate),glow};
})();
