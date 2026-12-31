const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','ink'+name+'87.jpg');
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
  const act=k=>click('[data-do='+k+']');
  const light=w=>click('[data-light="'+w+'"]');
  const check=async()=>{
    assert.match(await read('.instrument-name'),/0012-09/);
    assert.match(await read('.top31'),/月白.*第9世代.*在庫 0 単位.*87年目.*第33週/s);
    assert.match(await read('.sheet31'),/★★☆☆☆/);
  };
  const shot=async(key,state)=>{
    await ready();await check();
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.name31',2,'-panel-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:[612,668]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto(url('village.html')+'?light='+w+'#D-late');
    await click('[data-act=detail]');
    const link=await p.$eval('dialog a',a=>a.href);
    assert.equal(link,url('inscription.html')+'?light='+w+'#D-late');
    await p.goto(link);
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const i=new Image();i.src='../f-finish/assets/04-autumn.svg';await i.decode()});
    assert.equal(await p.$eval('#name-D',e=>e.value),'');
    assert.equal(await p.$eval('[data-do=save]',e=>e.disabled),true);
    assert.match(await read('.now31'),/月白・第12年産/);
    assert.equal(await read('.preview'),'');
    await shot(name,'before');
    await click('#example');
    await p.keyboard.press('Enter');
    assert.equal(await read('.preview'),'礎');
    assert.match(await read('.now31'),/月白・第12年産/);
    await act('save');
    assert.equal(await read('.post31 p'),'12年目、収穫。\n87年目、命名。');
    assert.equal(await read('.now31 b'),'礎');
    await shot(name,'after');
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:unit','body:accent','body:memory','nav:onNav','slip:#fff5da','slip-paper:#242530','slip-paper:#675e53'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),y.startsWith('#')?y:get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
    await act('past');assert.match(await read('dialog'),/月白・第12年産.*礎/s);
    await p.keyboard.press('Escape');
    await act('left');assert.match(await read('dialog'),/礎/);
    await p.keyboard.press('Escape');
    await act('right');assert.match(await read('dialog'),/礎/);
    await p.keyboard.press('Escape');
  }
  await act('edit');
  await p.keyboard.sendCharacter('礎の月');
  await light(8);assert.equal(await read('.preview'),'礎の月');
  await act('save');assert.equal(await p.$('.ink31'),null);
  await act('history');assert.match(await read('dialog'),/1筆目.*礎.*2筆目.*礎の月/s);
  await p.keyboard.press('Escape');await click('#reset');await click('#example');
  await p.keyboard.press('Escape');assert.equal(await p.$('.post31 span'),null);
  await act('edit');assert.equal(await p.$eval('#name-D',e=>e.value),'');
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await click('#example');await act('save');
  assert.equal(await p.$eval('.ink31 p',el=>getComputedStyle(el).animationName),'none');
  await p.goto(url('../f-naming/index.html')+'#D-late');
  assert.equal(await p.$eval('#name-D',e=>e.value),'礎');
  await p.goto(url('../f-archive/index.html')+'#D-late');await click('[data-act=detail]');
  assert.equal(await p.$eval('dialog a',a=>a.href),url('../f-naming/index.html')+'#D-late');
  await p.setViewport({width:2520,height:1040});
  await p.goto(url('inscriptions.html'));
  for(const mode of ['-panel','']){
    if(!mode)await click('nav button:last-child');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill(mode?[1224,1336]:[1200,800]));
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await click('.winter figcaption a');await p.waitForSelector('#name-D');await check();
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
