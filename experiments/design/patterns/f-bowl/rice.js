'use strict';
// 第72回。基準は一膳の手前を py=12、奥を py=-32 とする。Aの楕円は第38回に残す。
const cookedRice72=(()=>{
  const pearl=Array.from({length:9},(_,j)=>`
    <radialGradient id="pearl${j}" cx="48%" cy="50%" r="68%" fx="32%" fy="28%"
      gradientTransform="rotate(${j*20-80} .5 .5)">
      <stop stop-color="#fffef9"/><stop offset=".46" stop-color="#fff9eb"/>
      <stop offset=".74" stop-color="#ebd7b8"/><stop offset=".88" stop-color="#fcf5df"/>
    </radialGradient>`).join('');
  function paint(key="D"){
    const raised=key==='B'||key==='D',gloss=key==='C'||key==='D';
    return ({i,py,angleDeg,color})=>{
      const t=angleDeg*Math.PI/180, u=Math.sin(t), v=Math.cos(t);
      const front=Math.min(1,Math.max(0,(py+32)/44));
      const rim=raised?'M-8.7 -.1C-8.3 -4.6 -4.8 -3.2 -.5 -4.2C5.7 -5.5 8.3 -3.1 8.5 -.3C8.7 2.6 5.5 4.4 .8 4.1C-4.4 3.8 -8.8 4.8 -8.7 -.1Z':
        'M-8 0a8 4.6 0 1 0 16 0a8 4.6 0 1 0 -16 0';
      const shine=gloss&&i%5!==0?`url(#pearl${Math.round((80-angleDeg)/20)})`:color;
      const y=-2.9*v+1.2*u, x=-2*v-2.6*u;
      const dash=i%4===0||front<.22?'':`<path d="M${x-1.8} ${y+.45}q1.2 -1 3.2 -.55t1.4 .05" stroke="white" stroke-width="1.45" stroke-linecap="round" fill="none" opacity="${.54+front*.45}"/>`;
      const shade=raised?
        `<path d="${rim}" transform="translate(${1.4*u+.5*v} ${1.4*v-.5*u})" fill="#81552d" opacity="${.18+.48*front}"/>`:
        '<ellipse cy="1" rx="8" ry="4.8" fill="#ad875b66"/>';
      const edge=raised?`<path d="M-6 3.6q3.6 .1 7 .5" fill="none" stroke="#ac8252" opacity="${front*.42}" stroke-width=".65"/>`:'';
      const light=gloss?dash:'<path d="M-5 0Q-3 -3 3 -2" fill="none" stroke="#ffffffcf" stroke-width="1.6"/>';
      return shade+`<path d="${rim}" fill="${shine}"/>`+edge+light;
    };
  }
  return {pearl,paint};
})();
if(typeof module!=='undefined') module.exports=cookedRice72;
