const pp=require('puppeteer'),assert=require('node:assert/strict');
(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']});
 try{
  const p=await browser.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.goto(require('node:url').pathToFileURL(__dirname+'/index.html').href);
  await p.evaluate(()=>window.ready);
  assert.deepEqual(await p.evaluate(()=>[playing,time]),[false,55]);
  for(const width of [390,1440]){
   await p.setViewport({width,height:880});
   assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
   for(const s of [8,27,46,55,65]){
    await p.click('[data-at="'+s+'"]');
    assert.deepEqual(await p.evaluate(()=>[playing,time]),[false,s]);
   }
  }
  await p.evaluate(()=>{document.activeElement.blur();jump(0)});
  await p.keyboard.press('ArrowLeft');
  assert.match(await p.$eval('#clock',e=>e.textContent),/48週.*03:20/);
  await p.keyboard.press('ArrowRight');
  assert.match(await p.$eval('#clock',e=>e.textContent),/1週.*05:00/);
  await p.select('#rate','4');
  await p.evaluate(()=>{jump(71.8);toggle(true)});
  await p.waitForFunction(()=>time<10);
  await p.evaluate(()=>toggle(false));
  assert.deepEqual(errors,[]);console.log('reduced motion, widths, 5 scenes, winter to spring, speed OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
