const seasons={spring:'春',summer:'夏',autumn:'秋',moon:'十五夜',winter:'冬'};
const ideas={
 A:['端正な明朝','字間を広く取り、細い罫と菱を添える。'],
 B:['農家の筆','一字ずつ筆の傾きと大きさを変え、返しの一線を残す。'],
 C:['実りの穂','「稲」の左肩に穂を垂らし、葉の曲線を英文の端まで伸ばす。'],
 D:['星と朝露','「星」の上にひとしずく。細い光の弧で両脇の星を結ぶ。'],
 E:['品種台帳','太い活字と二重罫。紙に残るインクのかすれを試す。'],
 F:['箔押しの表題','墨色の題簽に金の隅飾り。箔の明暗を三文字に渡す。'],
 G:['C＋D　穂先の星','「稲」から垂れる穂のいちばん先に、空の星と同じ光をひとつ。']
};
let serial=0;
function mark(k){
 const id='m'+serial++, ref=s=>'url(#'+id+s+')';
 const gold='#f5cb78',white='#fff4d5';
 const star=(x,y,r)=>`<path transform="translate(${x} ${y}) scale(${r/20})" fill="#fffbd9" d="M0-24Q2-2 17 0Q2 2 0 24Q-2 2-17 0Q-2-2 0-24"/>`;
 const line=(d,w=2,c=gold)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const grain=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a})" fill="${ref('foil')}" d="M0 0C-8 5-6 19 0 24C7 16 7 5 0 0M0 3Q-3 10 0 21Q-1 10 0 3" fill-rule="evenodd"/>`;
 function panicle(glow){
  let s=line('M-109 18 Q-177 -77 -267 13 M-137 -7 Q-173 -24 -210 18 M-163 -19 Q-191 -14 -186 10 M-197 -23 Q-229 -22 -247 25 M-140 -9 Q-179 -58 -221 -48',2.6);
  for(const a of [[-259,5,35],[-246,-5,44],[-228,-16,57],[-207,-22,67],[-240,10,16],[-231,-4,20],[-220,8,-4],[-208,16,8],[-197,1,5],[-187,5,-7],[-179,-5,-17],[-167,-6,-24],[-213,-48,78],[-196,-44,73],[-177,-36,68]])s+=grain(...a);
  s+='<path fill="'+gold+'" d="M-110 18Q-144 -51 -180 -66Q-127 -47 -110 18M-180 164Q-225 156 -248 108Q-210 149 -180 164"/>';
  return line('M-109 18Q-102 -11 -137 -34',3.4)+ '<g transform="translate(0 -27)">'+s+(glow?`<circle cx="-278" cy="40" r="44" fill="${ref('glint')}"/>`+star(-278,40,23):grain(-271,26,18))+'</g>';
 }
 const letter=(t,x,y,size,opts='')=>`<text x="${x}" y="${y}" font-size="${size}" ${opts}>${t}</text>`;
 const jp=(space=16,size=136,attrs='')=>letter('稲星霜',space/2,120,size,'letter-spacing="'+space+'" '+attrs);
 const en=(y=180,space=4,attrs='')=>letter('Legacy of the Grain',space/2,y,32,`font-family="Baskerville, Georgia, serif" letter-spacing="${space}" ${attrs}`);
 let art='';
 switch(k){
 case 'A':art=jp(25,131)+line('M-222 144H-10M10 144H222',1.3)+star(0,144,7)+en(184,5);break;
 case 'B':
  art='<g filter="'+ref('brush')+'" stroke="currentColor" stroke-width="2" font-weight="700">'+
    ['稲','星','霜'].map((t,i)=>`<g transform="translate(${[-153,0,146][i]} ${[124,110,103][i]}) rotate(${[-8,5,-5][i]}) skewX(-9)">${letter(t,0,0,[154,127,146][i])}</g>`).join('')+
    '<path d="M-204 153 Q-56 114 231 124 Q-41 126 -193 163Z"/></g>'+en(186,3,'font-style="italic"');break;
 case 'C':case 'G':
  art=jp(15,137,'font-weight="600"')+panicle(k==='G')+line('M-238 184Q-218 158 -184 156 M184 156Q218 158 238 184',2)+en(177,3,k==='G'
    ? 'font-style="italic" stroke="#101b34" stroke-width="3.6" stroke-linejoin="round" paint-order="stroke fill"'
    : 'font-style="italic"');break;
 case 'D':
  art=jp(28,125)+line('M-254 66Q-210 -24 -14 -23M14 -23Q200 -24 254 66',1.5)+star(-234,35,13)+star(202,10,18)+star(228,12,6)+
  '<path d="M0 -53C-3 -40 -16 -32 -13 -20A13 13 0 0 0 13 -20C16 -32 3 -40 0 -53Z" fill="#bce3ee" stroke="#fff" stroke-width="2"/>'+star(-6,-22,8)+en(175,6);break;
 case 'E':
  art='<rect x="-244" y="-29" width="488" height="230" fill="#f4e1b6"/><g fill="#352c2a" filter="'+ref('press')+'">'+line('M-230 -15H230V187H-230ZM-224 -9H224V181H-224ZM-224 131H224',3,'#352c2a')+jp(12,125,'font-weight="900" stroke="#352c2a" stroke-width="3"')+en(167,3,'font-weight="bold"')+'</g>';break;
 case 'F':
  art='<rect x="-262" y="-36" width="524" height="246" fill="#121624" stroke="#cd9c52" stroke-width="3"/>'+line('M-249 -22H249V196H-249Z',1.5)+
  [-1,1].flatMap(a=>[-1,1].map(b=>`<g transform="translate(0 87) scale(${a} ${b})">${line('M209 109V97H236V70H249 M222 109V83H249',3)}</g>`)).join('')+
  '<g fill="'+ref('foil')+'">'+jp(15,137,'font-weight="600"')+en(173,4)+'</g>';break;
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" role="img" aria-label="稲星霜 Legacy of the Grain">
 <defs>
 <linearGradient id="${id}foil" x2=".2" y2="1"><stop stop-color="#ad7330"/><stop offset=".23" stop-color="#fff3b5"/><stop offset=".45" stop-color="#e1a448"/><stop offset=".7" stop-color="#fff3ae"/><stop offset="1" stop-color="#c68b44"/></linearGradient>
 <radialGradient id="${id}glint"><stop stop-color="#fff"/><stop offset=".24" stop-color="#ffd069" stop-opacity=".86"/><stop offset="1" stop-color="#ffb642" stop-opacity="0"/></radialGradient>
 <filter id="${id}brush" x="-20%" width="140%" y="-25%" height="150%"><feTurbulence baseFrequency=".025 .062" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="${id}press"><feTurbulence baseFrequency=".42" numOctaves="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.5 0 0 0 0.57"/><feComposite in="SourceGraphic" operator="in"/></filter>
 </defs>
 <g transform="translate(1160 119)" text-anchor="middle" font-family="Hiragino Mincho ProN, Yu Mincho, serif" color="${white}" fill="currentColor" style="filter:drop-shadow(1px 3px 4px #060b1d)">${art}</g></svg>`;
}
let [choice,scene]=location.hash.slice(1).split('/');
if(!Object.hasOwn(ideas,choice))choice='G';
if(!Object.hasOwn(seasons,scene))scene='moon';
const el=id=>document.getElementById(id);
const frame=k=>`<figure><img src="../100-mac/${scene}.png" alt="${seasons[scene]}の縁側">${mark(k)}</figure>`;
let all=false;
function add(parent,name,action){
 const b=document.createElement('button');b.textContent=name;b.onclick=action;el(parent).append(b);return b;
}
for(const [s,name] of Object.entries(seasons))add('seasons',name,()=>{scene=s;show()}).dataset.s=s;
for(const [k,[name]] of Object.entries(ideas))add('logos',k+'　'+name,()=>{choice=k;all=false;show()}).dataset.k=k;
const toggle=add('logos','七案一覧',()=>{all=!all;show()});
function show(){
 el('single').hidden=all;el('sheet').hidden=!all;
 el('single').innerHTML=all?'':frame(choice);
 el('sheet').replaceChildren();
 if(all)for(const k of ['G','A','B','C','D','E','F']){
  const b=add('sheet','　'+k+'　'+ideas[k][0],()=>{choice=k;all=false;show()});
  b.insertAdjacentHTML('afterbegin',frame(k));
 }
 document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===scene));
 document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',!all&&b.dataset.k===choice));
 toggle.textContent=all?'一枚に戻る':'七案一覧';
 el('note').textContent=all?'絵を選ぶと一枚に戻ります。':ideas[choice][1];
 history.replaceState(null,'','#'+choice+'/'+scene);
}
show();
