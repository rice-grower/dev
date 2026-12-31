const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','desks'+name+'93.jpg');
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
  const check=async (index,mark='香り')=>{
    assert.equal(await read('.scene45'),index?'橋と赤い傘':'田園線');
    assert.equal(await p.$eval('.desk45 [data-pane][opacity="1"]',el=>Number(el.dataset.pane)),index);
    assert.equal(await read('.top45 span'),'37年目　春　3月第2週');
    assert.match(await read('.when45'),/あと47週/);
    assert.match(await read('.memo45'),new RegExp('月白と初霞.*'+mark+'の印','s'));
  };
  const shot=async(key,state)=>{
    await ready();await check(Number(state==='bridge'));
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.rest45',2,'-panel-'],['.art45',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,364]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto('about:blank');await p.goto(url('desk.html')+'?light='+w+'&window=train#D-spring');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const im=new Image();im.src='../f-album/assets/54-shade.svg';await im.decode()});
    if(await p.$('[data-slide=play][title*=止める]'))await click('[data-slide=play]');
    await shot(name,'train');
    await click('[data-slide=next]');await shot(name,'bridge');
    await click('.foot45 [data-act=compare]');await click('[data-goal="1"]');
    await click('.foot45 [data-act=save]');await act('shut');await act('resume');
    assert.equal(await p.$eval('[data-goal="1"]',el=>el.getAttribute('aria-pressed')),'true');
    await click('.foot45 [data-act=note]');await check(1,'甘み');
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:memory','body:memory','body:accent','nav:onNav'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await click('[data-light="8"]');await check(1,'甘み');
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await click('[data-slide=prev]');await check(0,'甘み');
  await p.goto(url('../f-resume/index.html')+'?window=train#D-spring');
  assert.equal((await p.$$('.desk45 [data-pane]')).length,4);
  assert.equal(await read('.scene45'),'菜の花の田園線');
  assert.equal(await p.$('#sky93'),null);
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('desks.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,1092],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figure:last-child figcaption a');await p.waitForSelector('.desk45');await check(1);
  assert.ok((await read('.macbar')).includes('22:20'));
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
  await p.goto(url('desk.html')+'?light=45&window=train#D-spring');
  await p.waitForFunction(()=>document.querySelector('.scene45').textContent==='橋と赤い傘',{timeout:11000});
  await ready();await check(1);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
