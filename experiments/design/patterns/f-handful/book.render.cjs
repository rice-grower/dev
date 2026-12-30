// node book.render.cjs で比較版を再出力。第69回と同じ環境で行う。
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {grades}=require('./handful.js');
async function sheets(page){
  const local=f=>path.join(__dirname,f);
  const open=f=>page.goto(pathToFileURL(local(f)).href+'?covers');
  await page.setOfflineMode(true);
  await page.setViewport({width:1280,height:960,deviceScaleFactor:1.5});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const ready=()=>page.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all(Array.from(document.images).filter(i=>i.src).map(i=>i.decode()));
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  });
  const click=async s=>{await page.click(s);await ready()};
  async function save(name,selector='.notebook'){
    await page.mouse.move(4,4);await ready();
    const el=await page.$(selector);
    await el.screenshot({path:local('images/'+name+'.jpg'),quality:96});
  }
  await open('book.html');await ready();
  const state=()=>page.$$eval('.bookline,.reading,.due,.study b,.ledgerTitle .total',nodes=>nodes.map(el=>el.textContent.trim()));
  const original=await state();
  assert.match(original[0],/小雨/);
  const pages=[];
  for(const [i,name] of grades.entries()){
    await click('[data-level="'+i+'"]');
    assert.deepEqual(await state(),original);
    assert.equal(await page.$eval('.rank70',e=>e.textContent),name);
    assert.equal(await page.$eval('.print70 img',e=>e.src),pathToFileURL(local('images/'+i+'.jpg')).href);
    await save('book70-'+i);
    pages.push(await (await page.$('.motif')).screenshot({encoding:'base64'}));
  }
  await click('.print70');
  assert.equal(await page.$eval('#loupe70 img',e=>e.naturalWidth),2000);
  await page.keyboard.press('Escape');
  for(const k of ['A','C']){
    await click('[data-format='+k+']');
    assert.equal(await page.$eval('.rank70',e=>e.textContent),'稲華');
    await save(k==='A'?'list70':'expiry70');
  }
  await click('[data-detail]');await page.waitForSelector('dialog[open] #detailBody');
  await page.keyboard.press('Escape');
  for(const k of ['A','B','C','D']){
    await click('[data-cover='+k+']');
    assert.equal(await page.$eval('.rank70',e=>e.textContent),'稲華');
  }
  await click('[data-level="-1"]');assert.equal(await page.$('.print70'),null);
  await save('before70');
  await click('[data-level="0"]');
  await click('[data-mark]');await click('[data-pick="sky"]');
  assert.equal(await page.$('.print70'),null);
  await click('[data-index="月白"]');await click('#restore');
  assert.equal(await page.$eval('[data-mark]',e=>e.getAttribute('aria-pressed')),'true');
  assert.deepEqual(await state(),original);
  await page.setViewport({width:1520,height:716,deviceScaleFactor:1.5});
  await page.evaluate(pages=>{
    const strip=document.createElement('div');
    strip.id='comparison70';
    strip.style='display:flex;gap:12px;padding:12px;background:#123b40;width:max-content';
    for(const data of pages){
      const img=new Image();img.width=364;img.height=668;img.src='data:image/png;base64,'+data;strip.append(img);
    }
    document.body.prepend(strip);
  },pages);
  await save('pages70','#comparison70');
  assert.deepEqual(errors,[]);
}
module.exports={sheets};
if(require.main===module)(async()=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{await sheets(await browser.newPage())}finally{await browser.close()}
})();
