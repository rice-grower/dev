const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','wishes'+name+'90.jpg');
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
  const light=w=>click('[data-light="'+w+'"]');
  const check=async n=>{
    assert.equal(await read('.motif h2'),'月白 × 山霞');
    assert.equal(await p.$eval('.plate42 svg',e=>e.getAttribute('aria-label').split('—').length-1),6-n);
    assert.equal(await p.$eval('[data-set][aria-pressed=true]',b=>b.dataset.set),n?'scent':'empty');
    assert.equal((await p.$$('.wish90')).length,n);
    assert.equal((await p.$$('.ray90')).length,n);
    assert.equal(await p.$eval('.editor input',el=>el.value),n?'95.0':'');
    assert.equal(await p.$eval('.plate42 [data-axis="2"] .parent90',e=>e.getAttribute('cy')),'131.75');
    if(n)assert.equal(await p.$eval('.wish90',e=>e.getAttribute('transform')),'translate(235 64.25)');
  };
  const shot=async(key,state)=>{
    await ready();await check(state==='after'?1:0);
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.goal',2,'-panel-'],['.plate42',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,352]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){


    await p.goto('about:blank');await p.goto(url('wish.html')+'?light='+w+'#D-empty');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{for(const src of ['../f-album/assets/48-reflection.svg','../f-title/art/D.jpg']){
      const img=new Image();img.src=src;await img.decode();
    }});
    assert.deepEqual(await(await p.$('.plate42')).boundingBox(),await(await p.$('.view90')).boundingBox());
    await shot(name,'before');
    const back=await p.$eval('.view90',e=>e.outerHTML);
    await click('.editor input');await p.keyboard.type('95.0');await p.keyboard.press('Enter');
    assert.equal(await p.$eval('.view90',e=>e.outerHTML),back);
    await shot(name,'after');
    await act('remove');await check(0);
    await click('[data-set=scent]');await check(1);
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await light(8);await check(1);
  for(const v of 'ABCD')await click('[data-format='+v+']');
  await check(1);
  await act('read');assert.match(await read('.diff'),/91.5.*95.0/);
  await act('edit');await check(1);
  await click('[data-step="1"]');assert.equal(await p.$eval('.editor input',i=>i.value),'95.1');
  await click('[data-set=near]');assert.equal(await p.$eval('.wish90',e=>e.getAttribute('transform')),'translate(235 131.75)');
  await click('#blind');await light(45);
  assert.equal(await p.$eval('.plate42 [data-axis="2"] .parent90',e=>e.getAttribute('r')),'11');
  assert.equal(await p.$eval('.plate42 [data-axis="2"] rect[stroke]',e=>e.getAttribute('width')),'27');
  await click('#blind');
  await click('[data-set=pair]');assert.equal((await p.$$('.ray90')).length,2);
  await click('[data-set=empty]');
  const {x,y}=await(await p.$('.plate42')).boundingBox();
  await p.mouse.move(x+235,y+53);await p.mouse.down();await p.mouse.move(x+235,y+278);await p.mouse.up();
  assert.equal(await p.$eval('.editor input',i=>i.value),'0.0');
  assert.equal((await p.$$('.ray90')).length,1);
  await act('remove');await check(0);
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  for(const base of ['f-goal','f-moon']){
    await p.goto(url('../'+base+'/index.html')+'#D-scent');
    assert.equal(await p.$('.view90'),null);
    assert.equal(await p.$eval('.editor input',i=>i.value),'95.0');
  }
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('wishes.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,1056],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figcaption a');await p.waitForSelector('.view90');await check(0);
  await p.goto('about:blank');await p.goto(url('wish.html')+'?light=45#D-scent');await check(1);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
