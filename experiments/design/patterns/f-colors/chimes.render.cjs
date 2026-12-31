const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','chimes'+name+'92.jpg');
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
  const view=v=>click('.instrument-name [data-view='+v+']');
  const act=k=>click('[data-act='+k+']');
  const check=async i=>{
    assert.equal(await p.$eval('.event44[aria-pressed=true]',el=>Number(el.dataset.event)),i);
    assert.ok((await read('.selection44')).includes(i?'28年目　第20週':'27年目　第43週'));
    assert.deepEqual(await p.$$eval('.event44 .stars44',els=>els.map(el=>el.getAttribute('aria-label'))),['星3つ','星3つ']);
  };
  const shot=async(key,state)=>{
    await ready();await check(1);
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.history44',2,'-panel-'],['.art44',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,332]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto('about:blank');await p.goto(url('chime.html')+'?light='+w+'#D-summer-seed-1');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const im=new Image();im.src='../f-album/assets/52-chime.svg';await im.decode()});
    await shot(name,'cover');
    await view('B');await shot(name,'slips');
    assert.ok(await p.$('.art44.B>svg:last-child path'));
    await click('[data-event="0"]');await view('D');await check(0);
    await click('[data-event="1"]');await view('B');await check(1);
    await act('wind');
    assert.match(await read('#message'),/保有数量 0[\s\S]*耐暑性[\s\S]*92.0/);
    await act('close');await act('compare');
    assert.deepEqual(await p.$$eval('dialog .stars44',els=>els.map(el=>el.getAttribute('aria-label'))),['星4つ','星3つ']);
    await act('close');
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await click('[data-event="0"]');await click('[data-light="8"]');await check(0);
  for(const k of 'ACDB'){await view(k);await check(0)}
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await click('[data-kind=harvest]');assert.match(await read('.selection44'),/27年目　第42週/);
  await click('[data-kind=seed]');await check(0);
  await click('[data-case=first]');assert.ok(await p.$('[data-kind=seed]:disabled'));
  await p.goto(url('../f-stars/index.html')+'#grid-summer');
  assert.equal((await p.$$('.art44')).length,4);
  assert.equal(await p.$('#sky92'),null);
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('chimes.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,996],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.art44.B');await check(1);
  assert.ok((await read('.macbar')).includes('22:20'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
