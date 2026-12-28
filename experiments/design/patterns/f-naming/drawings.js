'use strict';
// 罫線と同じ白黒で、ひと粒の標本と山あいの秋を描く。
const namingArt=(()=>{
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  function specimen(scale){
    return `<svg viewBox="-162 -162 324 324" aria-hidden="true">
     <circle r="137" stroke="#bbb" stroke-dasharray="2 5" fill="none"/>
     <path d="M-155 0H155M0 -155V155" stroke="#bbb" stroke-width=".75"/>
     <path d="${seq(60,i=>{
       const a=i*Math.PI/30, r=i%5?148:142;
       return `M${Math.cos(a)*r} ${Math.sin(a)*r}L${Math.cos(a)*152} ${Math.sin(a)*152}`;
     })}" stroke="#888"/>
     ${seed(scale)}</svg>`;
  }
  function ears(x,y,size,tilt){
    const line='M0 0Q-5 -104 24 -152Q74 -222 142 -126';
    const grains=seq(14,i=>{
      const t=.08+.066*i,a=24+100*t+18*t*t,b=-152-140*t+166*t*t;
      return `<g transform="translate(${a} ${b}) rotate(${-48+60*t})">
        <path d="M0 0q-4 12 1 30" stroke-width=".9"/>
        ${seq(5,j=>`<ellipse cx="${j%2?2:-4}" cy="${4+j*5}" rx="2.25" ry="5.8" transform="rotate(${j%2?-22:22} 0 ${4+j*5})" fill="#efefea" stroke-width=".55" stroke="#393939"/>`)}</g>`;
    });
    return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size})" fill="none" stroke="#ddd">
      <path d="${line}" stroke-width="2.6"/><path d="M1 -24Q-10 -105 -53 -161Q-4 -116 1 -24M0 -7Q32 -104 116 -109Q42 -108 0 -7" fill="#bbb" stroke="none"/>${grains}</g>`;
  }
  function autumn(){
    return `<svg viewBox="0 0 564 264" preserveAspectRatio="none" aria-hidden="true">
    <path fill="#262626" d="M0 0H564V264H0z"/>
    ${seq(58,i=>`<circle cx="${(73*i+30)%560}" cy="${(37*i*i+11*i+7)%151}" r="${i%7?.65:1.2}" fill="#aaa"/>`)}
    <circle cx="435" cy="66" r="31" fill="#e7e7e3"/>
    <path d="M354 78h83m-27 4h99M357 42h56m30 49h38" stroke="#858585" fill="none"/>
    <path d="M0 170L42 132 80 149 136 117 210 169 291 148 321 163 419 116 472 142 542 96 564 102V264H0Z" fill="#444"/>
    <path d="M0 121L75 145 138 167 207 156 304 186 357 169 460 188 541 154 564 163V264H0Z" fill="#626262"/>
    <path d="M0 197Q190 173 356 202T564 186V264H0Z" fill="#373737"/>
    <path d="M0 214Q121 188 295 224T564 202M0 223Q132 195 297 232T564 211M0 236Q135 204 297 241T564 224" fill="none" stroke="#808080"/>
    <g transform="translate(375 179)" fill="#242424"><path d="M0 3h62v21H0zm-6 3L6-5h47L68 6Z"/>
    <path fill="#eee" d="M8 11h7v8H8zm10 0h7v8h-7zM49 11h6v8h-6z"/></g>
    ${ears(45,282,1.14,-13)}${ears(94,298,1.08,3)}${ears(5,290,.84,8)}
    ${ears(538,304,.71,-25)}
    </svg>`;
  }
  return {specimen,autumn};
})();
