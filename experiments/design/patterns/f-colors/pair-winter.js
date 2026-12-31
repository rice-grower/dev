// 第83回 C。秋と同じ位置から空を見上げる。左右の差は親の性能を表さない。
function winterRice83({many,dice,dot,shape,line,group,grad}){
  // 冬の比較は同じ月、同じ家、同じ田。草を替えた状態から光と描線を絞る。
  function moonlight(){
    const r=dice(1283);
    return '<defs>'+
      grad('midnight83',['#08102a','#192b48','#506583','#a5b1bb'])+
      grad('pearl83',['#fff4d5','#e9e3cf','#bcbdbc'])+
      grad('halo83',['#ffd998ab','#ecbe6f30','#c8ab6700'],true)+
      grad('air83',['#f8ecd491','#f3e9d523','#d0e4fc00'],true)+
      grad('mist83',['#b4c4cc00','#bbcbd4ad','#95afc000'])+
      grad('frost83',['#9cacc0','#738499','#3c4d65'])+
      grad('reed83',['#dec9a3','#b09a78','#564b40'])+
      '</defs>'+
      shape('M0 0H564V150H0Z','url(#midnight83)')+
      many(60,()=>dot(r()*564,r()*95,.18+.69*r()**3,'#fffee2',.27+r()*.56))+
      dot(282,61,115,'url(#air83)')+dot(282,61,50,'url(#pearl83)')+
      // 霞の手前で月の輪郭を一度消す。
      shape('M0 69Q102 65 244 81T564 64V117H0Z','url(#mist83)',.58)+
      shape('M56 68Q192 72 282 79T500 70Q422 86 290 83T56 68','#ced7d6',.24)+
      shape('M151 70Q305 82 422 70Q305 88 151 70','#f7efdc',.18);
  }
  function bank(){
    const r=dice(933);
    // ゆるく連なる雪の影。暗い畦の手前だけ輪郭を拾い、田の中央を空ける。
    return shape('M0 166Q66 153 154 175T299 221Q450 154 564 161V228H0Z','#7b8ea7',.57)+
      shape('M0 180Q49 168 141 186T314 224Q468 165 564 176V228H0Z','url(#frost83)')+
      shape('M0 202C97 163 215 229 310 225Q385 205 449 202T564 178V228H0Z','#bbcad8',.84)+
      shape('M0 210Q43 196 167 217Q70 206 0 226Z','#52657e',.5)+
      shape('M564 195Q505 225 423 218Q539 216 564 207Z','#667c91',.62)+
      line('M106 190Q165 193 240 214M346 216Q416 191 472 183','#e1e8ee',.78,.88)+
      many(55,()=>line(`M${r()*564} ${214+r()*14}l${2+r()*9} -.6`,'#f7f2dc',.42,.34));
  }
  function reeds(s,quiet){
    const r=dice(311+s.order*71),tall=quiet&&s.order%2===0;
    const amount=quiet?(tall?9:6):14;
    const straw=quiet?'url(#reed83)':'#c39a59';
    let art='';
    // 同じ株の葉が、風で途中から折れ返る。張った稲の葉と違い、先で幅と墨を失う。
    for(let i=0;i<amount;i++){
      const x=-22+r()*44,dx=(r()-.42)*118,top=-(39+r()*63)*(tall?1.18:quiet ? .82:1.06);
      const tip=dx+(dx>0?1:-1)*(13+r()*24),end=top+9+r()*40;
      const spine=`M${x} 3Q${x*.83+dx*.26} ${top*.7} ${dx} ${top}`;
      const fold=quiet?`Q${dx+(tip-dx)*.71} ${top+8} ${tip} ${end}`:`L${tip} ${end}`;
      const back=quiet?`Q${dx+(tip-dx)*.56} ${top+9} ${dx} ${top+2}`:`Q${dx+6} ${top+4} ${dx} ${top+4}`;
      art+=shape(spine+fold+back+`Q${x*.83+dx*.26+(quiet?4:7)} ${top*.66} ${x+3} 4Z`,
        i%3?straw:'#655348',quiet ? .6+.035*i:.89)+
        line(spine,quiet?'#ecd9b3':'#fae3a0',i%3 ? .76:.39,.83)+
        line(`M${dx} ${top}`+fold,'#f0d4a0',.56,.63);
    }
    // 空になった穂軸を数本。籾を連ねない。先へ行くほど線を細くする。
    for(let i=0;i<(quiet?(tall?3:2):4);i++){
      const a=r()*32-16,dx=(i-1)*33+r()*14,dy=-(94+r()*42)*(tall?1.14:quiet ? .69:1);
      const bend=dx*.36+6;
      art+=line(`M${a} 3Q${bend} ${dy*.77} ${dx} ${dy}`,'#514438',2.1)+
        line(`M${a+.6} 3Q${bend+.8} ${dy*.77} ${dx} ${dy}`,straw,1.3)+
        group(`translate(${dx} ${dy}) rotate(${dx*.48+16})`,
          line('M0 1Q1 -17 10 -31',straw,1)+
          many(7,j=>{
            const y=-j*4,x=j*j*.18,dir=j%2?1:-1;
            return line(`M${x} ${y}q${dir*(r()*5+2)} -4 ${dir*(r()*9+3)} -${r()*13+5}`,straw,.92-j*.085,.93);
          }));
    }
    if(tall)art+=shape('M-5 3C4 -37 37 -93 73 -100L78 -97Q105 -66 109 -34Q101 -58 88 -73L79 -88L75 -91C45 -92 13 -34 1 3Z',straw,.9)+
      shape('M-4 2Q19 -77 73 -100Q26 -79 -4 2M73 -100L78 -97Q99 -70 104 -51Q89 -82 73 -100','#f1dcb2',.78)+
      line('M0 -6Q6 -26 19 -48M22 -53Q41 -85 71 -96L77 -94Q90 -81 99 -61M101 -57Q107 -43 109 -34','#f7dbac',.78)+
      line('M67 -98L74 -100L77 -98','#fdf5d9',1.12);
    return `<g class="plant83" data-stage="dry">${group('translate(55 231)',art)}</g>`;
  }
  return {moonlight,bank,reeds};
}
