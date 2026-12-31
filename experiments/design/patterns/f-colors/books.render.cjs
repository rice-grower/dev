const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','books'+name+'91.jpg');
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
  const act=k=>click('[data-do='+k+']');
  const check=async year=>{
    assert.equal(await p.$eval('.records [aria-pressed=true]',e=>Number(e.dataset.entry)),year);
    assert.ok((await read('.entry43')).includes(year+'年目'));
    assert.equal(await p.$('.records [data-entry="23"]'),null);
    assert.equal(await p.$('.records:is(.B,.D) [data-entry="21"] i'),null);
  };
  const shot=async(key,state)=>{
    await ready();await check(24);
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.ledger',2,'-panel-'],['.records',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,312]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto('about:blank');await p.goto(url('book.html')+'?light='+w+'#D-planted');
    assert.ok((await read('.macbar')).includes(time));
    assert.match(await read('.entry43'),/生育中[\s\S]*香り 95.0/);
    await p.evaluate(async()=>{const im=new Image();im.src='../f-album/assets/50-thread.svg';await im.decode()});
    await shot(name,'cover');
    await view('B');
    await shot(name,'bound');
    for(const year of [22,20,21,24]){
      await click('.records [data-entry="'+year+'"]');await check(year);
      if(year===22||year===24){
        await act('detail');
        const scent=await p.$$eval('dialog tbody tr:nth-child(3) td',cells=>cells.map(c=>c.textContent));
        assert.ok(scent.includes(year===22?'90.0':'95.0'));
        assert.equal(scent.at(-2),year===22?'90.0':'—');
        await act('close');
      }
      await view('D');await check(year);
      await view('B');await check(year);
    }
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await click('[data-entry="22"]');await click('[data-light="8"]');await check(22);
  for(const k of 'ACDB'){await view(k);await check(22)}
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await click('[data-scene=start]');
  for(const op of ['wait','cross','plant']){
    if(op==='plant')await act('next');
    await act('next');await act(op);
    assert.equal((await p.$$('.records button')).length,op==='plant'?4:3);
  }
  await check(24);
  await p.goto(url('../f-chronicle/index.html')+'#grid-planted');
  assert.equal((await p.$$('.records')).length,4);
  assert.equal(await p.$('#sky91'),null);
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('books.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,936],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.records.B');await check(24);
  assert.ok((await read('.macbar')).includes('22:20'));
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
