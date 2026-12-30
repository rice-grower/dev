'use strict';
// 第73回。第66回の歴史的な見本には手を入れず、次の画面から用途名で受け取る。
const colorRoles73=(()=>{
  const skins=typeof colors66==='undefined'?require('./colors.js').colors66:colors66;
  // 紙面と計測面の明暗は独立。左の絵から操作の色を選ばない。
  const paperTone={
    light:{saved:'#ac3824',warning:'#774507',focus:'#145887',error:'#713c69'},
    dark: {saved:'#ff9176',warning:'#ffda87',focus:'#a9e1ff',error:'#f8bada'}
  };
  const panelTone={
    light:{peer:'#284e88',plus:'#016458',minus:'#824806',gold:'#805606'},
    dark: {peer:'#a6ceff',plus:'#7debd7',minus:'#ffd191',gold:'#ffe295'}
  };
  // 色相と名前は第7回の札に合わせる。計器に接する輪郭は面の明暗で切り替える。
  const theories=[
    ['pride','名族の矜持','葡萄','#e3c1ff','#523765'],
    ['pulse','血脈の躍動','緋','#ffb7b0','#602e32'],
    ['meeting','邂逅の導き','青磁','#a7eddb','#194c47'],
    ['pact','盟約の契り','琥珀','#ffdb91','#624417']
  ];
  function resolve(art='B',ui='B'){
    const c=skins[ui],a=skins[art];
    if(!Object.hasOwn(skins,art)||!Object.hasOwn(skins,ui))throw new RangeError('不明な外観');
    const light=ui==='A',indigo=light||ui==='D';
    const roles={
      paper:c.paper,card:c.card,text:c.text,sub:c.sub,rule:c.edge,
      current:c.nav,onCurrent:c.navInk,action:indigo?c.nav:c.cta,onAction:indigo?c.navInk:c.ctaInk,
      pencil:c.sub,disabled:c.sub,...paperTone[ui==='C'?'dark':'light'],
      face:c.face,body:c.body,reading:c.ink,unit:c.muted,grid:c.grid,
      origin:c.ink,measure:c.fresh,path:c.fresh,target:c.ink,
      ...panelTone[light?'light':'dark']
    };
    for(const [key,,,pale,deep] of theories){
      roles[key]=light?deep:pale;
      roles[key+'Fill']=light?pale:deep;
    }
    return {art:{paper:a.paper,text:a.text,sub:a.sub,sky:a.sky,hill:a.hill,field:a.field,
      sun:a.sun,leaf:a.leaf,grain:a.grain,stem:a.stem},roles};
  }
  function apply(el,art,ui){
    const values=resolve(art,ui);
    el.dataset.art=art;el.dataset.ui=ui;
    for(const [role,hex] of Object.entries(values.roles))el.style.setProperty('--rg-'+role,hex);
    return values;
  }
  // 読める必要のある面と前景を列挙。細線のつぶれや紙目は別途目で見る。
  const checks=[
    ...['paper','card'].flatMap(bg=>['text','sub','disabled','warning','error'].map(fg=>[bg,fg,4.5])),
    ...['paper','card'].flatMap(bg=>['pencil','saved','focus','action','current'].map(fg=>[bg,fg,3])),
    ['current','onCurrent',4.5],['action','onAction',4.5],
    ...['face','body'].flatMap(bg=>['reading','unit','measure','origin','peer','plus','minus','gold','target','path'].map(fg=>[bg,fg,4.5])),
    ...theories.flatMap(([key])=>[[key+'Fill',key,4.5],['face',key,3],['body',key,3]])
  ];
  function contrast(a,b){
    const lum=c=>.05+c.slice(1).match(/../g).map(h=>parseInt(h,16)/255)
      .map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
      .reduce((y,n,i)=>y+n*[.2126,.7152,.0722][i],0);
    const ratio=lum(a)/lum(b);
    return Math.max(ratio,1/ratio);
  }
  return {resolve,apply,checks,contrast,theories};
})();
if(typeof module!=='undefined')module.exports=colorRoles73;
