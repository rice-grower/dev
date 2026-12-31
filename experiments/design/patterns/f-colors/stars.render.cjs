const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const output=name=>path.join(__dirname,'images','stars'+name+'85.jpg');
(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{
    const p=await browser.newPage();
    await p.setOfflineMode(true);
    p.setDefaultTimeout(4500);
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
    await p.setViewport({width:1280,height:1040});
    await p.goto(url('star.html')+'?light=8&step=2#D');
    const light=w=>click('[data-light="'+w+'"]');
    const names=()=>p.$$eval('.scene39 [data-row] .brush39',nodes=>nodes.map(n=>n.textContent));
    const original=['稲光こまち','秋の雫','月の宴','朝霧'];
    const check=async()=>{
      assert.deepEqual(await names(),original);
      assert.equal(await read('.pin39'),'山霞由来　甘み＋①');
      assert.match(await read('.lineage-nav'),/第8世代.*月の宴/s);
      assert.match(await read('.lineage-detail'),/月の宴.*秋の雫.*未発現.*発現度.*0%.*伝達率.*92%/s);
      assert.ok(await p.$('.sky85 ~ [data-row="2"][aria-pressed=true] :is(circle[r="11"],circle[r="9.5"])'));
      assert.equal((await p.$$('.scene39 [data-row] :is(circle[r="11"],circle[r="9.5"])')).length,1);
    };
    for(const [key,w,hour] of [['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']]){
      await light(w);
      await ready();
      assert.match(await read('.hour85'),new RegExp(hour));
      await check();
      await p.evaluate(async()=>{const img=new Image();img.src='../f-album/assets/40-stars.svg';await img.decode()});
      const clip=await(await p.$('.window')).boundingBox();
      assert.equal(clip.width,1200);assert.equal(clip.height,800);
      await p.screenshot({clip,path:output('-'+key),quality:96});
      const scene=await(await p.$('.scene39')).boundingBox();
      if(w!==45){
        await click('#clear');await ready();
        assert.equal(await p.$('.faint85'),null);
        await p.screenshot({clip:{...scene,scale:3},path:output('-clear-'+key),quality:97});
        await click('#clear');await ready();
        assert.ok(await p.$('.faint85'));
        await check();
      }
      const score=await p.evaluate(()=>{
        const el=document.body,get=name=>el.style.getPropertyValue('--'+name);
        return ['body:plus','paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','accent:body','face:accent','nav:onNav','face:unit'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,colorRoles73.contrast(get(a),b.startsWith('#')?b:get(b))];
        }).sort((x,y)=>x[1]-y[1])[0];
      });
      console.log(key,score);
      assert.ok(score[1]>=4.5);
      await p.screenshot({clip:{...scene,height:432,scale:3},path:output('-view-'+key),quality:97});
    }
    await click('#blind');
    assert.equal(await p.$eval('#sheet',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#blind');
    await click('[data-move="1"]');
    assert.match(await read('.lineage-nav'),/朝霧/);
    assert.ok(await p.$('[data-move="1"]:disabled'));
    await click('.scene39 [data-row="2"]');
    await light(21);
    await check();
    await p.keyboard.press('ArrowUp');
    assert.match(await read('.lineage-nav'),/秋の雫/);
    await click('[data-move="1"]');
    for(const page of [1,2]){
      await click('[data-page="'+page+'"]');
      assert.ok(await p.$('.trace'));
      await click('[data-cover=D]');
      await check();
    }
    await click('[data-factors]');
    await click('#copies [data-copy="1"]');
    await light(45);
    assert.deepEqual(await names(),['稲光こまち','白露','夕凪','春の音']);
    await p.keyboard.press('Escape');
    assert.equal((await p.$$('.board39 .scene39')).length,4);
    await click('[data-tile=D] [data-open=D]');
    await p.goto(url('../f-lineage/index.html')+'?covers&step=2#D');
    assert.equal(await p.$('.sky85'),null);
    assert.deepEqual(await names(),original);
    assert.equal(await read('.pin39'),'山霞①　甘み＋');
    await p.setViewport({width:2520,height:930});
    await p.goto(url('stars.html'));
    for(const mode of ['','-view']){
      if(mode)await click('nav button:last-child');
      await ready();
      const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
      assert.deepEqual(sizes,Array(4).fill(mode?[1692,1296]:[1200,800]));
      await p.screenshot({fullPage:true,path:output(mode),quality:95});
    }
    await p.setViewport({width:1580,height:970});
    await p.goto(url('starlight.html'));await ready();
    assert.equal((await p.$$('figure img')).length,6);
    await p.screenshot({fullPage:true,path:output('-compare'),quality:95});
    await p.goto(url('stars.html'));
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.sky85');
    assert.match(await read('.hour85'),/22:20/);
    await check();
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
