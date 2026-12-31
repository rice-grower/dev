const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const file=name=>path.join(__dirname,'images','brand'+name+'88.jpg');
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
    assert.match(await read('.motif h2'),/山霞.*初霜/);
    assert.match(await read('.heading'),/山霞.*第3世代/s);
    assert.match(await read('.macbar'),/3年目.*第33週/);
    assert.equal((await p.$$('.sack .paper88 image')).length,1);
  };
  const seals=async(name)=>{
    const boxes=await p.$$eval('.seal:not([hidden])',els=>els.map(e=>[e.innerText,e.offsetWidth,e.offsetHeight]));
    const one=[name,46,name.length*18+18];
    assert.deepEqual(boxes,name?[one,one]:[]);
  };
  const shot=async(key,state)=>{
    await ready();await check();
    for(const [selector,scale,tag] of [['.notebook',1,'-'],['.brand32',2,'-panel-'],['.sack',3,'-sack-']]){
      const clip=await(await p.$(selector)).boundingBox();
      assert.deepEqual([clip.width,clip.height],scale===1?[1200,800]:scale===2?[612,668]:[564,272]);
      await p.screenshot({clip:{...clip,scale},path:file(tag+key+'-'+state),quality:96});
    }
  };
  const weeks=[['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']];
  for(const [name,w,time] of weeks){
    await p.goto(url('brand.html')+'?light='+w+'#D');
    assert.ok((await read('.macbar')).includes(time));
    await p.evaluate(async()=>{for(const src of ['../f-finish/assets/04-autumn.svg','../f-album/assets/45-bag.svg']){
      const i=new Image();i.src=src;await i.decode();
    }});
    await seals('');
    assert.equal(await p.$eval('[data-do=save]',e=>e.disabled),true);
    const contrast=await p.$eval('[data-do=save]',el=>{
      const style=getComputedStyle(el);
      const hex=rgb=>'#'+rgb.match(/\d+/g).map(i=>Number(i).toString(16).padStart(2,'0')).join('');
      return colorRoles73.contrast(hex(style.color),hex(style.backgroundColor));
    });
    assert.ok(contrast>=4.5);
    await shot(name,'before');
    await click('#brand-D');await p.keyboard.sendCharacter('稲光こまち');await p.keyboard.press('Enter');
    await seals('稲光こまち');
    assert.match(await read('.trait'),/試し押し/);
    await act('record');assert.match(await read('dialog'),/まだブランドを立てていません/);
    await p.keyboard.press('Escape');
    await act('save');
    assert.match(await read('.heading'),/設立済み/);
    await seals('稲光こまち');
    await shot(name,'after');
    const min=await p.evaluate(()=>{
      const get=k=>document.body.style.getPropertyValue('--'+k);
      return ['paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','face:unit','body:accent','body:memory','nav:onNav','slip88:trim88','slip88:#9a2c1d','slip88:#55504d'].map(pair=>{
        const [x,y]=pair.split(':');return [pair,colorRoles73.contrast(get(x),y.startsWith('#')?y:get(y))];
      }).sort((a,b)=>a[1]-b[1])[0];
    });
    console.log(name,min);assert.ok(min[1]>=4.5);
    await act('names');assert.match(await read('dialog'),/品種.*山霞.*ブランド.*稲光こまち.*初霜/s);
    await p.keyboard.press('Escape');
    await act('lineage');assert.match(await read('dialog'),/49.*48.*48/s);
    await p.keyboard.press('Escape');
    await act('record');assert.match(await read('dialog'),/「稲光こまち」を設立/);
    await p.keyboard.press('Escape');
  }
  await light(8);await seals('稲光こまち');assert.match(await read('.heading'),/設立済み/);
  await click('[data-example="淡雪"]');await seals('淡雪');
  await click('[data-example="稲光こまちの初恋"]');await light(33);await seals('稲光こまちの初恋');
  await click('#brand-D');await p.keyboard.press('End');await p.keyboard.sendCharacter('米');
  await seals('');assert.match(await read('.hint'),/あと1文字/);
  assert.equal(await p.$eval('[data-do=save]',e=>e.disabled),true);
  await p.keyboard.press('Escape');await seals('');assert.match(await read('.trait'),/未設立/);
  await act('edit');await p.keyboard.sendCharacter('　 ');
  assert.equal(await p.$eval('[data-do=save]',e=>e.disabled),true);
  await click('#blind');assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
  await click('#reset');await seals('');
  await p.goto(url('../f-brand/index.html')+'#D');
  assert.equal(await p.$eval('#brand-D',e=>e.value),'稲光こまち');
  assert.equal(await p.$('.paper88'),null);await act('save');await seals('稲光こまち');
  await p.setViewport({width:2520,height:1040});
  const proportions=async()=>assert.ok(await p.$$eval('figure img',images=>images.every(img=>
    Math.abs(img.height-img.width*img.naturalHeight/img.naturalWidth)<1.2)));
  await p.goto(url('brands.html'));
  for(const [i,mode] of ['-sack','-panel',''].entries()){
    await click('nav button:nth-child('+(i+1)+')');
    await ready();
    const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
    assert.deepEqual(sizes,Array(8).fill([[1692,816],[1224,1336],[1200,800]][i]));
    await proportions();
    await p.screenshot({fullPage:true,path:file(mode),quality:95});
  }
  await p.setViewport({width:390,height:844});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
  await proportions();
  await click('.winter figcaption a');await p.waitForSelector('#brand-D');await check();
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
