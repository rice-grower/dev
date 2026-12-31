const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','letters'+name+'95.jpg');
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
  const check=async kind=>{
    assert.match(await read('.macbar'),/1年目　第33週/);
    assert.ok(await p.$('.delivery .'+kind));
    assert.ok(await p.$('.box95'));
    assert.ok(await p.$eval('.plate>path[stroke="#333"]',el=>getComputedStyle(el).fill.includes('leaf88')));
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  let picture;
  for(const [name,w,time] of weeks){
    await p.goto('about:blank');await p.goto(url('mail.html')+'?light='+w+'#D-cover');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const im=new Image();im.src='../f-album/assets/57-post.svg';await im.decode()});
    for(const [k,kind] of [['D','envelope'],['P','postcard']]){
      await click('nav [data-view='+k+']');
      assert.equal(await p.$('.delivery'),null);
      assert.equal(await p.$('aside [data-act=read0]'),null);
      await click('.post48');await ready();await check(kind);
      assert.ok(await p.$('.delivery:focus'));
      if(k==='P'){
        const image=await p.$eval('.postcard svg',el=>el.outerHTML);
        picture??=image;assert.equal(image,picture);
      }
      for(const [selector,scale,tag] of [['.notebook',1,'-'],['.letter48',2,'-panel-'],['.art48',3,'-view-']]){
        const clip=await(await p.$(selector)).boundingBox();
        assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,336]);
        await p.screenshot({clip:{...clip,scale},path:file(tag+name+'-'+(k==='D'?'envelope':'card')),quality:96});
      }
      await click('.delivery');assert.match(await read('.paper h3'),/田んぼのあなたへ/);
      await act('read1');await act('read2');await act('record');assert.match(await read('.paper h3'),/更新履歴/);
    }
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await act('cover');await click('.post48');await click('[data-light="8"]');await check('postcard');
  await click('.post48');assert.equal(await p.$('.delivery'),null);
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.keyboard.press('Enter');await check('postcard');
  assert.equal(await p.evaluate(()=>document.getAnimations().length),0);
  await p.keyboard.press('Enter');assert.match(await read('.paper h3'),/田んぼのあなたへ/);
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.goto(url('../f-letter/index.html')+'#pair-cover');
  assert.equal((await p.$$('.art48')).length,2);assert.equal(await p.$('.box95'),null);
  await click('.post48');await ready();assert.ok(await p.$('.delivery .envelope'));
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('letters.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,1008],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.post95');await check('postcard');
  assert.ok((await read('.macbar')).includes('22:20'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
