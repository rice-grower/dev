// node render.cjs （Puppeteer と日本語フォントのある環境で再出力）
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const local=name=>path.join(__dirname,name);
function checkSamples(){
  const {sample}=require('./handful.js');
  let previous;
  for(const [i,n] of [30,33,36,38].entries()){
    const grains=sample(i);
    assert.equal(grains.length,40);
    assert.equal(grains.filter(g=>!g.off).length,n);
    if(previous){
      const fixed=({x,y,angle,id,seed})=>[x,y,angle,id,seed];
      assert.deepEqual(grains.map(fixed),previous.map(fixed));
      const changed=grains.filter((g,j)=>g.length!==previous[j].length||g.width!==previous[j].width);
      assert.equal(changed.length,[0,3,3,2][i]);
      assert.ok(changed.every(g=>!g.off&&previous[g.id].off));
    }
    previous=grains;
  }
}
async function render(page) {
  checkSamples();
  await page.setOfflineMode(true);
  await page.goto('about:blank');
  for(const file of ['handful.js','art.js'])await page.addScriptTag({path:local(file)});
  fs.mkdirSync(local('images'),{recursive:true});
  for(let i=0;i<4;i++){
    const b64=await page.evaluate(i=>drawHandful(i).toDataURL('image/jpeg',.97).split(',')[1],i);
    fs.writeFileSync(local('images/'+i+'.jpg'),Buffer.from(b64,'base64'));
  }
}
async function sheets(page){
  await page.setOfflineMode(true);
  await page.setViewport({width:1504,height:900,deviceScaleFactor:1.5});
  await page.goto(pathToFileURL(local('index.html')).href);
  await page.evaluate(async()=>{
    document.body.classList.add('print');
    await document.fonts.ready;
    await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()));
  });
  for(const view of ['four','marks']){
    if(view==='marks')await page.evaluate(()=>document.querySelector('#marks').click());
    const sizes=await page.$$eval('.card .plate',els=>els.map(el=>el.querySelectorAll('ellipse').length));
    assert.deepEqual(sizes,view==='marks'?[10,7,4,2]:[0,0,0,0]);
    await (await page.$('main')).screenshot({path:local('images/'+view+'.jpg'),quality:96});
  }
}
module.exports={render,sheets,checkSamples};
if(require.main===module)(async()=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--disable-background-networking','--mute-audio']});
  try{const p=await browser.newPage();await render(p);await sheets(p)}finally{await browser.close()}
})();
