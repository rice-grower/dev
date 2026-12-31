const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=file=>pathToFileURL(path.join(__dirname,file)).href;
const output=name=>path.join(__dirname,'images','villages'+name+'86.jpg');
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
    await p.goto(url('village.html')+'?light=8#D-late');
    const light=w=>click('[data-light="'+w+'"]');
    const act=id=>click('[data-act='+id+']');
    const moon='.scene.D>button[data-id="0012-09"]';
    const check=async()=>{
      assert.equal(await p.$eval(moon,b=>b.getAttribute('aria-pressed')),'true');
      assert.match(await read('.result'),/0012-09.*月白.*75年前.*未命名.*在庫 0 単位/s);
      assert.match(await read('.sample'),/第9世代.*月白.*0012-09/s);
      assert.equal((await p.$$('.years button')).length,8);
    };
    for(const [key,w,hour] of [['spring',8,'07:30'],['summer',21,'13:00'],['autumn',33,'16:45'],['winter',45,'22:20']]){
      await light(w);
      await ready();
      const bar=await read('.macbar');
      assert.ok(bar.includes(hour)&&bar.includes('第33週'),bar);
      await check();
      await p.evaluate(async()=>{const img=new Image();img.src='../f-album/assets/42-village.svg';await img.decode()});
      const clip=await(await p.$('.notebook')).boundingBox();
      assert.equal(clip.width,1200);assert.equal(clip.height,800);
      await p.screenshot({clip,path:output('-'+key),quality:96});
      const scene=await(await p.$('.scene.D')).boundingBox();
      const score=await p.evaluate(()=>{
        const el=document.body,get=name=>el.style.getPropertyValue('--'+name);
        return ['slip:#fff7dc','moon:#2b2634','body:memory','paper:text','paper:sub','card:text','body:ink','body:unit','face:ink','accent:body','face:accent','nav:onNav','face:unit'].map(pair=>{
          const [a,b]=pair.split(':');
          return [pair,colorRoles73.contrast(get(a),b.startsWith('#')?b:get(b))];
        }).sort((x,y)=>x[1]-y[1])[0];
      });
      console.log(key,score);
      assert.ok(score[1]>=4.5);
      await p.screenshot({clip:{...scene,height:308,scale:3},path:output('-view-'+key),quality:97});
    }
    await click('#blind');
    assert.equal(await p.$eval('#board',b=>getComputedStyle(b).filter),'grayscale(1)');
    await click('#blind');
    for(const [scope,id,w] of [[1,'0086-56',8],[2,'0085-55',21]]){
      await act('today');
      await click('[data-scope="'+scope+'"]');
      await click('.scene.D>button[data-id="'+id+'"]');
      await light(w);
      assert.ok((await read('.result')).includes(id));
      await click(moon);
      await check();
      await act('back');
      assert.ok((await read('.result')).includes(id));
    }
    await click('[data-scope="3"]');
    assert.equal((await p.$$('.years button:enabled')).length,1);
    await check();
    await act('clear');
    for(const v of ['A','B','C','D']){
      await click('.formats [data-view='+v+']');
      assert.match(await read('.result'),/0012-09/);
    }
    await check();
    await act('detail');
    assert.match(await p.$eval('dialog a',a=>a.href),/inscription\.html\?light=21#D-late$/);
    await click('[data-close]');
    await act('search');
    await p.type('#lookup [name=q]','0012-09');
    await click('[data-hit="0012-09"]');
    await check();
    await click('[data-scene=twins]');
    await act('next');
    await light(45);
    assert.match(await read('.result'),/0064-09/);
    await p.goto(url('../f-archive/index.html')+'#D-late');
    assert.equal(await p.$('.village86'),null);
    await check();
    await p.setViewport({width:2520,height:930});
    await p.goto(url('villages.html'));
    for(const mode of ['','-view']){
      if(mode)await click('nav button:last-child');
      await ready();
      const sizes=await p.$$eval('figure img',a=>a.map(i=>[i.naturalWidth,i.naturalHeight]));
      assert.deepEqual(sizes,Array(4).fill(mode?[1692,924]:[1200,800]));
      await p.screenshot({fullPage:true,path:output(mode),quality:95});
    }
    await p.setViewport({width:390,height:844});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));
    await click('#evening figure:last-child figcaption a');
    await p.waitForSelector('.village86');
    assert.match(await read('.macbar'),/22:20/);
    await check();
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})();
