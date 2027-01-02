const puppeteer=require('puppeteer');
const assert=require('node:assert/strict');
const path=require('node:path');
const file=f=>require('node:url').pathToFileURL(path.resolve(__dirname,f)).href;
(async()=>{
 const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
 try {
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('requestfailed',r=>errors.push(r.url()));
 await p.setOfflineMode(true);
 p.setDefaultTimeout(4000);
 const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
 const snap=async (name,clip)=>p.screenshot({path:path.join(__dirname,'images/shops'+name+'99.jpg'),quality:94,clip});
 await p.setViewport({width:1280,height:1060});
 await p.goto(file('shop.html')+'#E');
 for(const [light,season] of [[8,"spring"],[21,"summer"],[33,"autumn"],[45,"winter"]]){
  await click('button[data-light="'+light+'"]');
  await p.waitForSelector('.shop99');
  const {x,y}=await (await p.$('.frame')).boundingBox();
  await snap('-'+season,{x,y,width:1200,height:800});
  await snap('-view-'+season,{x:x+440,y,width:760,height:668,scale:2});
  await snap('-panel-'+season,{x:x+24,y,width:928,height:784});
  assert.equal(await p.$eval('.before57 b',e=>e.innerText),'10 単位');
  assert.equal(await p.$eval('.pledge57 b',e=>e.innerText),'11 単位');
  await click('.ancestor');
  assert.match(await p.$eval('#facts',e=>e.innerText),/夕凪の始祖/);
  await click('#dismiss');
  await click('[data-welcome]');
  await p.waitForSelector('dialog[open]');
  await p.keyboard.press('Escape');
  await click('.ribbon57');
  assert.equal(await p.$eval('[data-bag][aria-pressed=true]',e=>e.dataset.bag),'0');
  await click('[data-bag="1"]');
  await click('[data-trip=visit]');
  await click('button[data-light="'+(light===45?8:45)+'"]');
  for(const panel of 'ABCD')await click('[data-view="'+panel+'"]');
  assert.match(await p.$eval('.ribbon57 b',e=>e.textContent),/01/);
  assert.match(await p.$eval('.slice57',e=>e.textContent),/02/);
  await click('[data-welcome]');
  assert.match(await p.$eval('#notice',e=>e.textContent),/12単位/);
  await click('#dismiss');
  await click('.ribbon57');
  assert.equal(await p.$eval('[data-bag][aria-pressed=true]',e=>e.dataset.bag),'1');
  await click('#reset');
 }
 await click('#mono');
 assert.equal(await p.$eval('.frame',e=>getComputedStyle(e).filter),'grayscale(1)');
 assert.deepEqual(errors,[]);
 await p.goto(file('shops.html'));
 await p.setViewport({width:1720,height:1500});
 for(const mode of ['','-view','-panel']){
  await click('[data-mode="'+mode+'"]');
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  const {x,y,width,height}=await (await p.$('#grid')).boundingBox();
  await snap(mode,{x,y,width,height});
 }
 await p.setViewport({width:390,height:840});
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
 assert.deepEqual(errors,[]);
 console.log('OK');
 }finally{await browser.close()}
})();
