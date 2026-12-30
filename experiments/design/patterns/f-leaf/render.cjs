// node render.cjs  （書き出し時のみ Puppeteer と日本語フォントを使用）
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {prepare}=require('../f-colors/render.cjs');
const local=file=>path.join(__dirname,file);
const variants=['A','B','C','D','E'];
async function render(p){
  await p.setOfflineMode(true);
  await prepare(p,'first','B');
  const original=await p.$eval('.plate',svg=>svg.outerHTML);
  const clip=await p.$eval('.motif',el=>el.getBoundingClientRect().toJSON());
  assert.deepEqual([clip.x,clip.y,clip.width,clip.height],[0,48,364,668]);
  const stats={};
  for(const level of [0,1,2,3]){
    let control;
    for(const variant of variants){
      const {metrics,fixed,counts}=await p.evaluate(({level,variant,original})=>{
        const tmp=document.createElement('template');
        tmp.innerHTML=level?rankStudy.specimen(level).art:original;
        const svg=tmp.content.querySelector('.plate');
        document.querySelector('.plate').replaceWith(svg);
        const {outline,veins,shine,...metrics}=riceLeafGeometry(variant);
        const jade=svg.querySelector('.jade');
        const edge=jade?.firstElementChild || svg.querySelector(':scope > path[stroke="#333"]');
        const paths=jade ? [...jade.children] : [edge,edge.nextElementSibling];
        const coords=jade ? [outline,shine,veins] : [outline,veins];
        paths.forEach((path,i)=>{
          if(variant==='E' && path.getAttribute('d')!==coords[i]) throw Error('既存画面の葉がE案と異なる');
          path.setAttribute('d',coords[i]);
        });
        const other=svg.cloneNode(true);
        for(const path of paths){
          const index=[...svg.querySelectorAll('path')].indexOf(path);
          other.querySelectorAll('path')[index].removeAttribute('d');
        }
        const counts=['use','use[href^="#ripe"]','.jade'].map(q=>svg.querySelectorAll(q).length);
        return {metrics,counts,fixed:other.outerHTML};
      },{level,variant,original});
      assert.deepEqual(counts,[[84,0,0],[101,66,0],[105,89,0],[109,93,2]][level]);
      if(variant==='A')control=fixed;
      assert.ok(control===fixed,'長い葉以外に差が出た');
      if(!level)stats[variant]=metrics;
      else assert.deepEqual(metrics,stats[variant]);
      const photo=(name,crop)=>p.screenshot({type:'jpeg',quality:96,path:local('images/'+name+'.jpg'),clip:crop});
      if(!level) await photo('book-'+variant);
      await photo(level+'-'+variant,{x:clip.x,y:clip.y,width:clip.width,height:clip.height});
    }
  }
  assert.equal(new Set(variants.map(k=>stats[k].length)).size,1);
  assert.deepEqual(stats.A.tip,stats.C.tip);
  assert.deepEqual(stats.B.tip,stats.D.tip);
  assert.deepEqual(stats.E.tip,stats.B.tip);
  assert.ok(stats.B.maxWidth<stats.E.maxWidth && stats.E.maxWidth<stats.D.maxWidth);
  assert.equal(stats.A.maxWidth,stats.B.maxWidth);
  assert.equal(stats.C.maxWidth,stats.D.maxWidth);
  assert.ok(stats.B.tip[0]<stats.A.tip[0] && stats.C.maxWidth>stats.A.maxWidth);
  console.log(stats);
}
async function sheets(p,extraOnly=false){
  await p.setViewport({width:1568,height:940});
  await p.goto(pathToFileURL(local('index.html')).href);
  await p.evaluate(()=>document.body.classList.add('print'));
  const previous=['normal','grades','grades-B','grades-C','grades-D','all','blind'];
  for(const mode of [...(extraOnly?[]:previous),'width','grades-E']){
    await p.evaluate(m=>{history.replaceState(null,'','#'+(m==='grades'?'grades-A':m));route()},mode);
    await p.evaluate(async ()=>{
      await document.fonts.ready;
      await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()));
    });
    await (await p.$('main')).screenshot({path:local('images/'+mode+'.jpg'),quality:96});
  }
}
module.exports={render,sheets};
if(require.main===module)(async()=>{
 const browser=await require('puppeteer').launch({headless:'shell',args:['--disable-background-networking']});
 try{const p=await browser.newPage();await render(p);await sheets(p)}finally{await browser.close()}
})();
