const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const grass=process.argv.includes('--grass');
const growth=grass||process.argv.includes('--growth');
const output=name=>path.join(__dirname,'images','parents'+(grass?'-grass':growth?'-growth':'')+name+'83.jpg');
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
    await p.goto(url('pair.html')+(grass?'?growth=grass&':growth?'?growth=1&':'?')+'light=8#D-manual');
    const light=w=>click('[data-light="'+w+'"]');
    const pair=()=>p.$$eval('.ticket37 strong',nodes=>nodes.map(n=>n.textContent));
    const original=['忘れ香','夕凪'];
    for(const [key,w,hour] of [['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']]){
      await light(w);
      await ready();
      const bar=await read('.macbar');
      assert.ok(bar.includes(hour)&&bar.includes('第12週'),bar);
      assert.deepEqual(await pair(),original);
      const cards=await p.$$eval('.ticket37',a=>a.map(n=>n.textContent.replace(/\s/g,'')));
      assert.match(cards[0],/基幹親.*忘れ香.*第37世代.*5→4単位/);
      assert.match(cards[1],/提供親.*夕凪.*第12世代.*10→9単位/);
      assert.ok(await p.$('.art37 [data-do=side1][aria-pressed=true]'));
      assert.ok(await p.$('.moon83 image[href$="28-moon.svg"]'));
      assert.match(await read('.status'),/25\s*→\s*23/);
      const stage=growth&&w!==33?'.plant83[data-stage='+({8:'seedling',21:'green',45:grass?'dry':'stubble'})[w]+']':'.ear83';
      assert.equal((await p.$$(stage)).length,2);
      assert.equal((await p.$$('.ear83')).length,stage==='.ear83'?2:0);
      if(growth){
        const specimen=()=>p.$eval('.plate',s=>s.innerHTML);
        const fixed=await specimen();
        await click('#growth');
        assert.equal(await specimen(),fixed);
        assert.equal((await p.$$('.ear83')).length,2);
        await click('#growth');
        assert.equal(await specimen(),fixed);
        await ready();
      }
      const clip=await(await p.$('.notebook')).boundingBox();
      assert.equal(clip.width,1200);assert.equal(clip.height,800);
      await p.screenshot({clip,path:output('-'+key),quality:96});
      const scene=await(await p.$('.art37')).boundingBox();
      const score=await p.evaluate(()=>{
        const el=document.body,get=name=>el.style.getPropertyValue('--'+name);
        return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','accent:body','face:accent','nav:onNav','face:unit'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,colorRoles73.contrast(get(a),b.startsWith('#')?b:get(b))];
        }).sort((x,y)=>x[1]-y[1])[0];
      });
      console.log(key,score);
      assert.ok(score[1]>=4.5);
      await p.screenshot({clip:{...scene,height:228,scale:3},path:output('-view-'+key),quality:97});
    }
    const act=id=>click('[data-do='+id+']');
    await click('#blind');
    assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#blind');
    await act('side0');
    assert.equal(await read('.bookline strong'),'忘れ香');
    const ears=()=>p.$$eval('.moon83 :is(.ear83,.plant83)',a=>a.map(n=>n.innerHTML));
    const before=await ears();
    assert.equal(before.length,2);
    assert.notEqual(before[0],before[1]);
    await act('swap');
    assert.deepEqual(await ears(),before.reverse());
    await light(8);
    assert.deepEqual(await pair(),['夕凪','忘れ香']);
    assert.equal(await read('.bookline strong'),'夕凪');
    if(growth){
      await click('#growth');
      assert.equal((await p.$$('.ear83')).length,2);
      await click('#growth');
      assert.equal((await p.$$('.plant83')).length,2);
      assert.deepEqual(await pair(),['夕凪','忘れ香']);
    }
    await act('routes');
    await click('[data-cover=D]');
    await act('forecast');
    await p.keyboard.press('Escape');
    assert.deepEqual(await pair(),['夕凪','忘れ香']);
    await click('#reset');
    assert.deepEqual(await pair(),original);
    await p.goto(url('../f-parents/index.html')+'?covers#D-manual');
    assert.ok(!await p.$('.moon83'));
    assert.deepEqual(await pair(),original);
    if(grass){
      await p.goto(url('pair.html')+'?growth=dry&light=45#D-manual');
      await ready();
      assert.equal((await p.$$('.plant83[data-stage=dry]')).length,2);
      const scene=await(await p.$('.art37')).boundingBox();
      await p.screenshot({clip:{...scene,height:228,scale:3},path:output('-view-dry'),quality:97});
      await p.setViewport({width:1320,height:960});
      await p.goto(url('winter83.html'));
      await ready();
      assert.equal((await p.$$('figure img')).length,3);
      await p.screenshot({fullPage:true,path:output('-winter-comparison'),quality:95});
      const links=await p.$$eval('figure a',a=>a.map(n=>n.href));
      for(const [i,link] of links.entries()){
        await p.goto(link);
        await ready();
        assert.equal((await p.$$('.plant83[data-stage='+(i?'dry':'stubble')+']')).length,2);
        assert.equal(!!await p.$('#midnight83'),i===2);
        assert.deepEqual(await pair(),original);
        assert.match(await read('.macbar'),/22:20/);
      }
      await click('#blind');
      const frame=await(await p.$('.notebook')).boundingBox();
      await p.screenshot({clip:frame,path:output('-mono'),quality:95});
    }
    await p.setViewport({width:2520,height:930});
    await p.goto(url(grass?'parents-grass.html':growth?'parents-growth.html':'parents.html'));
    for(const mode of ['','-view']){
      if(mode)await click('nav button:last-child');
      await ready();
      const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
      assert.deepEqual(sizes,Array(4).fill(mode?[1692,684]:[1200,800]));
      await p.screenshot({fullPage:true,path:output(mode),quality:95});
    }
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.moon83');
    assert.match(await read('.macbar'),/22:20/);
    assert.equal(await p.$eval('#growth',el=>el.checked),growth);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
