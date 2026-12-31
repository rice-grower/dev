const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','blooms'+name+'89.jpg');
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
  const check=async born=>{
    assert.equal(await read('.motif h2'),born?'淡雪':'山霞');
    assert.equal(await read('.seal33'),'稲光こまち');
    assert.match(await read('.macbar'),/10年目.*第33週/);
    assert.equal(await read('.verse strong'),born?'淡雪':'まだ、山霞。');
    assert.equal((await p.$$('.flower89')).length,Number(born));
  };
  const shot=async(key,state)=>{
    await ready();await check(state==='after');
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.rights',2,'-panel-'],['.night',3,'-view-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,300]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){

    await p.goto('about:blank');await p.goto(url('bloom.html')+'?light='+w+'#D-now');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{const img=new Image();img.src='../f-album/assets/46-twig.svg';await img.decode()});
    await shot(name,'before');
    await act('edit');await p.keyboard.press('Enter');
    assert.equal(await p.$eval('#nameD',e=>e.value),'淡雪');
    assert.match(await read('.measure33'),/47.*45.*48.*47/s);
    await act('confirm');await act('finish');await shot(name,'after');
    await act('norm');assert.match(await read('dialog'),/山霞の標準75.*中央値 47.*淡雪/s);
    await p.keyboard.press('Escape');
    await act('future');assert.match(await read('dialog'),/山霞.*淡雪.*空欄/s);
    await p.keyboard.press('Escape');

    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:unit','body:accent','nav:onNav','slip88:#9a2c1d'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),y.startsWith('#')?y:get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    await light(w===8?21:8);await check(true);
    console.log(name,min);assert.ok(min[1]>=4.5);
  }
  await click('[data-scene=now]');
  for(const v of 'ABCD')await click('[data-format='+v+']');
  await check(false);
  await act('edit');await p.keyboard.sendCharacter('　 ');
  assert.equal(await p.$eval('[data-do=confirm]',b=>b.disabled),true);
  await act('brand');await light(45);assert.equal(await p.$eval('#nameD',e=>e.value),'稲光こまち');
  await click('#nameD');await p.keyboard.press('Escape');await check(false);
  await act('wait');await act('back');await check(false);
  await act('wait');await act('advance');assert.match(await read('.verse'),/十一代目/);
  assert.equal(await p.$('.flower89'),null);
  await act('wait');await act('advance');assert.match(await read('.verse'),/十六年目/);
  assert.equal(await p.$('.flower89'),null);
  await act('wait');await act('expire');assert.match(await read('.mark33'),/失効/);
  assert.equal(await p.$('.flower89'),null);
  await click('[data-scene=now]');await act('edit');await p.keyboard.sendCharacter('稲光こまちの初恋');
  await act('confirm');await p.keyboard.sendCharacter('<山霞>');await light(21);await act('finish');
  assert.equal(await read('.verse strong'),'稲光こまちの初恋');
  assert.ok(await p.$eval('.verse strong',e=>e.scrollHeight<=e.clientHeight+1));
  await act('future');assert.match(await read('dialog'),/<山霞>/);await p.keyboard.press('Escape');
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await p.goto(url('../f-rights/index.html')+'#D-born');
  assert.match(await read('.archive'),/11年目/);assert.equal(await p.$('.flower89'),null);
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('blooms.html'));
  for(const [i,mode] of ['-view','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,900],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figcaption a');await p.waitForSelector('.night');await check(false);
  await p.goto('about:blank');await p.goto(url('bloom.html')+'?light=45#D-born');await check(true);
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
