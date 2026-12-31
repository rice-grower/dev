const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const output=name=>path.join(__dirname,'images','station'+name+'82.jpg');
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
    await p.goto(url('platform.html'));
    for(const [key,w,hour,to] of [['spring',8,'07:30','+5週'],['summer',21,'13:00','+48週'],['autumn',33,'16:45','今週'],['winter',45,'22:20','+16週']]){
      await click('[data-start='+key+']');
      await ready();
      const bar=await read('.macbar');
      assert.ok(bar.includes(hour)&&bar.includes('第'+w+'週'),bar);
      assert.equal(await read('.preview28 strong'),to);
      assert.ok(await p.$('.rail82 image[href$="16-bench.svg"]'));
      const clip=await(await p.$('.notebook')).boundingBox();
      assert.equal(clip.width,1200);assert.equal(clip.height,800);
      await p.screenshot({clip,path:output('-'+key),quality:96});
      const scene=await(await p.$('.cover40>svg')).boundingBox();
      const score=await p.evaluate(()=>{
        const el=document.querySelector('#board'),get=name=>el.style.getPropertyValue('--'+name);
        return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','active:body','ticket:#243e41','ticket:#91351f'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,colorRoles73.contrast(get(a),b.startsWith('#')?b:get(b))];
        }).sort((x,y)=>x[1]-y[1])[0];
      });
      console.log(key,score);
      assert.ok(score[1]>=4.5);
      await p.screenshot({clip:{...scene,height:150,scale:3},path:output('-view-'+key),quality:97});
    }
    const act=id=>click('[data-do='+id+']');
    const instant=()=>click('[data-speed="1"]');
    await click('#blind');
    assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#blind');
    await click('[data-sheet=route]');
    await click('[data-cover=C]');
    assert.equal(await read('.preview28 strong'),'+16週');
    await instant();
    await act('go');
    assert.match(await read('#detail'),/今週作付/);
    assert.match(await read('.macbar'),/2年目.*第13週/);
    await act('close');
    await click('[data-start=summer]');
    assert.match(await read('.cover40>svg'),/最初の節目まで 12週/);
    await instant();
    await act('go');
    assert.match(await read('#detail'),/収穫できます/);
    assert.match(await read('.macbar'),/第33週/);
    await act('harvest');
    await act('collect');
    assert.match(await read('.resume28'),/あと36週/);
    assert.ok(await p.$('.rail82'));
    await click('[data-start=autumn]');
    await act('go');
    assert.match(await read('#detail'),/収穫できます/);
    await act('wait');
    assert.match(await read('.macbar'),/第33週/);
    assert.equal(await p.evaluate(()=>document.activeElement.dataset.cover),'C');
    await click('[data-start=spring]');
    await act('go');
    await p.waitForSelector('dialog[open]');
    assert.match(await read('.macbar'),/2年目.*第13週/);
    await p.goto(url('../f-time/index.html')+'?covers');
    assert.ok(!await p.$('.rail82'));
    assert.match(await read('.macbar'),/1年目.*第13週/);
    await p.setViewport({width:2520,height:930});
    await p.goto(url('station.html'));
    for(const mode of ['','-view']){
      if(mode)await click('nav button:last-child');
      await ready();
      const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
      assert.deepEqual(sizes,Array(4).fill(mode?[1692,450]:[1200,800]));
      await p.screenshot({fullPage:true,path:output(mode),quality:95});
    }
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.rail82');
    assert.match(await read('.macbar'),/22:20/);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
