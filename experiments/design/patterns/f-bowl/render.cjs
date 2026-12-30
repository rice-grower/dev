// NODE_PATH に Puppeteer を置き、node render.cjs で再出力。
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--disable-background-networking']});
  try {
    const p=await browser.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.setOfflineMode(true);
    await p.setViewport({width:1512,height:800,deviceScaleFactor:2});
    await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
    const check=async()=>{
      assert.equal(await p.$$eval('.cell',els=>els.length),12);
      const grains=await p.$$eval('#stock > g[id^=dish]',dishes=>dishes.map(d=>Array.from(d.querySelectorAll('g[transform*="rotate"]'),g=>g.getAttribute('transform')).filter(t=>t.startsWith('translate'))));
      assert.equal(grains.length,4);
      for(const g of grains){assert.equal(g.length,206);assert.deepEqual(g,grains[0])}
    };
    await check();
    const shot=async name=>p.screenshot({path:path.join(__dirname,'images',name+'.png'),fullPage:true});
    await shot('sheet');
    await p.click('#steam');
    await check();
    await shot('still');
    await p.click('#steam');
    await p.click('#blind');
    const names=()=>p.$$eval('.key b',xs=>xs.map(x=>x.textContent).join(''));
    assert.equal(await names(),'1234');
    await p.click('#blind');
    assert.notEqual(await names(),'ABCD');
    await p.click('#blind');
    assert.equal(await names(),'ABCD');
    await p.click('.cell');
    await p.keyboard.press('ArrowLeft');
    await p.keyboard.press('ArrowUp');
    assert.equal(await p.$eval('#detail svg',el=>el.getAttribute('viewBox')),'0 3 564 372');
    assert.equal(await p.$eval('#caption',el=>el.textContent[0]),'D');
    await p.keyboard.press('Escape');
    for(const width of [320,390,760,768,1024,1440]){
      await p.setViewport({width,height:840});
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+'px');
    }
    assert.deepEqual(errors,[]);
    console.log('12 plates / 206 grains / steam / blind / dialog / 6 widths OK');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
