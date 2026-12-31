// 第81回。実際の種籾帳で光を替え、同じ一袋の両面を撮る。
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const book=url('../f-ledger/index.html')+'?covers';
const output=name=>path.join(__dirname,'images','ledger'+name+'81.jpg');
(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{
    const p=await browser.newPage();
    await p.setOfflineMode(true);
    p.setDefaultTimeout(5000);
    await p.setViewport({width:1280,height:1050});
    const errors=[];
    p.on('pageerror',err=>{console.error(err);errors.push(err.message)});
    p.on('requestfailed',r=>errors.push(r.url()));
    const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
    const ready=()=>p.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all(Array.from(document.images,i=>i.decode()));
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    });
    const read=s=>p.$eval(s,el=>el.innerText??el.textContent);
    await p.goto(book+'&light=8');
    const light=w=>click('button[data-light="'+w+'"]');
    let stock;
    for(const [w,key] of [[8,'spring'],[21,'summer'],[33,'autumn'],[45,'winter']]){
      await light(w);
      await ready();
      assert.equal(await p.$$eval('.sill canvas',a=>a.length),1);
      const text=await read('.drawers');
      stock??=text;
      assert.equal(text,stock);
      assert.match(await read('.hero-bag'),/初霜/);
      const ratios=await p.evaluate(()=>{
        const get=k=>document.querySelector('#board').style.getPropertyValue('--b-'+k);
        return ['paper:text','paper:sub','body:ink','body:muted','face:ink','body:fresh','tag:tagInk','chosen:tagInk','sheet:warning','sheet:saved','cta:ctaInk'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,+colorRoles73.contrast(get(a),get(b)).toFixed(2)];
        });
      });
      console.log(key,ratios.sort((a,b)=>a[1]-b[1]).slice(0,3));
      for(const [pair,ratio] of ratios)assert.ok(ratio>=4.5,key+' '+pair);
      for(const page of ['','-rice']){
        if(page)await click('[data-grain-mode=rice]');
        await ready();
        const clip=await(await p.$('.notebook')).boundingBox();
        assert.equal(clip.width,1200);assert.equal(clip.height,800);
        await p.screenshot({clip,path:output(page+'-'+key),quality:95});
        if(page)await click('[data-grain-mode=seeds]');
      }
    }
    await click('.print70');
    await p.waitForSelector('#loupe70[open]');
    await p.keyboard.press('Escape');
    await p.waitForSelector('#loupe70',{hidden:true});
    await click('#mono');
    assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#mono');
    await click('[data-mark]');
    for(const cover of ['A','B','C','D']){
      await click('[data-cover='+cover+']');
      assert.match(await read('.reading'),/初霜/);
      assert.equal(await p.$eval('[data-mark]',b=>b.getAttribute('aria-pressed')),'false');
    }
    await click('[data-pick=rain]');
    await light(21);
    assert.match(await read('.hero-bag'),/小雨/);
    await click('[data-format=C]');
    await light(45);
    assert.match(await read('.reading'),/小雨/);
    await click('[data-format=A]');
    assert.match(await read('.reading'),/小雨/);
    await click('[data-cover=D]');
    assert.equal(await read('.sill text'),'星霜の夜。');
    await click('#reset');
    assert.match(await read('.hero-bag'),/初霜/);
    await p.goto(book);
    assert.equal(await p.$('.clock81'),null);
    assert.match(await read('.sill'),/春の種支度/);
    await p.setViewport({width:2520,height:1000});
    await p.goto(url('ledger.html'));
    for(const mode of ['','-rice']){
      if(mode)await click('nav button:last-child');
      await ready();
      assert.equal(await p.$$eval('figure img',a=>a.filter(i=>i.naturalWidth===1200).length),4);
      await p.screenshot({fullPage:true,path:output(mode),quality:94});
    }
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.rice70 .circle');
    assert.match(await read('.clock81'),/星霜の夜/);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
