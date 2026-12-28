'use strict';
// 第26回と同じ畦、家、山並みを残し、田の中の絵だけを週に合わせる。
function fieldScene(stage,week,season){
  if(stage==='empty'||stage==='growing'&&week===13)return paddy(stage!=='empty',{season});
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const ripe=stage==='ready',cut=stage==='done';
  const id='rice-'+stage;
  const scaleY=ripe||cut?1:Math.min(1,.32+(week-13)*.043);
  const leaves=repeat(13,i=>{
    const dir=i%2?1:-1,d=4+i*3,h=116-3*i-(i%3)*7;
    return `<path transform="scale(${dir} 1)" d="M0 0Q${d*.22} -${h*.92} ${d} -${h}Q${d*.42} -${h*.72} 3 0Z"
      fill="${['#333','#aaa','#666','#444'][i%4]}"/>`;
  });
  const panicle=`<path d="M0 0Q-18-155 11-151Q31-149 38-103" stroke="#383838" stroke-width="2.6" fill="none"/>
    ${repeat(13,i=>{
      const x=10+2.2*i,y=-151+.31*i*i;
      return `<g transform="translate(${x} ${y}) rotate(${i*4-22})" fill="#fafafa" stroke="#484848" stroke-width="1.2">
        <ellipse cx="-3" cy="4" rx="2.8" ry="6" transform="rotate(19)"/>
        <ellipse cx="4" cy="3" rx="2.8" ry="6" transform="rotate(-36)"/></g>`;
    })}`;
  const sheaf=`<path d="M-32 0L-4-63L-11-89L10-87L5-64L34 0Q0-10-32 0" stroke="#333" stroke-width="2" fill="#f5f5f5"/>
    ${repeat(11,i=>`<path d="M${(i-5)*6} -3L${i-5} -62L${(i-5)*2} -87" stroke="#666" stroke-width="1.5" fill="none"/>`)}
    <path d="M-9-64H9M-10-59H10" stroke="#222" stroke-width="3"/>`;
  const plant=cut?`<path d="M-9 0L-16-18L-6-17L-2-3L-2-19L3-20L4-6L9-19L15-16L8 0Z" fill="#555"/>`:
    leaves+(ripe?`<g transform="scale(-.85 .88)">${panicle}</g>${panicle}`:'');
  const fieldArt=`<defs><g id="${id}">${plant}</g></defs>
   <path d="M103 229H268L364 314V504H0V346Z" fill="${cut?'#d5d5d5':'#ebebeb'}"/>
   ${repeat(9,r=>{
      const t=(r+1)/9,y=232+232*t*t,scale=.12+.91*t*t;
      return repeat(23,c=>{
        const x=178+(c-11)*scale*(cut?53:60)+t*18;
        if(x<Math.max(-22,103-(y-229)*.9)||x>Math.min(387,268+(y-229)*1.15))return '';
        const sway=Math.sin(c*7+r*4);
        return `<g transform="translate(${x} ${y}) scale(${scale})">
          <ellipse cy="1" rx="23" ry="3" fill="#999"/>
          <use href="#${id}" transform="scale(1 ${scaleY*(1+sway*.08)}) rotate(${sway*7})"/></g>`;
      });
   })}
   ${cut?[[282,318,.55],[322,335,.61],[70,411,1.12],[123,421,1.24]].map(([x,y,z])=>`<g transform="translate(${x} ${y}) scale(${z})">${sheaf}</g>`).join(''):''}`;
  return paddy(true,{season,fieldArt,description:cut?'刈り株と束ねた稲が残る':ripe?'実った穂が一面に垂れる':'畝に沿って葉が伸びている'});
}
