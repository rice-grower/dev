// 第9回 specimen() の長い右葉を、付け根から葉先へ水平に刻んで描き直す。
// 葉身の両縁から得た中心線で弧長を保存。幅の変更は中心線に対して左右同量。
'use strict';

// 比較案の出発点は常に第9回の原図。採用後もEに変形を重ねない。
function riceLeafGeometry(variant) {
  const data='M326 694C309 491 345 228 426 92C367 267 358 496 336 694Z';
  const veins='M331 684C328 478 354 255 425 95M328 524Q344 278 410 128M349 452Q365 273 407 151';
  const shine='M331 684C328 478 354 255 425 95C367 267 358 496 336 694Z';
  const [,lo,hi] = data.match(/^M(.*?C.*?)C(.*)Z$/);
  const [tx,ty] = lo.split(' ').slice(-2).map(Number);
  const root = Number(lo.split('C')[0].split(' ')[1]);
  function sample(d) {
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    const len=path.getTotalLength(), n=Math.ceil(len);
    return Array.from({length:n+1},(_,i)=>path.getPointAtLength(len*i/n));
  }
  // 一方の縁は葉先から付け根へ戻るので、向きを揃えて同じ高さを対応させる。
  function edge(points) {
    let i=0;
    return y=>{
      while (i+2<points.length && points[i+1].y>y) ++i;
      const a=points[i], b=points[i+1];
      return a.x+(b.x-a.x)*(a.y-y)/(a.y-b.y);
    };
  }
  const left=edge(sample('M'+lo)), right=edge(sample('M'+tx+' '+ty+'C'+hi).reverse());
  const up=['B','D','E'].includes(variant);
  // E は各断面で B と D のちょうど中間。葉脈と稲華の照りも同じ比率で追従する。
  const gain={A:0,B:0,C:.56,D:.56,E:.28}[variant];
  const lines=[];
  let length=0, maxWidth=0;
  for(let i=0;i<=root-ty;i++){
    const y=root-i, l=left(y), r=right(y), center=(l+r)/2;
    const t=i/(root-ty), prev=lines.at(-1);
    const width=1+gain*Math.sin(Math.PI*t)**2;
    maxWidth=Math.max(maxWidth,width*(r-l));
    let x=center, h=y;
    if(prev){
      const dx=center-prev.center, ds=Math.hypot(dx,1);
      // 起こす案では茎との間を保ち、先へ行くほど空を向かせる。
      const delta=up ? (5*Math.sin(Math.PI*t)-24*t**3)*Math.PI/180 : 0;
      const angle=Math.atan(dx)+delta;
      x=prev.x+ds*Math.sin(angle);
      h=prev.h-ds*Math.cos(angle);
      length+=Math.hypot(x-prev.x,h-prev.h);
    }
    lines.push({x,h,center,width});
  }
  const round=n=>Math.round(n*100)/100;
  function map({x,y}) {
    const pos=Math.max(0,Math.min(lines.length-1,root-y));
    const i=Math.min(lines.length-2,Math.floor(pos));
    const at=k=>lines[i][k]+(pos-i)*(lines[i+1][k]-lines[i][k]);
    return [round(at('x')+(x-at('center'))*at('width')),round(at('h'))].join(' ');
  }
  function transform(d) {
    if(variant==='A') return d;
    return d.split('M').slice(1).map(part=>{
      const points=sample('M'+part.replace('Z','')).map(map);
      return 'M'+points.join('L')+(part.endsWith('Z')?'Z':'');
    }).join('');
  }
  const tip=lines.at(-1);
  return {
    outline:transform(data), veins:transform(veins), shine:transform(shine),
    length:round(length), maxWidth:round(maxWidth), tip:[round(tip.x),round(tip.h)]
  };
}

// 比較画面で何株並べても、採用した葉の座標は一度だけ求める。
const riceLeafE=riceLeafGeometry('E');
