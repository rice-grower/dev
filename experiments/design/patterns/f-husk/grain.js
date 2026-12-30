// 第71回。穂先、標本、採取の丸に共通の形。既定はD。比較表だけが案を指定する。
'use strict';
const riceHusk71=(()=>{
  function tip(key='D'){
    const edge='BD'.includes(key)
      ?'M0 0 Q-5 2 -4 5 C-13 17 -8 28 1 33 C11 27 11 13 4 5 L4 0 L1 2Z'
      :'M0 0 Q-5 2 -4 5 C-12 21 -4 29 1 33 C10 26 10 13 4 5 L4 0 L1 2Z';
    const seam='CD'.includes(key);
    const veins=seam
      ?'M-3 5L3 6M-2 6C-6 16 -4 26 1 32M1 6C4 18 4 26 1 32M1 33L2 38'
      :'M-3 5L3 6M-2 7Q-9 20 1 32M1 7Q5 20 1 32M3 8Q9 20 2 30M1 33L2 38';
    // 稲穂の左に来る合わせ目は、芒を上に向けた標本では右に来る。
    return `<g id="hull" stroke-linecap="round" stroke-linejoin="round">
      <path d="${edge}" fill="#fff" stroke="#222" stroke-width="1.35"/>
      <path d="${veins}" fill="none" stroke="#666" stroke-width=".84"/>
      ${seam?'<path d="M-3 7C-7 17 -5 26 1 32" fill="none" stroke="white" stroke-width=".62"/>':''}
    </g>`;
  }
  function specimen(scale=1,key='D',options={}){
    const seam='CD'.includes(key);
    // 直径84〜96の採取印とそれ以下では、稜を二本にして陰と照りを省く。
    const tiny=seam && (options.tiny ?? (scale<=.27));
    const edge='BD'.includes(key)
      ?'M-6 -123C-58 -93 -94 -32 -73 49Q-57 105 -10 116L-6 126L6 127L12 115C55 95 77 59 77 4Q80 -88 -6 -123Z'
      :'M-6 -123Q-88 -63 -60 51Q-45 109 -10 116L-6 126L6 127L12 115Q58 89 62 4Q70 -82 -6 -123Z';
    const line=seam?' M-6 -122C48 -53 36 60 0 112':'M-6 -120Q13 -79 3 -10Q-16 81 0 112';
    const veins=seam?'M-6 -122C-58 -51 -42 69 0 112 M-6 -122C-17 -65 -11 79 0 112'+
      (tiny?'':' M-6 -122C74 -50 60 67 0 112'):
      Array.from({length:7},(_,i)=>`M-6 -122 C${-120+i*38} -14 ${-29+i*14} 99 0 112`).join('');
    const hatch=tiny?'':Array.from({length:19},(_,i)=>`M${-53+i*5} ${-106+i*10}l92 -48`).join('');
    return `<g transform="rotate(34) scale(${scale})" stroke-width="1.8">
      <path d="${edge}" stroke="${options.edge || '#252525'}" fill="${options.fill || 'white'}"/>
      <path d="M-6 -123L-8 -151M-7 114L0 109L12 115 M-10 115L12 120${line}" stroke="${options.ink || '#333'}" fill="none" stroke-width="${tiny?2.8:1.8}"/>
      <path d="${veins}" fill="none" stroke="${options.vein || '#777'}" stroke-width="${tiny?1.7:.85}"/>
      ${tiny?'':`<path d="${hatch}" clip-path="url(#sliver)" stroke-width=".9" stroke="#999"/>`}
      ${seam&&!tiny?'<path d="M-6 -122C54 -53 41 60 0 112" fill="none" stroke="white" stroke-width="2.2"/>':''}
    </g>`;
  }
  return {tip,specimen};
})();
