const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','cases'+name+'96.jpg');
(async()=>{
 const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
 try{
  const p=await browser.newPage();
  await p.setOfflineMode(true);
  p.setDefaultTimeout(4500);
  const errors=[];
  p.on('pageerror',err=>{console.error(err);errors.push(err.message)});
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.setViewport({width:1280,height:1040});
  const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
  const ready=()=>p.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all([...document.images].map(i=>i.decode()));
    await Promise.all(document.getAnimations().map(a=>a.finished));
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  });
  const read=s=>p.$eval(s,el=>el.innerText??el.textContent);
  const act=k=>click('[data-act='+k+']');
  const check=async k=>{
    assert.ok(await p.$('[data-format="'+k+'"] .craft96'));
    assert.match(await read('.side49:nth-of-type(3)'),/夕凪/);
    assert.ok(await p.$eval('.plate>path[stroke="#333"]',el=>getComputedStyle(el).fill.includes('leaf88')));
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  await p.goto(url('case.html')+'?light=8#B-cover');
  await p.evaluate(async()=>{const im=new Image();im.src='../f-album/assets/58-clasp.svg';await im.decode()});
  for(const [name,w,time] of weeks){
    await click('[data-light="'+w+'"]');
    assert.ok((await read('.macbar')).includes(time));
    for(const k of ['B','C','D']){
      await click('nav [data-view='+k+']');await ready();await check(k);
      for(const [selector,scale,tag] of [['.notebook',1,'-'],['.case49',2,'-panel-'],['.art49',3,'-view-']]){
        const clip=await(await p.$(selector)).boundingBox();
        assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,336]);
        await p.screenshot({clip:{...clip,scale},path:file(tag+name+'-'+k),quality:96});
      }
      await act('read');await act('old');assert.match(await read('.caution49'),/夕凪/);
      assert.ok(await p.$('[data-act=cancel]:focus'));
      await p.keyboard.press('Escape');assert.ok(await p.$('[data-act=old]:focus'));
      await act('cover');await check(k);
    }
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await act('save');await act('drive');await act('cover');
  await click('nav [data-view=random]');
  const chosen=await p.$eval('[data-format]',el=>el.dataset.format);
  await click('[data-light="8"]');await check(chosen);
  await act('read');await act('old');await act('restore');
  await act('cover');await click('nav [data-view=B]');
  assert.match(await read('.side49:nth-of-type(3)'),/空き枠/);
  assert.match(await read('.craft96'),/空き枠/);
  await act('read');await act('recent');await act('restore');await act('cover');await check('B');
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.goto(url('../f-case/index.html')+'#grid-cover');
  assert.equal((await p.$$('.art49')).length,4);assert.equal(await p.$('.craft96'),null);
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('cases.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(12).fill([[1692,1008],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.craft96');await check('D');
  assert.ok((await read('.macbar')).includes('22:20'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
