const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const output=name=>path.join(__dirname,'images','meals'+name+'84.jpg');
(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{
    const p=await browser.newPage();
    await p.setOfflineMode(true);
    p.setDefaultTimeout(4500);
    const errors=[];
    p.on('pageerror',err=>{console.error(err);errors.push(err.message)});
    p.on('requestfailed',r=>errors.push(r.url()));
    const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
    const ready=()=>p.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all(Array.from(document.images,i=>i.decode()));
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    });
    const read=s=>p.$eval(s,el=>el.innerText??el.textContent);
    await p.setViewport({width:1280,height:1040});
    await p.goto(url('meal.html')+'?light=8#D-pair');
    const light=w=>click('[data-light="'+w+'"]');
    const years=()=>p.$$eval('.year38',nodes=>nodes.map(n=>n.textContent.replace(/\s/g,'')));
    const original=['●12年目山霞','○11年目山霞'];
    for(const [key,w,hour] of [['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']]){
      await light(w);
      await ready();
      const bar=await read('.macbar');
      assert.ok(bar.includes(hour)&&bar.includes('第33週'),bar);
      assert.deepEqual(await years(),original);
      assert.deepEqual(await p.$$eval('.sweet38 strong',a=>a.map(n=>n.textContent)),['50','50']);
      assert.equal((await p.$$('.scene84 image')).length,2);
      assert.deepEqual(await p.$$eval('.status38',a=>a.map(n=>n.textContent)),['未採取','採取済み']);
      await p.evaluate(async()=>{const img=new Image();img.src='../f-bowl/art/breakfast.svg';await img.decode()});
      const clip=await(await p.$('.notebook')).boundingBox();
      assert.equal(clip.width,1200);assert.equal(clip.height,800);
      await p.screenshot({clip,path:output('-'+key),quality:96});
      const scene=await(await p.$('.artD')).boundingBox();
      const score=await p.evaluate(()=>{
        const el=document.body,get=name=>el.style.getPropertyValue('--'+name);
        return ['table:glint','table:#fff7df','paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','accent:body','face:accent','nav:onNav','face:unit'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,colorRoles73.contrast(get(a),b.startsWith('#')?b:get(b))];
        }).sort((x,y)=>x[1]-y[1])[0];
      });
      console.log(key,score);
      assert.ok(score[1]>=4.5);
      await p.screenshot({clip:{...scene,height:296,scale:3},path:output('-view-'+key),quality:97});
    }
    const act=id=>click('[data-do='+id+']');
    await click('#blind');
    assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#blind');
    await act('swap');await light(8);
    assert.deepEqual(await years(),['●11年目山霞','○12年目山霞']);
    await act('backNow');
    for(const tab of ['taste','factor']){
      await click('[data-sheet='+tab+']');
      assert.ok(await p.$('.body29'));
      await click('[data-cover=D]');
      assert.deepEqual(await years(),original);
    }
    await act('clear');
    assert.equal((await p.$$('.scene84 image')).length,1);
    await click('button.dish38');await click('dialog [data-year="8"]');
    await light(45);
    assert.deepEqual(await years(),[original[0],'○8年目風待']);
    await click('#reset');
    await act('pick');await act('hold');
    assert.deepEqual(await years(),original);
    await act('pick');await act('save');
    assert.equal(await read('.status38'),'採取済み');
    await p.goto(url('../f-select/index.html')+'?covers#D-pair');
    assert.ok(await p.$('.artD'));
    assert.equal(await p.$('.scene84'),null);
    await p.setViewport({width:2520,height:930});
    await p.goto(url('meals.html'));
    for(const mode of ['','-view']){
      if(mode)await click('nav button:last-child');
      await ready();
      const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
      assert.deepEqual(sizes,Array(4).fill(mode?[1692,888]:[1200,800]));
      await p.screenshot({fullPage:true,path:output(mode),quality:95});
    }
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.scene84');
    assert.match(await read('.macbar'),/22:20/);
    assert.deepEqual(await years(),original);
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
