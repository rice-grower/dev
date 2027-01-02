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
 const snap=async (name,clip)=>p.screenshot({path:path.join(__dirname,'images/aze'+name+'97.jpg'),quality:94,clip});
 await p.setViewport({width:1280,height:1060});
 await p.goto(file('../f-first/aze.html')+'#E');
 for(const [light,season] of [[8,"spring"],[21,"summer"],[33,"autumn"],[45,"winter"]]){
  await click('button[data-light="'+light+'"]');
  await p.waitForSelector('.page[data-light="'+light+'"] .view svg');
  const {x,y}=await (await p.$('.frame')).boundingBox();
  await snap('-'+season,{x,y,width:1200,height:800});
  await snap('-view-'+season,{x,y,width:624,height:800,scale:2});
  await snap('-panel-'+season,{x:x+624,y,width:576,height:800,scale:2});
 }
 assert.deepEqual(errors,[]);
 await click('.name');
 await p.type('dialog input','朝露');
 await click('[value=apply]');
 await click('[data-action=time]');
 await click('[value=apply]');
 await click('button[data-light="8"]');
 await click('.seed');
 await p.waitForSelector('[data-i="0"]');
 await click('[data-i="0"]');
 await click('[data-take]');
 await p.waitForSelector('.firstMark');
 await click('button[data-light="45"]');
 assert.deepEqual(await p.evaluate(()=>[history.state.farm,history.state.elapsed,history.state.stock.length]),['朝露',1,1]);
 await click('#mono');
 assert.equal(await p.$eval('.page',e=>getComputedStyle(e).filter),'grayscale(1)');
 await click('#reset');
 await p.waitForSelector('[data-action=seed]');
 assert.deepEqual(errors,[]);
 await p.goto(file('aze.html'));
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
