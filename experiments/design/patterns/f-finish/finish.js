'use strict';
(() => {
  // 比較側から版だけを切り替える。選んだ米や書きかけの名を失わない。
  const modes = ['before','layout','final'];
  function change(mode){
    if(modes.includes(mode)) document.body.dataset.pass = mode;
  }
  change(new URLSearchParams(location.search).get('pass') || 'final');
  window.addEventListener('message',e=>{
    if(e.source === parent) change(e.data?.finish);
  });
})();
