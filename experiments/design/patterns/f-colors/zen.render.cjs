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
 const snap=async (name,clip)=>p.screenshot({path:path.join(__dirname,'images/zen'+name+'98.jpg'),quality:94,clip});
 await p.setViewport({width:1280,height:1060});
 await p.goto(file('../f-first/aze.html')+'#six-E');
 for(const [light,season] of [[8,"spring"],[21,"summer"],[33,"autumn"],[45,"winter"]]){
  await click('button[data-light="'+light+'"]');
  await p.waitForSelector('.six[data-light="'+light+'"] .valley');
  const {x,y}=await (await p.$('.frame')).boundingBox();
  await snap('-'+season,{x,y,width:1200,height:800});
  await snap('-view-'+season,{x:x+48,y:y+554,width:1104,height:150,scale:2});
  await click('#steam');
  assert.equal(await p.$eval('.mist',e=>getComputedStyle(e).display),'none');
  await click('#steam');
  const labels=await p.$$eval('.choice',els=>els.map(el=>el.querySelector('b').textContent));
  assert.deepEqual(labels,['月白','笹舟','山霞','風待','玉響','大地']);
  for(let i=0;i<6;i++){
   await click('[data-i="'+i+'"]');
   assert.equal(await p.$eval('.turn h3',e=>e.firstChild.textContent),labels[i]);
   if(!i)await snap('-panel-'+season,{x,y,width:1200,height:800});
   await click('[data-tab="3"]');
   await p.waitForSelector('.metrics table');
   await p.keyboard.press('Escape');
   await p.waitForSelector('.choice');
  }
 }
 await click('[data-i="3"]');
 await click('[data-tab="2"]');
 const before=await p.$eval('.spec',e=>e.textContent);
 await click('button[data-light="8"]');
 assert.equal(await p.$eval('.spec',e=>e.textContent),before);
 await click('[data-take]');
 await p.waitForSelector('.firstMark');
 assert.match(await p.$eval('.firstMark',e=>e.textContent),/風待/);
 await click('#mono');
 assert.equal(await p.$eval('.page',e=>getComputedStyle(e).filter),'grayscale(1)');
 await click('#reset');
 await click('.seed');
 await p.waitForSelector('.mist');
 assert.equal(await p.$eval('.six',e=>getComputedStyle(e).filter),'grayscale(1)');
 assert.deepEqual(errors,[]);
 await click('#mono');
 await click('[data-back]');
 await p.waitForSelector('.page.E');
 await click('.name');
 await p.type('dialog input','朝露');
 await click('[value=apply]');
 await click('.seed');
 await p.waitForSelector('[data-i="0"]');
 await click('[data-i="0"]');
 await click('[data-take]');
 await p.waitForSelector('.firstMark');
 assert.equal(await p.evaluate(()=>history.state.farm),'朝露');
 await p.goto(file('zen.html'));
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
