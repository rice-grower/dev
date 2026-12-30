// 第78・79回。ブラウザ内の操作で見本を作る。保存処理もページ内の見本。
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');

(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{
    const p=await browser.newPage();
    await p.setOfflineMode(true);
    p.setDefaultTimeout(6000);
    await p.setViewport({width:1280,height:1000});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    const rich=process.argv.includes('--rich');
    const url=pathToFileURL(path.join(__dirname,'harvest.html')).href+(rich?'?gold&special=4':'');
    const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
    const act=k=>click('[data-action="'+k+'"]');
    const light=k=>click('[data-light="'+k+'"]');
    const snap=async name=>{
      await p.evaluate(()=>document.fonts.ready);
      const clip=await (await p.$('#stage')).boundingBox();
      assert.deepEqual([clip.width,clip.height],[1200,800]);
      await p.screenshot({clip,quality:94,path:path.join(__dirname,'images',name+(rich?'79':'78')+'.jpg')});
    };
    const chart=()=>p.evaluate(()=>[
      document.querySelector('.date').innerText,document.querySelector('.readings').innerText,
      ...Array.from(document.querySelectorAll('.radar polygon'),el=>el.getAttribute('points'))
    ]);
    await p.goto(url);
    assert.equal(await p.$eval('[data-light][aria-pressed=true]',b=>b.dataset.light),'33');
    await p.waitForSelector('#stage[data-cover=D] .frontispiece');
    if(rich){
      assert.deepEqual(await p.evaluate(()=>['.plate use','.plate use[href^="#ripe"]','.plate .jade','.crest','.brand']
        .map(s=>stage.querySelectorAll(s).length)),[109,93,2,4,1]);
      assert.match(await p.$eval('.date',el=>el.innerText),/22年目/);
    }
    const labelY=()=>p.$eval('.plate>text:last-child',e=>e.getBoundingClientRect().y);
    const top=await labelY();
    await snap('harvest');
    await act('tab0');
    const initial=await chart();
    assert.match(initial[0],/33週/);
    assert.match(initial[1],rich?/77\.1/:/79\.5/);
    assert.equal(initial.length,9);
    assert.deepEqual(await p.$$eval('.entry [data-delta]',els=>els.map(e=>e.dataset.delta)),
      rich?['equal','plus','plus','plus','minus','equal']:['plus','equal','minus','plus','equal','equal']);
    for(const [key,name] of [['33','taste'],['38','late'],['45','night'],['1','spring'],['BB','fixed']]){
      await light(key);
      assert.deepEqual(await chart(),initial);
      const result=await p.evaluate(()=>{
        const token=k=>getComputedStyle(stage).getPropertyValue('--'+k).trim();
        const pairs=[];
        for(const [bases,inks] of [[['paper','card'],['text','sub']],[['nav'],['navInk']],
          [['body','face','high','lit'],['ink-on','muted','peer','fresh','plus','minus','metal']]]){
          for(const bg of bases)for(const fg of inks)
            pairs.push([bg,fg,colorRoles73.contrast(token(bg),token(fg))]);
        }
        return [document.querySelector('#legend78 output').textContent,pairs.sort((a,b)=>a[2]-b[2])];
      });
      console.log(result[0],result[1][0]);
      assert.ok(result[1].every(row=>row[2]>=4.5));
      // 既存の表の選択行・非選択行で差分の色が上書きされていないか。
      assert.ok(await p.evaluate(()=>{
        const spans=[...stage.querySelectorAll('.entry [data-delta]')];
        return spans.every(el=>{
          const role=el.dataset.delta==='equal'?'ink-on':el.dataset.delta;
          const hex=getComputedStyle(stage).getPropertyValue('--'+role).trim();
          const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
          return getComputedStyle(el).color==='rgb('+rgb.join(', ')+')';
        });
      }));
      await snap(name);
    }
    await light('33');
    await click('#mono');
    assert.deepEqual(await chart(),initial);
    await snap('mono');
    await click('#mono');
    for(const id of [1,2,4,3]){
      await click('[data-chart="'+id+'"]');
      await p.waitForSelector('[data-chart="'+id+'"][aria-pressed=true]');
    }
    for(const n of [1,2,3])await act('tab'+n);
    if(rich){
      await light('45');await light('33');
      assert.equal(await p.$$eval('.trait-list [data-delta]',els=>els.length),24);
    }
    await snap('factors');
    if(rich){
      await click('.crest');
      await p.waitForSelector('dialog[open] .mon-list .chosen');
      await p.keyboard.press('Escape');
      await act('favorite');
      assert.match(await p.$eval('.entry[aria-pressed=true]',el=>el.innerText),/香り/);
      await act('parent');
      await click('dialog [data-action=compare]');
      for(const id of [2,1,4,3]){
        await click('[data-chart="'+id+'"]');
        assert.match(await p.$eval('.bench .legend',el=>el.innerText),/秋の雫/);
      }
      await snap('parent');
      await act('compare');
    }else{
      await act('parent');
      assert.match(await p.$eval('.bookmark',el=>el.innerText),/第1世代/);
      await act('return');
    }
    await act('tab0');
    await act('quantity');await act('plus');await snap('pick');
    await act('take');await p.waitForSelector('.writing');
    assert.equal(await p.$('.kernel.saved'),null);
    await p.waitForSelector('.kernel.saved');await snap('saved');
    if(rich)assert.equal(await labelY(),top);
    // 記録の丸が、紋ではなく一粒を囲むこと。
    assert.ok(await p.evaluate(()=>{
      const area=document.querySelector('.motif'),box=area.getBoundingClientRect();
      const circle=getComputedStyle(area,'::after');
      const grain=area.querySelector('.kernel').getBoundingClientRect();
      return ['left','top'].every((k,i)=>{
        const size=i?'height':'width';
        const center=box[k]+parseFloat(circle[k])+parseFloat(circle[size])/2;
        return Math.abs(grain[k]+grain[size]/2-center)<2;
      });
    }));
    await p.goto(url+(rich?'&':'?')+'fail');
    await act('quantity');await act('take');
    await p.waitForSelector('.unsaved');
    assert.equal(await p.$('.kernel.saved'),null);
    await act('take');await p.waitForSelector('.kernel.saved');
    if(rich){
      await p.goto(new URL('harvest-pair.html',url).href);
      for(const button of await p.$$('nav button')){
        await button.click();
        await p.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
        assert.ok(await p.evaluate(()=>document.images.length===2&&
          Array.from(document.images).every(img=>img.naturalWidth===1200&&img.naturalHeight===800)));
      }
      await click('nav button:first-child');
      await p.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
      await p.screenshot({path:path.join(__dirname,'images','pair79.jpg'),quality:94,
        clip:{x:0,y:0,width:1280,height:Math.ceil(await p.$eval('main',el=>el.getBoundingClientRect().bottom))+32}});
    }
    assert.deepEqual(errors,[]);
    console.log(rich?'初霜':'山霞','表紙・光・比較・親・採取・失敗後の再試行 OK');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
