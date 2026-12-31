const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','paths'+name+'94.jpg');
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
  const check=async pos=>{
    assert.equal(await p.$eval('.stop46[aria-current=page]',el=>+el.dataset.page),pos);
    assert.equal(await p.$eval('.pin.here .hit',el=>+el.dataset.pin),pos);
    assert.match(await read('.macbar'),/1年目　第33週/);
    assert.match(await read('.plan46'),/あと28週/);
  };
  const shot=async(key,state)=>{
    await ready();await check(state==='parent'?2:0);
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.return46',2,'-panel-'],['.art46',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,296]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto('about:blank');await p.goto(url('path.html')+'?light='+w+'#A-parent');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const im=new Image();im.src='../f-first/art/map.png';await im.decode()});
    assert.match(await read('.read46'),/導入時　香り　65.0/);
    await shot(name,'parent');
    await click('.corner46');
    assert.match(await read('.read46'),/香り　62.0　／　品種標準　65.0/);
    await shot(name,'home');
    assert.ok(await p.$eval('.index-info',el=>getComputedStyle(el).color===getComputedStyle(document.querySelector('.hour86')).color));
    assert.ok(await p.$eval('.plate>path[stroke="#333"]',el=>getComputedStyle(el).fill.includes('leaf88')));
    await click('.actions46 [data-act=visit]');await act('parent');await check(2);
    await act('back');await check(1);
    await click('[data-pin="2"]');await act('compare');await check(0);
    assert.match(await read('.read46'),/親の導入時/);
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await click('[data-trait="0"]');await click('[data-page="2"]');await click('[data-light="8"]');await check(2);
  await click('.plan46 [data-act=save]');await act('shut');await act('resume');await check(2);
  await click('.actions46 [data-act=home]');await check(0);assert.match(await read('.read46'),/甘み/);
  await act('collect');await act('take');assert.equal(await p.$('[data-act=collect]'),null);
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.goto(url('../f-wayhome/index.html')+'#grid-parent');
  assert.equal((await p.$$('.art46')).length,4);
  assert.equal(await p.$('.plot94'),null);
  await p.goto(url('../f-home/index.html'));
  assert.ok(await p.$('.art46.C'));
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('paths.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,888],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.plot94');await check(0);
  assert.ok((await read('.macbar')).includes('22:20'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
