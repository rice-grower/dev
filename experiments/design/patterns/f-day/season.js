// 第74回。色の時計は演出用。作期の進行・保存には触れない。
'use strict';
const day74=(()=>{
  const roles=typeof colorRoles73==='undefined'?require('../f-colors/roles.js'):colorRoles73;
  // 同じ暦の位置に両端の時刻を置く。49は次の年の朝。
  const clock=[[1,300],[7,420],[13,600],[21,780],[29,960],[37,1050],[43,1140],[49,1740]];
  const names=['早春','春','初夏','盛夏','秋','晩秋','冬'];
  const titles=['朝を待つ','水を引く','青葉','風の通り道','実りの光','夕映え','冬の星'];
  const minutes=w=>{
    const i=clock.findIndex(([end])=>end>w)-1;
    const [a,m]=clock[i],[b,n]=clock[i+1];
    return Math.round(m+(n-m)*(w-a)/(b-a));
  };
  const pad=n=>String(n).padStart(2,'0');
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>{
    const v=h=>parseInt(h.slice(i,i+2),16);
    return Math.round(v(a)+(v(b)-v(a))*t).toString(16).padStart(2,'0');
  }).join('');
  // 天頂、空、地平、遠山、山裾、田の光、田の陰、日輪、紙、計器。
  // Aの紙とCの藍を全周に残す。最後は同じ春の色へ。
  const frames=[
    [1, '67698e e6b4b4 fce9c8 b6a3b2 494966 c8c1ca 645679 ffedd3 e8e1e2 e5dadd',
        '0e1839 656394 f0bcb6 72648e 1a2547 8780aa 313559 fff1de 1b1f3a 262a49'],
    [6, 'd39c9c f5cdac fff6df c7a7a4 5d5a65 e3d6bd 86716a df6852 f8ebe0 f6e5d5',
        '2a376a b883a7 ffd89d 8e7795 243053 c699aa 524469 fff7cf 24203a 332b4a'],
    [12,'87b7b4 d6e4cf fff9dc a2bcb3 425858 d6dfb3 728266 f7e5a3 f0f2df e3ecd8',
        '1e4875 6994b7 fce6d2 7999ab 162e4b 8eb7c4 345567 fff6d5 112a40 153250'],
    [19,'65b1cc bbe3d8 fffadd 8cb8b1 31595c b7d16f 547146 fffadc eaf3e6 deece3',
        '125080 46a0c0 c8ece9 5791ae 113358 71c9ae 1c596a fffdda 102b46 104362'],
    [25,'4289b4 a4d1cf ffe4ae 86aba3 244d51 a8b64a 446033 fff7bf f1efd9 e6e9cd',
        '173568 407eb1 e9d9b7 627d9b 14294a 88b890 245462 fff5d1 10243e 193553'],
    [29,'77a2b4 efd29e fff0be aca696 475757 ebca63 957232 fff2ac faf0d5 f8e7c7',
        '243567 817a99 ffd6a2 837a91 202746 c6b069 5c5b58 fff2b3 171e39 202e50'],
    [33,'d39570 f9ce80 fff2bf c9966e 554343 f9cd54 ab6622 fff4ae f7ebce f3e1bb',
        '1c2855 905a89 ffb578 9d6576 272048 f7c566 784753 fff0b4 241d37 342647'],
    [36,'b26c67 fca05f ffda82 b37668 54394a fab953 8d4b2e ffed9d f8e6d2 f4d9c2',
        '111e48 804470 ff9061 9e5163 231938 eba866 763858 ffd89c 271b37 38203f'],
    [38,'775e82 d77d73 fdb572 996778 48354f d49654 703e3e ffddaa efdedc ebd6d2',
        '0b163a 4b336b f57977 724374 191533 d6856b 4c2a50 ffcca7 201833 2d2044'],
    [42,'393957 815f7d e39978 765776 302b47 996476 44334d fff1c6 e3dce1 ded3da',
        '080e2c 28245a 994773 453364 161431 754775 2a1d40 ffe1ae 171632 241c43'],
    [45,'26354e 627596 b7bfd2 687998 24344d b7c2d2 475471 fff5d5 dbe2e8 d2dbe2',
        '060e29 1b346b 5778a3 2c4170 091735 7e96bc 233861 fff1cc 101831 132346'],
    [47,'243149 6e839f b5b6c9 677696 283452 d4d9df 657089 fff5d5 e1e6e9 d4dce6',
        '091539 203c6e 987aa2 404b74 101a38 9caccc 344571 fff6d6 111b36 192952']
  ];
  frames.push([49,...frames[0].slice(1)]);
  function frame(key,w){
    if(!['A','C'].includes(key)||!Number.isInteger(w)||w<1||w>48)throw new RangeError('外観または週');
    const i=frames.findIndex(([t])=>t>w),a=frames[i-1],b=frames[i];
    const k=key==='A'?1:2;
    const next=b[k].split(' ');
    const [top,sky,haze,far,near,field,shade,sun,paper,face]=a[k].split(' ').map((h,j)=>mix('#'+h,'#'+next[j],(w-a[0])/(b[0]-a[0])));
    const tone=roles.resolve(key,key).roles;
    tone.paper=paper;tone.face=face;
    if(key==='A')tone.gold='#795006';
    tone.card=mix(paper,tone.card,.65);
    tone.body=mix(face,tone.body,.58);
    const minute=minutes(w)%1440,phase=clock.findIndex(([t])=>t>w)-1;
    const state=w<13?'作付前':w===13?'作付':w<33?'生育中':w<=38?'収穫期':'収穫後';
    return {w,key,top,sky,haze,far,near,field,shade,sun,tone,state,phase,season:names[phase],
      title:titles[phase],minute,time:pad(Math.floor(minute/60))+':'+pad(minute%60)};
  }
  return {frame,clock,minutes,pad,mix};
})();
if(typeof module!=='undefined')module.exports=day74;
